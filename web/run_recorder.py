"""Thread-safe synchronized RGB and thermal cooking-run recorder."""

from __future__ import annotations

import json
import re
import threading
import time
from datetime import datetime
from pathlib import Path


class RunRecorder:
    def __init__(self, root: Path):
        self.root = root
        self._lock = threading.Lock()
        self._directory: Path | None = None
        self._started_at: float | None = None
        self._frame_count = 0
        self._label = "heating"
        self._paused_at: float | None = None
        self._paused_seconds = 0.0
        self._last_activity_at: float | None = None

    def start(self, label: str = "heating", recipe: dict[str, object] | None = None) -> dict[str, object]:
        with self._lock:
            if self._directory is not None:
                raise RuntimeError("A cooking run is already active")
            safe_label = re.sub(r"[^a-z0-9_-]+", "-", label.lower()).strip("-")[:40] or "heating"
            stamp = datetime.now().astimezone().strftime("%Y%m%d-%H%M%S")
            directory = self.root / f"{stamp}_{safe_label}"
            suffix = 1
            while directory.exists():
                directory = self.root / f"{stamp}_{safe_label}-{suffix}"
                suffix += 1
            (directory / "rgb").mkdir(parents=True)
            (directory / "thermal").mkdir()
            self._directory = directory
            self._started_at = time.time()
            self._frame_count = 0
            self._label = safe_label
            self._paused_at = None
            self._paused_seconds = 0.0
            self._last_activity_at = self._started_at
            metadata = {
                "run_id": directory.name,
                "started_at": datetime.now().astimezone().isoformat(),
                "initial_label": safe_label,
                "rgb_interval_seconds": 1,
                "thermal_shape": [24, 32],
            }
            if recipe:
                metadata["recipe"] = recipe
            (directory / "run.json").write_text(json.dumps(metadata, indent=2) + "\n")
            return self._status_unlocked()

    def set_label(self, label: str) -> dict[str, object]:
        with self._lock:
            if self._directory is None:
                raise RuntimeError("No cooking run is active")
            safe_label = re.sub(r"[^a-z0-9_-]+", "-", label.lower()).strip("-")[:40]
            if not safe_label:
                raise ValueError("A cooking-state label is required")
            self._label = safe_label
            self._last_activity_at = time.time()
            return self._status_unlocked()

    def pause(self) -> dict[str, object]:
        with self._lock:
            if self._directory is None:
                raise RuntimeError("No cooking run is active")
            if self._paused_at is None:
                self._paused_at = self._last_activity_at or time.time()
            return self._status_unlocked()

    def resume(self) -> dict[str, object]:
        with self._lock:
            if self._directory is None:
                raise RuntimeError("No cooking run is active")
            if self._paused_at is not None:
                self._paused_seconds += max(0.0, time.time() - self._paused_at)
                self._paused_at = None
            self._last_activity_at = time.time()
            return self._status_unlocked()

    def record_current(self, rgb: bytes, thermal: dict[str, object], client_time_ms: float | None = None) -> dict[str, object]:
        with self._lock:
            label = self._label
        return self.record(rgb, thermal, label, client_time_ms)

    def record(self, rgb: bytes, thermal: dict[str, object], label: str, client_time_ms: float | None) -> dict[str, object]:
        with self._lock:
            if self._directory is None:
                raise RuntimeError("No cooking run is active")
            if self._paused_at is not None:
                raise RuntimeError("The cooking run is paused")
            if not thermal.get("available") or len(thermal.get("frame", [])) != 768:
                raise RuntimeError("No complete thermal frame is available")
            self._frame_count += 1
            self._last_activity_at = time.time()
            sequence = self._frame_count
            stem = f"{sequence:06d}"
            (self._directory / "rgb" / f"{stem}.jpg").write_bytes(rgb)
            thermal_payload = {
                "sequence": sequence,
                "captured_at_unix": thermal.get("captured_at_unix"),
                "width": thermal["width"],
                "height": thermal["height"],
                "temperatures_c": thermal["frame"],
            }
            (self._directory / "thermal" / f"{stem}.json").write_text(json.dumps(thermal_payload, separators=(",", ":")) + "\n")
            event = {
                "sequence": sequence,
                "server_received_at_unix": time.time(),
                "browser_captured_at_ms": client_time_ms,
                "label": label,
                "rgb": f"rgb/{stem}.jpg",
                "thermal": f"thermal/{stem}.json",
                "thermal_captured_at_unix": thermal.get("captured_at_unix"),
                "thermal_age_seconds": thermal.get("last_frame_age_seconds"),
                "thermal_healthy": thermal.get("healthy"),
            }
            with (self._directory / "frames.jsonl").open("a") as stream:
                stream.write(json.dumps(event, separators=(",", ":")) + "\n")
            return {
                "ok": True,
                "sequence": sequence,
                "run_id": self._directory.name,
                "thermal_width": thermal["width"],
                "thermal_height": thermal["height"],
                "thermal_age_seconds": thermal.get("last_frame_age_seconds"),
                "thermal_healthy": thermal.get("healthy"),
            }

    def stop(self) -> dict[str, object]:
        with self._lock:
            if self._directory is None:
                raise RuntimeError("No cooking run is active")
            result = self._status_unlocked()
            result["stopped_at"] = datetime.now().astimezone().isoformat()
            run_file = self._directory / "run.json"
            metadata = json.loads(run_file.read_text())
            metadata.update(stopped_at=result["stopped_at"], frame_count=self._frame_count, duration_seconds=result["duration_seconds"])
            run_file.write_text(json.dumps(metadata, indent=2) + "\n")
            self._directory = None
            self._started_at = None
            self._frame_count = 0
            self._label = "heating"
            self._paused_at = None
            self._paused_seconds = 0.0
            self._last_activity_at = None
            result["active"] = False
            return result

    def _status_unlocked(self) -> dict[str, object]:
        active = self._directory is not None
        now = time.time()
        paused_now = max(0.0, now - self._paused_at) if self._paused_at else 0.0
        duration = max(0.0, now - self._started_at - self._paused_seconds - paused_now) if self._started_at else 0
        return {
            "active": active,
            "paused": active and self._paused_at is not None,
            "run_id": self._directory.name if self._directory else None,
            "frame_count": self._frame_count,
            "duration_seconds": round(duration, 1),
            "current_label": self._label if active else None,
        }

    def status(self) -> dict[str, object]:
        with self._lock:
            return self._status_unlocked()
