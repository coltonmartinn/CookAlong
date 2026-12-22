import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path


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
        chromium = shutil.which("chromium") or shutil.which("chromium-browser")
        if not chromium:
            self.skipTest("Chromium is not installed")

        markup = (WEB / "index.html").read_text()
        markup = markup.replace("</body>", f"<script>{CALIBRATION_TEST_SCRIPT}</script></body>")
        test_page = None
        try:
            with tempfile.NamedTemporaryFile(
                mode="w", suffix=".html", prefix=".calibration-browser-test-", dir=WEB, delete=False,
            ) as page:
                page.write(markup)
                test_page = Path(page.name)
            with tempfile.TemporaryDirectory(prefix="cookalong-calibration-chromium-") as profile:
                result = subprocess.run(
                    [
                        chromium, "--headless=new", "--no-sandbox", "--disable-gpu",
                        "--disable-dev-shm-usage", "--disable-breakpad",
                        "--allow-file-access-from-files", f"--user-data-dir={profile}",
                        "--virtual-time-budget=3000", "--dump-dom", test_page.as_uri(),
                    ],
                    capture_output=True, text=True, timeout=30, check=False,
                )
        finally:
            if test_page:
                test_page.unlink(missing_ok=True)

        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn('data-calibration-test="pass"', result.stdout, result.stderr)


if __name__ == "__main__":
    unittest.main()
