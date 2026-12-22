# Security and privacy

CookAlong is experimental software for a trusted local network. Its Python HTTP
service has no authentication and can expose camera imagery and accept changes
to recordings, recipes, and calibration. Do not forward its port to the internet
or place it on an untrusted network. An authenticated remote-access design is
future work.

The RGB and thermal readers, browser interface, recording, and analysis operate
locally. Asking the optional cloud Chef can send the question, recipe context,
a kitchen image, and thermal summary to the configured provider. Cloud features
require separately configured credentials and may incur provider charges.
The Developer API uses a server-side key restricted to the Generative Language
API; the Vertex route uses Google Cloud credentials. Provider data terms differ
by product and tier, including free-tier product-improvement use. See
`docs/chef.md` before choosing a provider for private kitchen imagery.

Keep `.chef.env`, service-account files, raw recordings, household imagery,
feedback, saved recipes, and installation-specific calibration out of commits.
Review Git history as well as the current tree before changing visibility.
If a credential is exposed, revoke or rotate it; deleting a file from the latest
commit does not revoke it or remove historical copies.

Use GitHub's private vulnerability reporting for this repository if available.
Otherwise, open an issue asking for a private reporting channel without including
exploit details, credentials, or household images. Ordinary bugs can use the bug
report template. Maintainers have not committed to a security response SLA.

CookAlong does not control the stove and is not a safety or food-doneness device.
Thermal readings estimate visible surface radiation; they are not internal food
temperature. Remain present and verify cooking independently.
