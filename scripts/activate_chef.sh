#!/usr/bin/env bash
set -Eeuo pipefail

REPO_DIR="$(readlink -f "$(dirname "${BASH_SOURCE[0]}")/..")"
CONFIG="$REPO_DIR/.chef.env"
DROP_IN="/etc/systemd/system/cookalong.service.d/chef.conf"

if [[ ! -f "$CONFIG" ]]; then
    echo "Create $CONFIG from .chef.env.example and set GOOGLE_CLOUD_PROJECT first." >&2
    exit 1
fi
if [[ "$REPO_DIR" =~ [[:space:]] ]]; then
    echo "The repository path cannot contain whitespace in the systemd environment file setting." >&2
    exit 1
fi
chmod 600 "$CONFIG"
if ! grep -Eq '^GOOGLE_CLOUD_PROJECT=[^[:space:]]+' "$CONFIG"; then
    echo "Set GOOGLE_CLOUD_PROJECT in $CONFIG before activating the cloud chef." >&2
    exit 1
fi
if ! "$REPO_DIR/.venv/bin/python" -c 'from google import genai' 2>/dev/null; then
    echo "Install the updated requirements in .venv before activating the cloud chef." >&2
    exit 1
fi

temporary="$(mktemp)"
trap 'rm -f -- "$temporary"' EXIT
printf '[Service]\nEnvironmentFile=-%s\n' "$CONFIG" >"$temporary"
sudo install -D -m 0644 "$temporary" "$DROP_IN"
sudo systemctl daemon-reload
sudo systemctl restart cookalong.service
echo "CookAlong restarted with the chef configuration."
