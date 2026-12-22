# Interface gallery

These are screenshots of the actual CookAlong UI with real sensor responses on
December 22, 2026. No sensor values or cooking results were generated for them.
These captures preceded the latest RGB/thermal recalibration; no aligned overlay
is presented in them.

## Desktop Kitchen view

![Desktop Kitchen view showing the RGB cooktop image](assets/kitchen-desktop.png)

1440 × 1050 browser viewport. RGB-only view; no cooking session is running.

## Mobile cooking flow

<img src="assets/cook-mobile.png" width="390" alt="Phone-sized CookAlong water flow with step controls and Start CookAlong button before a session begins.">

390 × 1050 emulated browser viewport, not a physical-phone photograph. The
water flow is selected but has not been started. The interface sees a saved
alignment; the owner has reported that the physical alignment needs rechecking.
Its readiness indicator is not evidence that calibration is currently valid.

## Calibration entry point

![Mount setup and camera alignment choices](assets/calibration-desktop.png)

The calibration workspace separates physical mounting from camera alignment.
This image shows the entry screen, not a completed calibration or measured error.

## Capture provenance

`scripts/capture_showcase.py --file-bridge` rendered the repository's UI in
Chromium with an isolated temporary profile. A read-only Python bridge relayed
unchanged GET responses from the real local CookAlong server because Chromium's
own HTTP navigation stalled on this host. The bridge did not start a run, change
calibration, or send a cloud question. Images were copied from the captures
without compositing or replacing the camera pixels.

Only these selected screenshots are published. Raw source recordings and
capture manifests stay in ignored `media/source/`. The cancelled uncalibrated
boiling take is excluded. A hardware photograph showing the Pi, both sensors,
wiring, and mount will be supplied separately by the owner.
