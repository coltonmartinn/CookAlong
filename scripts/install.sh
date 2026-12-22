#!/usr/bin/env bash
set -Eeuo pipefail

REPO_DIR="$(readlink -f "$(dirname "${BASH_SOURCE[0]}")/..")"
UNIT_TEMPLATE="$REPO_DIR/systemd/cookalong.service.in"
UNIT_DESTINATION="/etc/systemd/system/cookalong.service"
SERVICE_USER="${SUDO_USER:-$(id -un)}"

if [[ "$SERVICE_USER" == "root" ]]; then
    echo "Run this installer as the user who should own and run CookAlong." >&2
    exit 1
fi
if [[ ! -f "$UNIT_TEMPLATE" || ! -f "$REPO_DIR/requirements.txt" ]]; then
    echo "The installer must be run from a complete CookAlong checkout." >&2
    exit 1
fi
if [[ "$REPO_DIR" =~ [[:space:]\|\&] ]]; then
    echo "The repository path contains a character unsupported by the unit renderer." >&2
    exit 1
fi

SERVICE_UID="$(id -u "$SERVICE_USER")"
SERVICE_GROUP="$(id -gn "$SERVICE_USER")"
SERVICE_HOME="$(getent passwd "$SERVICE_USER" | cut -d: -f6)"
if [[ -z "$SERVICE_HOME" ]]; then
    echo "Could not resolve the home directory for $SERVICE_USER." >&2
    exit 1
fi

if (( EUID == 0 )); then
    ROOT=()
else
    command -v sudo >/dev/null || {
        echo "sudo is required to install packages and the system service." >&2
        exit 1
    }
    sudo -v
    ROOT=(sudo)
fi

as_service_user() {
    if [[ "$(id -u)" == "$SERVICE_UID" ]]; then
        "$@"
    elif (( EUID == 0 )); then
        runuser -u "$SERVICE_USER" -- "$@"
    else
        sudo -u "$SERVICE_USER" -- "$@"
    fi
}

run_root() {
    "${ROOT[@]}" "$@"
}

echo "Installing Raspberry Pi OS dependencies..."
run_root apt-get update
run_root env DEBIAN_FRONTEND=noninteractive apt-get install -y \
    build-essential \
    curl \
    ffmpeg \
    git \
    i2c-tools \
    libgl1 \
    libglib2.0-0 \
    lsof \
    python3 \
    python3-dev \
    python3-picamera2 \
    python3-venv \
    v4l-utils

echo "Enabling I2C..."
if command -v raspi-config >/dev/null 2>&1; then
    run_root raspi-config nonint do_i2c 0
elif [[ -f /boot/firmware/config.txt ]] &&
    ! grep -Eq '^[[:space:]]*dtparam=i2c_arm=on([[:space:]]*(#.*)?)?$' /boot/firmware/config.txt; then
    printf '\ndtparam=i2c_arm=on\n' | run_root tee -a /boot/firmware/config.txt >/dev/null
fi
printf 'i2c-dev\n' | run_root tee /etc/modules-load.d/cookalong-i2c.conf >/dev/null
run_root modprobe i2c-dev || true

for device_group in video i2c; do
    if getent group "$device_group" >/dev/null &&
        ! id -nG "$SERVICE_USER" | tr ' ' '\n' | grep -Fxq "$device_group"; then
        run_root usermod -aG "$device_group" "$SERVICE_USER"
    fi
done

echo "Creating the project virtual environment..."
if [[ ! -x "$REPO_DIR/.venv/bin/python" ]]; then
    as_service_user python3 -m venv "$REPO_DIR/.venv"
fi
as_service_user "$REPO_DIR/.venv/bin/python" -m pip install --upgrade pip
as_service_user "$REPO_DIR/.venv/bin/python" -m pip install --requirement "$REPO_DIR/requirements.txt"

echo "Removing any obsolete per-user CookAlong unit..."
USER_SYSTEMD_DIR="$SERVICE_HOME/.config/systemd/user"
USER_RUNTIME_DIR="/run/user/$SERVICE_UID"
USER_BUS="unix:path=$USER_RUNTIME_DIR/bus"
as_service_user env \
    XDG_RUNTIME_DIR="$USER_RUNTIME_DIR" \
    DBUS_SESSION_BUS_ADDRESS="$USER_BUS" \
    systemctl --user disable --now cookalong.service >/dev/null 2>&1 || true
for user_unit in \
    "$USER_SYSTEMD_DIR/cookalong.service" \
    "$USER_SYSTEMD_DIR/default.target.wants/cookalong.service" \
    "$USER_SYSTEMD_DIR/graphical-session.target.wants/cookalong.service"; do
    if [[ -e "$user_unit" || -L "$user_unit" ]]; then
        run_root rm -f -- "$user_unit"
    fi
done
as_service_user env \
    XDG_RUNTIME_DIR="$USER_RUNTIME_DIR" \
    DBUS_SESSION_BUS_ADDRESS="$USER_BUS" \
    systemctl --user daemon-reload >/dev/null 2>&1 || true

echo "Installing the system service..."
RENDERED_UNIT="$(mktemp)"
trap 'rm -f -- "$RENDERED_UNIT"' EXIT
sed \
    -e "s|@@SERVICE_USER@@|$SERVICE_USER|g" \
    -e "s|@@SERVICE_GROUP@@|$SERVICE_GROUP|g" \
    -e "s|@@REPO_DIR@@|$REPO_DIR|g" \
    "$UNIT_TEMPLATE" >"$RENDERED_UNIT"
run_root install -m 0644 "$RENDERED_UNIT" "$UNIT_DESTINATION"
run_root systemctl daemon-reload
run_root systemctl enable cookalong.service
run_root systemctl restart cookalong.service
run_root systemctl --quiet is-active cookalong.service

hardware_ok=true
for device in /dev/video0 /dev/i2c-1; do
    if [[ ! -e "$device" ]]; then
        echo "WARNING: $device is not present. A reboot or hardware check is required." >&2
        hardware_ok=false
    elif ! as_service_user test -r "$device"; then
        echo "WARNING: $SERVICE_USER cannot read $device. Reboot to refresh group membership." >&2
        hardware_ok=false
    fi
done
if [[ -e /dev/video0 ]] &&
    ! as_service_user v4l2-ctl --device=/dev/video0 --info >/dev/null 2>&1; then
    echo "WARNING: $SERVICE_USER could not query /dev/video0." >&2
    hardware_ok=false
fi
if [[ -e /dev/i2c-1 ]] &&
    ! as_service_user i2cdetect -y 1 >/dev/null 2>&1; then
    echo "WARNING: $SERVICE_USER could not query I2C bus 1." >&2
    hardware_ok=false
fi

echo
echo "CookAlong is installed and the system service is active."
echo "Open http://127.0.0.1:8095 manually in a browser on the Pi."
if [[ "$hardware_ok" != true ]]; then
    echo "Reboot, check the attached hardware, and run ./scripts/verify_install.sh --hardware." >&2
fi
