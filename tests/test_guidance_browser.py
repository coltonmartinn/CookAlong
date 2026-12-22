import unittest
from pathlib import Path

from tests.browser_support import run_browser_assertion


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
        markup = (WEB / "index.html").read_text()
        markup = markup.replace("</body>", f"<script>{GUIDANCE_TEST_SCRIPT}</script></body>")
        markup = run_browser_assertion(markup, "data-guidance-test", "#live")
        self.assertIn('data-guidance-test="pass"', markup)



if __name__ == "__main__":
    unittest.main()
