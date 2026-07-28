import re
import unittest
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class InterfaceParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.ids: list[str] = []
        self.start_cooks: list[str] = []
        self.pages: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if values.get("id"):
            self.ids.append(values["id"])
        if values.get("data-start-cook"):
            self.start_cooks.append(values["data-start-cook"])
        if tag == "main" and values.get("id"):
            self.pages.append(values["id"])


class CookExperienceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.markup = (ROOT / "web" / "index.html").read_text()
        cls.script = (ROOT / "web" / "app.js").read_text()
        cls.styles = (ROOT / "web" / "styles.css").read_text()
        cls.parser = InterfaceParser()
        cls.parser.feed(cls.markup)

    def test_interface_ids_are_unique(self) -> None:
        duplicates = [name for name, count in Counter(self.parser.ids).items() if count > 1]
        self.assertEqual(duplicates, [])

    def test_cook_is_the_default_product_page(self) -> None:
        self.assertEqual(self.parser.pages[0], "homePage")
        self.assertIn("if (location.hash === '#cook' || !location.hash) return 'homePage';", self.script)
        self.assertRegex(self.markup, r'data-page="homePage"[^>]*>Cook</button>')

    def test_all_guided_flows_are_available_from_home(self) -> None:
        self.assertEqual(set(self.parser.start_cooks), {"water", "pan", "eggs", "pasta"})

    def test_cooking_stages_can_be_marked_in_cook_mode(self) -> None:
        self.assertIn("cookStageButtons", self.parser.ids)
        for stage in ("still-water", "pan-ready", "egg-added", "pasta-added"):
            self.assertIn(stage, self.script)
        self.assertIn("markCookStage", self.script)

    def test_hands_busy_features_are_wired(self) -> None:
        for feature in ("speechSynthesis", "wakeLock", "navigator.vibrate"):
            self.assertIn(feature, self.script)
        for control in ("guidancePrevious", "guidanceRepeat", "voiceControl", "guidanceNext", "cookPrimaryAction"):
            self.assertIn(control, self.parser.ids)

    def test_developer_controls_are_progressively_disclosed(self) -> None:
        self.assertIn("developerTools", self.parser.ids)
        self.assertIn("developerModeSetting", self.parser.ids)
        self.assertIn(".cook-mode:not(.developer-mode) .developer-tools", self.styles)

    def test_first_run_and_session_safeguards_are_present(self) -> None:
        for control in ("onboardingDialog", "finishDialog", "completionDialog", "pauseCook", "undoStage"):
            self.assertIn(control, self.parser.ids)
        self.assertIn("cookalong-onboarding-v1", self.script)
        self.assertIn("toggleCookingPause", self.script)
        self.assertIn("undoLastStage", self.script)

    def test_trust_and_optional_cues_are_user_visible(self) -> None:
        for control in ("trustCard", "trustAction", "spokenCuesSetting", "soundCuesSetting", "vibrationCuesSetting"):
            self.assertIn(control, self.parser.ids)
        self.assertIn("updateTrustState", self.script)
        self.assertIn("preferences.spokenCues", self.script)

    def test_button_activation_has_visible_feedback(self) -> None:
        self.assertIn("button-confirmed", self.styles)
        self.assertIn("@keyframes button-confirm", self.styles)
        self.assertIn("prefers-reduced-motion:reduce", self.styles)
        self.assertIn("button.classList.add('button-confirmed')", self.script)

    def test_notifications_compact_view_and_stage_explanations_are_present(self) -> None:
        for control in ("toastRegion", "compactViewToggle", "stageExplanation"):
            self.assertIn(control, self.parser.ids)
        self.assertIn("function showToast", self.script)
        self.assertIn("compact-cook", self.styles)
        self.assertIn("showAutomaticStage", self.script)
        self.assertIn("@keyframes stage-detected", self.styles)

    def test_primary_mobile_targets_remain_touch_sized(self) -> None:
        mobile_rule = re.search(r"@media\(max-width:800px\)\{(.+)\}\s*@media", self.styles)
        self.assertIsNotNone(mobile_rule)
        self.assertIn("min-height:44px", mobile_rule.group(1))


if __name__ == "__main__":
    unittest.main()
