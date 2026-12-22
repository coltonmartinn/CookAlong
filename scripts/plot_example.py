#!/usr/bin/env python3
"""Reproduce the README figure from the reviewed numeric heating-run export."""
from __future__ import annotations

import argparse
import csv
import json
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parents[1]


def plot(source: Path, output: Path, replay_output: Path | None = None) -> None:
    with source.open(newline="") as stream:
        rows = list(csv.DictReader(stream))
    if not rows:
        raise ValueError("The feature table is empty")
    minutes = [float(row["elapsed_seconds"]) / 60 for row in rows]
    plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 10})
    fig, axes = plt.subplots(3, 1, figsize=(12, 7), sharex=True,
                             gridspec_kw={"height_ratios": [3, 1.4, .8]})
    fig.patch.set_facecolor("#f6f5ef")
    for axis in axes:
        axis.set_facecolor("#f6f5ef")
        axis.spines[["top", "right"]].set_visible(False)
        axis.grid(alpha=.18)
    for field, label, color in [
        ("roi_median_c", "Region median", "#27634b"),
        ("roi_p90_c", "Region 90th percentile", "#bc783a"),
    ]:
        axes[0].plot(minutes, [float(row[field]) for row in rows], label=label,
                     color=color, linewidth=1.5)
    axes[0].set_ylabel("Surface estimate (°C)")
    axes[0].legend(loc="upper left", frameon=False, ncol=2)
    axes[1].plot(minutes, [float(row["roi_slope_c_per_min"]) for row in rows],
                 color="#537a91", linewidth=1)
    axes[1].axhline(0, color="#6c7169", linewidth=.7)
    axes[1].set_ylabel("Slope (°C/min)")
    colors = {"still-water": "#bad0c4", "simmer": "#e5cc98", "rolling-boil": "#c38a69"}
    start = 0
    for end in range(1, len(rows) + 1):
        if end == len(rows) or rows[end]["label"] != rows[start]["label"]:
            left = minutes[start]
            right = minutes[end] if end < len(rows) else minutes[-1]
            label = rows[start]["label"]
            axes[2].axvspan(left, right, color=colors.get(label, "#c9c9c9"))
            display_label = "rolling\nboil" if label == "rolling-boil" else label.replace("-", " ")
            axes[2].text((left + right) / 2, .5, display_label,
                         ha="center", va="center", fontsize=9)
            start = end
    axes[2].set_yticks([])
    axes[2].set_ylabel("Operator\nannotation")
    axes[2].set_xlabel("Elapsed time (minutes)")
    axes[2].set_xlim(minutes[0], minutes[-1])
    fig.suptitle("CookAlong / a recorded water-heating experiment", x=.09,
                 ha="left", fontsize=19, fontweight="bold", color="#20392d")
    fig.text(.09, .905, f"{len(rows):,} paired records · manual rear-right burner selection · July 14, 2026",
             color="#59665d")
    fig.text(.09, .025, "Annotations are not predictions. Infrared region values are not bulk water temperature.",
             fontsize=9, color="#59665d")
    fig.subplots_adjust(top=.86, bottom=.12, left=.09, right=.98, hspace=.22)
    output.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(output, dpi=160, facecolor=fig.get_facecolor())
    plt.close(fig)
    if replay_output:
        replay_output.parent.mkdir(parents=True, exist_ok=True)
        fields = ["elapsed_seconds", "roi_median_c", "roi_p90_c", "roi_slope_c_per_min"]
        replay = {"source": "examples/heating-run/features.csv", "recorded_date": "2026-07-14",
                  "note": "Operator annotations, not classifier predictions. Surface estimates, not bulk water temperature.",
                  "columns": fields + ["label"],
                  "samples": [[float(row[field]) for field in fields] + [row["label"]] for row in rows]}
        replay_output.write_text("window.COOKALONG_RECORDED_HEATING_RUN=" + json.dumps(replay, separators=(",", ":")) + ";\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=ROOT / "examples/heating-run/features.csv")
    parser.add_argument("--output", type=Path, default=ROOT / "docs/assets/heating-timeline.png")
    parser.add_argument("--replay-output", type=Path, default=ROOT / "docs/demo/heating-run.js")
    args = parser.parse_args()
    plot(args.input, args.output, args.replay_output)
    print(args.output)
