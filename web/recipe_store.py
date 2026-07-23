"""Thread-safe local storage for CookAlong community recipes."""

from __future__ import annotations

import json
import re
import threading
from datetime import datetime
from pathlib import Path


class RecipeStore:
    def __init__(self, path: Path):
        self.path = path
        self._lock = threading.Lock()

    @staticmethod
    def _text(value: object, field: str, maximum: int, required: bool = True) -> str:
        text = str(value or "").strip()
        if required and not text:
            raise ValueError(f"{field} is required")
        if len(text) > maximum:
            raise ValueError(f"{field} must be {maximum} characters or fewer")
        return text

    def _read_unlocked(self) -> list[dict[str, object]]:
        if not self.path.exists():
            return []
        try:
            data = json.loads(self.path.read_text())
        except json.JSONDecodeError as exc:
            raise RuntimeError("The recipe library is not valid JSON") from exc
        if not isinstance(data, list):
            raise RuntimeError("The recipe library must contain a list")
        return data

    def list(self) -> dict[str, object]:
        with self._lock:
            recipes = self._read_unlocked()
        recipes.sort(key=lambda item: str(item.get("created_at", "")), reverse=True)
        return {"recipes": recipes, "total": len(recipes)}

    def create(self, payload: dict[str, object]) -> dict[str, object]:
        name = self._text(payload.get("name"), "Recipe name", 80)
        author = self._text(payload.get("author"), "Author", 60)
        description = self._text(payload.get("description"), "Description", 400, required=False)
        raw_instructions = payload.get("instructions")
        raw_stages = payload.get("stages")
        if not isinstance(raw_instructions, list) or not 1 <= len(raw_instructions) <= 20:
            raise ValueError("Add between 1 and 20 instructions")
        if not isinstance(raw_stages, list) or not 1 <= len(raw_stages) <= 12:
            raise ValueError("Add between 1 and 12 recording stages")
        instructions = [self._text(value, f"Instruction {index + 1}", 240) for index, value in enumerate(raw_instructions)]
        stages = []
        used_labels = set()
        for index, value in enumerate(raw_stages):
            stage_name = self._text(value, f"Stage {index + 1}", 50)
            base = re.sub(r"[^a-z0-9]+", "-", stage_name.lower()).strip("-")[:30] or f"stage-{index + 1}"
            label = base
            suffix = 2
            while label in used_labels:
                label = f"{base[:26]}-{suffix}"
                suffix += 1
            used_labels.add(label)
            stages.append({"name": stage_name, "label": label})
        now = datetime.now().astimezone()
        slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")[:36] or "recipe"
        recipe = {
            "id": f"{now.strftime('%Y%m%d%H%M%S%f')}-{slug}",
            "name": name,
            "author": author,
            "description": description,
            "instructions": instructions,
            "stages": stages,
            "shared": bool(payload.get("shared")),
            "created_at": now.isoformat(),
        }
        with self._lock:
            recipes = self._read_unlocked()
            recipes.append(recipe)
            self.path.parent.mkdir(parents=True, exist_ok=True)
            temporary = self.path.with_suffix(".tmp")
            temporary.write_text(json.dumps(recipes, indent=2) + "\n")
            temporary.replace(self.path)
        return recipe
