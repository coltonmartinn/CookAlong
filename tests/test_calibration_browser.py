import unittest
from pathlib import Path

from tests.browser_support import run_browser_assertion


ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web"


CALIBRATION_TEST_SCRIPT = """
setTimeout(() => {
  showPage('studioPage');
  if (calibrationChooser.hidden || !calibrationWorkspace.hidden) throw new Error('Calibrate did not open the choice screen');
  document.querySelector('[data-calibration-workspace="mount"]').click();
  if (calibrationWorkspace.hidden || mountReadiness.hidden) throw new Error('Mount calibration workspace did not open');
  if (document.querySelector('#studioPage').dataset.calibrationMode !== 'mount') throw new Error('Mount workspace mode was not set');
  if (getComputedStyle(document.querySelector('.camera-only')).display !== 'none') throw new Error('Camera-only controls are visible in mount setup');
  document.getElementById('backToCalibrationChooser').click();
  if (calibrationChooser.hidden || !calibrationWorkspace.hidden) throw new Error('Back did not restore calibration choices');
  document.querySelector('[data-calibration-workspace="cameras"]').click();
  if (calibrationWorkspace.hidden || !mountReadiness.hidden) throw new Error('Camera calibration workspace did not open');
  if (getComputedStyle(document.querySelector('.mount-only')).display !== 'none') throw new Error('Mount-only controls are visible in camera alignment');

  calibrationSession = {
    profile: 'cooktop', targets: BURNERS, index: -1, points: [], baseline: null,
    rgb: null, verifying: false, sampleFrames: [],
  };
  calibrationPanel.hidden = false;
  latestThermalData = { frame: Array(768).fill(21) };
  calibrationSession.sampleFrames = Array.from({ length: 5 }, (_, index) => ({
    captured_at_unix: index + 1,
    frame: Array(768).fill(21 + index / 10),
  }));
  renderCalibrationSampleStatus(5);
  const action = document.getElementById('calibrationAction');
  action.click();
  const warning = document.getElementById('calibrationCaptureMessage');
  const progress = document.querySelector('#calibrationSampleStatus b');
  if (action.disabled) throw new Error('Capture button is natively disabled while collecting');
  if (warning.hidden || !warning.textContent.includes('5/8')) throw new Error('Early capture did not show sample warning');
  if (!progress.textContent.includes('5/8')) throw new Error('Live sample progress is not visible');
  if (calibrationSession.index !== -1) throw new Error('Early capture advanced calibration');

  calibrationSession.sampleFrames = Array.from({ length: 8 }, (_, index) => ({
    captured_at_unix: index + 1,
    frame: Array(768).fill(21 + index / 10),
  }));
  renderCalibrationSampleStatus(8);
  action.click();
  setTimeout(() => {
    if (calibrationSession.index !== 0) throw new Error('Ready baseline capture did not advance');
    if (!Array.isArray(calibrationSession.baseline) || calibrationSession.baseline.length !== 768) throw new Error('Baseline was not saved');
    if (!warning.hidden) throw new Error('Sample warning remained after successful capture');
    document.documentElement.dataset.calibrationTest = 'pass';
  }, 100);
}, 100);
"""


class CalibrationBrowserTests(unittest.TestCase):
    def test_baseline_progress_warns_early_and_captures_when_ready(self) -> None:
        markup = (WEB / "index.html").read_text()
        markup = markup.replace("</body>", f"<script>{CALIBRATION_TEST_SCRIPT}</script></body>")
        markup = run_browser_assertion(markup, "data-calibration-test", "")
        self.assertIn('data-calibration-test="pass"', markup)



if __name__ == "__main__":
    unittest.main()
