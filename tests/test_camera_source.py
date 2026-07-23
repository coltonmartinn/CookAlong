import time
import unittest

from web.camera_source import CameraSource


class FakeCapture:
    def __init__(self):
        self.released = False

    def read(self):
        return True, object()

    def release(self):
        self.released = True


class CameraSourceTests(unittest.TestCase):
    def test_publishes_one_shared_jpeg_with_health_metadata(self):
        capture = FakeCapture()
        source = CameraSource(
            capture_factory=lambda: capture,
            jpeg_encoder=lambda _frame: (b"jpeg-data", 1280, 720),
            refresh_hz=20,
        )
        source.start()
        try:
            deadline = time.time() + 1
            status = source.snapshot()
            while not status["available"] and time.time() < deadline:
                time.sleep(.01)
                status = source.snapshot()
            frame, status = source.jpeg()
            self.assertEqual(frame, b"jpeg-data")
            self.assertTrue(status["healthy"])
            self.assertEqual((status["width"], status["height"]), (1280, 720))
            self.assertGreaterEqual(status["sequence"], 1)
        finally:
            source.stop()
        self.assertTrue(capture.released)


if __name__ == "__main__":
    unittest.main()
