# CookAlong

CookAlong is a standalone Raspberry Pi cooking assistant for a Logitech C920 RGB
camera and an MLX90640 thermal camera. Its local web interface supports live
RGB/thermal viewing, camera-to-thermal alignment, labeled captures, synchronized
cooking runs, run analysis, and a local recipe library.

CookAlong is experimental software, not a safety device. Stay with the stove,
follow the appliance manufacturer's instructions, and independently verify food
temperature and doneness.

## Hardware and operating system

The current setup is designed for:

- A 64-bit Raspberry Pi running Raspberry Pi OS or Debian Bookworm
- A Logitech C920 available at `/dev/video0`
- An MLX90640 on the Pi's I2C bus
- Python 3.11 or a compatible newer Python 3 release

The service listens on TCP port `8095`. The browser is deliberately not launched
at boot; open `http://127.0.0.1:8095` manually on the Pi.

## Clone and install

```bash
git clone git@github.com:coltonmartinn/CookAlong.git ~/CookAlong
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

The viewer can show the C920, the MLX90640 heatmap, a side-by-side view, or a
thermal overlay. The thermal display uses a fixed 100–450°F cooking scale. Its
image is rotated 90 degrees clockwise and mirrored for the current cook-facing
mount.

### Align the RGB and thermal images

Enable the camera and choose **Align thermal image**. With every burner off and
cool, capture the cold baseline. For each prompted burner, click its center in
the RGB image, heat only that burner on low or medium, wait for a clear
temperature rise, and capture the thermal hot spot. Turn every burner off after
the final point and verify the result in Overlay mode.

Alignment is saved to `calibration/thermal-alignment.json`. Repeat alignment
whenever a camera is moved, reoriented, or zoomed.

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

## Public landing page

The Firebase-ready landing page for `cookalong.ai` lives in `landing/`. It is
kept separate from the Raspberry Pi application and deploys automatically from
GitHub after the Firebase project variable and service-account secret are
connected.

See [docs/DEPLOY_LANDING_PAGE.md](docs/DEPLOY_LANDING_PAGE.md) for the one-time
Firebase, GitHub, and GoDaddy setup.
