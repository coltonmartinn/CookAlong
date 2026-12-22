# CookAlong operating guide

CookAlong is a standalone Raspberry Pi cooking assistant for an OV5647 RGB
camera and an MLX90640 thermal camera. Its local web interface supports live
RGB/thermal viewing, camera-to-thermal alignment, labeled captures, synchronized
cooking runs, run analysis, and a local recipe library.

CookAlong is experimental software, not a safety device. Stay with the stove,
follow the appliance manufacturer's instructions, and independently verify food
temperature and doneness.

Interface chrome—including legends, scales, controls, and status text—belongs
outside the camera viewport so every captured pixel remains visible at all times.
In Thermal, Side by side, and Overlay views, click a thermal pixel to pin its
coordinates and live temperature. The selected-pixel crosshair and temperature
label are an intentional exception to the no-viewport-chrome rule and match the
hottest-pixel marker.
Overlay view estimates the ambient thermal background on every frame and makes
temperatures within 2.5°C of it transparent. This keeps the RGB camera clear
without cutting off cooler pan edges merely because they are below the fixed
cooking-scale floor. Visible temperature readings retain their normal heatmap
colors and opacity.
The standalone Kitchen view uses a 65–120°F body-heat scale so hands and other
warm objects remain easy to see. Cook and calibration views retain the broader
100–450°F cooking scale. The current range is shown below the viewport.

## Mobile product direction

CookAlong is expected to become a mobile app. New interface work should therefore
remain touch-first, responsive, usable without hover, and comfortable in a
single-column phone layout. Primary controls should use at least 44px touch
targets, camera pixels should remain unobscured except for intentional thermal
markers, and sensor/prediction logic should stay separable from the browser UI so
it can later sit behind a native mobile client.

## Cook-first experience

CookAlong opens on **Cook**, where a local preflight checks the kitchen camera,
thermal sensor, and saved alignment before a guided flow begins. Choose pan
preheat, water, eggs, pasta, or a saved recipe to enter the focused Cook Mode.
Cook Mode keeps one instruction visible at a time, provides a large contextual
action, holds the display awake when supported, and can speak the current
instruction. Readiness transitions use visible, spoken, and optional device
vibration cues. An always-visible cooking-stage strip lets the cook confirm or
correct the current stage for built-in and custom recipes without opening
Developer Mode.

The first browser visit includes a four-part product introduction and a check of
the currently connected kitchen. It can be replayed from Settings. During a
session, Cook Mode shows the current and upcoming steps, elapsed time, pause,
stage undo, signal freshness, and an actionable Ready / Still learning / Check
the sensor trust state. Leaving or finishing an active cook requires
confirmation, and a saved-session summary keeps the result visible before the
user returns home or opens Activity.

For alpha testing, a healthy kitchen check collapses to a compact ready state
and the kitchen camera remains hidden in Cook Mode until requested. Active cooks
recover their flow, step, stage, timer, and recording after a refresh or local
connection interruption. The completion screen collects an optional usefulness
rating, while Settings → Alpha support provides health checks, update status,
reload, troubleshooting, and issue reporting. Recipe completion feedback records
helpfulness and whether automatic cues were early, about right, late, or missed;
it is linked to the saved run as `feedback.json` and embedded in `run.json` as a
structured training signal. A global copy remains under `feedback/`. Diagnostic
reports contain app and sensor state but never kitchen images.

Cue sounds and vibration are independent preferences. Cook Mode also offers a
persistent Hands-busy display that removes the camera and secondary details,
enlarges the active instruction and stage controls, and retains essential
actions. Automatic stage changes animate the selected stage and explain the
thermal reason and confidence. A shared notification system confirms important
actions, warnings, saved sessions, and recoverable errors, with Undo attached
to stage-change notifications.

Cooking runs start from the primary **Start CookAlong** action and record in the
background. Water and pan stages advance automatically from calibrated thermal
signals; cooks can still correct a stage when Developer Mode is enabled. Finish
the session to save the run and open Activity.

Calibration, raw sensor views, ground-truth labels, training captures, manual
recording, and live diagnostics remain available without crowding the everyday
flow. Open **Settings & developer → Advanced & developer** and enable
**Developer mode** to expose them during Cook Mode. On phones, the destinations
stay in a safe-area-aware navigation bar; Cook Mode hides that navigation to
keep the current instruction and cooking controls in focus.

## Pan Preheat assistant

Choose **Preheat a pan** in Live to track the calibrated pan region against one
of three cooking ranges: Gentle (120–150°C), Medium (160–190°C), or High/Sear
(200–230°C). The assistant reports the measured surface temperature, heating
rate, trend, active burner, and readiness state, with warnings for rapid rise and
overshoot. After collecting a stable trend, it estimates when a heating pan will
enter the band or when an overheated cooling pan will return to it. Pan material,
finish, reflections, oil, and food can change infrared readings, so these ranges
are experimental surface guidance rather than safety or doneness measurements.

## Hardware and operating system

The current setup is designed for:

- A 64-bit Raspberry Pi running Raspberry Pi OS or Debian Bookworm
- A Raspberry Pi OV5647 camera connected through CSI
- An MLX90640 on the Pi's I2C bus
- Python 3.11 or a compatible newer Python 3 release

The service listens on TCP port `8095`. The browser is deliberately not launched
at boot; open `http://127.0.0.1:8095` manually on the Pi.

## Clone and install

```bash
git clone https://github.com/coltonmartinn/CookAlong.git ~/CookAlong
cd ~/CookAlong
./scripts/install.sh
```

The idempotent installer:

- installs the required Raspberry Pi OS packages;
- enables I2C and checks `/dev/i2c-1` and `/dev/video0`;
- creates `~/CookAlong/.venv` and installs pinned Python dependencies;
- removes an obsolete per-user `cookalong.service`, if one exists;
- installs and starts `/etc/systemd/system/cookalong.service`; and
- enables CookAlong to start at boot without a graphical login.

The installed service is rendered with the repository's resolved absolute path
and the user who invoked the installer. Re-run the installer after moving the
repository or changing `requirements.txt` or the unit template. A reboot may be
needed the first time I2C is enabled or group membership is changed.

## Service management

```bash
sudo systemctl status cookalong.service
sudo systemctl restart cookalong.service
sudo systemctl stop cookalong.service
sudo systemctl start cookalong.service
journalctl -u cookalong.service -f
```

The service runs `web/server.py` with `.venv/bin/python`, restarts after a
failure, and writes application data beneath the repository.

## Verify an installation

Run the software, systemd, API, and repository checks:

```bash
./scripts/verify_install.sh
```

Add the hardware acceptance test to require healthy live RGB and thermal frames
and create an identifiable start/capture/stop smoke run:

```bash
./scripts/verify_install.sh --hardware
```

The hardware test creates a small ignored run named with a
`migration-smoke-...` label.

## Using CookAlong

Open `http://127.0.0.1:8095` in a browser on the Pi. Browser camera access
normally requires localhost or HTTPS; plain HTTP through the Pi's LAN address may
be rejected by the browser.

To open CookAlong from another device on the same network, find the Pi's current
address with `hostname -I` on the Pi, then open `http://<Pi-address>:8095` on
that device. The address can change when the Pi joins a different Wi-Fi network
or an iPhone hotspot; no server setting needs to change because CookAlong listens
on all network interfaces. If the page does not load, check that both devices
are connected to the same hotspot and that the service is running. Features
that request the viewing device's camera may require HTTPS or localhost.

For the current iPhone hotspot, if `<Pi-address>` is the Pi's Wi-Fi address,
open `http://<Pi-address>:8095`. The previous `<previous-Pi-address>` address only
works from a network that can reach it; `172.17.0.1` may be a local container
bridge rather than the hotspot connection.

The viewer can show the OV5647, the MLX90640 heatmap, a side-by-side view, or a
thermal overlay. Kitchen view uses a 65–120°F body-heat scale; Cook and
calibration use a 100–450°F cooking scale. The thermal image is rotated 90
degrees clockwise and mirrored for the current cook-facing mount.

### Align the RGB and thermal images

Open **Calibrate**, then choose **Calibrate the mount** after installing or moving
the device. Work through the rigidity, lens, framing, and heat-clearance checklist
before collecting a new alignment. The live safe-area and center-line guides can
be toggled independently; use the camera zoom and cook-facing orientation controls
to lock the final view, then record the mount height and position in **Mount notes**.

If a previous setup is still active, select **Mount moved · clear old alignment**.
CookAlong archives the old calibration instead of deleting it, marks alignment as
not ready, and clears the physical checklist so an outdated profile cannot look
ready by accident.

Return to **Calibrate**, choose **Calibrate the cameras**, select an **Alignment
profile**, then select **Align thermal image**:

- **Pan surface** (recommended for cooking assistants) maps nine positions at
  the height of a warm, empty pan. Move the pan through the prompted 3×3 grid,
  click its center in the RGB image, and hold it still while eight new thermal
  frames are collected (normally one to two seconds).
- **Cooktop plane** maps the four burner centers and remains useful for burner
  location and residual-heat views.

The guided flow combines eight frames per point, fits a least-squares homography,
and uses the extra pan points for a smooth local residual warp that compensates
for modest lens and height-dependent error. The final verification screen shows
a 0–100 quality score, RGB reprojection RMSE, maximum error, and thermal-centroid
spread. Pause the warm target at several positions during verification; redo the
profile if the overlay does not settle over it accurately.

Both profiles are saved together in `calibration/thermal-alignment.json`.
Existing four-point files load automatically as the cooktop profile. Repeat the
affected profile whenever a camera is moved, reoriented, or zoomed.

RGB capture runs at 8 Hz. Thermal capture requests 8 Hz and automatically falls
back to the previously reliable 4 Hz when the MLX90640/I²C bus reports frame
read failures; Live diagnostics show the active rate. Diagnostics also show the
actual timestamp difference as `RGB Δ`. A marker that aligns after the pan stops
but trails during movement indicates timing skew rather than spatial
calibration. For measurement and cooking guidance, let the pan settle before
trusting a specific mapped pixel.

### Record and analyze a cooking run

Choose a cooking-state label and press **Start cooking run**. CookAlong stores a
JPEG and the current raw 32×24 Celsius array for each recorded frame. Press
**Stop cooking run** to finalize its metadata.

Analyze a completed run with:

```bash
cd ~/CookAlong
.venv/bin/python analyze_run.py runs/<run-id>
```

The analyzer writes `features.csv`, `summary.json`, `report.md`, and
`thermal-timeline.png` under the run's `analysis/` directory.

### Build a still-water baseline

After collecting labeled still-water photos:

```bash
cd ~/CookAlong
.venv/bin/python calibrate_still.py
```

The generated median reference, water mask, variability map, and noise
threshold are stored under `calibration/still-water/`.

### Run the original ROI boil detector

Capture a framing image and choose a rectangle inside the visible water surface:

```bash
ffmpeg -hide_banner -loglevel error -f v4l2 -i /dev/video0 \
  -frames:v 1 -y /tmp/pot.jpg
cd ~/CookAlong
.venv/bin/python boil_detector.py --roi 200,120,240,200
```

Replace the example ROI. The detector refreshes `/tmp/boil-preview.jpg` and
appends state changes to `boil-events.csv`. Motion, steam, exposure changes,
stirring, and camera vibration can all cause false detections.

## Chef assistant and iPhone voice

### New Chef view

Open `http://<Pi-address>:8095/chef/` for the new single-page Chef experience.
Its RGB, thermal, and calibrated overlay views use the Pi feeds. **Talk to the chef**
generates a QR code for the phone page. Connect the phone to the same Wi-Fi or
hotspot, then scan the code with its camera. The address is also shown for
copying or typing. The prior Chef view is at
`/chef.html`; the original CookAlong interface remains at `/` as a fallback.
The phone page also fits in one screen; longer conversations scroll within the
conversation area.

The phone page shows the current stove camera and lets you ask questions. Each
question sends a fresh camera frame and the current thermal summary to the
configured cloud chef; the camera image is not streamed continuously to the
cloud. The answer is spoken on the phone when browser speech is available. The
heat value is the hottest visible thermal pixel, not a food or pan temperature.

On an iPhone using the Pi's plain HTTP hotspot address, browser microphone
access may be unavailable. Tap **Talk to the chef** on the phone page, use the
iPhone keyboard microphone to dictate into the question field, then send. For
hands-free questions, the phone page also shows Siri Shortcut setup steps. Use
the new `/api/chef/studio/ask` URL in that shortcut so each answer includes the
latest stove frame and heat summary without needing the classic Cook Mode open.


Cook Mode now has **Ask about this cook**. It retrieves relevant steps from the
built-in flows and saved recipes, then combines them with the current step,
calibrated thermal trend, and a fresh OV5647 frame when a cloud model is
configured. This is retrieval over recipe text; it does not train a model on
cooking runs. The frame is sent to the cloud only when someone asks a question.
Answers fall back to local recipe guidance if the project or connection is missing.
An ETA is spoken only when a current, calibrated heat signal supports it.

Set up Gemini through the Google Cloud project behind your Firebase project. The
project must be on the Blaze plan with a linked Cloud Billing account. Enable the
Vertex AI API for that project. On the Pi, use Google Cloud Application Default
Credentials (ADC) for the Google account that can access the project. That account
needs the **Vertex AI User** role. Use `gcloud auth application-default login
--no-launch-browser` to authorize from another device's browser, then keep the
resulting credential file private. Use an authentication method supported by your project and organization; consult the current Vertex AI authentication documentation. Install the Google Cloud CLI if it is not already present;
its ARM build is available in Google's installation guide. On the CookAlong Pi,
the CLI is installed at `~/google-cloud-sdk/bin/gcloud`.

Set up the model on the Pi:

```bash
cd ~/CookAlong
test -f .chef.env || cp .chef.env.example .chef.env
chmod 600 .chef.env
# Confirm .chef.env has GOOGLE_CLOUD_PROJECT=YOUR_PROJECT_ID.
# Leave GOOGLE_APPLICATION_CREDENTIALS empty when using gcloud ADC.
~/google-cloud-sdk/bin/gcloud auth application-default login --no-launch-browser
~/google-cloud-sdk/bin/gcloud auth application-default set-quota-project YOUR_PROJECT_ID
./.venv/bin/pip install -r requirements.txt
./scripts/activate_chef.sh
```

The activation script adds a small systemd override and restarts CookAlong; it
does not reinstall packages over the hotspot. The service reads `.chef.env` at
startup. Both local configuration and the suggested credential filename are
ignored by Git. You can change `COOKALONG_CHEF_MODEL` to another vision-capable
Gemini model available in your project. The web page never receives the Google
credentials. Chef requests send the question, selected recipe excerpts, current
cook state, and one camera image to Gemini through Vertex AI. If a vision request
fails, the phone page reports missing credentials, project access, quota, or
connection problems. CookAlong also reads its local `.chef.env` file if the
service environment omits these settings. Charges appear under this project's
Cloud Billing account and in the Firebase Usage and Billing dashboard.

For voice on the iPhone while using the current HTTP hotspot page, create a
shortcut named **Ask CookAlong** with these actions in order:

1. **Dictate Text** to capture the question.
2. **Get Contents of URL** at `http://<Pi-address>:8095/api/chef/ask`; set the
   method to **POST**, the request body to **JSON**, and the `question` field to
   the dictated text variable.
3. **Get Dictionary Value** for the `answer` key from the response.
4. **Speak Text** using that value.

Say “Hey Siri, Ask CookAlong” to run it. Keep Cook Mode open so it can send the
current recipe step to the Pi; if the browser stops updating, the assistant
labels the step as last reported and withholds stale heat estimates. The
explicit commands “go to the next step” and “go back” change the open Cook Mode
flow; “what's next?” only asks a question. The page must stay open for commands
to take effect.

The browser's microphone button appears only when a secure browser context
supports speech recognition. On the hotspot's plain HTTP URL, use the iPhone
shortcut for voice. CookAlong also speaks automatic ready cues from the web
page when sound cues are enabled and the page is active.

## Local data

All data paths are repository-relative:

| Path | Contents |
| --- | --- |
| `runs/` | Synchronized RGB/thermal runs and generated analysis |
| `captures/` | Manually captured labeled images |
| `recipes/` | Locally created recipes |
| `calibration/thermal-alignment.json` | Current RGB/thermal alignment |
| `calibration/still-water/` | Generated still-water baseline |

These paths, `.venv/`, caches, logs, and temporary files are excluded from Git.
Back them up separately before replacing storage or deleting the repository.

## Troubleshooting

Check the service and its latest log messages:

```bash
systemctl is-active cookalong.service
systemctl show cookalong.service -p ExecStart -p WorkingDirectory -p MainPID
journalctl -u cookalong.service -n 100 --no-pager
```

Check hardware visibility and permissions:

```bash
ls -l /dev/video0 /dev/i2c-1
groups
v4l2-ctl --device=/dev/video0 --all
i2cdetect -y 1
```

If the device groups or I2C configuration were just changed, reboot and run the
verification again. If port `8095` is occupied, identify the process with:

```bash
sudo lsof -nP -iTCP:8095 -sTCP:LISTEN
```

## Update

Preserve or back up local data, then update and re-run the installer:

```bash
cd ~/CookAlong
git pull --ff-only
./scripts/install.sh
./scripts/verify_install.sh --hardware
```
