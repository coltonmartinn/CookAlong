import unittest
import json
import tempfile
from pathlib import Path

from web.server import archive_calibration, validate_calibration_document


IDENTITY = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]


def points(count):
    return [
        {"name": f"Point {index + 1}", "rgb": [index * 10.0, index * 5.0], "thermal": [index % 32, index % 24]}
        for index in range(count)
    ]


class CalibrationDocumentTests(unittest.TestCase):
    def test_accepts_legacy_four_point_calibration(self):
        document = {"homography": IDENTITY, "points": points(4)}
        self.assertIs(validate_calibration_document(document), document)

    def test_accepts_versioned_cooktop_and_pan_profiles(self):
        document = {
            "version": 2,
            "active_profile": "pan",
            "profiles": {
                "cooktop": {"homography": IDENTITY, "points": points(4)},
                "pan": {"homography": IDENTITY, "points": points(9)},
            },
        }
        self.assertEqual(validate_calibration_document(document)["version"], 2)

    def test_pan_profile_requires_nine_points(self):
        with self.assertRaisesRegex(ValueError, "at least 9"):
            validate_calibration_document({
                "active_profile": "pan",
                "profiles": {"pan": {"homography": IDENTITY, "points": points(8)}},
            })

    def test_rejects_non_finite_matrix_values(self):
        with self.assertRaisesRegex(ValueError, "finite 3x3"):
            validate_calibration_document({"homography": [[1, 0, 0], [0, float("nan"), 0], [0, 0, 1]], "points": points(4)})

    def test_mount_change_archives_old_alignment_recoverably(self):
        with tempfile.TemporaryDirectory() as directory:
            calibration = Path(directory) / "thermal-alignment.json"
            document = {"homography": IDENTITY, "points": points(4)}
            calibration.write_text(json.dumps(document))

            archived = archive_calibration(calibration)

            self.assertFalse(calibration.exists())
            self.assertIsNotNone(archived)
            self.assertEqual(json.loads(archived.read_text()), document)
            self.assertEqual(archived.parent.name, "archive")

    def test_archiving_missing_alignment_is_idempotent(self):
        with tempfile.TemporaryDirectory() as directory:
            self.assertIsNone(archive_calibration(Path(directory) / "missing.json"))


if __name__ == "__main__":
    unittest.main()
