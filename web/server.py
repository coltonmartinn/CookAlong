#!/usr/bin/env python3
"""Local CookAlong camera-capture web server (standard library only)."""

from __future__ import annotations

import json
import math
import re
import statistics
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

try:
    from .camera_source import CameraSource
    from .recipe_store import RecipeStore
    from .run_recorder import RunRecorder
    from .thermal_source import ThermalSource
except ImportError:  # Direct execution: python web/server.py
    from camera_source import CameraSource
    from recipe_store import RecipeStore
    from run_recorder import RunRecorder
    from thermal_source import ThermalSource

ROOT = Path(__file__).resolve().parent
CAPTURES = ROOT.parent / "captures"
THERMAL_CALIBRATION = ROOT.parent / "calibration" / "thermal-alignment.json"
MAX_IMAGE_BYTES = 12 * 1024 * 1024
MAX_JSON_BYTES = 64 * 1024
THERMAL = ThermalSource()
CAMERA = CameraSource()
RUNS = RunRecorder(ROOT.parent / "runs")
RECIPES = RecipeStore(ROOT.parent / "recipes" / "custom-recipes.json")


def _valid_homography(matrix: object) -> bool:
    return (
        isinstance(matrix, list) and len(matrix) == 3
        and all(
            isinstance(row, list) and len(row) == 3
            and all(isinstance(value, (int, float)) and math.isfinite(value) for value in row)
            for row in matrix
        )
    )


def _valid_calibration_points(points: object, minimum: int = 4) -> bool:
    if not isinstance(points, list) or len(points) < minimum:
        return False
    for point in points:
        if not isinstance(point, dict):
            return False
        for key in ("rgb", "thermal"):
            coordinates = point.get(key)
            if not (
                isinstance(coordinates, list) and len(coordinates) == 2
                and all(isinstance(value, (int, float)) and math.isfinite(value) for value in coordinates)
            ):
                return False
    return True


def validate_calibration_document(data: object) -> dict[str, object]:
    if not isinstance(data, dict):
        raise ValueError("Calibration payload must be an object")
    if "profiles" not in data:
        if not _valid_homography(data.get("homography")) or not _valid_calibration_points(data.get("points"), 4):
            raise ValueError("At least four point pairs and a finite 3x3 homography are required")
        return data
    profiles = data.get("profiles")
    if not isinstance(profiles, dict) or not profiles:
        raise ValueError("At least one calibration profile is required")
    for name, profile in profiles.items():
        if name not in {"cooktop", "pan"} or not isinstance(profile, dict):
            raise ValueError("Calibration profiles must be named cooktop or pan")
        minimum = 9 if name == "pan" else 4
        if not _valid_homography(profile.get("homography")) or not _valid_calibration_points(profile.get("points"), minimum):
            raise ValueError(f"The {name} profile requires at least {minimum} point pairs and a finite 3x3 homography")
    if data.get("active_profile") not in profiles:
        raise ValueError("active_profile must name a saved calibration profile")
    data["version"] = 2
    return data


def load_run_history() -> dict[str, object]:
    history = []
    if not RUNS.root.exists():
        return {"runs": history, "total_runs": 0, "total_frames": 0}
    for directory in sorted((item for item in RUNS.root.iterdir() if item.is_dir()), reverse=True):
        run_file = directory / "run.json"
        if not run_file.exists():
            continue
        try:
            metadata = json.loads(run_file.read_text())
            summary_file = directory / "analysis" / "summary.json"
            summary = json.loads(summary_file.read_text()) if summary_file.exists() else {}
        except (OSError, json.JSONDecodeError):
            continue
        stage_summary = summary.get("stage_summary", {})
        history.append({
            "run_id": metadata.get("run_id", directory.name),
            "started_at": metadata.get("started_at"),
            "stopped_at": metadata.get("stopped_at"),
            "duration_seconds": metadata.get("duration_seconds", summary.get("duration_seconds", 0)),
            "frame_count": metadata.get("frame_count", summary.get("frames", 0)),
            "initial_label": metadata.get("initial_label"),
            "selected_burner": summary.get("selected_burner") or (metadata.get("experiment") or {}).get("burner"),
            "burner_selection": summary.get("burner_selection"),
            "stages": {name: values.get("frames", 0) for name, values in stage_summary.items()},
            "quality": summary.get("quality"),
            "experiment": metadata.get("experiment"),
            "analyzed": bool(summary),
        })
    return {
        "runs": history,
        "total_runs": len(history),
        "total_frames": sum(int(run.get("frame_count") or 0) for run in history),
    }


def load_model_progress() -> dict[str, object]:
    rolling_temperatures = []
    times_to_boil = []
    analyzed_runs = 0
    training_frames = 0
    if RUNS.root.exists():
        for directory in RUNS.root.iterdir():
            summary_file = directory / "analysis" / "summary.json"
            if not summary_file.exists():
                continue
            try:
                summary = json.loads(summary_file.read_text())
            except (OSError, json.JSONDecodeError):
                continue
            rolling = summary.get("stage_summary", {}).get("rolling-boil")
            if not rolling:
                continue
            analyzed_runs += 1
            training_frames += int(summary.get("frames", 0))
            rolling_temperatures.append(float(rolling["median_temperature_c"]))
            transition = next((item for item in summary.get("label_transitions", []) if item.get("to") == "rolling-boil"), None)
            if transition:
                times_to_boil.append(float(transition["at_seconds"]))
    return {
        "model": "Thermal trend baseline v0.1",
        "method": "Calibrated burner ROI temperature plus recent linear heating slope",
        "analyzed_runs": analyzed_runs,
        "training_frames": training_frames,
        "target_temperature_c": round(statistics.median(rolling_temperatures), 2) if rolling_temperatures else 83.0,
        "median_observed_time_to_boil_seconds": round(statistics.median(times_to_boil), 1) if times_to_boil else None,
        "confidence": "low",
        "experimental": True,
    }


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_POST(self) -> None:
        if self.path == "/api/recipes":
            self._create_recipe()
            return
        if self.path == "/api/runs/start":
            self._start_run()
            return
        if self.path == "/api/runs/stop":
            self._stop_run()
            return
        if self.path == "/api/runs/frame":
            self._record_run_frame()
            return
        if self.path == "/api/runs/label":
            self._set_run_label()
            return
        if self.path == "/api/thermal-calibration":
            self._save_thermal_calibration()
            return
        if self.path != "/api/captures":
            self.send_error(404)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_error(400, "Invalid content length")
            return
        if not 0 < length <= MAX_IMAGE_BYTES:
            self.send_error(413, "Image is empty or too large")
            return
        content_type = self.headers.get("Content-Type", "")
        if content_type not in {"image/jpeg", "image/png"}:
            self.send_error(415, "JPEG or PNG required")
            return
        label = re.sub(r"[^a-z0-9_-]+", "-", self.headers.get("X-Capture-Label", "still-water").lower()).strip("-")
        label = label[:40] or "still-water"
        extension = ".jpg" if content_type == "image/jpeg" else ".png"
        stamp = datetime.now().astimezone().strftime("%Y%m%d-%H%M%S-%f")
        CAPTURES.mkdir(parents=True, exist_ok=True)
        destination = CAPTURES / f"{stamp}_{label}{extension}"
        destination.write_bytes(self.rfile.read(length))
        payload = json.dumps({"ok": True, "filename": destination.name}).encode()
        self.send_response(201)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def _json_response(self, status: int, data: dict[str, object]) -> None:
        payload = json.dumps(data, separators=(",", ":")).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def _start_run(self) -> None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
            data = json.loads(self.rfile.read(length) or b"{}")
            self._json_response(201, RUNS.start(str(data.get("label", "heating"))))
        except (ValueError, json.JSONDecodeError, RuntimeError) as exc:
            self.send_error(409 if isinstance(exc, RuntimeError) else 400, str(exc))

    def _create_recipe(self) -> None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= MAX_JSON_BYTES:
                raise ValueError("Recipe payload is empty or too large")
            data = json.loads(self.rfile.read(length))
            if not isinstance(data, dict):
                raise ValueError("Recipe payload must be an object")
            self._json_response(201, RECIPES.create(data))
        except (ValueError, json.JSONDecodeError) as exc:
            self.send_error(400, str(exc))

    def _stop_run(self) -> None:
        try:
            self._json_response(200, RUNS.stop())
        except RuntimeError as exc:
            self.send_error(409, str(exc))

    def _record_run_frame(self) -> None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= MAX_IMAGE_BYTES:
                raise ValueError("RGB frame is empty or too large")
            if self.headers.get("Content-Type") != "image/jpeg":
                self.send_error(415, "JPEG required")
                return
            client_time = self.headers.get("X-Client-Time-Ms")
            result = RUNS.record_current(
                self.rfile.read(length),
                THERMAL.snapshot(),
                float(client_time) if client_time else None,
            )
            self._json_response(201, result)
        except (ValueError, RuntimeError) as exc:
            self.send_error(409 if isinstance(exc, RuntimeError) else 400, str(exc))

    def _set_run_label(self) -> None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= MAX_JSON_BYTES:
                raise ValueError("A label payload is required")
            data = json.loads(self.rfile.read(length))
            self._json_response(200, RUNS.set_label(str(data.get("label", ""))))
        except (ValueError, json.JSONDecodeError, RuntimeError) as exc:
            self.send_error(409 if isinstance(exc, RuntimeError) else 400, str(exc))

    def _save_thermal_calibration(self) -> None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= MAX_JSON_BYTES:
                raise ValueError("Calibration payload is empty or too large")
            data = json.loads(self.rfile.read(length))
            data = validate_calibration_document(data)
            data["saved_at"] = datetime.now().astimezone().isoformat()
            THERMAL_CALIBRATION.parent.mkdir(parents=True, exist_ok=True)
            temporary = THERMAL_CALIBRATION.with_suffix(".tmp")
            temporary.write_text(json.dumps(data, indent=2) + "\n")
            temporary.replace(THERMAL_CALIBRATION)
        except (ValueError, TypeError, json.JSONDecodeError) as exc:
            self.send_error(400, str(exc))
            return
        payload = json.dumps({"ok": True}).encode()
        self.send_response(201)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def do_GET(self) -> None:
        if self.path == "/api/live/rgb":
            frame, status = CAMERA.jpeg()
            if frame is None or not status["healthy"]:
                self.send_error(503, str(status["error"] or "The C920 is waiting for a current frame"))
                return
            self.send_response(200)
            self.send_header("Content-Type", "image/jpeg")
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
            self.send_header("Content-Length", str(len(frame)))
            self.send_header("X-CookAlong-Frame-Sequence", str(status["sequence"]))
            self.send_header("X-CookAlong-Frame-Age", f'{status["age_seconds"]:.3f}')
            self.send_header("X-CookAlong-Captured-At", f'{status["captured_at_unix"]:.6f}')
            self.end_headers()
            self.wfile.write(frame)
            return
        if self.path == "/api/live/status":
            self._json_response(200, CAMERA.snapshot())
            return
        if self.path == "/api/recipes":
            self._json_response(200, RECIPES.list())
            return
        if self.path == "/api/model/progress":
            self._json_response(200, load_model_progress())
            return
        if self.path == "/api/runs/history":
            self._json_response(200, load_run_history())
            return
        if self.path == "/api/thermal":
            payload = json.dumps(THERMAL.snapshot(), separators=(",", ":")).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        if self.path == "/api/thermal-calibration":
            data = {"calibrated": False}
            if THERMAL_CALIBRATION.exists():
                data = json.loads(THERMAL_CALIBRATION.read_text())
                data["calibrated"] = True
            payload = json.dumps(data, separators=(",", ":")).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        if self.path == "/api/runs/status":
            self._json_response(200, RUNS.status())
            return
        super().do_GET()

    def log_message(self, fmt: str, *args: object) -> None:
        print(f"[{self.log_date_time_string()}] {fmt % args}")


if __name__ == "__main__":
    address = ("0.0.0.0", 8095)
    print("CookAlong capture studio listening on http://0.0.0.0:8095")
    print(f"Captured photos: {CAPTURES}")
    CAMERA.start()
    THERMAL.start()
    try:
        ThreadingHTTPServer(address, Handler).serve_forever()
    finally:
        THERMAL.stop()
        CAMERA.stop()
