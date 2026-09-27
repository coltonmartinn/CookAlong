"""Small, source-grounded recipe index for the chef conversation."""

from __future__ import annotations

import math
import re
from collections import Counter


BUILTIN_RECIPES = {
    "water": ("Boiling water", [
        "Fill the pot and place it on the burner before heating.",
        "Heat the water and watch for sustained small bubbles.",
        "A rolling boil has vigorous bubbling across the surface.",
        "Turn off the burner when the recipe no longer needs boiling water.",
    ]),
    "pan": ("Pan preheat", [
        "Place an empty, dry pan on a calibrated burner.",
        "Choose a target range and heat the pan gradually.",
        "When the measured pan region enters the target range, prepare to add food.",
        "Reduce heat if the pan exceeds the selected range.",
    ]),
    "eggs": ("Eggs", [
        "Preheat the pan gently before adding cooking fat and eggs.",
        "Add the eggs and start the timer when they enter the pan.",
        "Watch for the whites to turn opaque; check doneness yourself.",
        "Remove the eggs when they reach your desired result.",
    ]),
    "pasta": ("Pasta", [
        "Bring the water to a rolling boil.",
        "Add pasta, stir immediately, and start the package timer.",
        "Keep stirring while the water returns to boiling.",
        "Follow the package time and taste pasta to confirm doneness.",
    ]),
}

WORD = re.compile(r"[a-z0-9]+")
STOP = {"a", "an", "and", "are", "do", "for", "how", "i", "in", "is", "it", "me", "my", "of", "on", "the", "to", "we", "what", "when", "with"}


def tokens(text: str) -> list[str]:
    return [word for word in WORD.findall(text.lower()) if word not in STOP]


def recipe_documents(saved: list[dict[str, object]]) -> list[dict[str, object]]:
    """Index built-in and saved instructions as individually citable passages."""
    documents = []
    for recipe_id, (name, steps) in BUILTIN_RECIPES.items():
        for number, instruction in enumerate(steps, 1):
            documents.append({"source": recipe_id, "title": name, "step": number, "text": instruction})
    for recipe in saved:
        recipe_id = str(recipe.get("id", ""))
        name = str(recipe.get("name", "Saved recipe"))
        for number, instruction in enumerate(recipe.get("instructions", []), 1):
            if isinstance(instruction, str) and instruction.strip():
                documents.append({"source": recipe_id, "title": name, "step": number, "text": instruction.strip()})
    return documents


def retrieve(question: str, documents: list[dict[str, object]], recipe_id: str = "", limit: int = 4) -> list[dict[str, object]]:
    """Rank recipe passages with a compact BM25 index; favor the active recipe."""
    query = Counter(tokens(question))
    if not query or not documents:
        return []
    passages = [Counter(tokens(f"{doc['title']} {doc['text']}")) for doc in documents]
    average_length = sum(sum(passage.values()) for passage in passages) / len(passages)
    frequency = Counter(word for passage in passages for word in passage)
    ranked = []
    for document, passage in zip(documents, passages):
        length = sum(passage.values())
        score = 0.0
        for word, count in query.items():
            term_frequency = passage[word]
            if not term_frequency:
                continue
            inverse_frequency = math.log(1 + (len(documents) - frequency[word] + .5) / (frequency[word] + .5))
            score += count * inverse_frequency * term_frequency * 2.2 / (term_frequency + 1.2 * (.25 + .75 * length / max(1, average_length)))
        if document["source"] == recipe_id and score:
            score *= 1.5
        if score:
            ranked.append((score, document))
    ranked.sort(key=lambda item: (-item[0], str(item[1]["source"]), int(item[1]["step"])))
    return [document for _, document in ranked[:limit]]


def grounded_answer(question: str, context: dict[str, object], passages: list[dict[str, object]]) -> str:
    """Useful answers when no language model has been configured."""
    normalized = question.lower()
    current = str(context.get("current_step") or "").strip()
    following = str(context.get("next_step") or "").strip()
    if re.search(r"\b(how long|when|eta|time left|until|minutes)\b", normalized):
        eta = context.get("eta_seconds")
        if context.get("signal_reliable") and isinstance(eta, (int, float)) and math.isfinite(eta) and eta >= 0:
            minutes = max(1, round(eta / 60)) if eta else 0
            return "The current heat trend suggests the target is reached." if not minutes else f"The current heat trend suggests about {minutes} minute{'s' if minutes != 1 else ''} until the target. Keep watching the pot; this estimate can change."
        return "I don't have a reliable time estimate yet. I need a stable, current heat reading, and recipe timing may also depend on what you added."
    if re.search(r"\b(next|after this|then)\b", normalized):
        if not current and not following:
            return "I don't have a current cook step yet. Open a recipe in Cook mode and ask again."
        prefix = "Last reported next step" if context.get("context_fresh") is False else "Next"
        return f"{prefix}: {following}" if following else "This is the last listed step. Check the food yourself before finishing."
    if re.search(r"\b(current|now|doing|which step)\b", normalized) and current:
        return f"Current step: {current}"
    if re.search(r"\b(see|look|camera|visible)\b", normalized):
        return "The camera feed is available, but visual interpretation needs a configured vision model. I can still use the live heat reading and recipe steps."
    if passages:
        first = passages[0]
        return f"{first['title']}, step {first['step']}: {first['text']}"
    return "I couldn't find that in the saved recipes. Tell me which recipe you mean or ask about the current step."
