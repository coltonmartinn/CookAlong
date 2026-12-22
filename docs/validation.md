# Validation record

Development-device checks on December 22, 2026. This is a software and sensor
acquisition report, not a cooking accuracy benchmark or clean-install report.

| Check | Result | Scope |
| --- | --- | --- |
| Python unit and Chromium checks | 84 passed; no reported skips | Injected sensor tests and browser interactions |
| Systemd installation | Enabled, active; expected project interpreter and source path | Existing development installation |
| RGB endpoint | Healthy, 1280 × 720 | CSI acquisition and HTTP response |
| Thermal endpoint | Healthy, 32 × 24; endpoint reports 4 Hz fallback | Data availability, not measured end-to-end rate |
| Recording smoke test | One RGB/thermal pair saved and found in history | File recording and metadata |
| Historical example plot | Regenerated from 2,184 included numeric rows | Reproducibility of the published analysis export |
| New calibration-schema handling | Legacy and versioned cooktop profiles accepted; pan-only profile rejected | Four added regression tests |
| Interactive numeric explorer | Last-record values match the export; play/pause works; 390 px layout has no horizontal overflow | Chromium interaction check |
| Demo recorder | Two-second stove-off run started/stopped cleanly; real UI context and paired sensor frames saved | Tool smoke test, not cooking evidence |
| Video renderer | Generated a one-second captioned export, VTT, poster, and still from a generated test pattern | Ignored tool-test output, excluded from public evidence |
| Published demo export | 65.7-second H.264 MP4 decoded successfully; no audio stream; acceleration labels verified | Real footage, labeled still holds, and post-run analysis |
| Final showcase page | Actual video playback, experiment loading, and 390 px layout passed | Isolated Chromium check |
| Cloud Chef check | Developer API returned a real image-based answer (`cloud-vision`, `camera_used=true`); project billing remained disabled | Text interaction; actual phone voice capture deferred |
| Physical alignment | Owner has since recalibrated; four-point cooktop profile saved | Independent spatial verification still pending |
| Fresh Pi OS installation | Not run | Installer now explicitly requests the OS Picamera2 package |
| Cooking-state precision/recall | Not measured | Requires independent annotations and multiple sessions |

The recorded demo has 770 UI samples, 9,441 primary raw RGB/thermal samples,
and 1,098 overlapping continuation samples. The primary raw capture reported no
failed samples, stale thermal frames over 750 ms, or unhealthy thermal samples.
The UI capture experienced a late headless screenshot timeout; the raw
continuation covered the operator's boil report and cooling. The capture tool
now retains UI context after screenshot timeouts instead of abandoning the
recording at the first stalled screenshot. See the [actual demo results](results.md)
for early estimates and observed framing drift.

Commands:

```bash
./scripts/verify_install.sh --hardware
.venv/bin/python scripts/plot_example.py
.venv/bin/python scripts/audit_release.py
```

The hardware verification creates a short smoke run and requires no active
cooking session. It does not move the hardware or verify its calibration.
The initial uncalibrated December 22 take was cancelled and excluded. A later
take after owner recalibration is included with the observed framing drift and
early predictions documented.

The release pattern scan examines publishable working-tree files and all
reachable Git blobs for selected credential signatures and private runtime
paths. Its findings are reported without printing secret values. It is not
a guarantee that every secret, private detail, or licensing concern can be
detected automatically. Selected screenshots were visually inspected before
inclusion.
