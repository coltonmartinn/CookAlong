import unittest

from analyze_run import centered_roi_indices, cooktop_calibration, percentile, roi_indices, slope_per_minute
from collections import deque


class AnalyzeRunTests(unittest.TestCase):
    def test_versioned_calibration_uses_burner_plane_even_when_pan_is_active(self):
        cooktop = {"points": [{"name": "Rear right", "thermal": [20, 6]}]}
        document = {"active_profile": "pan", "profiles": {
            "cooktop": cooktop, "pan": {"points": [{"name": "Pan center", "thermal": [16, 12]}]},
        }}
        self.assertIs(cooktop_calibration(document), cooktop)

    def test_legacy_calibration_is_still_supported(self):
        document = {"points": [{"name": "Rear right", "thermal": [20, 6]}]}
        self.assertIs(cooktop_calibration(document), document)

    def test_pan_only_calibration_has_actionable_error(self):
        with self.assertRaisesRegex(ValueError, "cooktop calibration"):
            cooktop_calibration({"profiles": {"pan": {"points": []}}})

    def test_invalid_burner_coordinate_is_rejected(self):
        for coordinate in ([32, 0], [-1, 5], [0, float("nan")]):
            with self.subTest(coordinate=coordinate), self.assertRaisesRegex(ValueError, "inside"):
                cooktop_calibration({"points": [{"name": "Burner", "thermal": coordinate}]})

    def test_percentile_interpolates(self):
        self.assertEqual(percentile([0, 10, 20], .75), 15)

    def test_roi_stays_in_sensor_bounds(self):
        indices = roi_indices((0, 0), 2)
        self.assertTrue(indices)
        self.assertTrue(all(0 <= index < 768 for index in indices))

    def test_three_pixel_radius_uses_centered_pan_group(self):
        self.assertEqual(len(roi_indices((16, 12), 3)), 29)

    def test_roi_recenters_on_nearby_hot_pan(self):
        frame = [20.0] * 768
        for index in roi_indices((18, 12), 3):
            frame[index] = 100.0
        indices, center = centered_roi_indices(frame, (16, 12), 3)
        self.assertEqual(center, (18, 12))
        self.assertEqual(len(indices), 29)

    def test_slope_is_reported_per_minute(self):
        samples = deque([(0, 20), (30, 25), (60, 30)])
        self.assertAlmostEqual(slope_per_minute(samples), 10)


if __name__ == "__main__":
    unittest.main()
