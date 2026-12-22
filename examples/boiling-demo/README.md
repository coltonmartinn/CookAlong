# Recorded water-heating demonstration

This numeric export comes from the supervised December 22, 2026 demonstration.
`ui.csv` contains actual displayed ETA/context samples; `summary.json` records
the comparison rule, operator observations, acquisition checks, and limitations.
It contains no kitchen imagery, credentials, absolute capture timestamps, or
installation-specific calibration.

The checkpoint was defined before the boil report: use the first reliable ETA
at least 60 seconds after the operator's heat-on report. At about 1:07 after
that report, the UI estimated 4:55 remaining. The operator's rolling-boil report
arrived about 18:12 later. Those approximate report-relative times show a large
early estimate in this run; they do not measure general prediction accuracy.

The first sampled UI “Boiling” state preceded the operator's rolling-boil report
by about 10:41. The UI reported 19 automatic stage changes and no manual stage
corrections. One instruction was advanced manually; it did not set the stage or
ETA. Operator observations are separate from automatic labels.

The RGB framing shifted during the take, and a headless screenshot timeout ended
the UI capture about 87 seconds before the rolling-boil report. Overlapping raw
RGB/thermal recording covered the report and cooling. The setup and message
timing prevent isolating model error from all other factors. This is useful
failure evidence, not a calibrated thermometer or accuracy benchmark.

Reproduce the figure without hardware:

```bash
python3 -m pip install -r requirements-analysis.txt
python3 scripts/analyze_demo.py --data examples/boiling-demo
```

The reviewed numeric export and generated plot are included under the repository
MIT license. Raw household recordings and calibration remain private.
