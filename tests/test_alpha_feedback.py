import json
import tempfile
import unittest
from pathlib import Path

from web.server import attach_feedback_to_run, delete_saved_run, validate_feedback_document


class AlphaFeedbackTests(unittest.TestCase):
    def test_accepts_cook_rating_with_bounded_context(self) -> None:
        clean = validate_feedback_document({
            "kind": "cook-rating",
            "rating": "somewhat",
            "cue_timing": "late",
            "category": "Pan Preheat",
            "comment": "The ready cue came a little late.",
            "context": {"camera_ready": True, "flow": "pan"},
        })
        self.assertEqual(clean["rating"], "somewhat")
        self.assertEqual(clean["cue_timing"], "late")
        self.assertEqual(clean["category"], "pan-preheat")
        self.assertEqual(clean["context"]["flow"], "pan")

    def test_issue_requires_a_description(self) -> None:
        with self.assertRaisesRegex(ValueError, "Describe what happened"):
            validate_feedback_document({"kind": "issue", "comment": "   "})

    def test_not_sure_rating_does_not_force_cue_timing(self) -> None:
        clean = validate_feedback_document({"kind": "cook-rating", "rating": "unsure"})
        self.assertEqual(clean["rating"], "unsure")
        self.assertIsNone(clean["cue_timing"])

    def test_rejects_unknown_feedback_type_and_rating(self) -> None:
        with self.assertRaisesRegex(ValueError, "Unknown feedback type"):
            validate_feedback_document({"kind": "telemetry"})
        with self.assertRaisesRegex(ValueError, "Choose a feedback rating"):
            validate_feedback_document({"kind": "cook-rating", "rating": "five-stars"})
        with self.assertRaisesRegex(ValueError, "Choose how the automatic cues felt"):
            validate_feedback_document({"kind": "cook-rating", "rating": "yes", "cue_timing": "random"})

    def test_recipe_feedback_becomes_a_run_training_signal(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            run = root / "20260803-120000_pan-heating"
            run.mkdir()
            (run / "run.json").write_text(json.dumps({"run_id": run.name, "frame_count": 42}))
            record = {
                "id": "feedback-1", "created_at": "2026-08-03T12:10:00-04:00",
                "kind": "cook-rating", "rating": "yes", "cue_timing": "right", "comment": "Helpful",
                "context": {
                    "run_id": run.name, "recipe_id": "builtin:pan", "recipe_name": "Preheat a pan",
                    "recipe_type": "built-in", "manual_stage_corrections": 1, "automatic_stage_changes": 2,
                },
            }
            self.assertTrue(attach_feedback_to_run(record, root))
            signal = json.loads((run / "feedback.json").read_text())
            metadata = json.loads((run / "run.json").read_text())
            self.assertEqual(signal["cue_timing"], "right")
            self.assertEqual(signal["recipe_id"], "builtin:pan")
            self.assertEqual(metadata["cookalong_feedback"], signal)

    def test_diagnostics_are_size_limited(self) -> None:
        with self.assertRaisesRegex(ValueError, "Diagnostic context is too large"):
            validate_feedback_document({"kind": "issue", "comment": "Lost connection", "context": {"log": "x" * 17_000}})

    def test_saved_run_deletion_is_scoped_and_rejects_active_run(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            run = root / "20260803-120000_pan-heating"
            run.mkdir()
            (run / "run.json").write_text("{}")
            with self.assertRaisesRegex(RuntimeError, "active cook"):
                delete_saved_run(run.name, root, run.name)
            deleted = delete_saved_run(run.name, root)
            self.assertEqual(deleted.name, run.name)
            self.assertFalse(run.exists())
            with self.assertRaisesRegex(ValueError, "Invalid cooking run"):
                delete_saved_run("../outside", root)


if __name__ == "__main__":
    unittest.main()
