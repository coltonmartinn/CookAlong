import time
import unittest

from web.thermal_source import ThermalSource


class FakeSensor:
    def getFrame(self, frame):
        for index in range(len(frame)):
            frame[index] = 20 + index / 100


class FailingSensor:
    def getFrame(self, frame):
        raise OSError("disconnected")


class FallbackThermalSource(ThermalSource):
    def _make_sensor(self):
        return FailingSensor() if self._active_refresh_hz > 4 else FakeSensor()


class ThermalSourceTests(unittest.TestCase):
    def wait_for(self, source, predicate, timeout=1):
        deadline = time.time() + timeout
        while time.time() < deadline:
            snapshot = source.snapshot()
            if predicate(snapshot):
                return snapshot
            time.sleep(0.01)
        self.fail(f"condition not reached: {source.snapshot()}")

    def test_publishes_a_32_by_24_frame_and_health(self):
        source = ThermalSource(sensor_factory=FakeSensor)
        source.start()
        try:
            snapshot = self.wait_for(source, lambda item: item["available"])
            self.assertTrue(snapshot["healthy"])
            self.assertEqual((snapshot["width"], snapshot["height"]), (32, 24))
            self.assertEqual(snapshot["refresh_hz"], 8)
            self.assertEqual(snapshot["requested_refresh_hz"], 8)
            self.assertEqual(len(snapshot["frame"]), 768)
            self.assertEqual(snapshot["minimum_c"], 20.0)
            self.assertEqual(snapshot["maximum_c"], 27.7)
        finally:
            source.stop()

    def test_failure_is_reported_without_raising_to_the_caller(self):
        source = ThermalSource(sensor_factory=FailingSensor)
        source.start()
        try:
            snapshot = self.wait_for(source, lambda item: "disconnected" in (item["error"] or ""))
            self.assertFalse(snapshot["available"])
            self.assertFalse(snapshot["healthy"])
        finally:
            source.stop()

    def test_eight_hz_failure_falls_back_to_four_hz(self):
        source = FallbackThermalSource(refresh_hz=8)
        source.start()
        try:
            snapshot = self.wait_for(source, lambda item: item["healthy"], timeout=2)
            self.assertEqual(snapshot["refresh_hz"], 4)
            self.assertEqual(snapshot["requested_refresh_hz"], 8)
            self.assertIsNone(snapshot["error"])
        finally:
            source.stop()


if __name__ == "__main__":
    unittest.main()
