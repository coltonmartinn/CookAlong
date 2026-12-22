#!/usr/bin/env python3
"""Record real RGB/thermal evidence without changing the app's cooking session.

Raw household imagery defaults to the ignored media/source directory. Each
sample preserves endpoint timestamps: the cameras are not hardware synchronized.
"""
from __future__ import annotations

import argparse
import json
import signal
import time
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import urlopen


def record(base: str, output: Path, duration: float, interval: float):
    output.mkdir(parents=True, exist_ok=False)
    (output / "rgb").mkdir()
    (output / "thermal").mkdir()
    stopped = False

    def stop(*_):
        nonlocal stopped
        stopped = True

    signal.signal(signal.SIGTERM, stop)
    signal.signal(signal.SIGINT, stop)

    def get(path):
        started = time.monotonic()
        with urlopen(base.rstrip("/") + path, timeout=10) as response:
            content = response.read()
        return content, time.monotonic() - started

    manifest = {"source": "Real CookAlong HTTP endpoints; no simulated data",
                "started_at": datetime.now(timezone.utc).isoformat(),
                "requested_duration_seconds": duration, "requested_interval_seconds": interval,
                "note": "RGB fetch, RGB status, and thermal fetch are sequential, not simultaneous. Labels are operator annotations."}
    (output / "recording.json").write_text(json.dumps(manifest, indent=2) + "\n")
    start = time.monotonic()
    count = 0
    print(f"RECORDING {output}", flush=True)
    try:
        while not stopped and time.monotonic() - start < duration:
            index = count + 1
            event = {"sequence": index, "elapsed_seconds": time.monotonic() - start,
                     "server_received_at_unix": time.time(), "label": "unannotated"}
            try:
                rgb, rgb_latency = get("/api/live/rgb")
                rgb_state, _ = get("/api/live/status")
                thermal_bytes, thermal_latency = get("/api/thermal")
                thermal = json.loads(thermal_bytes)
                status = json.loads(rgb_state)
                if not rgb.startswith(b"\xff\xd8") or len(thermal.get("frame", [])) != 768:
                    raise ValueError("Incomplete RGB JPEG or thermal frame")
                rgb_path = f"rgb/{index:06d}.jpg"
                thermal_path = f"thermal/{index:06d}.json"
                (output / rgb_path).write_bytes(rgb)
                (output / thermal_path).write_text(json.dumps({
                    "width": 32, "height": 24, "captured_at_unix": thermal.get("captured_at_unix"),
                    "temperatures_c": thermal["frame"],
                }, separators=(",", ":")) + "\n")
                event.update(rgb=rgb_path, thermal=thermal_path, rgb_status=status,
                             thermal_healthy=thermal.get("healthy"), thermal_age_seconds=thermal.get("last_frame_age_seconds"),
                             thermal_captured_at_unix=thermal.get("captured_at_unix"),
                             minimum_c=thermal.get("minimum_c"), maximum_c=thermal.get("maximum_c"),
                             thermal_refresh_hz=thermal.get("refresh_hz"), rgb_http_seconds=rgb_latency,
                             thermal_http_seconds=thermal_latency)
            except Exception as error:
                event["error"] = str(error)
            with (output / "frames.jsonl").open("a") as stream:
                stream.write(json.dumps(event, separators=(",", ":")) + "\n")
            count += 1
            if count == 1 or count % 30 == 0:
                print(json.dumps({k: v for k, v in event.items() if k in
                                 ("sequence", "elapsed_seconds", "minimum_c", "maximum_c", "thermal_healthy", "error")}), flush=True)
            time.sleep(max(0, min(interval, start + count * interval - time.monotonic())))
    finally:
        manifest.update(frame_count=count, elapsed_seconds=time.monotonic() - start,
                        stopped_at=datetime.now(timezone.utc).isoformat())
        (output / "recording.json").write_text(json.dumps(manifest, indent=2) + "\n")
        print(f"SAVED {count} samples to {output}", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base-url", default="http://127.0.0.1:8095")
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--duration", type=float, default=1200)
    parser.add_argument("--interval", type=float, default=1)
    args = parser.parse_args()
    if args.duration <= 0 or args.interval <= 0:
        parser.error("Duration and interval must be positive")
    record(args.base_url, args.output, args.duration, args.interval)
