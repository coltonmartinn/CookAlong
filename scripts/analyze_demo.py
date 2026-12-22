#!/usr/bin/env python3
"""Export reviewed numeric demo features, or reproduce the published demo plot.

No kitchen images, raw calibration, cloud configuration, or absolute timestamps
are exported. Operator labels use message receipt times and are approximate.
"""
from __future__ import annotations

import argparse
import csv
import json
import re
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parents[1]


def read_jsonl(path):
    return [json.loads(line) for line in path.read_text().splitlines() if line.strip()]


def export(capture: Path, raw: Path | None, destination: Path, continuation: Path | None = None):
    metadata = json.loads((capture / "capture.json").read_text())
    events = read_jsonl(capture / "annotations.jsonl")
    heat = next(event["reported_at_unix"] for event in events if event["label"] == "heat-on")
    boil_events = [event for event in events if event["label"] == "rolling-boil"]
    if not boil_events:
        raise ValueError("No operator-reported rolling boil; final ETA comparison cannot be produced")
    boil = boil_events[0]["reported_at_unix"]
    rows = []
    ui_samples = read_jsonl(capture / "ui.jsonl")
    for sample in ui_samples:
        context = sample["context"]
        temperature = re.match(r"(-?\d+(?:\.\d+)?)", context.get("temperature", ""))
        rows.append({"seconds_since_heat_report": round(sample["captured_at_unix"] - heat, 3),
                     "region_surface_estimate_c": float(temperature[1]) if temperature else "",
                     "eta_seconds": context.get("eta_seconds") if context.get("eta_seconds") is not None else "",
                     "signal_reliable": bool(context.get("signal_reliable")),
                     "stage": context.get("stage", ""), "stage_source": sample.get("stage_source", "unknown")})
    destination.mkdir(parents=True, exist_ok=True)
    with (destination / "ui.csv").open("w", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=rows[0].keys(), lineterminator="\n")
        writer.writeheader(); writer.writerows(rows)
    checkpoint = next((row for row in rows if row["seconds_since_heat_report"] >= 60
                       and row["signal_reliable"] and row["eta_seconds"] != ""), None)
    summary = {"source": "Real CookAlong UI and independently reported observations, December 22, 2026",
               "ui_samples": len(rows), "reported_boil_seconds_after_heat_report": round(boil-heat, 3),
               "operator_events": [{"label": event["label"], "seconds_since_heat_report": round(event["reported_at_unix"]-heat, 3)}
                                   for event in events],
               "checkpoint_rule": "First reliable UI ETA at least 60 seconds after the heat-on report; defined before the boil observation",
               "timing_limitation": "Operator event times are message receipt times, not independently instrumented transitions. ETA samples and screenshots are not hardware synchronized.",
               "scope": "One supervised run; not an accuracy or generalization benchmark."}
    summary["automatic_stage_changes_reported_by_ui"] = max(sample.get("automatic_stage_changes", 0) for sample in ui_samples)
    summary["ui_capture_ended_before_operator_boil_report_seconds"] = round(max(0, boil-heat-rows[-1]["seconds_since_heat_report"]), 3)
    if (capture / "quality.json").exists():
        summary["capture_limitations"] = json.loads((capture / "quality.json").read_text())
    summary["manual_stage_corrections_reported_by_ui"] = max(sample.get("manual_stage_corrections", 0) for sample in ui_samples)
    if (capture / "operations.jsonl").exists():
        summary["instruction_navigation"] = "An instruction was advanced manually after the heat-on report. This did not set the cooking-stage label or ETA."
    first_boiling = next((row for row in rows if row["stage"].lower() == "boiling"), None)
    if first_boiling:
        summary["first_ui_boiling_seconds_after_heat_report"] = first_boiling["seconds_since_heat_report"]
        summary["first_ui_boiling_minus_operator_boil_report_seconds"] = round(first_boiling["seconds_since_heat_report"]-(boil-heat), 3)
    if checkpoint:
        remaining = boil - heat - checkpoint["seconds_since_heat_report"]
        summary["checkpoint"] = {**checkpoint, "observed_remaining_seconds": round(remaining, 3),
                                 "eta_minus_reported_remaining_seconds": round(checkpoint["eta_seconds"]-remaining, 3)}
    if len(rows) > 1:
        summary["ui_sample_rate_hz"] = round((len(rows)-1)/(rows[-1]["seconds_since_heat_report"]-rows[0]["seconds_since_heat_report"]), 3)
    if raw:
        samples = read_jsonl(raw / "frames.jsonl")
        complete = [sample for sample in samples if "error" not in sample]
        summary["raw_capture"] = {"samples": len(samples), "failed_samples": len(samples)-len(complete),
                                  "unhealthy_thermal_samples": sum(not sample.get("thermal_healthy", False) for sample in complete),
                                  "stale_thermal_samples_over_750ms": sum((sample.get("thermal_age_seconds") or 0) > .75 for sample in complete),
                                  "note": "HTTP sampling rate is not a count of distinct hardware exposures; latest frames can repeat."}
        if len(samples) > 1:
            summary["raw_capture"]["sample_rate_hz"] = round((len(samples)-1)/(samples[-1]["elapsed_seconds"]-samples[0]["elapsed_seconds"]), 3)
    if continuation:
        samples = read_jsonl(continuation / "frames.jsonl")
        summary["continuation_capture"] = {
            "samples": len(samples), "failed_samples": sum("error" in sample for sample in samples),
            "purpose": "Overlapping RGB/thermal continuation covering the boil report and cooling after the timed UI capture ended.",
            "sample_rate_hz": round((len(samples)-1)/(samples[-1]["elapsed_seconds"]-samples[0]["elapsed_seconds"]), 3),
        }
    (destination / "summary.json").write_text(json.dumps(summary, indent=2) + "\n")
    return summary


def plot(data: Path, output: Path):
    with (data / "ui.csv").open(newline="") as stream:
        rows = list(csv.DictReader(stream))
    summary = json.loads((data / "summary.json").read_text())
    boil_minutes = summary["reported_boil_seconds_after_heat_report"] / 60
    fig, axes = plt.subplots(3, 1, figsize=(12, 8), sharex=True, gridspec_kw={"height_ratios": [2, 2, .8]})
    fig.patch.set_facecolor("#f6f5ef")
    for axis in axes:
        axis.set_facecolor("#f6f5ef"); axis.grid(alpha=.18)
        axis.spines[["top", "right"]].set_visible(False)
        axis.axvline(0, color="#8f9b92", linewidth=1, linestyle=":")
        axis.axvline(boil_minutes, color="#a45d39", linewidth=1.3, linestyle="--")
        for event in summary["operator_events"]:
            if event["label"] == "simmer":
                axis.axvline(event["seconds_since_heat_report"]/60, color="#a48e4e", linewidth=1, linestyle=":")
    temperatures = [row for row in rows if row["region_surface_estimate_c"]]
    axes[0].plot([float(row["seconds_since_heat_report"])/60 for row in temperatures],
                 [float(row["region_surface_estimate_c"]) for row in temperatures], color="#27634b", label="UI region surface estimate")
    axes[0].set_ylabel("Surface estimate (°C)"); axes[0].legend(frameon=False, loc="upper left")
    estimates = [row for row in rows if row["eta_seconds"]]
    axes[1].plot([float(row["seconds_since_heat_report"])/60 for row in estimates],
                 [float(row["eta_seconds"])/60 for row in estimates], color="#537a91", label="Actual UI ETA")
    axes[1].plot([0, boil_minutes], [boil_minutes, 0], color="#a45d39", linestyle="--", label="Time remaining to operator's boil report")
    checkpoint = summary.get("checkpoint")
    if checkpoint:
        axes[1].scatter([checkpoint["seconds_since_heat_report"]/60], [checkpoint["eta_seconds"]/60],
                        s=80, marker="*", color="#20392d", zorder=4, label="Pre-specified comparison checkpoint")
    axes[1].set_ylabel("Minutes remaining"); axes[1].set_ylim(bottom=0)
    axes[1].legend(frameon=False, fontsize=9, loc="upper right")
    stages = list(dict.fromkeys(row["stage"] for row in rows))
    axes[2].step([float(row["seconds_since_heat_report"])/60 for row in rows],
                 [stages.index(row["stage"]) for row in rows], where="post", color="#5a6d60", linewidth=1.2)
    axes[2].set_yticks(range(len(stages)), stages, fontsize=9)
    axes[2].set_ylabel("App stage")
    axes[2].set_xlabel("Minutes since operator's heat-on report")
    fig.suptitle("CookAlong / one supervised water-heating run", x=.09, ha="left", fontsize=18, fontweight="bold", color="#20392d")
    fig.text(.09, .91, "Actual app values · gray dotted: heat-on report · gold dotted: simmer report · brown dashed: rolling-boil report", color="#59665d", fontsize=10)
    fig.text(.09, .025, "Report times are approximate. One run is not an accuracy benchmark; infrared values are not bulk water temperature.", color="#59665d", fontsize=9)
    fig.subplots_adjust(top=.86, bottom=.12, left=.09, right=.98, hspace=.2)
    output.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(output, dpi=160, facecolor=fig.get_facecolor()); plt.close(fig)
    print(output)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, default=ROOT / "examples/boiling-demo")
    parser.add_argument("--capture", type=Path, help="Private UI capture to export; omit to plot the public numeric example")
    parser.add_argument("--raw", type=Path, help="Optional private raw capture for quality statistics")
    parser.add_argument("--continuation", type=Path, help="Optional private continuation capture covering the end of the run")
    parser.add_argument("--output", type=Path, default=ROOT / "docs/assets/boiling-demo-results.png")
    args = parser.parse_args()
    if args.capture:
        result = export(args.capture, args.raw, args.data, args.continuation)
        print(json.dumps(result))
    plot(args.data, args.output)
