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
        music = source[source.index('<section class="collection music"'):source.index('<section class="collection classics"')]
        cards = self.parse(music)
        self.assertTrue(all(c["in_game_grid"] for c in cards))
        self.assertIn("games/piano-note-finder/index.html", cards[-1]["links"])
        self.assertEqual(sum("games/piano-note-finder/index.html" in c["links"] for c in self.parse(source)), 1)


    def test_starter_navigation_is_only_in_kids_corner(self):
        """The arcade header links to collections; starter links live in Kids' Corner."""
        root = Path(__file__).resolve().parent.parent
        main = (root / "index.html").read_text()
        kids = (root / "kids-corner.html").read_text()
        start = main.index('<header class="starter-top-bar">')
        end = main.index('</header>', start)
        self.assertLess(end, main.index('<section class="hero">'))
        nav = main[start:end]
        self.assertIn('href="kids-corner.html"', nav)
        self.assertIn('href="family-journal.html"', nav)
        kids_header = kids[kids.index('<header class="starter-top-bar">'):kids.index('</header>')]
        for page in ("beginner", "warm-up", "relaxing"):
            with self.subTest(page=page):
                self.assertNotIn(f'href="{page}.html"', main)
                self.assertIn(f'href="{page}.html"', kids_header)

    def test_starter_pages_have_matching_catalog_cards(self):
        """Dedicated pages reuse real games, their art, and their home links."""
        root = Path(__file__).resolve().parent.parent
        published = {
            card["links"][0]: card
            for filename in ("index.html", "kids-corner.html")
            for card in self.parse((root / filename).read_text())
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
                self.assertIn('href="kids-corner.html"', source)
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


    def test_main_and_kids_corner_are_distinct_catalogs(self):
        """Kids' creations have their own home; music and family classics stay on main."""
        root = Path(__file__).resolve().parent.parent
        main = (root / "index.html").read_text()
        kids = (root / "kids-corner.html").read_text()
        main_cards = self.parse(main)
        kids_cards = self.parse(kids)
        main_links = {card["links"][0] for card in main_cards}
        kids_links = {card["links"][0] for card in kids_cards}
        music_and_classics = {
            f"games/{slug}/index.html" for slug in (
                "name-that-note", "play-that-note", "do-i-have-absolute-pitch",
                "piano-note-finder", "chinese-checkers", "five-in-a-row",
                "chinese-chess", "chess-club",
            )
        }
        self.assertTrue(music_and_classics <= main_links)
        self.assertFalse(main_links & kids_links)
        self.assertTrue(all(card["in_game_grid"] for card in main_cards + kids_cards))
        self.assertIn("games/my-little-book-studio/index.html", kids_links)
        self.assertIn('class="collection ideas"', kids)
        self.assertNotIn('class="collection ideas"', main)
        self.assertIn('href="kids-corner.html"', main)
        self.assertIn('href="kids-corner.html" aria-current="page"', kids)
        self.assertIn('href="index.html" aria-current="page"', main)
        self.assertIn('href="index.html"', kids)
        self.assertIn('href="index.html#music"', kids)
        self.assertLess(main.index('class="collection music"'), main.index('class="collection classics"'))


if __name__ == "__main__":
    unittest.main()
