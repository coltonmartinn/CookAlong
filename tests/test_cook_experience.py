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
        cls.theme_init = (ROOT / "web" / "theme-init.js").read_text()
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

    def test_kitchen_views_are_available_without_starting_a_cook(self) -> None:
        self.assertIn("viewerPage", self.parser.pages)
        self.assertRegex(self.markup, r'data-page="viewerPage"[^>]*>Kitchen view</button>')
        for view in ("camera", "thermal", "overlay"):
            self.assertIn(f'data-view="{view}"', self.markup)
        self.assertIn("if (location.hash === '#kitchen') return 'viewerPage';", self.script)
        self.assertIn("standaloneViewerMount').append(visualColumn)", self.script)
        self.assertIn("BODY_HEAT_SCALE_MIN_F = 65", self.script)
        self.assertIn("BODY_HEAT_SCALE_MAX_F = 120", self.script)
        self.assertIn("currentPage === 'viewerPage'", self.script)

    def test_mount_calibration_workspace_has_the_complete_remount_flow(self) -> None:
        for control in (
            "calibrationChooser", "calibrationWorkspace", "backToCalibrationChooser",
            "mountProgress", "showFrameGuide", "showCenterGuide", "cameraZoom",
            "calibrationProfile", "calibrateThermal", "calibrationSampleStatus",
            "calibrationQuality", "mountNotes", "mountMoved", "resetCalibrationDialog",
        ):
            self.assertIn(control, self.parser.ids)
        for check in ("secure", "clean", "frame", "clearance"):
            self.assertIn(f'data-mount-check="{check}"', self.markup)
        for behavior in (
            "showCalibrationChooser", "openCalibrationWorkspace", "initializeMountWorkspace", "renderCalibrationSampleStatus",
            "calibrationQualityFor", "/api/thermal-calibration/invalidate",
        ):
            self.assertIn(behavior, self.script)
        self.assertIn(".framing-guide", self.styles)
        self.assertRegex(self.markup, r'data-page="studioPage"[^>]*>Calibrate</button>')
        self.assertIn('data-calibration-workspace="mount"', self.markup)
        self.assertIn('data-calibration-workspace="cameras"', self.markup)
        self.assertIn("Mount moved · clear old alignment", self.markup)

    def test_cooking_stages_can_be_marked_in_cook_mode(self) -> None:
        self.assertIn("cookStageButtons", self.parser.ids)
        for stage in ("still-water", "pan-ready", "egg-added", "pasta-added"):
            self.assertIn(stage, self.script)
        self.assertIn("markCookStage", self.script)

    def test_hands_busy_features_are_wired(self) -> None:
        for feature in ("wakeLock", "navigator.vibrate"):
            self.assertIn(feature, self.script)
        for control in ("guidancePrevious", "guidanceNext", "cookPrimaryAction", "handsBusyToggle"):
            self.assertIn(control, self.parser.ids)
        for removed in ("guidanceRepeat", "voiceControl", "compactViewToggle"):
            self.assertNotIn(removed, self.parser.ids)
        for removed in ("compactCook",):
            self.assertNotIn(removed, self.script)
        for voice_feature in ("speechSynthesis", "SpeechRecognition", "/api/chef/ask"):
            self.assertIn(voice_feature, self.script)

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

    def test_saved_run_requires_an_explicit_resume(self) -> None:
        for control in ("savedRunCard", "resumeSavedRun", "endSavedRun", "endSavedRunDialog", "connectionBanner"):
            self.assertIn(control, self.parser.ids)
        self.assertIn("/api/runs/pause", self.script)
        self.assertIn("function resumeSavedRun", self.script)
        self.assertIn("Resume whenever you’re ready", self.markup)

    def test_recipe_and_activity_polish_is_available(self) -> None:
        for control in ("cancelRecipeEdit", "deleteRecipeDialog", "completionCookAgain", "skipCookFeedback"):
            self.assertIn(control, self.parser.ids)
        for behavior in ("saveRecipeDraft", "editRecipe", "duplicateRecipe", "data-cook-again-mode"):
            self.assertIn(behavior, self.script)
        self.assertIn('value="unsure"', self.markup)
        self.assertIn(".developer-mode .developer-only", self.styles)

    def test_alpha_users_can_delete_cooks_and_attach_issue_reports(self) -> None:
        for control in ("deleteRunDialog", "confirmDeleteRun", "completionReportProblem"):
            self.assertIn(control, self.parser.ids)
        self.assertIn("data-delete-run", self.script)
        self.assertIn("pendingProblemContext", self.script)
        self.assertIn("cannot be recovered", self.script)

    def test_alpha_feedback_recovery_and_support_are_present(self) -> None:
        for control in (
            "cookFeedbackForm", "problemDialog", "alphaKitchenCheck", "alphaUpdateCheck",
            "alphaReload", "alphaReportProblem", "cookViewToggle", "stageCorrection",
            "cookFeedbackQuestion", "cookFeedbackDetail",
        ):
            self.assertIn(control, self.parser.ids)
        for behavior in (
            "cookalong-active-session-v1", "restoreActiveRun", "postFeedback",
            "clientDiagnostics", "refreshAlphaSupport",
        ):
            self.assertIn(behavior, self.script)
        self.assertIn("never kitchen images", self.markup.lower())
        self.assertIn('name="cue_timing"', self.markup)
        self.assertIn("currentRecipeFeedbackContext", self.script)
        self.assertIn("manual_stage_corrections", self.script)

    def test_healthy_preflight_is_compact_and_camera_views_are_available(self) -> None:
        self.assertIn("preflightCard.classList.toggle('ready'", self.script)
        self.assertIn(".preflight-card.ready ul{display:none}", self.styles)
        self.assertIn(".cook-mode:not(.show-cook-view) #liveVisualSlot{display:none}", self.styles)
        self.assertIn("let cookViewVisible = true", self.script)
        self.assertNotIn(".cook-mode:not(.developer-mode) .view-tabs", self.styles)

    def test_trust_and_optional_cues_are_user_visible(self) -> None:
        for control in ("trustCard", "trustAction", "soundCuesSetting", "vibrationCuesSetting"):
            self.assertIn(control, self.parser.ids)
        self.assertIn("updateTrustState", self.script)
        self.assertNotIn("spokenCues", self.script)

    def test_button_activation_has_visible_feedback(self) -> None:
        self.assertIn("button-confirmed", self.styles)
        self.assertIn("@keyframes button-confirm", self.styles)
        self.assertIn("prefers-reduced-motion:reduce", self.styles)
        self.assertIn("button.classList.add('button-confirmed')", self.script)

    def test_desktop_tab_changes_have_reduced_motion_safe_transitions(self) -> None:
        self.assertIn("page-entering", self.script)
        self.assertIn("@keyframes desktop-page-enter", self.styles)
        self.assertIn("prefers-reduced-motion:no-preference", self.styles)

    def test_completed_cooking_steps_have_checkmarks_and_motion_feedback(self) -> None:
        self.assertIn("cookStepChecks", self.parser.ids)
        self.assertIn("complete-guidance", self.script)
        self.assertIn("completing-guidance", self.script)
        self.assertIn("✓ STEP ${guidanceIndex + 1} COMPLETE", self.script)
        self.assertIn(".instruction-step.complete", self.styles)
        self.assertIn('cx="10" cy="10"', self.script)
        self.assertIn("function guidanceNumberPath", self.script)
        self.assertIn("@keyframes guidance-complete", self.styles)
        self.assertIn("prefers-reduced-motion: reduce", self.script)

    def test_notifications_hands_busy_view_and_stage_explanations_are_present(self) -> None:
        for control in ("toastRegion", "handsBusyToggle", "stageExplanation"):
            self.assertIn(control, self.parser.ids)
        self.assertIn("function showToast", self.script)
        self.assertIn(".hands-busy #liveVisualSlot", self.styles)
        self.assertNotIn("compact-cook", self.styles)
        self.assertIn("showAutomaticStage", self.script)
        self.assertIn("@keyframes stage-detected", self.styles)

    def test_primary_mobile_targets_remain_touch_sized(self) -> None:
        mobile_rule = re.search(r"@media\(max-width:800px\)\{(.+)\}\s*@media", self.styles)
        self.assertIsNotNone(mobile_rule)
        self.assertIn("min-height:44px", mobile_rule.group(1))

    def test_every_destination_has_its_own_navigation_button(self) -> None:
        nav = re.search(r'<nav class="page-tabs".+?</nav>', self.markup, re.DOTALL)
        self.assertIsNotNone(nav)
        self.assertNotIn('id="navMore"', nav.group())
        for page in ("homePage", "recipesPage", "historyPage", "studioPage", "socialPage", "settingsPage"):
            self.assertRegex(nav.group(), rf'<button[^>]+data-page="{page}"')

    def test_failed_preflight_has_a_direct_recovery_action(self) -> None:
        self.assertIn("preflightFix", self.parser.ids)
        self.assertIn("preflightFix.hidden = preflightReady", self.script)
        self.assertIn("showPage('studioPage')", self.script)

    def test_mobile_shell_accounts_for_safe_areas(self) -> None:
        self.assertIn("env(safe-area-inset-bottom)", self.styles)
        self.assertIn(".cook-mode .topbar{display:none}", self.styles)

    def test_live_cook_controls_have_clear_visual_hierarchy(self) -> None:
        action_bar = re.search(r'<div class="cook-action-bar">(.+?)</div>\s*</main>', self.markup, re.DOTALL)
        self.assertIsNotNone(action_bar)
        self.assertNotIn('id="cookStepCounter"', action_bar.group())
        self.assertIn('id="cookStageSummary"', action_bar.group())
        self.assertRegex(
            self.markup,
            r'<div class="cooking-instructions-shell">\s*'
            r'<div class="instruction-progress">\s*'
            r'<small id="cookStepCounter"',
        )
        self.assertIn(".instruction-progress{position:absolute", self.styles)
        self.assertIn("top:12px;right:16px", self.styles)
        self.assertNotIn('id="cookActionSummary"', action_bar.group())
        self.assertIn("CONFIRM WHAT YOU SEE", self.markup)
        self.assertIn("border:2px solid #789183", self.styles)
        self.assertIn(".cook-stage-buttons button.active{color:white", self.styles)

    def test_every_food_flow_has_stages_and_an_unknown_fallback(self) -> None:
        for flow in ("water", "pan", "eggs", "pasta"):
            self.assertRegex(self.script, rf"{flow}: \[\[")
        self.assertIn("let label = 'unknown'", self.script)
        self.assertIn("cookStageSummary.textContent", self.script)
        self.assertIn(": 'Unknown'", self.script)
        self.assertIn("stageSource !== 'automatic' || stageSignalReliable", self.script)

    def test_temperature_badge_does_not_compete_with_live_red(self) -> None:
        hottest_badge = re.search(r"\.hottest-marker>span\{([^}]+)\}", self.styles)
        self.assertIsNotNone(hottest_badge)
        self.assertIn("background:#13231fe8", hottest_badge.group(1))
        self.assertNotIn("background:#a72f28", hottest_badge.group(1))

    def test_optional_dark_mode_is_persisted_and_applied(self) -> None:
        self.assertIn('data-color-theme="system"', self.markup)
        self.assertIn('data-color-theme="light"', self.markup)
        self.assertIn('data-color-theme="dark"', self.markup)
        self.assertIn("colorTheme: 'light'", self.script)
        self.assertIn("classList.toggle('dark-mode'", self.script)
        self.assertIn("preferences.colorTheme = button.dataset.colorTheme", self.script)
        self.assertIn("querySelectorAll('button[data-color-theme]')", self.script)
        self.assertNotIn("document.documentElement.dataset.colorTheme", self.script)
        self.assertNotIn("document.documentElement.dataset.colorTheme", self.theme_init)
        self.assertIn("prefers-color-scheme: dark", self.script)
        self.assertIn("cookalong-preferences", self.theme_init)
        self.assertRegex(self.markup, r'<script src="theme-init\.js[^"]*"></script>\s*<link rel="stylesheet"')
        self.assertIn("html.dark-mode{color-scheme:dark", self.styles)

    def test_stage_summary_explains_source_confidence_and_unknown_action(self) -> None:
        for control in ("stageSummaryAction", "cookStageSource", "cookStageConfidence"):
            self.assertIn(control, self.parser.ids)
        self.assertIn("Confirmed by you", self.script)
        self.assertIn("High · stable trend", self.script)
        self.assertIn("Confirm what you see", self.script)
        self.assertIn("cookStageButtons.scrollIntoView", self.script)

    def test_hands_busy_and_high_contrast_modes_are_available(self) -> None:
        for control in ("handsBusyToggle", "highContrastSetting"):
            self.assertIn(control, self.parser.ids)
        self.assertIn('data-cooking-display="full"', self.markup)
        self.assertIn('data-cooking-display="hands-busy"', self.markup)
        self.assertIn("handsBusy: false", self.script)
        self.assertIn("highContrast: false", self.script)
        self.assertIn("classList.toggle('hands-busy'", self.script)
        self.assertIn("classList.toggle('high-contrast'", self.script)
        self.assertIn(".hands-busy #liveVisualSlot", self.styles)
        self.assertIn("html.high-contrast", self.styles)
        self.assertIn("@media(prefers-contrast:more)", self.styles)

    def test_finish_action_moves_to_mobile_overflow(self) -> None:
        self.assertIn('class="cook-more-actions"', self.markup)
        self.assertIn('id="finishCook"', self.markup)
        self.assertIn(".cook-more-actions:not([open])>#finishCook{display:none}", self.styles)
        self.assertIn(".cook-more-actions[open]>#finishCook{position:absolute", self.styles)

    def test_settings_feedback_reset_confirmation_and_switches_are_present(self) -> None:
        for control in ("effectiveTheme", "resetSettingsDialog", "cancelResetSettings", "confirmResetSettings"):
            self.assertIn(control, self.parser.ids)
        self.assertIn('class="settings-switch"', self.markup)
        self.assertIn("saved.className = 'setting-saved'", self.script)
        self.assertIn("resetSettingsDialog.showModal()", self.script)
        self.assertIn("Currently using", self.script)

    def test_cook_toasts_clear_actions_and_flow_label_is_not_redundant(self) -> None:
        self.assertIn("<span>Change flow</span>", self.markup)
        self.assertIn(".cook-mode .toast-region{bottom:100px}", self.styles)
        self.assertIn("bottom:calc(156px + env(safe-area-inset-bottom))", self.styles)


if __name__ == "__main__":
    unittest.main()
