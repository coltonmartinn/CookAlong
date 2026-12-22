# CookAlong v0.1.0-alpha

CookAlong combines a Raspberry Pi RGB camera and MLX90640 thermal camera in a local cooking interface. This alpha includes live views, cooktop/pan alignment, guided cooking, synchronized session recording, offline thermal analysis, and an optional cloud Chef.

The repository provides a hardware guide, architecture notes, MIT license, contribution guidance, automated test workflow, and a numeric export from a real heating run with reproducible plotting.

Experimental limitations include infrared surface measurement error, timing skew, mounting-dependent alignment, and incomplete cross-kitchen cooking validation. The HTTP service is intended for trusted local networks. Stay with the stove and independently verify food temperature and doneness.

Included evidence:

- Real desktop RGB, mobile cooking, and calibration-entry screenshots with capture provenance.
- A hardware-free explorer and reproducible plot of 2,184 historical numeric records.
- 84 passing development-device software/browser tests and a successful paired-frame hardware smoke recording.
- Legacy and versioned cooktop calibration support in the analyzer, with regression tests.
- Private capture and captioned editing tools for future real demo footage.
- A ~66-second captioned demo with real sensor footage, labeled UI/Chef stills, and post-run analysis.
- A second numeric example documenting an early ETA/boil cue, framing drift, and capture limitations.

The owner is supplying exact purchase details and hardware photos separately.
The demo is an integration and failure-analysis record, not an accuracy claim.
Physical calibration stability, clean-image installation, and cross-session
cooking accuracy remain unverified.
The Developer API route passed a real image-based Chef check with billing
disabled. The recorded Chef interaction uses text input; the owner is adding
actual phone voice footage separately.
