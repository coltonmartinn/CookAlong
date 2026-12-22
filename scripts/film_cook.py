#!/usr/bin/env python3
"""Film a real water flow and log the UI's actual ETA without cloud requests.

Explicitly starts/stops its own backend cooking run. Refuses an existing run.
Ctrl-C or SIGTERM stops recording cleanly. It never controls stove hardware.
"""
from __future__ import annotations

import argparse
import json
import signal
import time
from pathlib import Path
from urllib.request import Request, urlopen

from capture_showcase import Browser, ROOT


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base-url", default="http://127.0.0.1:8095")
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--duration", type=float, default=1200)
    parser.add_argument("--interval", type=float, default=1)
    parser.add_argument("--view", choices=["camera", "split", "overlay"], default="overlay")
    args = parser.parse_args()
    if args.duration <= 0 or args.interval <= 0:
        parser.error("Duration and interval must be positive")
    base = args.base_url.rstrip("/")

    def status():
        with urlopen(base + "/api/runs/status", timeout=8) as response:
            return json.load(response)

    if status().get("active"):
        raise RuntimeError("A cooking run is already active. Finish it before filming; it will not be modified.")
    args.output.mkdir(parents=True, exist_ok=False)
    stopped = False

    def stop(*_):
        nonlocal stopped
        stopped = True

    signal.signal(signal.SIGINT, stop)
    signal.signal(signal.SIGTERM, stop)
    metadata = {"source": "Actual CookAlong UI and sensor endpoints", "view": args.view,
                "http_transport": "Local UI files with a Python localhost bridge; recording endpoints explicitly enabled",
                "requested_duration_seconds": args.duration, "interval_seconds": args.interval,
                "started_at_unix": time.time(), "note": "ETA values are the app's actual displayed estimates, not independent measurements."}
    run_id = None
    count = 0
    start = time.monotonic()
    try:
        with Browser(1440, 1050) as browser:
            browser.enable_file_bridge(base, recording=True)
            browser.navigate((ROOT / "web/index.html").as_uri())
            browser.evaluate("document.querySelector('[data-start-cook=water]').click()")
            browser.evaluate(f"document.querySelector('[data-view={args.view}]').click()")
            browser.wait(2)
            # Recheck after browser initialization, before claiming a new session.
            if status().get("active"):
                raise RuntimeError("Another client started a run during setup; filming aborted.")
            browser.evaluate("startRun()")
            current = status()
            run_id = current.get("run_id") if current.get("active") else None
            if not run_id:
                raise RuntimeError("The UI could not start its cooking run")
            metadata["run_id"] = run_id
            with urlopen(base + "/api/thermal-calibration", timeout=8) as response:
                (args.output / "calibration.json").write_bytes(response.read())
            start = time.monotonic()
            metadata["recording_started_at_unix"] = time.time()
            (args.output / "capture.json").write_text(json.dumps(metadata, indent=2) + "\n")
            print(f"RECORDING {run_id} -> {args.output}", flush=True)
            screenshot_failures = 0
            consecutive_screenshot_failures = 0
            try:
                while not stopped and time.monotonic() - start < args.duration:
                    state = browser.evaluate("({context:chefContext(),stage_source:stageSource,automatic_stage_changes:automaticStageChanges,manual_stage_corrections:manualStageCorrections})")
                    sample = {"sequence": count, "elapsed_seconds": time.monotonic() - start,
                              "captured_at_unix": time.time(), **state}
                    if consecutive_screenshot_failures < 3:
                        try:
                            browser.screenshot(args.output / f"screen-{count:06d}.png")
                            consecutive_screenshot_failures = 0
                        except TimeoutError:
                            screenshot_failures += 1
                            consecutive_screenshot_failures += 1
                            sample["screenshot_error"] = "Chromium screenshot timed out; actual UI context retained"
                    else:
                        sample["screenshot_error"] = "Screenshots disabled after repeated timeouts; actual UI context retained"
                    with (args.output / "ui.jsonl").open("a") as stream:
                        stream.write(json.dumps(sample, separators=(",", ":")) + "\n")
                    count += 1
                    if count == 1 or count % 30 == 0:
                        print(json.dumps(sample), flush=True)
                    browser.wait(max(0, start + count * args.interval - time.monotonic()))
            finally:
                metadata["screenshot_timeouts"] = screenshot_failures
                if status().get("run_id") == run_id:
                    browser.evaluate("stopRun()")
    finally:
        # Only this script's run may be stopped, including after a browser failure.
        if run_id and status().get("run_id") == run_id:
            with urlopen(Request(base + "/api/runs/stop", method="POST"), timeout=8) as response:
                metadata["stop_result"] = json.load(response)
        metadata.update(frame_count=count, elapsed_seconds=time.monotonic() - start,
                        stopped_at_unix=time.time())
        (args.output / "capture.json").write_text(json.dumps(metadata, indent=2) + "\n")
        print(f"SAVED {count} UI frames", flush=True)


if __name__ == "__main__":
    main()
