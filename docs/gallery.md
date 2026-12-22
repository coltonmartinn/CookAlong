# Interface gallery

These are screenshots of the actual CookAlong UI with real sensor responses on
December 22, 2026. No sensor values or cooking results were generated for them.
The gallery includes initial setup screenshots and later demo captures. The
demo's ETA and boiling cue were early, and RGB framing shifted during the take.
These images demonstrate the implementation, not calibrated thermometry or
detection accuracy.

## Recorded cooking interface

![Real water-heating UI with an RGB/thermal overlay and experimental ETA](assets/cooking-overlay.png)

An actual UI frame during the supervised demonstration. Numeric context was
sampled separately from screenshot rendering, so a still's instantaneous ETA
need not exactly match the nearest CSV row. No values or camera pixels were
replaced. See [the recorded results](results.md).

## Real phone Chef answer

<img src="assets/chef-phone.png" width="430" alt="Phone Chef displaying the actual text question and Gemini answer about recognizing a rolling boil.">

The question was sent through the actual phone UI using text input. The server
reported `cloud-vision`, `provider=developer`, and `camera_used=true`. This is
evidence of a working image-based request, not a recorded human voice interaction
or proof of correct visual judgment. The owner is supplying voice footage later.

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
Chromium with an isolated temporary profile. A Python bridge relayed real local
server responses because Chromium's own HTTP navigation stalled on this host.
Initial setup captures were read-only. The demo explicitly enabled recording
routes, and each Chef capture explicitly enabled its one real cloud question.
The tools did not change calibration. Remote font requests were blocked and the
pages used fallback fonts. Published screenshots were copied without compositing
or replacing camera pixels; the video uses disclosed cropping, still holds,
caption bands, and speed changes.

Only selected screenshots and the reviewed captioned export are published. Raw source recordings and
capture manifests stay in ignored `media/source/`. The cancelled uncalibrated
boiling take is excluded. A hardware photograph showing the Pi, both sensors,
wiring, and mount will be supplied separately by the owner.
