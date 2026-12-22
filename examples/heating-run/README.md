# Recorded heating-run example

This numeric export comes from the existing CookAlong session `20260714-185038_still-water`, recorded on July 14, 2026. It contains the saved analysis `features.csv` and `summary.json`; it excludes the RGB images, raw thermal frames, absolute capture timestamps, personal configuration, and kitchen photographs.

The saved run has 2,184 analyzed frame pairs over 2,183 seconds. Labels are operator annotations. The operator reported a rear-right burner and noted that automatic inference confused the two right-side burner regions, so analysis used a manual burner override. Read `../../docs/results.md` for the limitations.

Reproduce the displayed plot from the repository root:

```bash
python3 -m pip install -r requirements-analysis.txt
python3 scripts/plot_example.py
```

The plot is regenerated from the included feature table. This is not a fresh re-analysis of raw sensor arrays, a classifier benchmark, or a complete replayable RGB/thermal run. The example data and generated plot are provided under the repository MIT license.
