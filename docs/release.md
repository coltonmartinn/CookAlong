# Alpha release preparation

The local package is prepared for an open-source alpha; publication and hardware validation are separate steps. Existing UI work should be reviewed with the rest of the release.

## Before publishing

- Confirm ownership/permission for contributed code and selected media. MIT covers the original project; preserve third-party notices.
- Run `python3 -m unittest discover -s tests -v` in the documented development environment and inspect skips/failures. CI is not a live cooking test.
- Run `./scripts/verify_install.sh --hardware` on the completed mount with no active cook. This creates a smoke recording and restarts no installation by itself.
- Confirm exact module SKUs, prices, and mounting measurements when available. For this alpha, the owner has deferred those details and photos; retain explicit pending entries instead of a verified shopping cart or total-cost claim.
- Review the captioned video and screenshots. Disclose cuts, speed changes, manual corrections, cloud use, and any failed cues that affect the interpretation.
- Review the working tree and full Git history for credentials, personal household images, private deployment details, and files accidentally tracked before ignore rules existed. Ignore rules do not remove past commits. Rotate any exposed credential and resolve affected history before public release.
- Keep `.chef.env`, cloud credential files, full recordings, personal runs, feedback, and per-install calibration private. This documentation pass is not a completed history/secret audit.
- Test the documented install on a clean supported Pi OS image; review Picamera2/libcamera and NumPy compatibility. The generic installer does not currently provision every CSI camera dependency.
- The analyzer accepts legacy points and versioned cooktop profiles, and rejects pan-only calibration with an actionable error. Use a verified cooktop calibration for a new analysis; software compatibility does not verify a physical mount.

## Publish

Use the existing `coltonmartinn/CookAlong` repository. Review visibility and repository history before making it public; [GitHub describes the consequences](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility). Set the description to:

> Raspberry Pi cooking assistant with RGB + thermal sensing, camera alignment, guided cooking, and reproducible session analysis.

Suggested topics: `raspberry-pi`, `thermal-camera`, `computer-vision`, `mlx90640`, `python`, `cooking`, `hardware`.

After tests and device acceptance pass, tag a reviewed commit `v0.1.0-alpha` and use [the release notes draft](release-notes.md). Attach the final demo and keep its original source private. Add a build-photo social preview and pin the repository on the profile. Publish a static demo page only after the recording is present.

Profile project text:

> **CookAlong** — Built a Raspberry Pi cooking assistant combining RGB and thermal cameras, geometric alignment, guided cooking, and paired sensor recording. Includes a captioned hardware demo, build documentation, and reproducible analysis of a real cooking session.

Use that wording only when the described evidence exists. For the current alpha,
describe the Chef segment as a text interaction and the hardware recording as
an integration/failure-analysis demonstration. Phone voice footage and build
photos remain deferred. Software checks do not certify cooking accuracy.
