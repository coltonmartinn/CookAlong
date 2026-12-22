# Cooking demo production

## Current capture status

The initial December 22 water-heating take was cancelled because the cameras
were not calibrated. It remains private with a do-not-publish note and is excluded.
A later take after owner recalibration supplies the published demonstration.
It exposed early estimates, RGB framing drift, and a screenshot timeout; these
are retained in the [results](results.md). Overlapping raw capture covered the
operator's rolling-boil report and cooling after the UI capture ended.

The final edit is about 66 seconds. It combines actual RGB footage, a labeled
UI still, time-compressed UI captures, an actual text Chef response shown as a
cropped still, and a labeled post-run plot. It is silent, acceleration is marked,
and no sensor values or responses are fabricated. The owner is adding hardware
photos, exact purchase details, and real phone voice footage separately.

## Capture tooling

The optional tools preserve real data; they do not generate sensor readings:

```bash
.venv/bin/python -m pip install -r requirements-media.txt
# Read-only RGB screenshot; does not start a cooking run.
.venv/bin/python scripts/capture_showcase.py --file-bridge --page kitchen --view camera --output media/source/rgb-shot
# Independent raw capture; stop with Ctrl-C. Keep household source footage private.
.venv/bin/python scripts/record_demo.py --duration 600 --output media/source/new-calibrated-take
# Film the actual water flow, including displayed ETA and a paired backend run.
# Refuses an existing run. Starts/stops its own run; never operates the burner.
.venv/bin/python scripts/film_cook.py --duration 1200 --output media/source/water-ui
```

Chromium networking stalls on the current capture host. `--file-bridge` renders
the same local UI files and relays real, unchanged localhost GET responses
through Python. The bridge is read-only; it does not start a session, change
calibration, or call the cloud Chef. Its transport is recorded in `capture.json`.
Do not use that mode to measure normal browser latency. The temporary browser
profile disables Chromium sandboxing for compatibility with the capture host;
use it only with the trusted local project files, then let the tool close it.

`film_cook.py` explicitly enables only its recording and cooking-context POST
routes in the bridge. It logs the actual `chefContext()` output, displayed ETA,
stage source, and manual/automatic correction counts next to timestamped screen
captures. Its paired backend run stays under ignored `runs/`. Ctrl-C or SIGTERM
stops only the run the script created. It sends no cloud questions.

`encode_capture.py` reconstructs UI or RGB clips from actual sample intervals,
without motion interpolation. `--speed` can compress a source clip before
encoding; carry that factor into the editor's `source_speed` field so the final
badge and VTT disclose the effective playback speed. Labeled UI/Chef stills and
post-run analysis use a custom segment `label`. The example plan is illustrative;
the published export uses reviewed real sources and the captioned still holds
described above.

`capture_showcase.py --page phone --file-bridge --chef-question "..."` is a
separate opt-in that sends one explicitly authorized question and fresh stove
image to the configured Chef provider. It saves the actual response and its
cloud/fallback mode. Get permission for that data transfer first; a normal
screenshot capture remains read-only. The local capture bridge blocks remote
font requests and uses the page's fallback fonts.

## What the boiling demonstration establishes

The main story is the integrated system: aligned views, a real heating trend,
correctable cooking stages, a saved sensor session, and a genuine phone Chef
question. Keep the spoken/dictated/typed input method explicit. The phone's
studio route sees a fresh stove image and heat summary; it does not receive the
guided recipe's ETA. See [Chef context routes](chef.md).

An ETA comparison is an observation from one run, not a prediction-accuracy
benchmark. Record the displayed estimate at a specified time, independently
annotate the observed rolling-boil time, and report their difference. If the
app withholds an estimate, reports uncertainty, or needs a stage correction,
retain that behavior in the record. Do not infer boiling from a thermal reading
alone, or silently relabel the app's prediction as operator ground truth.

## What to record

Record a real supervised cooking session after mounting and recalibrating the device. A 60–90 second final edit can come from a much longer source. Landscape 1080p footage is useful; hold the phone steady, keep the stove visible, and avoid notifications or private conversation in frame.

Capture these assets:

| Shot | Suggested usable length | Purpose |
| --- | ---: | --- |
| Installed hardware and cooktop | 5–8 s | Establish the physical build |
| RGB and thermal/overlay screen view | 8–12 s | Show both real sensor feeds |
| Pan preheating or water heating | 10–15 s | Show change over time |
| Guided step or real Chef question | 10–15 s | Demonstrate actual behavior |
| A correction or calibration verification | 5–10 s | Explain an engineering detail |
| Saved session and analysis | 8–12 s | Close the loop with evidence |

Film the cooking and screen-record CookAlong concurrently if possible. A visible hand movement at the beginning of both recordings is a simple sync reference. Retain full source files and their relative timing. If only cooking footage is available, captions can explain the build and visible actions; they cannot establish that an unseen thermal reading or automatic cue occurred.

Afterward, supply the files through the conversation or place them under ignored `media/source/` and share their paths. There is no need to narrate: explanatory captions are sufficient. The export is silent by default so household audio is not included.

## Edit workflow

`media/edit-plan.example.json` is an example timeline, not a verified cut of a recording. Copy it to ignored `media/edit-plan.json`, change `input` to the real recording path, and replace every time and caption after reviewing the footage. Each segment uses source seconds, an optional speed multiplier, and a caption. Segments may use different input files, so cooking footage and screen recordings can be intercut.

```bash
python3 scripts/render_demo.py --plan media/edit-plan.json --output docs/assets/demo.mp4
```

Requires `ffmpeg` and `ffprobe` with drawtext/libx264 support; no Python packages or cloud access. The renderer preserves the image aspect ratio, adds a caption band below the footage, marks the result **RECORDED DEMO**, and adds a speed label when footage is accelerated. It produces H.264 MP4, an accessibility WebVTT sidecar, a poster, and a still from each segment. It does not generate thermal overlays, sensor values, or system responses. Any time compression is disclosed.

The captions are explanatory annotations, not verbatim transcription. Burned captions remain visible when the MP4 is uploaded directly to GitHub; the VTT is useful to other players. Output omits source audio and metadata. Review the whole export for faces, private screens, addresses, and unsupported claims before publication.

`--force` replaces an existing export bundle. Files are prepared in a temporary directory before installation. Use short segments on a Pi; software encoding can take time. The renderer is an edit tool, not a synchronization or telemetry replay engine.

## Preview without hardware

```bash
python3 -m http.server 8096 --directory docs
```

Open `http://127.0.0.1:8096/demo/`. Before the real export exists, the page clearly reports that the recording is pending. It does not connect to the stove or cloud. GitHub renders repository HTML as source; host this static directory or upload the MP4 to the README to make playback available publicly.

## Final README assets

Choose a clear installation photo for `docs/assets/build.jpg`, real desktop and phone screenshots, and the strongest calibration view. After export, embed the reviewed `demo-poster.jpg` linked to the video and replace the README's pending-media paragraph. Keep only selected final media in Git; raw recordings remain ignored. A large video can be attached to a GitHub release or uploaded to the README instead of being committed.
