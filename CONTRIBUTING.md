# Contributing to CookAlong

CookAlong is an experimental RGB/thermal cooking assistant. Useful contributions include reproducible bug reports, calibration improvements, recording-quality checks, accessibility, documentation, and tests using simulated sensors.

## Development

The current CI matrix tests Python 3.11 and 3.12:

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-dev.txt
.venv/bin/python -m unittest discover -s tests -v
```

This setup runs hardware-independent tests without installing Pi drivers. Chromium enables the browser checks; missing Chromium produces explicit skips. To work with camera frames or the actual device, use the Pi requirements and installation guide in `docs/usage.md`.

Browser checks wait for their explicit UI assertion signal and close the
isolated browser afterward. They do not depend on Chromium becoming idle while
the app's background polling continues. Test traffic to remote HTTP services is
blocked.

Keep changes focused. Explain the observed problem, resulting behavior, and validation in the pull request. For calibration or detection changes, include the test setup and failure cases. State whether a result uses recorded data, synthetic data, or live hardware. CI tests software behavior; it does not certify cooking performance.

## Interface and data

Keep the interface usable on a phone, with touch targets of at least 44px. Keep controls outside camera pixels except intentional thermal markers. Do not require cloud credentials for local viewing or recording.

Keep personal runs, captures, recipes, feedback, credentials, and calibration files out of commits. Put deliberately reviewed, minimal examples under `examples/`, with provenance and limitations. Do not attach private kitchen imagery to issues by default.

## Reports

Use the issue templates for bugs and build reports. Include OS, Pi and sensor models, relevant software version, reproduction steps, and sanitized logs. Never include `.chef.env`, credential files, access tokens, or household images without permission. Treat contributors respectfully and discuss technical disagreements constructively.
