import unittest

from analyze_run import centered_roi_indices, percentile, roi_indices, slope_per_minute
from collections import deque


class AnalyzeRunTests(unittest.TestCase):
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
