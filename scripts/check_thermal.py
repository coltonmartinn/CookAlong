#!/usr/bin/env python3
"""Read one MLX90640 frame and print a compact acceptance-test result."""

import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "web"))

from thermal_source import ThermalSource


source = ThermalSource()
source.start()
try:
    deadline = time.time() + 15
    snapshot = source.snapshot()
    while not snapshot["available"] and time.time() < deadline:
        time.sleep(0.25)
        snapshot = source.snapshot()
    print(json.dumps(snapshot))
    raise SystemExit(0 if snapshot["healthy"] and len(snapshot.get("frame", [])) == 768 else 1)
finally:
    source.stop()
