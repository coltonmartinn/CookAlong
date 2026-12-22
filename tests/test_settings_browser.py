import json
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web"

SWITCH_PREFERENCES = {
    "highContrastSetting": "highContrast",
    "soundCuesSetting": "soundCues",
    "vibrationCuesSetting": "vibrationCues",
    "developerModeSetting": "developerMode",
    "showDiagnosticsSetting": "showDiagnostics",
    "showHottestPixelSetting": "showHottestPixel",
    "showMedianRoiSetting": "showMedianRoi",
    "inspectThermalPixelSetting": "inspectThermalPixel",
}


def browser_test_script() -> str:
    mapping = json.dumps(SWITCH_PREFERENCES)
    return f"""
const switchPreferences = {mapping};
setTimeout(() => {{
  const expectedKey = 'cookalong-settings-browser-expected';
  if (sessionStorage.getItem('cookalong-settings-browser-phase') !== 'verify') {{
    const expected = {{}};
    for (const [id, preference] of Object.entries(switchPreferences)) {{
      const input = document.getElementById(id);
      input.click();
      expected[id] = input.checked;
      const saved = JSON.parse(localStorage.getItem('cookalong-preferences'));
      if (saved[preference] !== input.checked) throw new Error(`${{id}} did not save`);
    }}
    sessionStorage.setItem(expectedKey, JSON.stringify(expected));
    sessionStorage.setItem('cookalong-settings-browser-phase', 'verify');
    location.reload();
    return;
  }}
  const expected = JSON.parse(sessionStorage.getItem(expectedKey));
  const saved = JSON.parse(localStorage.getItem('cookalong-preferences'));
  for (const [id, preference] of Object.entries(switchPreferences)) {{
    if (document.getElementById(id).checked !== expected[id]) throw new Error(`${{id}} did not restore`);
    if (saved[preference] !== expected[id]) throw new Error(`${{preference}} did not persist`);
  }}
  document.documentElement.dataset.settingsTest = 'pass';
}}, 100);
"""


class SettingsBrowserTests(unittest.TestCase):
    def test_every_settings_switch_clicks_and_persists_after_reload(self) -> None:
        chromium = shutil.which("chromium") or shutil.which("chromium-browser")
        if not chromium:
            self.skipTest("Chromium is not installed")

        markup = (WEB / "index.html").read_text()
        markup = markup.replace("</body>", f"<script>{browser_test_script()}</script></body>")
        test_page = None
        try:
            with tempfile.NamedTemporaryFile(
                mode="w",
                suffix=".html",
                prefix=".settings-browser-test-",
                dir=WEB,
                delete=False,
            ) as page:
                page.write(markup)
                test_page = Path(page.name)
            with tempfile.TemporaryDirectory(prefix="cookalong-chromium-") as profile:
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
                        f"{test_page.as_uri()}#settings",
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
        self.assertIn('data-settings-test="pass"', result.stdout, result.stderr)


if __name__ == "__main__":
    unittest.main()
