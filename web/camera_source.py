"""Background C920 reader shared by every CookAlong browser client."""

from __future__ import annotations

import threading
import time
from typing import Callable


class CameraSource:
    def __init__(
        self,
        capture_factory: Callable[[], object] | None = None,
        jpeg_encoder: Callable[[object], tuple[bytes, int, int]] | None = None,
        refresh_hz: int = 4,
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
        self._error: str | None = "C920 is starting"
        self._stop = threading.Event()
        self._thread: threading.Thread | None = None

    def start(self) -> None:
        if self._thread and self._thread.is_alive():
            return
        self._stop.clear()
        self._thread = threading.Thread(target=self._run, name="c920", daemon=True)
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
        import cv2

        capture = cv2.VideoCapture("/dev/video0", cv2.CAP_V4L2)
        capture.set(cv2.CAP_PROP_FOURCC, cv2.VideoWriter_fourcc(*"MJPG"))
        capture.set(cv2.CAP_PROP_FRAME_WIDTH, 1280)
        capture.set(cv2.CAP_PROP_FRAME_HEIGHT, 720)
        capture.set(cv2.CAP_PROP_FPS, 30)
        capture.set(cv2.CAP_PROP_BUFFERSIZE, 1)
        if not capture.isOpened():
            capture.release()
            raise RuntimeError("Could not open /dev/video0")
        return capture

    @staticmethod
    def _encode_jpeg(frame: object) -> tuple[bytes, int, int]:
        import cv2

        height, width = frame.shape[:2]
        ok, encoded = cv2.imencode(".jpg", frame, [int(cv2.IMWRITE_JPEG_QUALITY), 82])
        if not ok:
            raise RuntimeError("Could not encode C920 frame")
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
                    raise RuntimeError("C920 returned no frame")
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
