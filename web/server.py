#!/usr/bin/env python3
"""Local CookAlong camera-capture web server (standard library only)."""

from __future__ import annotations

import json
import math
import re
import secrets
import shutil
import socket
import statistics
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

try:
    from .camera_source import CameraSource
    from .chef_assistant import ChefActionQueue, ChefContextStore, ask as ask_chef, voice_action
    from .recipe_store import RecipeStore
    from .run_recorder import RunRecorder
    from .thermal_source import ThermalSource
except ImportError:  # Direct execution: python web/server.py
    from camera_source import CameraSource
    from chef_assistant import ChefActionQueue, ChefContextStore, ask as ask_chef, voice_action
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
CHEF_CONTEXT = ChefContextStore()
CHEF_ACTIONS = ChefActionQueue()
FEEDBACK = ROOT.parent / "feedback"
APP_VERSION = "0.1.0-alpha"


def chef_studio_context(thermal: dict[str, object]) -> dict[str, object]:
    """Describe only measurements available at the instant of a phone question."""
    healthy = bool(thermal.get("healthy"))
    hottest = thermal.get("maximum_c")
    temperature = (
        f"Hottest visible thermal pixel: {hottest}°C. This is a surface estimate, "
        "not a food or pan temperature."
        if healthy and isinstance(hottest, (int, float)) else ""
    )
    return {
        "recipe_name": "Open kitchen view",
        "current_step": "No guided recipe is selected.",
        "temperature": temperature,
        "signal_reliable": healthy,
        "context_fresh": True,
    }


def chef_phone_url() -> str:
    """Offer the Pi's outbound LAN address when the dashboard uses localhost."""
    address = None
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as probe:
            probe.connect(("192.0.2.1", 80))
            address = probe.getsockname()[0]
    except OSError:
        pass
    return f"http://{address}:8095/chef-phone.html" if address and not address.startswith("127.") else ""


def chef_phone_qr_png(url: str) -> bytes:
    """Generate a scannable QR image with a four-module quiet zone."""
    import cv2

    matrix = cv2.QRCodeEncoder_create().encode(url)
    matrix = cv2.copyMakeBorder(matrix, 4, 4, 4, 4, cv2.BORDER_CONSTANT, value=255)
    matrix = cv2.resize(matrix, None, fx=8, fy=8, interpolation=cv2.INTER_NEAREST)
    encoded, png = cv2.imencode(".png", matrix)
    if not encoded:
        raise RuntimeError("Could not generate the phone QR code")
    return png.tobytes()


def validate_feedback_document(data: object) -> dict[str, object]:
    if not isinstance(data, dict):
        raise ValueError("Feedback must be an object")
    kind = str(data.get("kind", "issue"))
    if kind not in {"cook-rating", "issue"}:
        raise ValueError("Unknown feedback type")
    rating = str(data.get("rating", ""))[:20]
    if kind == "cook-rating" and rating not in {"yes", "somewhat", "no", "unsure"}:
        raise ValueError("Choose a feedback rating")
    cue_timing = str(data.get("cue_timing", ""))[:20]
    if kind == "cook-rating" and rating != "unsure" and cue_timing not in {"early", "right", "late", "missed"}:
        raise ValueError("Choose how the automatic cues felt")
    category = re.sub(r"[^a-z0-9_-]+", "-", str(data.get("category", "general")).lower()).strip("-")[:40] or "general"
    comment = str(data.get("comment", "")).strip()[:2000]
    if kind == "issue" and not comment:
        raise ValueError("Describe what happened")
    context = data.get("context") if isinstance(data.get("context"), dict) else {}
    if len(json.dumps(context)) > 16_000:
        raise ValueError("Diagnostic context is too large")
    return {"kind": kind, "rating": rating or None, "cue_timing": cue_timing or None, "category": category, "comment": comment, "context": context}


def attach_feedback_to_run(record: dict[str, object], runs_root: Path) -> bool:
    if record.get("kind") != "cook-rating" or not isinstance(record.get("context"), dict):
        return False
    run_id = str(record["context"].get("run_id", ""))
    if not re.fullmatch(r"[A-Za-z0-9_-]{1,120}", run_id):
        return False
    directory = runs_root / run_id
    run_file = directory / "run.json"
    if not run_file.is_file():
        return False
    metadata = json.loads(run_file.read_text())
    training_signal = {
        "feedback_id": record["id"],
        "created_at": record["created_at"],
        "helpfulness": record["rating"],
        "cue_timing": record["cue_timing"],
        "recipe_id": record["context"].get("recipe_id"),
        "recipe_name": record["context"].get("recipe_name"),
        "recipe_type": record["context"].get("recipe_type"),
        "manual_stage_corrections": record["context"].get("manual_stage_corrections", 0),
        "automatic_stage_changes": record["context"].get("automatic_stage_changes", 0),
        "final_stage": record["context"].get("final_stage"),
        "comment": record.get("comment", ""),
    }
    metadata["cookalong_feedback"] = training_signal
    temporary = run_file.with_suffix(".tmp")
    temporary.write_text(json.dumps(metadata, indent=2) + "\n")
    temporary.replace(run_file)
    feedback_file = directory / "feedback.json"
    feedback_temporary = feedback_file.with_suffix(".tmp")
    feedback_temporary.write_text(json.dumps(training_signal, indent=2) + "\n")
    feedback_temporary.replace(feedback_file)
    return True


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


def archive_calibration(path: Path) -> Path | None:
    """Recoverably invalidate alignment after the physical mount moves."""
    if not path.exists():
        return None
    archive = path.parent / "archive"
    archive.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now().astimezone().strftime("%Y%m%d-%H%M%S-%f")
    destination = archive / f"thermal-alignment-{stamp}.json"
    path.replace(destination)
    return destination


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
            "recipe": metadata.get("recipe"),
            "feedback": metadata.get("cookalong_feedback"),
            "analyzed": bool(summary),
        })
    return {
        "runs": history,
        "total_runs": len(history),
        "total_frames": sum(int(run.get("frame_count") or 0) for run in history),
    }


def delete_saved_run(run_id: str, runs_root: Path, active_run_id: str | None = None) -> Path:
    if not re.fullmatch(r"[A-Za-z0-9_-]{1,120}", run_id):
        raise ValueError("Invalid cooking run")
    if run_id == active_run_id:
        raise RuntimeError("Finish the active cook before deleting it")
    directory = runs_root / run_id
    if not directory.is_dir() or directory.parent.resolve() != runs_root.resolve():
        raise FileNotFoundError("Cooking run not found")
    shutil.rmtree(directory)
    return directory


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
    feedback_summary = {"rated_runs": 0, "helpful": 0, "somewhat": 0, "not_helpful": 0, "unsure": 0, "cue_timing": {"early": 0, "right": 0, "late": 0, "missed": 0}}
    if FEEDBACK.exists():
        for feedback_file in FEEDBACK.glob("feedback-*.json"):
            try:
                feedback = json.loads(feedback_file.read_text())
            except (OSError, json.JSONDecodeError):
                continue
            if feedback.get("kind") != "cook-rating":
                continue
            feedback_summary["rated_runs"] += 1
            rating_key = {"yes": "helpful", "somewhat": "somewhat", "no": "not_helpful", "unsure": "unsure"}.get(feedback.get("rating"))
            if rating_key:
                feedback_summary[rating_key] += 1
            timing = feedback.get("cue_timing")
            if timing in feedback_summary["cue_timing"]:
                feedback_summary["cue_timing"][timing] += 1
    return {
        "model": "Thermal trend baseline v0.1",
        "method": "Calibrated burner ROI temperature plus recent linear heating slope",
        "analyzed_runs": analyzed_runs,
        "training_frames": training_frames,
        "target_temperature_c": round(statistics.median(rolling_temperatures), 2) if rolling_temperatures else 83.0,
        "median_observed_time_to_boil_seconds": round(statistics.median(times_to_boil), 1) if times_to_boil else None,
        "confidence": "low",
        "experimental": True,
        "cook_feedback": feedback_summary,
    }


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_POST(self) -> None:
        if self.path == "/api/chef/actions/poll":
            if self.headers.get("Content-Type", "").split(";")[0].strip().lower() != "application/json":
                self.send_error(415, "JSON required")
                return
            self._json_response(200, {"actions": CHEF_ACTIONS.drain()})
            return
        if self.path == "/api/chef/context":
            self._update_chef_context()
            return
        if self.path in {"/api/chef/ask", "/api/chef/studio/ask"}:
            self._ask_chef()
            return
        if self.path == "/api/feedback":
            self._save_feedback()
            return
        if self.path == "/api/recipes":
            self._create_recipe()
            return
        if self.path == "/api/runs/start":
            self._start_run()
            return
        if self.path == "/api/runs/stop":
            self._stop_run()
            return
        if self.path == "/api/runs/pause":
            self._change_run_pause(True)
            return
        if self.path == "/api/runs/resume":
            self._change_run_pause(False)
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
        if self.path == "/api/thermal-calibration/invalidate":
            archived = archive_calibration(THERMAL_CALIBRATION)
            self._json_response(200, {"ok": True, "archived": archived.name if archived else None, "calibrated": False})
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
            if length > MAX_JSON_BYTES:
                raise ValueError("Run details are too large")
            data = json.loads(self.rfile.read(length) or b"{}")
            recipe = data.get("recipe") if isinstance(data.get("recipe"), dict) else None
            self._json_response(201, RUNS.start(str(data.get("label", "heating")), recipe))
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

    def _ask_chef(self) -> None:
        try:
            if self.headers.get("Content-Type", "").split(";")[0].strip().lower() != "application/json":
                self.send_error(415, "JSON required")
                return
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= MAX_JSON_BYTES:
                raise ValueError("Question is empty or too large")
            data = json.loads(self.rfile.read(length))
            if not isinstance(data, dict):
                raise ValueError("Question must be an object")
            question = str(data.get("question", "")).strip()
            if not 1 <= len(question) <= 500:
                raise ValueError("Ask a question of 500 characters or fewer")
            studio = getattr(self, "path", "") == "/api/chef/studio/ask"
            thermal = THERMAL.snapshot()
            context = chef_studio_context(thermal) if studio else (data.get("context") if isinstance(data.get("context"), dict) else CHEF_CONTEXT.get())
            action = None if studio else voice_action(question)
            if action:
                if not context.get("active") or context.get("context_fresh") is False:
                    self._json_response(200, {"answer": "Open an active cook in Cook Mode before changing steps by voice.", "mode": "local-command", "camera_used": False, "sources": []})
                    return
                CHEF_ACTIONS.add(action)
                answer = "I'll move to the next step." if action == "next" else "I'll return to the previous step."
                self._json_response(200, {"answer": answer, "mode": "local-command", "camera_used": False, "sources": []})
                return
            camera_jpeg, camera_state = CAMERA.jpeg()
            result = ask_chef(
                question,
                context,
                RECIPES.list()["recipes"],
                bool(thermal.get("healthy")),
                camera_jpeg if camera_state["healthy"] else None,
                data.get("history"),
                image_detail="high" if studio else "low",
            )
            self._json_response(200, result)
        except (ValueError, json.JSONDecodeError) as exc:
            self.send_error(400, str(exc))
        except RuntimeError as exc:
            self.send_error(503, str(exc))

    def _update_chef_context(self) -> None:
        try:
            if self.headers.get("Content-Type", "").split(";")[0].strip().lower() != "application/json":
                self.send_error(415, "JSON required")
                return
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= MAX_JSON_BYTES:
                raise ValueError("Cooking context is empty or too large")
            CHEF_CONTEXT.update(json.loads(self.rfile.read(length)))
            self._json_response(200, {"ok": True})
        except (ValueError, json.JSONDecodeError) as exc:
            self.send_error(400, str(exc))

    def _recipe_id(self) -> str | None:
        match = re.fullmatch(r"/api/recipes/([A-Za-z0-9_-]{1,120})", self.path)
        return match.group(1) if match else None

    def do_PUT(self) -> None:
        recipe_id = self._recipe_id()
        if not recipe_id:
            self.send_error(404)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= MAX_JSON_BYTES:
                raise ValueError("Recipe payload is empty or too large")
            data = json.loads(self.rfile.read(length))
            if not isinstance(data, dict):
                raise ValueError("Recipe payload must be an object")
            self._json_response(200, RECIPES.update(recipe_id, data))
        except KeyError as exc:
            self.send_error(404, str(exc))
        except (ValueError, json.JSONDecodeError) as exc:
            self.send_error(400, str(exc))

    def do_DELETE(self) -> None:
        recipe_id = self._recipe_id()
        if recipe_id:
            try:
                self._json_response(200, {"ok": True, "recipe": RECIPES.delete(recipe_id)})
            except KeyError as exc:
                self.send_error(404, str(exc))
            return
        run_match = re.fullmatch(r"/api/runs/([A-Za-z0-9_-]{1,120})", self.path)
        if not run_match:
            self.send_error(404)
            return
        try:
            active_id = str(RUNS.status().get("run_id") or "") or None
            delete_saved_run(run_match.group(1), RUNS.root, active_id)
            self._json_response(200, {"ok": True, "run_id": run_match.group(1)})
        except FileNotFoundError as exc:
            self.send_error(404, str(exc))
        except (ValueError, RuntimeError) as exc:
            self.send_error(409 if isinstance(exc, RuntimeError) else 400, str(exc))

    def _save_feedback(self) -> None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= MAX_JSON_BYTES:
                raise ValueError("Feedback is empty or too large")
            data = json.loads(self.rfile.read(length))
            clean = validate_feedback_document(data)
            record = {
                "id": f"feedback-{datetime.now().astimezone():%Y%m%d-%H%M%S}-{secrets.token_hex(3)}",
                "created_at": datetime.now().astimezone().isoformat(),
                "app_version": APP_VERSION,
                **clean,
            }
            FEEDBACK.mkdir(parents=True, exist_ok=True)
            destination = FEEDBACK / f'{record["id"]}.json'
            temporary = destination.with_suffix(".tmp")
            temporary.write_text(json.dumps(record, indent=2, sort_keys=True) + "\n")
            temporary.replace(destination)
            attached_to_run = False
            try:
                attached_to_run = attach_feedback_to_run(record, RUNS.root)
            except (OSError, json.JSONDecodeError):
                # The global feedback record remains useful even if an older run is damaged.
                pass
            self._json_response(201, {"ok": True, "feedback_id": record["id"], "attached_to_run": attached_to_run})
        except (ValueError, json.JSONDecodeError) as exc:
            self.send_error(400, str(exc))

    def _stop_run(self) -> None:
        try:
            self._json_response(200, RUNS.stop())
        except RuntimeError as exc:
            self.send_error(409, str(exc))

    def _change_run_pause(self, paused: bool) -> None:
        try:
            self._json_response(200, RUNS.pause() if paused else RUNS.resume())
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
        if self.path == "/api/chef/connect/qr.png":
            url = chef_phone_url()
            if not url:
                self.send_error(503, "The phone address is unavailable")
                return
            payload = chef_phone_qr_png(url)
            self.send_response(200)
            self.send_header("Content-Type", "image/png")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        if self.path == "/api/chef/connect":
            self._json_response(200, {"phone_url": chef_phone_url()})
            return
        if self.path == "/api/support/status":
            camera = CAMERA.snapshot()
            thermal = THERMAL.snapshot()
            self._json_response(200, {
                "version": APP_VERSION,
                "channel": "managed-alpha",
                "service": "ready",
                "camera_healthy": bool(camera.get("healthy")),
                "thermal_healthy": bool(thermal.get("healthy")),
                "alignment_ready": THERMAL_CALIBRATION.exists(),
                "active_run": bool(RUNS.status().get("active")),
            })
            return
        if self.path == "/api/live/rgb":
            frame, status = CAMERA.jpeg()
            if frame is None or not status["healthy"]:
                self.send_error(503, str(status["error"] or "The OV5647 is waiting for a current frame"))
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
