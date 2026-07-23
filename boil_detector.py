#!/usr/bin/env python3
"""Experimental webcam boiling detector based on sustained motion in a pot ROI."""

from __future__ import annotations

import argparse
import csv
import signal
import time
from collections import deque
from pathlib import Path

import cv2
import numpy as np


def parse_roi(value: str) -> tuple[int, int, int, int]:
    try:
        roi = tuple(int(part) for part in value.split(","))
    except ValueError as exc:
        raise argparse.ArgumentTypeError("ROI must be x,y,width,height") from exc
    if len(roi) != 4 or any(v < 0 for v in roi) or roi[2] == 0 or roi[3] == 0:
        raise argparse.ArgumentTypeError("ROI must be x,y,width,height with positive size")
    return roi


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--device", default="/dev/video0")
    parser.add_argument("--roi", type=parse_roi, required=True, help="pot interior: x,y,width,height")
    parser.add_argument("--calibration-seconds", type=float, default=15.0)
    parser.add_argument("--sustain-seconds", type=float, default=5.0)
    parser.add_argument("--preview", type=Path, default=Path("/tmp/boil-preview.jpg"))
    parser.add_argument("--log", type=Path, default=Path("boil-events.csv"))
    args = parser.parse_args()

    cap = cv2.VideoCapture(args.device, cv2.CAP_V4L2)
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
    cap.set(cv2.CAP_PROP_FPS, 30)
    if not cap.isOpened():
        raise SystemExit(f"Could not open {args.device}")

    running = True

    def stop(*_: object) -> None:
        nonlocal running
        running = False

    signal.signal(signal.SIGINT, stop)
    signal.signal(signal.SIGTERM, stop)

    x, y, w, h = args.roi
    started = time.monotonic()
    previous: np.ndarray | None = None
    baseline: list[float] = []
    recent: deque[tuple[float, bool]] = deque()
    boiling = False
    last_preview = 0.0
    args.log.parent.mkdir(parents=True, exist_ok=True)
    new_log = not args.log.exists()

    with args.log.open("a", newline="") as log_file:
        writer = csv.writer(log_file)
        if new_log:
            writer.writerow(["timestamp", "state", "score", "threshold"])

        print("Calibrating on still, non-boiling water. Press Ctrl-C to stop.", flush=True)
        while running:
            ok, frame = cap.read()
            if not ok:
                time.sleep(0.1)
                continue
            height, width = frame.shape[:2]
            x2, y2 = min(x + w, width), min(y + h, height)
            if x >= width or y >= height or x2 <= x or y2 <= y:
                raise SystemExit(f"ROI {args.roi} lies outside {width}x{height} frame")

            gray = cv2.cvtColor(frame[y:y2, x:x2], cv2.COLOR_BGR2GRAY)
            gray = cv2.GaussianBlur(gray, (5, 5), 0)
            now = time.monotonic()
            elapsed = now - started
            score = 0.0 if previous is None else float(cv2.absdiff(gray, previous).mean())
            previous = gray

            calibrating = elapsed < args.calibration_seconds
            if calibrating and elapsed > 2.0:
                baseline.append(score)
            base_mean = float(np.mean(baseline)) if baseline else 0.0
            base_std = float(np.std(baseline)) if baseline else 0.0
            threshold = max(2.0, base_mean + max(1.0, 4.0 * base_std))

            if not calibrating:
                recent.append((now, score >= threshold))
                while recent and recent[0][0] < now - args.sustain_seconds:
                    recent.popleft()
                coverage = sum(flag for _, flag in recent) / max(1, len(recent))
                enough_history = recent and now - recent[0][0] >= args.sustain_seconds * 0.9
                new_state = bool(enough_history and coverage >= 0.70)
                if new_state != boiling:
                    boiling = new_state
                    state = "LIKELY_BOILING" if boiling else "NOT_BOILING"
                    stamp = time.strftime("%Y-%m-%dT%H:%M:%S%z")
                    writer.writerow([stamp, state, f"{score:.3f}", f"{threshold:.3f}"])
                    log_file.flush()
                    print(f"{stamp} {state} score={score:.2f} threshold={threshold:.2f}", flush=True)

            if now - last_preview >= 1.0:
                last_preview = now
                color = (0, 0, 255) if boiling else (0, 200, 0)
                label = (
                    f"CALIBRATING {max(0, args.calibration_seconds-elapsed):.0f}s"
                    if calibrating
                    else ("LIKELY BOILING" if boiling else "not boiling")
                )
                cv2.rectangle(frame, (x, y), (x2, y2), color, 2)
                cv2.putText(frame, f"{label} score {score:.1f}/{threshold:.1f}", (12, 28),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.65, color, 2, cv2.LINE_AA)
                cv2.imwrite(str(args.preview), frame)

    cap.release()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
