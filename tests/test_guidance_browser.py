import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web"


GUIDANCE_TEST_SCRIPT = """
setTimeout(() => {
  const next = document.getElementById('guidanceNext');
  next.click();
  if (!document.querySelector('.completing-guidance')) {
    throw new Error('Current instruction did not enter its completion transition');
  }
  setTimeout(() => {
    const completed = document.querySelectorAll('.instruction-step.complete');
    const active = document.querySelector('.instruction-step.active');
    const instruction = document.querySelector('.cooking-instructions:not([hidden]) li.active-guidance b');
    if (completed.length !== 1) throw new Error('Completed step did not become a checkmark');
    if (active?.dataset.step !== '2') throw new Error('Progress did not advance to step 2');
    if (instruction?.textContent !== 'Heat continuously') throw new Error('Next instruction is not active');
    document.documentElement.dataset.guidanceTest = 'pass';
  }, 500);
}, 100);
"""


class GuidanceBrowserTests(unittest.TestCase):
    def test_next_step_animates_and_adds_a_completed_checkmark(self) -> None:
        chromium = shutil.which("chromium") or shutil.which("chromium-browser")
        if not chromium:
            self.skipTest("Chromium is not installed")

        markup = (WEB / "index.html").read_text()
        markup = markup.replace("</body>", f"<script>{GUIDANCE_TEST_SCRIPT}</script></body>")
        test_page = None
        try:
            with tempfile.NamedTemporaryFile(
                mode="w",
                suffix=".html",
                prefix=".guidance-browser-test-",
                dir=WEB,
                delete=False,
            ) as page:
                page.write(markup)
                test_page = Path(page.name)
            with tempfile.TemporaryDirectory(prefix="cookalong-guidance-chromium-") as profile:
                result = subprocess.run(
                    [
                        chromium,
                        "--headless=new",
                        "--no-sandbox",
                        "--disable-gpu",
                        "--disable-dev-shm-usage",
                        "--disable-breakpad",
                        "--allow-file-access-from-files",
                        f"--user-data-dir={profile}",
                        "--virtual-time-budget=5000",
                        "--dump-dom",
                        f"{test_page.as_uri()}#live",
                    ],
                    capture_output=True,
                    text=True,
                    timeout=30,
                    check=False,
                )
        finally:
            if test_page:
                test_page.unlink(missing_ok=True)

        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn('data-guidance-test="pass"', result.stdout, result.stderr)


if __name__ == "__main__":
    unittest.main()
