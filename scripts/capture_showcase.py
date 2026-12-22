#!/usr/bin/env python3
"""Capture the real local UI through Chromium; raw frames stay in media/source.

Requires Chromium and requirements-media.txt. Normal captures are read-only.
--chef-question permits one explicitly authorized cloud request with a fresh
stove image. No sensor data is simulated. Source captures remain private.
"""
from __future__ import annotations

import argparse
import base64
import json
import shutil
import subprocess
import tempfile
import time
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from urllib.error import HTTPError

from websockets.sync.client import connect

ROOT = Path(__file__).resolve().parents[1]


class Browser:
    def __init__(self, width=1440, height=1050):
        self.width, self.height = width, height

    def __enter__(self):
        self.profile = tempfile.TemporaryDirectory(prefix="cookalong-showcase-", ignore_cleanup_errors=True)
        chromium = shutil.which("chromium") or shutil.which("chromium-browser")
        if not chromium:
            raise RuntimeError("Install Chromium before capturing")
        self.process = subprocess.Popen([
            chromium, "--headless=new", "--disable-gpu", "--disable-dev-shm-usage",
            "--no-sandbox", "--no-proxy-server", "--disable-background-networking",
            "--allow-file-access-from-files",
            "--no-first-run", "--no-default-browser-check", "--mute-audio",
            "--remote-debugging-address=127.0.0.1", "--remote-debugging-port=0",
            f"--user-data-dir={self.profile.name}", "about:blank",
        ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        port_file = Path(self.profile.name) / "DevToolsActivePort"
        deadline = time.monotonic() + 25
        while not port_file.exists():
            if self.process.poll() is not None or time.monotonic() > deadline:
                self.process.terminate()
                self.profile.cleanup()
                raise RuntimeError("Chromium failed to start")
            time.sleep(.1)
        port = port_file.read_text().splitlines()[0]
        with urlopen(f"http://127.0.0.1:{port}/json/list", timeout=10) as response:
            pages = json.load(response)
        page = next(page for page in pages if page["type"] == "page")
        self.socket = connect(page["webSocketDebuggerUrl"], max_size=32 * 1024 * 1024)
        self.sequence = 0
        self.call("Page.enable")
        self.call("Runtime.enable")
        self.call("Emulation.setDeviceMetricsOverride", {
            "width": self.width, "height": self.height, "deviceScaleFactor": 1,
            "mobile": self.width < 600,
        })
        self.call("Page.addScriptToEvaluateOnNewDocument", {"source":
            "localStorage.setItem('cookalong-onboarding-v1','complete');"
        })
        return self

    def call(self, method, params=None, timeout=60):
        self.sequence += 1
        identifier = self.sequence
        self.socket.send(json.dumps({"id": identifier, "method": method, "params": params or {}}))
        deadline = time.monotonic() + timeout
        while time.monotonic() < deadline:
            result = json.loads(self.socket.recv(timeout=max(.01, deadline-time.monotonic())))
            if result.get("method") == "Runtime.bindingCalled" and result["params"]["name"] == "cookalongCaptureFetch":
                self.relay_bound_fetch(json.loads(result["params"]["payload"]))
                continue
            if result.get("id") == identifier:
                if "error" in result:
                    raise RuntimeError(result["error"])
                return result.get("result", {})
        raise TimeoutError(method)

    def enable_file_bridge(self, base_url, chef_question=None, recording=False):
        url = urlsplit(base_url)
        if url.hostname not in ("localhost", "127.0.0.1", "::1"):
            raise ValueError("The capture bridge is restricted to a local CookAlong server")
        self.bridge_base = base_url.rstrip("/")
        self.allowed_chef_question = chef_question
        self.last_chef_response = None
        self.recording_posts = {"/api/runs/start", "/api/runs/frame", "/api/runs/stop", "/api/runs/label",
                                "/api/chef/context", "/api/chef/actions/poll"} if recording else set()
        self.call("Network.enable")
        self.call("Network.setBlockedURLs", {"urls": ["*://fonts.googleapis.com/*", "*://fonts.gstatic.com/*"]})
        self.call("Runtime.addBinding", {"name": "cookalongCaptureFetch"})
        self.call("Page.addScriptToEvaluateOnNewDocument", {"source": """
          window.captureFetchPending = new Map();
          let captureFetchId = 0;
          window.fetch = async (resource, options = {}) => {
            const binary = options.body instanceof Blob;
            const body = binary ? btoa(Array.from(new Uint8Array(await options.body.arrayBuffer()), c => String.fromCharCode(c)).join('')) : (options.body || null);
            return new Promise((resolve, reject) => {
            const id = ++captureFetchId;
            captureFetchPending.set(id, resolve);
            cookalongCaptureFetch(JSON.stringify({id, path: String(resource), method: options.method || 'GET', body, binary, headers: options.headers || {}}));
            });
          };
          window.captureFetchResolve = (id, status, headers, body) => {
            const resolve = captureFetchPending.get(id);
            if (!resolve) return;
            captureFetchPending.delete(id);
            resolve(new Response(Uint8Array.from(atob(body), c => c.charCodeAt(0)), {status, headers}));
          };
        """})

    def relay_bound_fetch(self, request):
        path = request["path"]
        allowed_chef = (request["method"] == "POST" and path == "/api/chef/studio/ask"
                        and self.allowed_chef_question is not None
                        and json.loads(request.get("body") or "{}").get("question") == self.allowed_chef_question)
        allowed_recording = request["method"] == "POST" and path in self.recording_posts
        if (request["method"] != "GET" and not allowed_chef and not allowed_recording) or not path.startswith("/api/") or ".." in path:
            status, headers, content = 405, {"Content-Type": "application/json"}, b'{"error":"Read-only screenshot capture"}'
        else:
            try:
                try:
                    body = request.get("body")
                    content = (base64.b64decode(body) if request.get("binary") else body.encode()) if body is not None else None
                    headers = {key: value for key, value in request.get("headers", {}).items() if key.lower() == "content-type"}
                    outgoing = Request(self.bridge_base + path,
                                       data=content,
                                       headers=headers,
                                       method=request["method"])
                    response = urlopen(outgoing, timeout=45 if allowed_chef else 8)
                except HTTPError as error:
                    response = error
                with response:
                    status, headers, content = response.status, dict(response.headers), response.read()
                    if allowed_chef:
                        self.last_chef_response = json.loads(content) if status == 200 else {"http_status": status}
                        self.allowed_chef_question = None  # One explicitly authorized request only.
            except Exception as error:
                status, headers, content = 502, {}, str(error).encode()
        expression = "captureFetchResolve(" + ",".join(json.dumps(value) for value in
                      (request["id"], status, headers, base64.b64encode(content).decode())) + ")"
        self.sequence += 1
        self.socket.send(json.dumps({"id": self.sequence, "method": "Runtime.evaluate", "params": {"expression": expression}}))

    def wait(self, seconds):
        deadline = time.monotonic() + seconds
        while time.monotonic() < deadline:
            self.evaluate("document.readyState")
            time.sleep(.1)

    def evaluate(self, expression):
        result = self.call("Runtime.evaluate", {
            "expression": expression, "awaitPromise": True, "returnByValue": True,
        })
        if result.get("exceptionDetails"):
            raise RuntimeError(result["exceptionDetails"])
        return result.get("result", {}).get("value")

    def navigate(self, url):
        self.call("Page.navigate", {"url": url})
        self.wait(6)

    def screenshot(self, destination):
        result = self.call("Page.captureScreenshot", {"format": "png", "captureBeyondViewport": False}, timeout=10)
        destination.write_bytes(base64.b64decode(result["data"]))

    def __exit__(self, *_):
        try:
            self.call("Browser.close")
        except Exception:
            # A successful Browser.close often closes the socket before replying.
            pass
        self.socket.close()
        try:
            self.process.wait(timeout=3)
        except subprocess.TimeoutExpired:
            self.process.terminate()
            try:
                self.process.wait(timeout=10)
            except subprocess.TimeoutExpired:
                self.process.kill()
                self.process.wait()
        self.profile.cleanup()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base-url", default="http://127.0.0.1:8095")
    parser.add_argument("--page", choices=["home", "kitchen", "calibration", "cook", "chef", "phone"], default="kitchen")
    parser.add_argument("--view", choices=["camera", "thermal", "overlay", "split"], default="camera")
    parser.add_argument("--width", type=int, default=1440)
    parser.add_argument("--height", type=int, default=1050)
    parser.add_argument("--duration", type=float, default=0, help="Seconds; 0 saves a single screenshot")
    parser.add_argument("--interval", type=float, default=1)
    parser.add_argument("--output", type=Path, required=True, help="New capture directory")
    parser.add_argument("--file-bridge", action="store_true", help="Render local UI files with a read-only relay of real localhost sensor responses")
    parser.add_argument("--chef-question", help="With --page phone --file-bridge, send one explicitly authorized cloud Chef question using a fresh stove image")
    args = parser.parse_args()
    if args.interval <= 0 or args.duration < 0 or args.width < 320 or args.height < 320:
        parser.error("Use positive interval, nonnegative duration, and viewport dimensions >= 320")
    if args.chef_question and (args.page != "phone" or not args.file_bridge):
        parser.error("--chef-question requires --page phone --file-bridge")
    args.output.mkdir(parents=True, exist_ok=False)
    base = args.base_url.rstrip("/")
    route = {"home": "/", "kitchen": "/#kitchen", "calibration": "/#calibration", "cook": "/", "chef": "/chef/", "phone": "/chef-phone.html"}[args.page]
    metadata = {"source": "Real CookAlong browser and sensor endpoints", "page": args.page,
                "viewport": [args.width, args.height], "interval_seconds": args.interval,
                "requested_duration_seconds": args.duration, "started_at_unix": time.time()}
    metadata["http_transport"] = "Chromium networking"
    if args.file_bridge:
        metadata["http_transport"] = "Local UI files with read-only Python relay of unchanged localhost sensor responses"
    if args.chef_question:
        metadata["authorized_chef_question"] = args.chef_question
        metadata["http_transport"] += "; one explicit Chef question allowed"
    (args.output / "capture.json").write_text(json.dumps(metadata, indent=2) + "\n")
    with Browser(args.width, args.height) as browser:
        if args.file_bridge:
            browser.enable_file_bridge(base, args.chef_question)
            file_path = ROOT / "web" / ({"chef": "chef/index.html", "phone": "chef-phone.html"}.get(args.page, "index.html"))
            browser.navigate(file_path.as_uri() + ("#" + route.split("#", 1)[1] if "#" in route else ""))
        else:
            browser.navigate(base + route)
        if args.file_bridge and args.page == "chef":
            browser.evaluate("CONFIG.rgbStreamUrl='/api/live/rgb';CONFIG.thermalStreamUrl='/api/thermal';selectMode('rgb')")
        if args.chef_question:
            browser.evaluate("ask(" + json.dumps(args.chef_question) + ")")
            (args.output / "chef-response.json").write_text(json.dumps({"question": args.chef_question, "response": browser.last_chef_response}, indent=2) + "\n")
        if args.page == "cook":
            browser.evaluate("document.querySelector('[data-start-cook=water]').click()")
        if args.page in ("cook", "kitchen"):
            browser.evaluate(f"document.querySelector('[data-view={args.view}]')?.click()")
        browser.wait(3)
        start = time.monotonic()
        count = 0
        while True:
            tick = time.monotonic()
            browser.screenshot(args.output / f"screen-{count:06d}.png")
            sample = {"sequence": count, "elapsed_seconds": tick - start, "captured_at_unix": time.time()}
            for name, endpoint in [("rgb_status", "/api/live/status"), ("thermal", "/api/thermal")]:
                try:
                    with urlopen(base + endpoint, timeout=5) as response:
                        sample[name] = json.load(response)
                except Exception as error:
                    sample[name] = {"error": str(error)}
            if args.duration:
                try:
                    with urlopen(base + "/api/live/rgb", timeout=5) as response:
                        (args.output / f"rgb-{count:06d}.jpg").write_bytes(response.read())
                except Exception as error:
                    sample["rgb_error"] = str(error)
            with (args.output / "samples.jsonl").open("a") as stream:
                stream.write(json.dumps(sample, separators=(",", ":")) + "\n")
            count += 1
            if not args.duration or time.monotonic() - start >= args.duration:
                break
            browser.wait(max(0, start + count * args.interval - time.monotonic()))
        metadata.update(frame_count=count, elapsed_seconds=time.monotonic() - start)
        (args.output / "capture.json").write_text(json.dumps(metadata, indent=2) + "\n")
        print(json.dumps(metadata))


if __name__ == "__main__":
    main()
