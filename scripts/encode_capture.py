#!/usr/bin/env python3
"""Encode recorded UI or RGB frames using their actual capture intervals.

This reconstructs a recording from saved images, without motion interpolation.
Use the captioned renderer to disclose capture cadence and playback speed.
"""
from __future__ import annotations

import argparse
import json
import math
import subprocess
import tempfile
from pathlib import Path


def encode(capture: Path, output: Path, kind: str, start: float, end: float | None, force: bool, speed: float = 1):
    capture = capture.resolve()
    manifest = capture / (("ui.jsonl" if (capture / "ui.jsonl").exists() else "samples.jsonl") if kind == "ui" else "frames.jsonl")
    rows = [json.loads(line) for line in manifest.read_text().splitlines() if line.strip()]
    frames = []
    for row in rows:
        elapsed = float(row["elapsed_seconds"])
        if elapsed < start or (end is not None and elapsed > end):
            continue
        relative = f"screen-{int(row['sequence']):06d}.png" if kind == "ui" else row.get("rgb")
        if not relative:
            continue
        path = (capture / relative).resolve()
        if not path.is_relative_to(capture):
            raise ValueError("A frame path leaves the capture directory")
        if not path.is_file():
            if kind == "ui" and row.get("screenshot_error"):
                continue
            raise ValueError(f"Missing recorded frame: {path.name}")
        if frames and elapsed <= frames[-1][0]:
            raise ValueError("Capture timestamps must increase")
        frames.append((elapsed, path))
    if len(frames) < 2:
        raise ValueError("At least two recorded frames are required")
    if output.exists() and not force:
        raise FileExistsError("Output exists; use --force to replace")
    output.parent.mkdir(parents=True, exist_ok=True)
    last_interval = frames[-1][0] - frames[-2][0]
    with tempfile.TemporaryDirectory(prefix="cookalong-frames-", dir=output.parent) as temporary:
        work = Path(temporary)
        lines = ["ffconcat version 1.0"]
        for index, (elapsed, path) in enumerate(frames):
            escaped = str(path).replace("'", "'\\''")
            interval = frames[index+1][0] - elapsed if index+1 < len(frames) else last_interval
            lines += [f"file '{escaped}'", f"duration {interval:.9f}"]
        escaped = str(frames[-1][1]).replace("'", "'\\''")
        lines += [f"file '{escaped}'"]
        concat = work / "frames.ffconcat"
        concat.write_text("\n".join(lines) + "\n")
        target = work / "encoded.mp4"
        subprocess.run([
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0",
            "-i", str(concat), "-an", "-vf", f"setpts=(PTS-STARTPTS)/{speed},scale=1280:960:force_original_aspect_ratio=decrease:force_divisible_by=2,fps=24",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-threads", "2",
            "-map_metadata", "-1", "-movflags", "+faststart", str(target),
        ], check=True)
        target.replace(output)
    report = {"kind": kind, "frames": len(frames), "capture_start_seconds": frames[0][0],
              "capture_end_seconds": frames[-1][0], "final_frame_hold_seconds": last_interval,
              "playback_speed": speed,
              "note": "Actual inter-frame intervals scaled by the stated playback speed; frames repeated at 24fps without synthesized motion."}
    output.with_suffix(".json").write_text(json.dumps(report, indent=2) + "\n")
    print(json.dumps(report))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("capture", type=Path)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--kind", choices=["ui", "rgb"], default="ui")
    parser.add_argument("--start", type=float, default=0)
    parser.add_argument("--end", type=float)
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--speed", type=float, default=1)
    args = parser.parse_args()
    if not math.isfinite(args.start) or args.start < 0 or (args.end is not None and (not math.isfinite(args.end) or args.end <= args.start)):
        parser.error("Use finite start >= 0 and end > start")
    if not math.isfinite(args.speed) or args.speed <= 0:
        parser.error("Playback speed must be finite and positive")
    encode(args.capture, args.output, args.kind, args.start, args.end, args.force, args.speed)
