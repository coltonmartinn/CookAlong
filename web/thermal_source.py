"""Background MLX90640 reader with a small, JSON-friendly health snapshot."""

from __future__ import annotations

import math
import threading
import time
from typing import Callable


class ThermalSource:
    WIDTH = 32
    HEIGHT = 24

    def __init__(self, sensor_factory: Callable[[], object] | None = None, refresh_hz: int = 8):
        self._sensor_factory = sensor_factory or self._make_sensor
        self._requested_refresh_hz = refresh_hz
        self._active_refresh_hz = refresh_hz
        self._lock = threading.Lock()
        self._frame: list[float] | None = None
        self._captured_at: float | None = None
        self._error: str | None = "Thermal sensor is starting"
        self._stop = threading.Event()
        self._thread: threading.Thread | None = None

    def start(self) -> None:
        if self._thread and self._thread.is_alive():
            return
        self._stop.clear()
        self._thread = threading.Thread(target=self._run, name="mlx90640", daemon=True)
        self._thread.start()

    def stop(self) -> None:
        self._stop.set()
        if self._thread:
            self._thread.join(timeout=2)

    def snapshot(self) -> dict[str, object]:
        with self._lock:
            frame = self._frame.copy() if self._frame else None
            captured_at = self._captured_at
            error = self._error
        age = time.time() - captured_at if captured_at is not None else None
        healthy = frame is not None and age is not None and age < 5 and error is None
        payload: dict[str, object] = {
            "available": frame is not None,
            "healthy": healthy,
            "width": self.WIDTH,
            "height": self.HEIGHT,
            "refresh_hz": self._active_refresh_hz,
            "requested_refresh_hz": self._requested_refresh_hz,
            "last_frame_age_seconds": round(age, 2) if age is not None else None,
            "captured_at_unix": captured_at,
            "error": error,
        }
        if frame:
            payload.update(
                frame=frame,
                minimum_c=round(min(frame), 1),
                maximum_c=round(max(frame), 1),
            )
        return payload

    def _make_sensor(self) -> object:
        import adafruit_mlx90640
        import board
        import busio

        i2c = busio.I2C(board.SCL, board.SDA, frequency=800_000)
        sensor = adafruit_mlx90640.MLX90640(i2c)
        refresh_rates = {
            1: adafruit_mlx90640.RefreshRate.REFRESH_1_HZ,
            2: adafruit_mlx90640.RefreshRate.REFRESH_2_HZ,
            4: adafruit_mlx90640.RefreshRate.REFRESH_4_HZ,
            8: adafruit_mlx90640.RefreshRate.REFRESH_8_HZ,
            16: adafruit_mlx90640.RefreshRate.REFRESH_16_HZ,
        }
        sensor.refresh_rate = refresh_rates.get(self._active_refresh_hz, adafruit_mlx90640.RefreshRate.REFRESH_4_HZ)
        return sensor

    def _run(self) -> None:
        sensor = None
        while not self._stop.is_set():
            try:
                if sensor is None:
                    sensor = self._sensor_factory()
                raw = [0.0] * (self.WIDTH * self.HEIGHT)
                sensor.getFrame(raw)
                if len(raw) != self.WIDTH * self.HEIGHT or not all(math.isfinite(v) for v in raw):
                    raise RuntimeError("Sensor returned an invalid thermal frame")
                with self._lock:
                    self._frame = [round(float(v), 2) for v in raw]
                    self._captured_at = time.time()
                    self._error = None
            except Exception as exc:
                failed_rate = self._active_refresh_hz
                if self._active_refresh_hz > 4:
                    self._active_refresh_hz = 4
                fallback = self._active_refresh_hz != failed_rate
                with self._lock:
                    self._error = (
                        f"{type(exc).__name__}: {exc}"
                        f"{f'; {failed_rate} Hz failed, retrying at {self._active_refresh_hz} Hz' if fallback else ''}"
                    )
                sensor = None
                self._stop.wait(.25 if fallback else 1)
