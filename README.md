# CookAlong

**Two cameras. One cooktop. A local cooking assistant built on Raspberry Pi.**

[![Software tests](https://github.com/coltonmartinn/CookAlong/actions/workflows/tests.yml/badge.svg)](https://github.com/coltonmartinn/CookAlong/actions/workflows/tests.yml)

CookAlong brings a visible-light camera and a 32 × 24 thermal camera into one local web interface. Align the cameras, watch temperature trends, follow cooking steps, and save paired RGB/thermal sessions for analysis. An optional cloud Chef can answer questions using recipe context and a fresh stove image.

**Status: experimental alpha.** CookAlong does not control the stove. Stay with the stove and independently verify food temperature and doneness.

[Build the hardware](docs/hardware.md) · [Screenshots](docs/gallery.md) · [Engineering](docs/architecture.md) · [Results](docs/results.md) · [Alpha release](https://github.com/coltonmartinn/CookAlong/releases/tag/v0.1.0-alpha) · [Contribute](CONTRIBUTING.md)

![CookAlong displaying a real water-heating session with RGB and thermal overlay and an experimental ETA](docs/assets/cooking-overlay.png)

*Actual prototype UI during heating. This run exposed early boiling cues and framing drift; the [full results](docs/results.md) document both. [More screenshots](docs/gallery.md).*

## Watch the hardware demonstration

[![Watch the captioned CookAlong demonstration](docs/assets/demo-poster.jpg)](https://coltonmartinn.github.io/CookAlong/demo/)

**[Watch the ~66-second demo and explore the data](https://coltonmartinn.github.io/CookAlong/demo/).** Real sensor footage, disclosed UI snapshots, a genuine text Chef interaction, and post-run analysis. Accelerated footage is labeled; the export is silent. Phone voice footage and hardware photos will be added separately by the owner.

## Explore without buying hardware

The [interactive experiment explorer](docs/demo/index.html) lets you scrub through a real saved heating run, inspect thermal-region values, and compare them with operator annotations. It uses included numeric data and runs without a Pi, cloud account, or backend:

```bash
git clone https://github.com/coltonmartinn/CookAlong.git
cd CookAlong
python3 -m http.server 8096 --directory docs
```

Open **http://localhost:8096/demo/**. This is a numeric explorer, not a replay of kitchen video or a live connection to the stove.

## See the engineering

![Recorded cooking experiment: thermal trends and operator labels](docs/assets/heating-timeline.png)

*A real saved heating run: 2,184 recorded frame pairs over about 36 minutes. The chart compares thermal features with operator-provided labels; it is not an accuracy benchmark. [Data and reproduction instructions](examples/heating-run/README.md).*

The new [demo dataset](examples/boiling-demo/README.md) makes the current limitations reproducible: the ETA and boil cue were early, and camera framing changed during the take. It is one prototype run, not an accuracy benchmark. Hardware photos and exact purchase details are pending. See the [capture tools and edit notes](docs/demo-production.md).

## What is implemented

- **RGB, thermal, side-by-side, and overlay views** in a browser, with thermal pixel inspection and sensor health.
- **Two alignment profiles:** four cooktop points or nine pan-surface points, with homography fitting, residual correction, and verification metrics.
- **Guided cooking:** pan preheat, water, eggs, pasta, saved recipes, stage corrections, spoken cues, and session recovery.
- **Paired recording:** RGB JPEGs, raw Celsius arrays, timestamps, labels, and session metadata.
- **Offline analysis:** region temperature statistics, heating slopes, thermal freshness checks, and timeline reports.
- **Optional Chef:** recipe retrieval plus an on-demand image and thermal summary sent to Gemini through the Developer API or Vertex AI. Local viewing and recording work without cloud Chef configuration.

These are implemented capabilities, not claims that every recipe or kitchen has been validated. [Known limitations and observations](docs/results.md).

## Talk to the Chef

Open `/chef/`, choose **Talk to the chef**, and scan the QR code with a phone
on the same network. The phone assistant shows the stove, accepts spoken or
typed questions, and can speak its answer. Each configured cloud question uses
a fresh RGB frame and the available thermal summary. The app offers keyboard
dictation and Siri Shortcut instructions when browser voice input is unavailable.

The phone's open-kitchen route answers about the visible stove; the cooking
interface's Chef route also supplies the active recipe, step, and available ETA.
The large desktop button currently connects the phone assistant. It does not
capture the desktop microphone. [Setup, data flow, and demo details](docs/chef.md).

## Try the analysis without hardware

```bash
git clone https://github.com/coltonmartinn/CookAlong.git
cd CookAlong
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-analysis.txt
.venv/bin/python scripts/plot_example.py
```

This regenerates the chart and the explorer's data file from the included numeric example. The example contains no kitchen images or cloud credentials.

## Build and run on a Pi

The development machine identifies as a **Raspberry Pi 5 Model B**. The current camera adapter targets an **OV5647 CSI camera**, and the thermal reader targets an **MLX90640**. Exact module vendors, mount dimensions, and purchase costs are still being documented.

```bash
git clone https://github.com/coltonmartinn/CookAlong.git ~/CookAlong
cd ~/CookAlong
./scripts/install.sh
```

The installer uses `sudo` to install OS packages including Picamera2, configure I²C, and install a service that starts at boot. Use Raspberry Pi OS with working Picamera2/libcamera support. Read [the build guide](docs/hardware.md) and [installer](scripts/install.sh) first; a fresh-image installation has not yet been validated.

Open `http://127.0.0.1:8095` on the Pi, or `http://<Pi-address>:8095` on your trusted local network. The main experience is at `/`; the newer Chef interface is at `/chef/`.

After moving the mount, clear the old alignment and calibrate again. See the [operating guide](docs/usage.md) for installation, alignment, recording, service management, and troubleshooting. The local HTTP server has no authentication; keep it on a trusted network and do not expose it to the internet.

## How it fits together

```mermaid
flowchart LR
    RGB[OV5647 CSI camera] --> C[Background RGB reader]
    IR[MLX90640 I²C sensor] --> T[Background thermal reader]
    C --> S[Python local server]
    T --> S
    S --> UI[Browser: views, calibration, cooking]
    UI --> R[Paired run recorder]
    R --> A[Offline analysis and reports]
    UI --> Q[Optional question to cloud Chef]
```

The application uses geometric calibration, thermal trends, and rule-based cooking signals. Recorded sessions support future evaluation; they do not automatically train a model. [Architecture and tradeoffs](docs/architecture.md).

The main engineering challenges are aligning cameras with different resolutions and viewpoints, retaining timestamps from independent sensor readers, and making uncertain cooking cues understandable and correctable. The architecture notes explain the single-plane calibration assumption, thermal reflections, sampling tradeoffs, and recovery behavior.

## Develop and contribute

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-dev.txt
.venv/bin/python -m unittest discover -s tests -v
```

Tests use injected sensor implementations for hardware-independent checks. Browser checks run when Chromium is installed; they otherwise report skips. Full device acceptance is separate:

```bash
./scripts/verify_install.sh --hardware
```

Run device acceptance with no active cooking session; it starts and stops a smoke recording. See [CONTRIBUTING](CONTRIBUTING.md), [the roadmap](docs/roadmap.md), and [release preparation](docs/release.md).

Useful contribution starting points: [framing-change detection](https://github.com/coltonmartinn/CookAlong/issues/2), [whole-session ETA evaluation](https://github.com/coltonmartinn/CookAlong/issues/3), and [reproducible hardware details](https://github.com/coltonmartinn/CookAlong/issues/4).

**Verified on the development Pi:** 84 software tests pass, including Chromium checks; both sensors pass acquisition checks and a one-frame recording smoke test. These checks do not validate the current physical alignment or cooking detection accuracy. See [validation details](docs/validation.md).

## License

[MIT](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) and [security and privacy](SECURITY.md).
