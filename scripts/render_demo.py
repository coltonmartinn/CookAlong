#!/usr/bin/env python3
"""Edit real footage into a silent, captioned MP4 with a VTT and poster.

Plan: {"segments": [{"input": "media/source/clip.mp4", "start": 0,
"end": 8, "speed": 1, "caption": "A real cooking session"}]}.
Input paths are relative to the working directory. Requires ffmpeg and ffprobe.
"""
from __future__ import annotations

import argparse
import json
import math
import shutil
import subprocess
import tempfile
import textwrap
from pathlib import Path


def run(command):
    subprocess.run(command, check=True, stdout=subprocess.DEVNULL)


def timestamp(seconds):
    milliseconds = round(seconds * 1000)
    hours, milliseconds = divmod(milliseconds, 3_600_000)
    minutes, milliseconds = divmod(milliseconds, 60_000)
    seconds, milliseconds = divmod(milliseconds, 1000)
    return f"{hours:02}:{minutes:02}:{seconds:02}.{milliseconds:03}"


def render(plan_path: Path, output: Path, force=False):
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        raise RuntimeError("Install ffmpeg and ffprobe")
    plan = json.loads(plan_path.read_text())
    segments = plan.get("segments", [])
    if not segments:
        raise ValueError("Plan must contain at least one segment")
    for segment in segments:
        source = Path(segment.get("input", plan.get("input", "")))
        if not source.is_file():
            raise ValueError(f"Missing source: {source}")
        start, end, speed = (float(segment.get(key, default)) for key, default in
                             [("start", 0), ("end", 0), ("speed", 1)])
        if not all(math.isfinite(v) for v in [start, end, speed]) or start < 0 or end <= start or speed <= 0:
            raise ValueError("Use finite start >= 0, end > start, speed > 0")
        source_speed = float(segment.get("source_speed", 1))
        if not math.isfinite(source_speed) or source_speed <= 0:
            raise ValueError("source_speed must be finite and positive")
        info = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                        "-of", "default=nw=1:nk=1", str(source)], text=True)
        if end > float(info.strip()) + .1:
            raise ValueError(f"Segment ends beyond {source}'s duration")
    output.parent.mkdir(parents=True, exist_ok=True)
    products = [output, output.with_suffix(".vtt"), output.with_name(output.stem + "-poster.jpg")]
    products += [output.with_name(f"{output.stem}-still-{i+1:02}.jpg") for i in range(len(segments))]
    if not force and any(path.exists() for path in products):
        raise FileExistsError("An export exists; use --force to replace the bundle")
    with tempfile.TemporaryDirectory(prefix="cookalong-edit-", dir=output.parent) as temporary:
        work = Path(temporary)
        subtitle_lines = ["WEBVTT", "", "NOTE Captions are editorial annotations. Source audio omitted.", ""]
        elapsed = 0.0
        for index, segment in enumerate(segments):
            source = Path(segment.get("input", plan.get("input", ""))).resolve()
            start, end, speed = float(segment.get("start", 0)), float(segment["end"]), float(segment.get("speed", 1))
            duration = (end - start) / speed
            effective_speed = speed * float(segment.get("source_speed", 1))
            caption = str(segment.get("caption", "")).replace("\n", " ").strip()
            if len(caption) > 190:
                raise ValueError("Keep each segment caption below 190 characters")
            annotation = caption + (f" [Playback {effective_speed:g}x]" if effective_speed != 1 else "")
            caption_file = work / f"caption-{index}.txt"
            caption_file.write_text("\n".join(textwrap.wrap(caption, width=86)))
            label = str(segment.get("label", "RECORDED DEMO"))
            badge = label + (f" / {effective_speed:g}x speed" if effective_speed != 1 else (" / real time" if "label" not in segment else ""))
            badge_file = work / f"badge-{index}.txt"
            badge_file.write_text(badge)
            # Text is loaded from files with expansion disabled, never as filter syntax.
            vf = (
                f"setpts=(PTS-STARTPTS)/{speed},fps=24,"
                "scale=1280:640:force_original_aspect_ratio=decrease,"
                "pad=1280:720:(ow-iw)/2:0:color=0x101c17,setsar=1,"
                f"drawtext=textfile='{badge_file}':expansion=none:fontcolor=white:fontsize=17:"
                "box=1:boxcolor=0x101c17@0.9:boxborderw=8:x=22:y=18,"
                f"drawtext=textfile='{caption_file}':expansion=none:fontcolor=white:fontsize=24:"
                "line_spacing=6:x=30:y=650"
            )
            destination = work / f"segment-{index:03}.mp4"
            run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss", str(start),
                 "-t", str(end-start), "-i", str(source), "-an", "-vf", vf,
                 "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p",
                 "-threads", "2", "-map_metadata", "-1", str(destination)])
            run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(destination),
                 "-frames:v", "1", "-update", "1", str(work / products[index+3].name)])
            subtitle_lines += [str(index+1), f"{timestamp(elapsed)} --> {timestamp(elapsed+duration)}", annotation, ""]
            elapsed += duration
        concat = work / "concat.txt"
        concat.write_text("".join(f"file 'segment-{index:03}.mp4'\n" for index in range(len(segments))))
        run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0",
             "-i", str(concat), "-c", "copy", "-an", "-map_metadata", "-1", "-movflags", "+faststart",
             str(work / output.name)])
        (work / products[1].name).write_text("\n".join(subtitle_lines).rstrip() + "\n")
        shutil.copyfile(work / products[3].name, work / products[2].name)
        for product in products:
            shutil.copyfile(work / product.name, product)
    print(f"Exported {output} ({elapsed:.1f}s), VTT, poster, and segment stills")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--plan", type=Path, required=True)
    parser.add_argument("--output", type=Path, default=Path("docs/assets/demo.mp4"))
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()
    render(args.plan, args.output, args.force)
