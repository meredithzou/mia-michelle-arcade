#!/usr/bin/env python3
"""Prevent game cards from being accidentally inserted into the hero banner."""
from pathlib import Path
import unittest
from html.parser import HTMLParser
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


    def test_quick_pick_links_point_to_published_games(self):
        """Both shelves should be navigable and link only to published games."""
        source = (Path(__file__).resolve().parent.parent / "index.html").read_text()
        cards = self.parse(source)
        published = {link for card in cards for link in card["links"]
                     if link.startswith("games/") and link.endswith("/index.html")}

        class QuickPicker(HTMLParser):
            def __init__(self):
                super().__init__()
                self.sections = {}
                self.section = None
                self.nav = set()

            def handle_starttag(self, tag, attrs):
                a = dict(attrs)
                if tag == "section" and "quick-section" in a.get("class", "").split():
                    self.section = a["id"]
                    self.sections[self.section] = []
                if tag == "a":
                    href = a.get("href", "")
                    if self.section is not None:
                        self.sections[self.section].append(href)
                    elif href.startswith("#"):
                        self.nav.add(href)

            def handle_endtag(self, tag):
                if tag == "section":
                    self.section = None

        parser = QuickPicker()
        parser.feed(source)
        self.assertEqual(set(parser.sections), {"beginner", "warm-up"})
        all_shortcuts = []
        for name, links in parser.sections.items():
            self.assertIn("#" + name, parser.nav)
            self.assertGreaterEqual(len(links), 3)
            self.assertTrue(set(links) <= published)
            all_shortcuts.extend(links)
        self.assertEqual(len(all_shortcuts), len(set(all_shortcuts)))


if __name__ == "__main__":
    unittest.main()
