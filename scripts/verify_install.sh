#!/usr/bin/env bash
set -Eeuo pipefail

REPO_DIR="$(readlink -f "$(dirname "${BASH_SOURCE[0]}")/..")"
EXPECTED_PYTHON="$REPO_DIR/.venv/bin/python"
EXPECTED_SERVER="$REPO_DIR/web/server.py"
BASE_URL="${COOKALONG_URL:-http://127.0.0.1:8095}"
REQUIRE_HARDWARE=false

if [[ "${1:-}" == "--hardware" ]]; then
    REQUIRE_HARDWARE=true
elif [[ -n "${1:-}" ]]; then
    echo "Usage: $0 [--hardware]" >&2
    exit 2
fi

fail() {
    echo "FAILED: $*" >&2
    exit 1
}

[[ -x "$EXPECTED_PYTHON" ]] || fail "Missing virtual environment at $REPO_DIR/.venv"

echo "Running unit tests..."
"$EXPECTED_PYTHON" -m unittest discover -s "$REPO_DIR/tests" -v

echo "Auditing tracked files and startup units..."
forbidden_word="ru""view"
if git -C "$REPO_DIR" grep -Iin "$forbidden_word" -- .; then
    fail "A forbidden legacy reference remains in a tracked file"
fi
for data_path in runs captures recipes calibration/thermal-alignment.json calibration/still-water; do
    if [[ -n "$(git -C "$REPO_DIR" ls-files -- "$data_path" "$data_path/**")" ]]; then
        fail "Runtime data is tracked: $data_path"
    fi
done
for unit in \
    /etc/systemd/system/cookalong.service \
    /usr/lib/systemd/system/cookalong.service \
    "$HOME/.config/systemd/user/cookalong.service"; do
    if [[ -e "$unit" || -L "$unit" ]]; then
        if grep -Iiq "$forbidden_word" "$unit"; then
            fail "A legacy reference remains in $unit"
        fi
    fi
done

echo "Validating systemd..."
systemd-analyze verify /etc/systemd/system/cookalong.service
systemctl --quiet is-enabled cookalong.service || fail "cookalong.service is not enabled"
systemctl --quiet is-active cookalong.service || fail "cookalong.service is not active"
service_properties="$(systemctl show cookalong.service -p ExecStart -p WorkingDirectory -p MainPID)"
grep -Fq "$EXPECTED_PYTHON" <<<"$service_properties" || fail "Service does not use the project virtual environment"
grep -Fq "$EXPECTED_SERVER" <<<"$service_properties" || fail "Service does not use the project server"
grep -Fq "WorkingDirectory=$REPO_DIR" <<<"$service_properties" || fail "Service has the wrong working directory"
main_pid="$(systemctl show cookalong.service -p MainPID --value)"
[[ "$main_pid" =~ ^[1-9][0-9]*$ ]] || fail "Service has no main process"
process_command="$(ps -p "$main_pid" -o args=)"
grep -Fq "$EXPECTED_PYTHON" <<<"$process_command" || fail "Running process uses an unexpected Python"
grep -Fq "$EXPECTED_SERVER" <<<"$process_command" || fail "Running process uses an unexpected source tree"

temporary_dir="$(mktemp -d)"
run_started=false
cleanup() {
    if [[ "$run_started" == true ]]; then
        curl -fsS -X POST "$BASE_URL/api/runs/stop" >/dev/null 2>&1 || true
    fi
    rm -rf -- "$temporary_dir"
}
trap cleanup EXIT

echo "Waiting for the HTTP service..."
for attempt in {1..30}; do
    if curl -fsS "$BASE_URL/" -o "$temporary_dir/index.html"; then
        break
    fi
    if [[ "$attempt" == 30 ]]; then
        fail "Home page did not become available"
    fi
    sleep 1
done
grep -Fq "CookAlong" "$temporary_dir/index.html" || fail "Home page is not CookAlong"

fetch_json() {
    local route="$1"
    local destination="$2"
    curl -fsS "$BASE_URL$route" -o "$destination"
    "$EXPECTED_PYTHON" -m json.tool "$destination" >/dev/null
}

echo "Checking health and data APIs..."
fetch_json /api/live/status "$temporary_dir/rgb.json"
fetch_json /api/thermal "$temporary_dir/thermal.json"
fetch_json /api/thermal-calibration "$temporary_dir/calibration.json"
fetch_json /api/runs/history "$temporary_dir/history.json"
fetch_json /api/runs/status "$temporary_dir/run-status.json"
fetch_json /api/recipes "$temporary_dir/recipes.json"
fetch_json /api/model/progress "$temporary_dir/model.json"
"$EXPECTED_PYTHON" - "$temporary_dir" <<'PY'
import json
import sys
from pathlib import Path

root = Path(sys.argv[1])
rgb = json.loads((root / "rgb.json").read_text())
thermal = json.loads((root / "thermal.json").read_text())
calibration = json.loads((root / "calibration.json").read_text())
history = json.loads((root / "history.json").read_text())
run_status = json.loads((root / "run-status.json").read_text())
recipes = json.loads((root / "recipes.json").read_text())
model = json.loads((root / "model.json").read_text())
assert {"available", "healthy", "error"} <= rgb.keys()
assert {"available", "healthy", "error", "width", "height"} <= thermal.keys()
assert thermal["width"] == 32 and thermal["height"] == 24
assert "calibrated" in calibration
assert isinstance(history.get("runs"), list)
assert isinstance(history.get("total_runs"), int)
assert run_status.get("active") is False
assert isinstance(recipes.get("recipes"), list)
assert isinstance(recipes.get("total"), int)
assert model.get("experimental") is True
print(f"RGB healthy: {rgb['healthy']} ({rgb.get('error')})")
print(f"Thermal healthy: {thermal['healthy']} ({thermal.get('error')})")
print(f"Calibration present: {calibration['calibrated']}")
print(f"Run history: {history['total_runs']} runs")
print(f"Recipe library: {recipes['total']} recipes")
PY

if [[ "$REQUIRE_HARDWARE" == true ]]; then
    echo "Requiring healthy hardware and recording a smoke run..."
    "$EXPECTED_PYTHON" - "$temporary_dir/rgb.json" "$temporary_dir/thermal.json" <<'PY'
import json
import sys

rgb = json.load(open(sys.argv[1]))
thermal = json.load(open(sys.argv[2]))
assert rgb["healthy"] is True, rgb.get("error")
assert thermal["healthy"] is True, thermal.get("error")
assert len(thermal.get("frame", [])) == 768
PY
    smoke_label="migration-smoke-$(date +%Y%m%d-%H%M%S)"
    printf '{"label":"%s"}' "$smoke_label" >"$temporary_dir/start-request.json"
    curl -fsS \
        -X POST \
        -H "Content-Type: application/json" \
        --data-binary "@$temporary_dir/start-request.json" \
        "$BASE_URL/api/runs/start" >"$temporary_dir/start.json"
    run_started=true
    run_id="$("$EXPECTED_PYTHON" -c 'import json,sys; print(json.load(open(sys.argv[1]))["run_id"])' "$temporary_dir/start.json")"
    curl -fsS "$BASE_URL/api/live/rgb" -o "$temporary_dir/frame.jpg"
    curl -fsS \
        -X POST \
        -H "Content-Type: image/jpeg" \
        --data-binary "@$temporary_dir/frame.jpg" \
        "$BASE_URL/api/runs/frame" >"$temporary_dir/frame.json"
    curl -fsS -X POST "$BASE_URL/api/runs/stop" >"$temporary_dir/stop.json"
    run_started=false
    fetch_json /api/runs/history "$temporary_dir/history-after-smoke.json"
    "$EXPECTED_PYTHON" - "$temporary_dir/history-after-smoke.json" "$run_id" <<'PY'
import json
import sys

history = json.load(open(sys.argv[1]))
run_id = sys.argv[2]
match = next((run for run in history["runs"] if run["run_id"] == run_id), None)
assert match is not None, f"Smoke run {run_id} is missing from history"
assert match["frame_count"] == 1, match
print(f"Smoke run: {run_id} (1 synchronized frame)")
PY
fi

echo "CookAlong verification passed."
