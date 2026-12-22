#!/usr/bin/env python3
"""Create quality checks, thermal features, and a timeline for a CookAlong run."""

from __future__ import annotations

import argparse
import csv
import json
import math
import statistics
from collections import Counter, deque
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt


def percentile(values: list[float], amount: float) -> float:
    ordered = sorted(values)
    position = (len(ordered) - 1) * amount
    low = math.floor(position)
    high = math.ceil(position)
    if low == high:
        return ordered[low]
    return ordered[low] + (ordered[high] - ordered[low]) * (position - low)


def roi_indices(center: tuple[float, float], radius: float, width: int = 32, height: int = 24) -> list[int]:
    cx, cy = center
    return [y * width + x for y in range(height) for x in range(width) if (x - cx) ** 2 + (y - cy) ** 2 <= radius ** 2]


def centered_roi_indices(
    frame: list[float], calibrated_center: tuple[float, float], radius: float,
    maximum_shift: float = 2, contrast_threshold_c: float = 4,
) -> tuple[list[int], tuple[float, float]]:
    neighborhood = roi_indices(calibrated_center, radius + maximum_shift)
    if not neighborhood or max(frame[index] for index in neighborhood) - min(frame[index] for index in neighborhood) < contrast_threshold_c:
        return roi_indices(calibrated_center, radius), calibrated_center
    cx, cy = calibrated_center
    candidates = [
        (x, y) for y in range(24) for x in range(32)
        if (x - cx) ** 2 + (y - cy) ** 2 <= maximum_shift ** 2
    ]
    scored = []
    for center in candidates:
        indices = roi_indices(center, radius)
        scored.append((statistics.mean(frame[index] for index in indices), -((center[0] - cx) ** 2 + (center[1] - cy) ** 2), center, indices))
    _, _, center, indices = max(scored)
    return indices, center


def cooktop_calibration(document: dict) -> dict:
    """Use burner-plane points for analysis, including versioned documents."""
    if "profiles" in document:
        document = document["profiles"].get("cooktop", {})
    points = document.get("points", [])
    if not points:
        raise ValueError("Analysis requires a cooktop calibration with named burner points; a pan-only profile is insufficient")
    for point in points:
        coordinates = point.get("thermal", [])
        if (not isinstance(point.get("name"), str) or not point["name"].strip()
                or len(coordinates) != 2
                or not all(isinstance(value, (int, float)) and math.isfinite(value) for value in coordinates)
                or not (0 <= coordinates[0] < 32 and 0 <= coordinates[1] < 24)):
            raise ValueError("Cooktop burner points need a name and finite coordinates inside the 32x24 thermal frame")
    return document


def infer_burner(frames: list[list[float]], calibration: dict, radius: float) -> tuple[dict, dict[str, float]]:
    baseline_count = min(60, max(1, len(frames) // 10))
    scores = {}
    for point in calibration["points"]:
        means = []
        for frame in frames:
            indices, _ = centered_roi_indices(frame, tuple(point["thermal"]), radius)
            means.append(statistics.mean(frame[index] for index in indices))
        baseline = statistics.median(means[:baseline_count])
        scores[point["name"]] = max(means) - baseline
    selected = max(calibration["points"], key=lambda point: scores[point["name"]])
    return selected, scores


def slope_per_minute(samples: deque[tuple[float, float]]) -> float:
    if len(samples) < 2:
        return 0.0
    xs = [item[0] for item in samples]
    ys = [item[1] for item in samples]
    x_mean = statistics.mean(xs)
    y_mean = statistics.mean(ys)
    denominator = sum((x - x_mean) ** 2 for x in xs)
    return 0.0 if denominator == 0 else 60 * sum((x - x_mean) * (y - y_mean) for x, y in zip(xs, ys)) / denominator


def analyze(run: Path, calibration_path: Path, burner: str | None, radius: float) -> Path:
    events = [json.loads(line) for line in (run / "frames.jsonl").read_text().splitlines() if line]
    if not events:
        raise ValueError("Run has no recorded frames")
    thermal_records = [json.loads((run / event["thermal"]).read_text()) for event in events]
    frames = [record["temperatures_c"] for record in thermal_records]
    if any(len(frame) != 768 for frame in frames):
        raise ValueError("Run contains an incomplete thermal frame")
    calibration = cooktop_calibration(json.loads(calibration_path.read_text()))
    selected, burner_scores = infer_burner(frames, calibration, radius)
    burner_selection = "automatic inference"
    if burner:
        matches = [point for point in calibration["points"] if point["name"].lower() == burner.lower()]
        if not matches:
            raise ValueError(f"Unknown burner {burner!r}")
        selected = matches[0]
        burner_selection = "manual override"
    start = events[0]["server_received_at_unix"]
    window: deque[tuple[float, float]] = deque()
    features = []
    for event, frame in zip(events, frames):
        elapsed = event["server_received_at_unix"] - start
        indices, roi_center = centered_roi_indices(frame, tuple(selected["thermal"]), radius)
        values = [frame[index] for index in indices]
        median = statistics.median(values)
        window.append((elapsed, median))
        while window and elapsed - window[0][0] > 30:
            window.popleft()
        features.append({
            "sequence": event["sequence"], "elapsed_seconds": round(elapsed, 3), "label": event["label"],
            "thermal_age_seconds": event["thermal_age_seconds"], "roi_median_c": round(median, 3),
            "roi_center_x": roi_center[0], "roi_center_y": roi_center[1],
            "roi_p90_c": round(percentile(values, .90), 3), "roi_max_c": round(max(values), 3),
            "roi_hot_area_60c": round(sum(value >= 60 for value in values) / len(values), 4),
            "roi_slope_c_per_min": round(slope_per_minute(window), 3),
            "whole_frame_max_c": round(max(frame), 3),
        })

    output = run / "analysis"
    output.mkdir(exist_ok=True)
    with (output / "features.csv").open("w", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=features[0])
        writer.writeheader(); writer.writerows(features)

    labels = Counter(row["label"] for row in features)
    stage_summary = {}
    for label in labels:
        rows = [row for row in features if row["label"] == label]
        stage_summary[label] = {
            "frames": len(rows), "duration_seconds_approx": len(rows),
            "median_temperature_c": round(statistics.median(row["roi_median_c"] for row in rows), 2),
            "peak_temperature_c": round(max(row["roi_max_c"] for row in rows), 2),
            "median_slope_c_per_min": round(statistics.median(row["roi_slope_c_per_min"] for row in rows), 2),
        }
    sequences = [row["sequence"] for row in features]
    missing_sequences = sorted(set(range(min(sequences), max(sequences) + 1)) - set(sequences))
    intervals = [events[index]["server_received_at_unix"] - events[index - 1]["server_received_at_unix"] for index in range(1, len(events))]
    stale = sum((event["thermal_age_seconds"] or 0) > .75 for event in events)
    missing_files = sum(not (run / event["rgb"]).exists() or not (run / event["thermal"]).exists() for event in events)
    transitions = []
    for prior, current in zip(features, features[1:]):
        if prior["label"] != current["label"]:
            transitions.append({"from": prior["label"], "to": current["label"], "at_seconds": current["elapsed_seconds"]})
    summary = {
        "run_id": run.name, "frames": len(features), "duration_seconds": round(features[-1]["elapsed_seconds"], 1),
        "selected_burner": selected["name"], "burner_selection": burner_selection, "roi_radius_thermal_pixels": radius,
        "burner_temperature_rise_scores_c": {key: round(value, 2) for key, value in burner_scores.items()},
        "stage_summary": stage_summary, "label_transitions": transitions,
        "quality": {
            "missing_sequences": len(missing_sequences), "missing_file_pairs": missing_files,
            "stale_thermal_frames": stale, "unhealthy_thermal_frames": sum(not event["thermal_healthy"] for event in events),
            "mean_frame_interval_seconds": round(statistics.mean(intervals), 3),
            "maximum_frame_interval_seconds": round(max(intervals), 3),
        },
    }
    (output / "summary.json").write_text(json.dumps(summary, indent=2) + "\n")

    colors = {"still-water": "#397f9d", "simmer": "#e49b35", "rolling-boil": "#c84338"}
    fig, (axis, slope_axis) = plt.subplots(2, 1, figsize=(14, 8), sharex=True, gridspec_kw={"height_ratios": [3, 1]})
    minutes = [row["elapsed_seconds"] / 60 for row in features]
    axis.plot(minutes, [row["roi_median_c"] for row in features], label="Pot ROI median", linewidth=1.5)
    axis.plot(minutes, [row["roi_p90_c"] for row in features], label="Pot ROI p90", linewidth=1, alpha=.8)
    axis.plot(minutes, [row["roi_max_c"] for row in features], label="Pot ROI maximum", linewidth=.8, alpha=.55)
    start_index = 0
    for index in range(1, len(features) + 1):
        if index == len(features) or features[index]["label"] != features[start_index]["label"]:
            axis.axvspan(minutes[start_index], minutes[index - 1], color=colors.get(features[start_index]["label"], "#999"), alpha=.11)
            start_index = index
    axis.set_ylabel("Temperature (°C)"); axis.set_title(f"{run.name} · active burner: {selected['name']} ({burner_selection})")
    axis.grid(alpha=.2); axis.legend(loc="upper left")
    slope_axis.plot(minutes, [row["roi_slope_c_per_min"] for row in features], color="#285f47", linewidth=1)
    slope_axis.axhline(0, color="#777", linewidth=.6); slope_axis.set_ylabel("°C/min"); slope_axis.set_xlabel("Elapsed minutes"); slope_axis.grid(alpha=.2)
    fig.tight_layout(); fig.savefig(output / "thermal-timeline.png", dpi=150); plt.close(fig)

    quality = summary["quality"]
    report = [
        f"# Cooking run analysis: {run.name}", "", f"- Frames: {len(features)}", f"- Duration: {summary['duration_seconds']} seconds",
        f"- Active burner: **{selected['name']}** ({burner_selection})", f"- Thermal ROI radius: {radius} pixels", "", "## Stage summary", "",
        "| Stage | Frames | Median °C | Peak °C | Median slope °C/min |", "|---|---:|---:|---:|---:|",
    ]
    for label, values in stage_summary.items():
        report.append(f"| {label} | {values['frames']} | {values['median_temperature_c']} | {values['peak_temperature_c']} | {values['median_slope_c_per_min']} |")
    report += ["", "## Quality", "", f"- Missing sequences: {quality['missing_sequences']}", f"- Missing RGB/thermal pairs: {quality['missing_file_pairs']}",
               f"- Stale thermal frames (>0.75 s): {quality['stale_thermal_frames']}", f"- Unhealthy thermal frames: {quality['unhealthy_thermal_frames']}",
               f"- Mean frame interval: {quality['mean_frame_interval_seconds']} s", f"- Maximum frame interval: {quality['maximum_frame_interval_seconds']} s", "",
               "![Thermal timeline](thermal-timeline.png)", ""]
    (output / "report.md").write_text("\n".join(report))
    return output


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("run", type=Path)
    parser.add_argument("--calibration", type=Path, default=Path("calibration/thermal-alignment.json"))
    parser.add_argument("--burner", help="Override automatic burner selection")
    parser.add_argument("--roi-radius", type=float, default=3.0)
    args = parser.parse_args()
    print(analyze(args.run, args.calibration, args.burner, args.roi_radius))


if __name__ == "__main__":
    main()
