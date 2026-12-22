"""Background Raspberry Pi camera reader shared by every CookAlong client."""

from __future__ import annotations

import threading
import time
import sys
from typing import Callable


class Picamera2Capture:
    """Capture adapter for the Raspberry Pi OV5647 camera."""

    def __init__(self) -> None:
        try:
            from picamera2 import Picamera2
        except ModuleNotFoundError:
            # Raspberry Pi OS provides Picamera2 outside CookAlong's venv.
            # Append the path so the venv's newer NumPy/OpenCV stay preferred.
            sys.path.append("/usr/lib/python3/dist-packages")
            from picamera2 import Picamera2

        self._camera = Picamera2(0)
        configuration = self._camera.create_video_configuration(
            main={"size": (1280, 720), "format": "RGB888"},
            controls={"FrameRate": 30},
            buffer_count=4,
        )
        self._camera.configure(configuration)
        self._camera.start()

    def read(self) -> tuple[bool, object]:
        frame = self._camera.capture_array("main")
        return frame is not None, frame

    def release(self) -> None:
        self._camera.stop()
        self._camera.close()


class CameraSource:
    def __init__(
        self,
        capture_factory: Callable[[], object] | None = None,
        jpeg_encoder: Callable[[object], tuple[bytes, int, int]] | None = None,
        refresh_hz: int = 8,
    ):
        self._capture_factory = capture_factory or self._make_capture
        self._jpeg_encoder = jpeg_encoder or self._encode_jpeg
        self._refresh_hz = refresh_hz
        self._lock = threading.Lock()
        self._frame: bytes | None = None
        self._captured_at: float | None = None
        self._width = 0
        self._height = 0
        self._sequence = 0
        self._error: str | None = "OV5647 is starting"
        self._stop = threading.Event()
        self._thread: threading.Thread | None = None

    def start(self) -> None:
        if self._thread and self._thread.is_alive():
            return
        self._stop.clear()
        self._thread = threading.Thread(target=self._run, name="ov5647", daemon=True)
        self._thread.start()

    def stop(self) -> None:
        self._stop.set()
        if self._thread:
            self._thread.join(timeout=3)

    def snapshot(self) -> dict[str, object]:
        with self._lock:
            captured_at = self._captured_at
            data = {
                "available": self._frame is not None,
                "captured_at_unix": captured_at,
                "width": self._width,
                "height": self._height,
                "sequence": self._sequence,
                "error": self._error,
            }
        age = time.time() - captured_at if captured_at is not None else None
        data["age_seconds"] = round(age, 3) if age is not None else None
        data["healthy"] = data["available"] and age is not None and age < 2 and data["error"] is None
        return data

    def jpeg(self) -> tuple[bytes | None, dict[str, object]]:
        with self._lock:
            frame = self._frame
        return frame, self.snapshot()

    @staticmethod
    def _make_capture() -> object:
        return Picamera2Capture()

    @staticmethod
    def _encode_jpeg(frame: object) -> tuple[bytes, int, int]:
        import cv2

        height, width = frame.shape[:2]
        ok, encoded = cv2.imencode(".jpg", frame, [int(cv2.IMWRITE_JPEG_QUALITY), 82])
        if not ok:
            raise RuntimeError("Could not encode OV5647 frame")
        return encoded.tobytes(), int(width), int(height)

    def _run(self) -> None:
        capture = None
        interval = 1 / self._refresh_hz
        while not self._stop.is_set():
            started = time.monotonic()
            try:
                if capture is None:
                    capture = self._capture_factory()
                ok, raw = capture.read()
                if not ok or raw is None:
                    raise RuntimeError("OV5647 returned no frame")
                frame, width, height = self._jpeg_encoder(raw)
                with self._lock:
                    self._frame = frame
                    self._captured_at = time.time()
                    self._width = width
                    self._height = height
                    self._sequence += 1
                    self._error = None
                self._stop.wait(max(0, interval - (time.monotonic() - started)))
            except Exception as exc:
                with self._lock:
                    self._error = f"{type(exc).__name__}: {exc}"
                if capture is not None:
                    try:
                        capture.release()
                    except Exception:
                        pass
                capture = None
                self._stop.wait(1)
        if capture is not None:
            capture.release()
