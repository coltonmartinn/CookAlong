import json
import tempfile
import unittest
from pathlib import Path

from web.run_recorder import RunRecorder


class RunRecorderTests(unittest.TestCase):
    def test_records_paired_rgb_thermal_and_manifest(self):
        with tempfile.TemporaryDirectory() as temporary:
            recorder = RunRecorder(Path(temporary))
            started = recorder.start("rolling boil")
            thermal = {
                "available": True, "healthy": True, "width": 32, "height": 24,
                "frame": [22.5] * 768, "captured_at_unix": 123.25,
                "last_frame_age_seconds": .1,
            }
            result = recorder.record(b"jpeg-data", thermal, "rolling-boil", 456.0)
            stopped = recorder.stop()
            run = Path(temporary) / result["run_id"]
            self.assertTrue((run / "rgb/000001.jpg").exists())
            temperatures = json.loads((run / "thermal/000001.json").read_text())
            self.assertEqual(len(temperatures["temperatures_c"]), 768)
            event = json.loads((run / "frames.jsonl").read_text())
            self.assertEqual(event["thermal_captured_at_unix"], 123.25)
            self.assertEqual(stopped["frame_count"], 1)
            self.assertTrue(started["active"])

    def test_rejects_incomplete_thermal_frame(self):
        with tempfile.TemporaryDirectory() as temporary:
            recorder = RunRecorder(Path(temporary))
            recorder.start()
            with self.assertRaisesRegex(RuntimeError, "complete thermal"):
                recorder.record(b"jpeg", {"available": True, "frame": []}, "heating", None)

    def test_server_side_recording_uses_the_shared_current_label(self):
        with tempfile.TemporaryDirectory() as temporary:
            recorder = RunRecorder(Path(temporary))
            recorder.start("still-water")
            recorder.set_label("simmer")
            thermal = {
                "available": True, "healthy": True, "width": 32, "height": 24,
                "frame": [22.5] * 768, "captured_at_unix": 123.25,
                "last_frame_age_seconds": .1,
            }
            result = recorder.record_current(b"jpeg-data", thermal)
            event = json.loads((Path(temporary) / result["run_id"] / "frames.jsonl").read_text())
            self.assertEqual(event["label"], "simmer")
            self.assertEqual(recorder.status()["current_label"], "simmer")

    def test_paused_run_waits_for_an_explicit_resume(self):
        with tempfile.TemporaryDirectory() as temporary:
            recorder = RunRecorder(Path(temporary))
            started = recorder.start("heating", {"recipe_name": "Boil water", "flow": "water"})
            paused = recorder.pause()
            self.assertTrue(paused["active"])
            self.assertTrue(paused["paused"])
            with self.assertRaisesRegex(RuntimeError, "paused"):
                recorder.record_current(b"jpeg", {"available": True, "frame": [20] * 768})
            resumed = recorder.resume()
            self.assertFalse(resumed["paused"])
            metadata = json.loads((Path(temporary) / started["run_id"] / "run.json").read_text())
            self.assertEqual(metadata["recipe"]["flow"], "water")


if __name__ == "__main__":
    unittest.main()
