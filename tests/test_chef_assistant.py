"""Checks for recipe retrieval, live-signal handling, and Gemini requests."""

import io
import json
import os
import sys
import tempfile
import types
import unittest
from pathlib import Path
from unittest.mock import patch

from web.chef_assistant import ChefActionQueue, ChefContextStore, _chef_setting, ask, voice_action
from web.chef_knowledge import recipe_documents, retrieve
from web.server import Handler


class ChefAssistantTests(unittest.TestCase):
    def test_local_chef_file_supplies_project_when_service_environment_omits_it(self):
        with tempfile.TemporaryDirectory() as directory:
            config = Path(directory) / ".chef.env"
            config.write_text("GOOGLE_CLOUD_PROJECT=test-project\nCOOKALONG_CHEF_MODEL=gemini-2.5-flash\n")
            with patch("web.chef_assistant.CHEF_ENV_PATH", config), patch.dict(os.environ, {}, clear=True):
                self.assertEqual(_chef_setting("GOOGLE_CLOUD_PROJECT"), "test-project")
                os.environ["GOOGLE_CLOUD_PROJECT"] = ""
                self.assertEqual(_chef_setting("GOOGLE_CLOUD_PROJECT"), "")

    def test_retrieves_saved_recipe_step(self):
        saved = [{"id": "my-pasta", "name": "Lemon pasta", "instructions": ["Boil salted water", "Add lemon zest after draining"]}]
        found = retrieve("When do I add lemon zest?", recipe_documents(saved), "my-pasta")
        self.assertEqual((found[0]["source"], found[0]["step"]), ("my-pasta", 2))

    def test_eta_requires_healthy_sensor(self):
        context = {"recipe_id": "water", "current_step": "Heat water", "eta_seconds": 180, "signal_reliable": True}
        with patch.dict(os.environ, {"GOOGLE_CLOUD_PROJECT": ""}):
            answer = ask("How long until the water is ready?", context, [], False, None)
        self.assertIn("don't have a reliable time estimate", answer["answer"])
        self.assertEqual(answer["mode"], "local-retrieval")

    def test_shortcut_context_expires(self):
        store = ChefContextStore()
        store.update({"current_step": "Stir pasta"})
        self.assertEqual(store.get()["current_step"], "Stir pasta")
        store._updated_at -= 16
        self.assertIs(store.get()["signal_reliable"], False)
        store._updated_at -= 300
        self.assertEqual(store.get(), {})

    def test_voice_actions_need_explicit_command_and_are_delivered_once(self):
        self.assertIsNone(voice_action("What's next?"))
        self.assertEqual(voice_action("Go to the next step."), "next")
        self.assertEqual(voice_action("Go back"), "previous")
        queue = ChefActionQueue()
        queue.add("next")
        self.assertEqual(queue.drain(), ["next"])
        self.assertEqual(queue.drain(), [])

    def test_shortcut_command_reaches_the_live_browser_queue(self):
        from web import server

        store = ChefContextStore()
        store.update({"active": True, "current_step": "Heat water", "next_step": "Watch for simmer"})
        queue = ChefActionQueue()
        handler = Handler.__new__(Handler)
        body = json.dumps({"question": "Go to the next step"}).encode()
        handler.headers = {"Content-Length": str(len(body)), "Content-Type": "application/json"}
        handler.rfile = io.BytesIO(body)
        replies = []
        handler._json_response = lambda status, data: replies.append((status, data))
        handler.send_error = lambda *_: self.fail("Command was rejected")
        with patch.object(server, "CHEF_CONTEXT", store), patch.object(server, "CHEF_ACTIONS", queue):
            handler._ask_chef()
        self.assertEqual(replies[0][0], 200)
        self.assertEqual(queue.drain(), ["next"])

    @staticmethod
    def _fake_gemini_modules(reply="Stir the pasta now.", error=None, captured=None):
        captured = captured if captured is not None else {}

        class APIError(Exception):
            def __init__(self, code):
                self.code = code

        class Client:
            def __init__(self, **kwargs):
                captured["client"] = kwargs
                self.models = self

            def __enter__(self):
                return self

            def __exit__(self, *_):
                return False

            def generate_content(self, **kwargs):
                captured["request"] = kwargs
                if error is not None:
                    raise APIError(error)
                return types.SimpleNamespace(text=reply)

        gemini_types = types.SimpleNamespace(
            Part=types.SimpleNamespace(from_bytes=lambda **kwargs: kwargs),
            HttpOptions=lambda **kwargs: kwargs,
            GenerateContentConfig=lambda **kwargs: kwargs,
            ThinkingConfig=lambda **kwargs: kwargs,
        )
        genai = types.ModuleType("google.genai")
        genai.Client = Client
        genai.errors = types.SimpleNamespace(APIError=APIError)
        genai.types = gemini_types
        google = types.ModuleType("google")
        google.genai = genai
        return {"google": google, "google.genai": genai}

    def test_cloud_request_includes_frame_and_uses_firebase_project(self):
        captured = {}
        with patch.dict(os.environ, {"GOOGLE_CLOUD_PROJECT": "test-project", "GOOGLE_APPLICATION_CREDENTIALS": "", "COOKALONG_CHEF_MODEL": "gemini-2.5-flash"}), \
             patch.dict(sys.modules, self._fake_gemini_modules(captured=captured)):
            result = ask("What next?", {"recipe_id": "pasta", "current_step": "Boil", "next_step": "Stir pasta"}, [], True, b"jpeg")
        self.assertEqual(result["answer"], "Stir the pasta now.")
        self.assertEqual(result["mode"], "cloud-vision")
        self.assertEqual(captured["client"]["project"], "test-project")
        self.assertTrue(captured["client"]["vertexai"])
        self.assertEqual(captured["request"]["contents"][1], {"data": b"jpeg", "mime_type": "image/jpeg"})
        self.assertEqual(captured["request"]["model"], "gemini-2.5-flash")

    def test_cloud_auth_error_explains_why_camera_cannot_be_described(self):
        with patch.dict(os.environ, {"GOOGLE_CLOUD_PROJECT": "test-project", "GOOGLE_APPLICATION_CREDENTIALS": ""}), \
             patch.dict(sys.modules, self._fake_gemini_modules(error=401)):
            result = ask("What do you see?", {}, [], False, b"jpeg")
        self.assertEqual(result["mode"], "local-fallback")
        self.assertEqual(result["cloud_error"], "http_401")
        self.assertIn("credentials", result["answer"])

    def test_cloud_access_and_quota_errors_are_actionable(self):
        for code, expected in ((403, "Cloud Billing"), (429, "quota or rate limit")):
            with self.subTest(code=code):
                with patch.dict(os.environ, {"GOOGLE_CLOUD_PROJECT": "test-project", "GOOGLE_APPLICATION_CREDENTIALS": ""}), \
                     patch.dict(sys.modules, self._fake_gemini_modules(error=code)):
                    result = ask("What do you see?", {}, [], False, b"jpeg")
                self.assertEqual(result["cloud_error"], f"http_{code}")
                self.assertIn(expected, result["answer"])

    def test_studio_question_uses_current_stove_frame_and_thermal_snapshot(self):
        from web import server

        handler = Handler.__new__(Handler)
        handler.path = "/api/chef/studio/ask"
        body = json.dumps({"question": "Is the pot boiling?"}).encode()
        handler.headers = {"Content-Length": str(len(body)), "Content-Type": "application/json"}
        handler.rfile = io.BytesIO(body)
        replies = []
        handler._json_response = lambda status, data: replies.append((status, data))
        handler.send_error = lambda *_: self.fail("Studio question was rejected")
        thermal = {"healthy": True, "maximum_c": 91.5}
        camera = (b"fresh-jpeg", {"healthy": True})
        with patch.object(server.THERMAL, "snapshot", return_value=thermal), \
             patch.object(server.CAMERA, "jpeg", return_value=camera), \
             patch.object(server.RECIPES, "list", return_value={"recipes": []}), \
             patch.object(server, "ask_chef", return_value={"answer": "I can see the pot.", "mode": "cloud-vision"}) as mocked:
            handler._ask_chef()
        self.assertEqual(replies[0][0], 200)
        self.assertEqual(mocked.call_args.args[4], b"fresh-jpeg")
        self.assertIn("91.5°C", mocked.call_args.args[1]["temperature"])
        self.assertTrue(mocked.call_args.args[1]["signal_reliable"])
        self.assertEqual(mocked.call_args.kwargs["image_detail"], "high")

    def test_phone_qr_decodes_to_the_phone_page(self):
        import cv2
        import numpy as np
        from web.server import chef_phone_qr_png

        url = "http://172.20.10.7:8095/chef-phone.html"
        png = chef_phone_qr_png(url)
        image = cv2.imdecode(np.frombuffer(png, dtype=np.uint8), cv2.IMREAD_GRAYSCALE)
        decoded, _, _ = cv2.QRCodeDetector().detectAndDecode(image)
        self.assertEqual(decoded, url)


if __name__ == "__main__":
    unittest.main()
