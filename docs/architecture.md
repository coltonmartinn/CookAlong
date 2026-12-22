# Architecture and engineering decisions

## Capture and display

`web/camera_source.py` owns one background Picamera2 reader and JPEG encoder shared by browser clients. The adapter configures a 1280 × 720 RGB stream and the background reader targets 8 Hz. That target is not a measured end-to-end browser rate.

`web/thermal_source.py` reads the MLX90640 over I²C and exposes the latest 32 × 24 Celsius frame, capture timestamp, health, and error. It requests 8 Hz and drops to 4 Hz after read failures. Keeping the readers independent lets the interface describe a missing sensor without treating the remaining feed as current evidence from both cameras.

`web/server.py` provides local HTTP APIs, serves browser assets, and connects capture, recipes, feedback, recording, and optional Chef requests. `web/app.js` implements the main interface and guidance; `web/chef/` is the newer Chef interface. The service runs on port 8095 and binds to the network. It is intended for a trusted LAN and has no authentication layer.

## Alignment

The RGB and thermal cameras have different fields of view and resolutions. A four-point cooktop profile fits a perspective transform at the burner plane. The nine-point pan profile samples at pan height, fits a homography, and adds smooth local residual correction. The UI reports reprojection error and sampling spread for verification.

A transform fitted at one height cannot perfectly align every hand, pot rim, and pan surface. The cameras also capture at different times. A hot target that lines up when stationary but trails during movement suggests temporal skew. Calibration quality metrics describe sampled geometry; they are not a temperature-accuracy certificate.

## Cooking signals and recording

The system uses calibrated regions, temperature trends, heating slopes, thresholds, and user-correctable stages. The original `boil_detector.py` uses visual motion within a selected region. These are explicit experimental methods; collecting examples does not train a model automatically.

`web/run_recorder.py` writes JPEGs, thermal arrays, labels, timestamps, and metadata. Paired records use the latest available thermal frame, rather than hardware-triggered simultaneous exposures. Thermal age and capture timestamps make this limitation visible. `analyze_run.py` extracts region statistics, checks sequence/pair quality, and produces reports and plots.

## Chef and privacy

`web/chef_knowledge.py` retrieves recipe excerpts. `web/chef_assistant.py` combines relevant text and current cook context; a configured cloud request can also include a fresh RGB image and thermal summary. Images are sent on a question, not continuously streamed to the cloud. The local fallback uses recipe retrieval.

Local captures, sessions, feedback, calibration, and recipes are ignored by Git. The optional Chef changes the data boundary: a question can send kitchen imagery to Google through the selected Developer API or Vertex AI route. Developer API keys stay server-side; Vertex uses the configured Google credentials. Provider choice is explicit, and a cloud error returns a labeled local fallback rather than silently switching providers. Keep credentials outside commits, avoid recording private household details, and describe the selected configuration when sharing results. See [Chef setup and data terms](chef.md).

## Tradeoffs to evaluate next

- Low thermal resolution makes geometry and region placement significant.
- Surface finish and reflections affect infrared readings; a hot pixel is not food core temperature.
- Faster sampling trades off against I²C reliability on the current hardware.
- Single-plane geometry cannot eliminate height-dependent parallax.
- Cooking-state claims need independent labels and whole-session evaluation across cookware and lighting.
- The local HTTP server needs an authentication/deployment design before use beyond a trusted network.
