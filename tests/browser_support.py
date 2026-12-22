"""Run real browser assertions with explicit completion and process cleanup."""
from __future__ import annotations

import json
import shutil
import tempfile
import time
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web"


def run_browser_assertion(markup: str, attribute: str, fragment: str = "") -> str:
    if not (shutil.which("chromium") or shutil.which("chromium-browser")):
        raise unittest.SkipTest("Chromium is not installed")
    from scripts.capture_showcase import Browser

    page = None
    try:
        with tempfile.NamedTemporaryFile(mode="w", suffix=".html", prefix=".browser-assertion-", dir=WEB, delete=False) as stream:
            stream.write(markup)
            page = Path(stream.name)
        with Browser(800, 600) as browser:
            browser.call("Network.enable")
            browser.call("Network.setBlockedURLs", {"urls": ["http://*", "https://*"]})
            browser.call("Page.addScriptToEvaluateOnNewDocument", {"source": """
                window.cookalongAssertionErrors = [];
                addEventListener('error', event => cookalongAssertionErrors.push(event.message));
            """})
            browser.call("Page.navigate", {"url": page.as_uri() + fragment})
            deadline = time.monotonic() + 10
            while time.monotonic() < deadline:
                try:
                    state = browser.evaluate("({complete:document.documentElement?.getAttribute(" + json.dumps(attribute) + "),errors:window.cookalongAssertionErrors||[]})")
                except RuntimeError as error:
                    # Settings intentionally reloads the page to verify persistence.
                    if any(message in str(error) for message in ("context was destroyed", "Cannot find context", "navigated")):
                        continue
                    raise
                if state and state.get("errors"):
                    raise AssertionError("Browser assertion failed: " + "; ".join(state["errors"]))
                if state and state.get("complete") == "pass":
                    return browser.evaluate("document.documentElement.outerHTML")
                time.sleep(.05)
            raise AssertionError(f"Browser did not report {attribute}=pass within 10 seconds")
    finally:
        if page:
            page.unlink(missing_ok=True)
