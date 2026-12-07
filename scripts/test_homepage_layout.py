#!/usr/bin/env python3
"""Prevent game cards from being accidentally inserted into the hero banner."""
from pathlib import Path
import unittest
from check_site import CardParser


class GameCardPlacementTests(unittest.TestCase):
    """Exercise section nesting and the real published card order."""

    def parse(self, source):
        """Parse cards without depending on their content or game names."""
        parser = CardParser()
        parser.feed(source)
        return parser.cards

    def test_hero_and_unsectioned_cards_are_rejected(self):
        """Catch both a banner card and a card outside any game grid."""
        for source in (
            '<section class="hero"><article class="card"></article></section>',
            '<article class="card"></article>',
            '<section class="hero"><section class="grid"><article class="card"></article></section></section>',
        ):
            self.assertFalse(self.parse(source)[0]["in_game_grid"])

    def test_nested_section_preserves_grid_parent(self):
        """Nested sections and previous hero sections must not confuse placement."""
        cards = self.parse(
            '<section class="hero"></section><section class="grid">'
            '<section><article class="card"></article></section>'
            '<article class="card"></article></section>'
        )
        self.assertTrue(all(c["in_game_grid"] for c in cards))

    def test_published_finder_is_last_in_grid(self):
        """Verify the exact placement requested for Piano Note Finder."""
        source = (Path(__file__).resolve().parent.parent / "index.html").read_text()
        cards = self.parse(source)
        self.assertTrue(all(c["in_game_grid"] for c in cards))
        self.assertIn("games/piano-note-finder/index.html", cards[-1]["links"])
        self.assertEqual(sum("games/piano-note-finder/index.html" in c["links"] for c in cards), 1)


    def test_starter_navigation_is_first_and_links_to_own_pages(self):
        """All starter buttons must be above the hero on the main page."""
        root = Path(__file__).resolve().parent.parent
        source = (root / "index.html").read_text()
        nav_start = source.index('<header class="starter-top-bar">')
        nav_end = source.index('</header>', nav_start)
        self.assertLess(nav_end, source.index('<section class="hero">'))
        nav = source[nav_start:nav_end]
        self.assertIn('href="beginner.html"', nav)
        self.assertIn('href="warm-up.html"', nav)
        self.assertIn('href="relaxing.html"', nav)
        self.assertNotIn('href="#beginner"', source)
        self.assertNotIn('href="#warm-up"', source)

    def test_starter_pages_have_matching_catalog_cards(self):
        """Dedicated pages reuse real games, their art, and their home links."""
        root = Path(__file__).resolve().parent.parent
        published = {
            card["links"][0]: card
            for card in self.parse((root / "index.html").read_text())
        }
        expected = {
            "beginner": ("giant-little-garden", "jigsaw-garden", "little-summit"),
            "warm-up": ("find-the-pair", "snowball-playground", "domino-knockdown"),
            "relaxing": ("my-little-book-studio", "build-a-world", "giant-little-garden"),
        }
        for name, slugs in expected.items():
            with self.subTest(name=name):
                source = (root / f"{name}.html").read_text()
                cards = self.parse(source)
                self.assertEqual(len(cards), len(slugs))
                self.assertIn(f'href="{name}.html" aria-current="page"', source)
                self.assertIn('href="beginner.html"', source)
                self.assertIn('href="warm-up.html"', source)
                self.assertIn('href="relaxing.html"', source)
                self.assertIn('class="starter-home" href="index.html"', source)
                for slug, card in zip(slugs, cards):
                    url = f"games/{slug}/index.html"
                    self.assertTrue(card["in_game_grid"])
                    self.assertEqual(set(card["links"]), {url})
                    self.assertIn(url, published)
                    original = published[url]
                    self.assertEqual(card["name"], original["name"])
                    self.assertEqual(card["images"], original["images"])
                    self.assertTrue(card["desc"].strip())



if __name__ == "__main__":
    unittest.main()
