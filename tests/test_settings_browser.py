import json
import unittest
from pathlib import Path

from tests.browser_support import run_browser_assertion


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
        markup = (WEB / "index.html").read_text()
        markup = markup.replace("</body>", f"<script>{browser_test_script()}</script></body>")
        markup = run_browser_assertion(markup, "data-settings-test", "#settings")
        self.assertIn('data-settings-test="pass"', markup)



if __name__ == "__main__":
    unittest.main()
