import json
import tempfile
import unittest
from pathlib import Path

from web.recipe_store import RecipeStore


class RecipeStoreTests(unittest.TestCase):
    def test_creates_persistent_recipe_with_unique_stage_labels(self):
        with tempfile.TemporaryDirectory() as temporary:
            path = Path(temporary) / "recipes.json"
            store = RecipeStore(path)
            recipe = store.create({
                "name": "Sunday Eggs", "author": "Alex", "description": "Soft eggs",
                "instructions": ["Warm the pan", "Add the eggs"],
                "stages": ["Pan hot", "Pan hot", "Done"], "shared": True,
            })
            self.assertEqual([stage["label"] for stage in recipe["stages"]], ["pan-hot", "pan-hot-2", "done"])
            self.assertTrue(recipe["shared"])
            self.assertEqual(RecipeStore(path).list()["total"], 1)
            self.assertEqual(json.loads(path.read_text())[0]["name"], "Sunday Eggs")

    def test_requires_instructions_and_stages(self):
        with tempfile.TemporaryDirectory() as temporary:
            store = RecipeStore(Path(temporary) / "recipes.json")
            with self.assertRaisesRegex(ValueError, "instructions"):
                store.create({"name": "Toast", "author": "Sam", "instructions": [], "stages": ["Toast"]})


if __name__ == "__main__":
    unittest.main()
