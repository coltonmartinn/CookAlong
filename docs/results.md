# Results and limitations

## December 22 demonstration

The [new numeric example](../examples/boiling-demo/README.md) preserves the
actual UI estimates and separately reported operator observations from the
recorded demonstration. This run demonstrates integration and exposes a weak
baseline; it does **not** establish accurate boiling prediction.

| Observation | Approximate result |
| --- | --- |
| Operator-reported heat-on to rolling boil | 19 min 19 s |
| Comparison checkpoint | First reliable ETA at least 60 s after the heat-on report |
| Displayed ETA at that checkpoint | 4 min 55 s remaining |
| Time from checkpoint to operator's boil report | 18 min 12 s |
| ETA relative to that reported outcome | About 13 min 17 s early |
| First sampled UI “Boiling” state | About 10 min 41 s before the operator's boil report |
| Recorded UI context samples | 770 (~0.67 Hz) |
| Primary raw RGB/thermal samples | 9,441 (~8 HTTP samples/s; not a count of distinct exposures) |
| Continuation raw samples | 1,098, overlapping the primary capture and covering the boil report/cooling |

![Actual ETA, surface estimate, and app stage against operator reports](assets/boiling-demo-results.png)

Report times are message receipt times, not instrumented transitions. RGB
framing changed during the take, so the saved spatial alignment must not be
assumed valid throughout. A headless screenshot timeout ended UI sampling about
87 seconds before the rolling-boil report; overlapping raw recording continued.
No manual cooking-stage corrections were made. These limitations are part of
the published example, and prevent treating the numeric differences as an
isolated estimate of algorithm accuracy.

The phone Chef returned a genuine image-based answer through the Gemini
Developer API. Its recorded question uses text input; a real phone voice clip
is deferred. In a separate preflight, the model described the water-filled pot
as “empty.” Reflective cookware and a single still frame can hide important
details; successful API integration does not establish reliable visual judgment.

## Included experiment

The repository includes a numeric export from the saved session `20260714-185038_still-water`. See [the example](../examples/heating-run/README.md) for provenance and plotting commands. These observations come from existing saved files, not a new hardware acceptance test.

| Recorded observation | Saved value |
| --- | ---: |
| Recorded RGB/thermal pairs | 2,184 |
| Analyzed time span | 2,183 seconds (~36.4 min) |
| Mean interval | 1.000 s |
| Maximum interval | 1.111 s |
| Missing sequences reported | 0 |
| Missing pairs reported | 0 |
| Stale thermal frames reported | 0 |
| Unhealthy thermal frames reported | 0 |
| Burner used for analysis | Rear right, manual override |

![Thermal statistics and recorded labels](assets/heating-timeline.png)

The operator recorded still-water, simmer, and rolling-boil labels. These are annotations, not classifier predictions. The operator noted that automatic burner inference confused the two right-side burner regions; the saved analysis used a manual rear-right override. This is a useful failure case to preserve.

The saved rolling-boil region median was 74.06°C. It is a thermal image region statistic and must not be interpreted as the actual bulk water temperature. Region placement, surface emissivity, reflections, calibration, and limited resolution affect the measurement. The experiment supports that a labeled session and thermal analysis were saved; it does not establish detection accuracy, calibrated thermometry, or generalization to another stove.

## Current implementation targets

The RGB background reader targets 8 Hz. The thermal reader requests 8 Hz with a 4 Hz fallback. These settings are distinct from the approximately 1 Hz recording cadence in the historical example. Measure actual capture cadence, browser latency, and RGB/thermal timestamp skew on the remounted build before making performance claims.

## Evaluation plan for the remounted build

1. Record the hardware, OS, commit, mount dimensions, calibration metrics, pan material, water quantity, burner, lighting, and recording cadence.
2. Film a supervised heating/cooking session with synchronized screen footage. Mark observable stages independently of system predictions; document annotation uncertainty.
3. Check sequence continuity, file-pair completeness, sensor health, stale frames, timestamp skew, and storage use.
4. Compare predicted transitions against independent labels. Report early/late/missed cues and false positives, alongside sample counts. Split by whole session if tuning thresholds; adjacent frames from one session should not be treated as independent held-out evidence.
5. Repeat with different cookware, lighting, steam, stirring, and target positions. Include failed runs and corrections.

Pending controlled measurements: independent calibration error, detection precision/recall, instrumented timing error, CPU/memory use, and end-to-end latency. The report-relative example above is not a controlled accuracy result.
