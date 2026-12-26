# 🎮 Mia and Michelle's Arcade

A family-made collection of touch-friendly browser games for kids and grown-ups. Designed for iPad and playable in a regular web browser.

**Play:** https://miamichellearcade.com/

## Games

| Game | What you do |
| --- | --- |
| [Little Fishing Cove](games/little-fishing-cove/) | Catch colorful fish, cook and serve them, collect treasure, decorate rods, and explore new waters alone or with a friend. |
| [Santa’s Gift Express](games/santas-gift-express/) | Match multiple gifts to Christmas wishes, visit the elves’ factory, and pack listed toys from a moving conveyor. |
| [Little Fashion Studio](games/little-fashion-studio/) | Design, cut, sew and decorate clothes with colorful fabric patterns and patches; save outfits and restore put-away patterns. |
| [My Little Book Studio](games/my-little-book-studio/) | Make storybooks with custom covers, connected chapters, stickers, and a saved browser-local bookshelf. |
| [Little Print Lab](games/little-print-lab/) | Print 18 creations with 24 filament colors and 12 patterns, earn coins, and upgrade your workshop. |
| [Little Summit](games/little-summit/) | Climb colored routes with Easy, Medium, and Hard levels. |
| [Pumpkin Face Lab](games/pumpkin-face-lab/) | Carve glowing or black pumpkin faces, tilt shapes, draw freehand, and save your favorites. |
| [Little Chef Kitchen](games/little-chef-kitchen/) | Cook varied recipes for animal customers, from soups and burgers to ice cream and cupcakes. |
| [Build-a-World!](games/build-a-world/) | Create colorful houses, castles, rockets, and more; rebuild from an empty board or try surprise creations. |
| [Snowball Playground](games/snowball-playground/) | Pack snowballs and throw them at a wall, targets, or a snowman. |
| [Little Doctor Clinic](games/little-doctor-clinic/) | Help five animal patients with checkup tools, gentle care, stickers, and high fives. |
| [Giant Little Garden](games/giant-little-garden/) | Plant seeds, water one patch or all six, and grow giant flowers and beanstalks. |
| [Domino Knockdown!](games/domino-knockdown/) | Draw a path of plain dominoes, push the chain, and watch it tumble. |
| [Marble Run Lab](games/marble-run-lab/) | Build a track, drop a marble, and follow its trail. |
| [Jigsaw Garden](games/jigsaw-garden/) | Fit 9, 16, or 25 pieces together, choose a scene, or use your own photo. |
| [Chicken Jockey Dash](games/chicken-jockey-dash/) | Tap to jump over obstacles in a side-scrolling runner. |
| [Chinese Checkers (跳棋)](games/chinese-checkers/) | Play local, same-screen Chinese Checkers with 2–6 people. |
| [Five in a Row (五子棋)](games/five-in-a-row/) | Play same-screen 五子棋 with two people, undo moves, and connect five to win. |
| [Chinese Chess (中国象棋)](games/chinese-chess/) | Play same-screen Chinese Chess with legal move hints, check warnings, undo, and board rotation. |
| [Chess Club](games/chess-club/) | Play chess with a friend or computer; customize piece shapes and whole-team colors, use hints, and learn the rules. |
| [Snakes & Ladders](games/snakes-and-ladders/) | Race pawns step by step, choose Easy/Medium/Hard, rearrange snakes and ladders, and renew the original board. |
| [Name That Note!](games/name-that-note/) | Identify notes shown on a musical staff. |
| [Play That Note!](games/play-that-note/) | Find the displayed note on a piano keyboard. |
| [Piano Note Finder](games/piano-note-finder/) | Play one real piano note and see its name, octave, frequency and microphone level. |
| [Do I Have Absolute Pitch?](games/do-i-have-absolute-pitch/) | Hear a pitch and answer using the on-screen keyboard or a real piano through the microphone. |
| [Find the Pair!](games/find-the-pair/) | Spot the one matching picture on two cards and collect 10 stars. |

## Homepage collections

The [Little Kids’ Corner](kids-corner.html) is home to **From an Idea to a Game** (Chicken Jockey Dash, Find the Pair!, Jigsaw Garden, Marble Run Lab, Domino Knockdown!, Giant Little Garden, Little Doctor Clinic, Snowball Playground, Little Summit, Little Chef Kitchen, Pumpkin Face Lab, Build-a-World!, Little Print Lab, Little Fashion Studio, My Little Book Studio, Santa’s Gift Express, Little Fishing Cove). The main Arcade homepage keeps **The Music Box** (the music games/tools) first, followed by **Family Classics** (Chinese Checkers, Five in a Row, Chinese Chess, Chess Club, Snakes & Ladders) and Family Learning Notes. Keep new cards in the appropriate collection, with Piano Note Finder last in the music collection. `styles/home.css` gives cards an equal height and three/two/one columns at desktop/tablet/phone widths.

The top-right **[Beginner](beginner.html)**, **[Warm-Up](warm-up.html)**, and **[Relaxing](relaxing.html)** buttons open dedicated play-area homepages, each with a small selection of games and suggested activities. The Relaxing page features creative play, including My Little Book Studio. All pages link to the main Arcade, Kids’ Corner, and one another. The two main catalogs together contain every published game; the starter areas only link to those existing games.

## Project layout

- `index.html` — main Arcade homepage and music/classics links.
- `kids-corner.html` — the kids’ creative-game catalog.
- `beginner.html`, `warm-up.html`, `relaxing.html` — quick-play collections.
- `games/<game-slug>/` — independent, touch-first HTML/JavaScript games.
- `shared/music/` — reusable notation, piano audio, keyboard, and styling.
- `shared/settings.js` — browser-local game preference storage.
- `styles/`, `themes/`, `assets/` — site layout, themes, and previews.

The homepage theme is selected in `site-config.js`. Available themes: `pastel-rainbow` (default), `halloween`, `thanksgiving`, and `christmas`. The Christmas homepage uses pine green, red ribbons, and a striped background. Game pages keep their own styles.
- `analytics/` — optional-to-disable Cloudflare Web Analytics integration (see [analytics/README.md](analytics/README.md)).
- `scripts/` — static-site and game regression tests.

No app server, login, or build framework is required. Game preferences and Book Studio books are stored in the visitor's own browser. Book Studio also supports downloading and restoring local backups. The [Privacy page](privacy.html) describes aggregate website statistics.



## Asset cache versions

Direct local JavaScript and stylesheet references in HTML, including shared modules and configuration, use content-derived URLs such as `shared/arcade-nav.css?v=abcdef123456`. Homepage images keep the same content-version mechanism. Versions are the first 12 characters of the file's Git blob hash; unchanged files keep the same URL and remain cacheable.

After changing these files, run the existing command (its historical filename is preserved):

```sh
python3 scripts/update_preview_versions.py
python3 scripts/update_preview_versions.py --check
```

Commit the regenerated HTML with the asset change. The updater also refreshes the homepage's small theme URL map for directly loaded theme CSS. CI rejects stale versions; do not edit version numbers manually. CSS files themselves are not rewritten: imported CSS and decorative images referenced inside CSS are outside this check.

This helps pages fetch updated scripts, styles and configuration after deployment. It does not shorten GitHub Pages deployment, bypass cached HTML, or force open pages to reload. External audio and saved preferences/progress are unchanged. Shared `.game-title-icon` CSS remains the single source for title icon geometry.

## Shared return button

Every playable game uses `shared/arcade-nav.css` and the same top-left, pill-shaped return link, with a 44px touch target, safe-area spacing, and keyboard focus outline. The button occupies a reserved row at the top of the document and scrolls offscreen with the page; never use fixed or sticky positioning for it. Colors may differ using `--arcade-return-bg`, `--arcade-return-color`, and `--arcade-return-focus`; keep geometry and text shared. Use `class="arcade-game-page"` on the body and exactly one `<a class="arcade-return" href="../../index.html">← Mia and Michelle’s Arcade</a>`. Load the shared stylesheet after game styles. Legacy redirect pages are exempt.

## Shared beginner examples

Every playable game has a **💡 Example** button near its return link. It opens a touch- and keyboard-friendly practice dialog with three short steps and an independent example with feedback. Five in a Row has a miniature practice board. Examples do not write game progress or saved creations. Add an entry for new game slugs in `shared/arcade-examples.js`, and reuse the shared button, script and stylesheet (run the asset-version updater after edits). The site quality check requires these on every playable game.

## Quality checks for every game

`scripts/check_site.py` automatically discovers `games/*/index.html` and checks each playable game for:

- A nonempty browser page title and mobile viewport metadata.
- A labeled link back to the Arcade homepage (`../../index.html`).
- Exactly one Cloudflare analytics config and loader, in the correct order.
- Valid relative HTML links to local scripts, stylesheets, images, and other resources.
- Homepage game cards, names, previews, player badges, and README's published-game catalog remain consistent.
- Numeric game-count claims in the homepage, README, and analytics documentation match the number of published homepage cards.

Legacy URL redirects are explicitly exempt from the playable-game rules and must point to their intended destination. A game can remain unlisted on the homepage during development; homepage cards are not mandatory for every game.

These checks validate HTML structure, **not** runtime interaction. New or modified games still need manual touch, sound, gameplay, and layout testing on target devices.

## Running and checking the site

Serve the repository root with a static web server, or use GitHub Pages. From the repository root, run:

```sh
python3 scripts/check_site.py
node scripts/test_settings.cjs
node scripts/test_arcade_examples.cjs
node scripts/test_music_modules.cjs
node scripts/test_name_that_note_audio.cjs
node scripts/test_play_that_note.cjs
node scripts/test_absolute_pitch.cjs
node scripts/test_absolute_pitch_microphone.cjs
node scripts/test_piano_input.cjs
node scripts/test_piano_note_finder.cjs
node scripts/test_audio_session_capture.cjs
node scripts/test_play_that_note_microphone.cjs
node scripts/test_find_the_pair.cjs
node scripts/test_marble_run.cjs
node scripts/test_chinese_chess.cjs
node scripts/test_chess_club.cjs
node scripts/test_little_chef_kitchen.cjs
node scripts/test_little_print_lab.cjs
node scripts/test_my_little_book_studio.cjs
node scripts/test_santas_gift_express.cjs
node scripts/test_snakes_and_ladders.cjs
node scripts/test_little_fashion_studio.cjs
python3 scripts/test_homepage_layout.py
python3 scripts/test_preview_versions.py
python3 scripts/update_preview_versions.py --check
```

GitHub Actions runs these checks on pull requests and pushes to `main`. Changes to games should also be tested on a real touch device, especially audio playback in iPad Safari.

## Hosting and forks

This repository is published through GitHub Pages. The root `CNAME` file connects the original website to `miamichellearcade.com`. **If you fork the project and publish your own site, remove or replace `CNAME` with a domain you control.** You can use a standard GitHub Pages URL without a custom domain.

## Intellectual property

This repository does not currently include a project-wide open-source license. Public visibility and the ability to fork on GitHub do not by themselves grant broad reuse rights. Some game concepts or assets reference third-party works; see notices in the relevant game files and `assets/licenses/`. Please respect those rights when adapting or redistributing content.
