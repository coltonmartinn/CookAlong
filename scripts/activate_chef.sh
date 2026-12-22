#!/usr/bin/env bash
set -Eeuo pipefail

REPO_DIR="$(readlink -f "$(dirname "${BASH_SOURCE[0]}")/..")"
CONFIG="$REPO_DIR/.chef.env"
DROP_IN="/etc/systemd/system/cookalong.service.d/chef.conf"

if [[ ! -f "$CONFIG" ]]; then
    echo "Create $CONFIG from .chef.env.example and configure a Chef provider first." >&2
    exit 1
fi
if [[ "$REPO_DIR" =~ [[:space:]] ]]; then
    echo "The repository path cannot contain whitespace in the systemd environment file setting." >&2
    exit 1
fi
chmod 600 "$CONFIG"
if ! "$REPO_DIR/.venv/bin/python" -c 'from google import genai' 2>/dev/null; then
    echo "Install the updated requirements in .venv before activating the cloud chef." >&2
    exit 1
fi

"$REPO_DIR/.venv/bin/python" - "$REPO_DIR" <<'PY'
import sys
sys.path.insert(0, sys.argv[1])
from web.chef_assistant import _chef_setting
provider = (_chef_setting("COOKALONG_CHEF_PROVIDER") or "vertex").lower()
if provider not in {"developer", "vertex"}:
    raise SystemExit("Set COOKALONG_CHEF_PROVIDER to developer or vertex.")
required = "GEMINI_API_KEY" if provider == "developer" else "GOOGLE_CLOUD_PROJECT"
if not _chef_setting(required):
    raise SystemExit(f"Set {required} in the private Chef configuration before activation.")
print(f"Chef provider configuration present: {provider}")
PY

temporary="$(mktemp)"
trap 'rm -f -- "$temporary"' EXIT
printf '[Service]\nEnvironmentFile=-%s\n' "$CONFIG" >"$temporary"
sudo install -D -m 0644 "$temporary" "$DROP_IN"
sudo systemctl daemon-reload
sudo systemctl restart cookalong.service
echo "CookAlong restarted with the chef configuration."
