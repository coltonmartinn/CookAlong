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
| Cloud Chef check | Current configured project returned 403; app correctly showed local fallback | No successful cloud-vision demonstration claimed |
| Physical alignment | Owner has since recalibrated; four-point cooktop profile saved | Independent spatial verification still pending |
| Fresh Pi OS installation | Not run | Installer now explicitly requests the OS Picamera2 package |
| Cooking-state precision/recall | Not measured | Requires independent annotations and multiple sessions |

Commands:

```bash
./scripts/verify_install.sh --hardware
.venv/bin/python scripts/plot_example.py
.venv/bin/python scripts/audit_release.py
```

The hardware verification creates a short smoke run and requires no active
cooking session. It does not move the hardware or verify its calibration.
The December 22 boiling demonstration was cancelled and is excluded from
published evidence.

The release pattern scan examines publishable working-tree files and all
reachable Git blobs for selected credential signatures and private runtime
paths. Its findings are reported without printing secret values. It is not
a guarantee that every secret, private detail, or licensing concern can be
detected automatically. Selected screenshots were visually inspected before
inclusion.
