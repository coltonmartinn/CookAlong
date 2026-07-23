#!/usr/bin/env python3
"""Build a reusable still-water baseline from labeled capture images."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

import cv2
import numpy as np


def ellipse_mask(shape: tuple[int, int], ellipse: tuple[int, int, int, int]) -> np.ndarray:
    cx, cy, rx, ry = ellipse
    mask = np.zeros(shape, np.uint8)
    cv2.ellipse(mask, (cx, cy), (rx, ry), 0, 0, 360, 255, -1)
    return mask.astype(bool)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--captures", type=Path, default=Path("captures"))
    parser.add_argument("--output", type=Path, default=Path("calibration/still-water"))
    parser.add_argument(
        "--ellipse", default="250,300,175,145",
        help="water surface as center_x,center_y,radius_x,radius_y (default fits current 1280x720 captures)",
    )
    args = parser.parse_args()
    try:
        ellipse = tuple(int(v) for v in args.ellipse.split(","))
        if len(ellipse) != 4:
            raise ValueError
    except ValueError as exc:
        raise SystemExit("--ellipse must contain four integers") from exc

    paths = sorted(args.captures.glob("*_still-water.*"))
    if len(paths) < 5:
        raise SystemExit(f"Need at least 5 still-water images; found {len(paths)}")
    frames = [cv2.imread(str(path), cv2.IMREAD_GRAYSCALE) for path in paths]
    if any(frame is None for frame in frames):
        raise SystemExit("One or more images could not be read")
    shape = frames[0].shape
    if any(frame.shape != shape for frame in frames):
        raise SystemExit("All calibration images must have the same dimensions")

    mask = ellipse_mask(shape, ellipse)  # type: ignore[arg-type]
    stack = np.stack(frames).astype(np.float32)
    median = np.median(stack, axis=0)
    temporal_std = np.std(stack, axis=0)
    variability_cutoff = float(np.percentile(temporal_std[mask], 75))
    stable_mask = mask & (temporal_std <= variability_cutoff)
    differences_full = [float(np.mean(np.abs(stack[i] - stack[i - 1])[mask])) for i in range(1, len(stack))]
    differences = [float(np.mean(np.abs(stack[i] - stack[i - 1])[stable_mask])) for i in range(1, len(stack))]
    still_p99 = float(np.percentile(differences, 99))
    # Leave a safety margin above observed still-water noise for the later motion detector.
    suggested_motion_threshold = max(1.0, still_p99 * 2.5)

    args.output.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(args.output / "median-reference.png"), median.astype(np.uint8))
    heat = np.clip(temporal_std * 12, 0, 255).astype(np.uint8)
    heat = cv2.applyColorMap(heat, cv2.COLORMAP_INFERNO)
    heat[~mask] = 0
    cv2.imwrite(str(args.output / "variability-map.png"), heat)
    cv2.imwrite(str(args.output / "water-mask.png"), (mask * 255).astype(np.uint8))
    cv2.imwrite(str(args.output / "stable-water-mask.png"), (stable_mask * 255).astype(np.uint8))

    report = {
        "schema_version": 1,
        "label": "still-water",
        "image_count": len(paths),
        "image_width": shape[1],
        "image_height": shape[0],
        "water_ellipse": {"center_x": ellipse[0], "center_y": ellipse[1], "radius_x": ellipse[2], "radius_y": ellipse[3]},
        "frame_difference_mean": float(np.mean(differences)),
        "frame_difference_std": float(np.std(differences)),
        "frame_difference_max": float(np.max(differences)),
        "frame_difference_p99": still_p99,
        "unfiltered_frame_difference_mean": float(np.mean(differences_full)),
        "stable_pixel_fraction": float(stable_mask.sum() / mask.sum()),
        "variability_cutoff": variability_cutoff,
        "suggested_motion_threshold": suggested_motion_threshold,
        "source_files": [path.name for path in paths],
        "limitations": [
            "Images were collected in one short session and are highly correlated.",
            "Add still-water sessions with different daylight, water levels, and safe pot positions.",
            "The water ellipse should be reviewed before training a final model.",
        ],
    }
    (args.output / "calibration.json").write_text(json.dumps(report, indent=2) + "\n")
    print(json.dumps(report, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
