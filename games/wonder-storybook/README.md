# Wonder Storybook

An illustrated English vocabulary storybook built for 7-year-old / Grade-2 readers on iPad and desktop browsers.

## Features

- **Illustrated Chapter Stories**: Starts with a 4-chapter, 12-page family retelling of *Aladdin and the Magic Lamp* featuring Aladdin, Abu, Princess Jasmine, Jafar, Iago, Magic Carpet, and the Blue Genie.
- **Grade-2 Vocabulary Tap-to-Learn**: Simple Pre-K / Kindergarten / Grade-1 sight words (`stopwords.js`) stay plain unclickable text. Every Grade-2+ vocabulary word opens an instant English definition card and plays a pre-generated neural voice clip (`en-US-JennyNeural`) reading both the word and its meaning.
- **Zero-Runtime-Cost Pre-Generated Audio**: Audio files live in `audio/<story-id>/<word>.mp3` (~10–18 KB each). To move audio into a separate static repository or CDN later, update `audioBaseUrl` in `stories/catalog.js`.
- **Bookmarks & Local Persistence**: Bookmark any page to pick up right where you left off. Includes a Save / Backup code dialog so progress can be backed up across devices.
- **Anti-Farming Permanent Chapter Quizzes**: Each chapter ends with 3 multiple-choice reading comprehension questions. Answering right on the **first try** awards +1 permanent point; revisiting a quiz allows practice and review without awarding duplicate or retroactive points.
- **Full Screen Reading Mode**: Supports native browser full screen and automatically falls back to an immersive full-viewport reading layout on iPad Safari.

## Adding a New Story

Read [`STORY_GUIDE.md`](STORY_GUIDE.md) first to lock the Story Bible, character ages, unified illustration style, and all-painted page standard. Then:

1. Add a new story metadata entry in `stories/catalog.js` with `ready: true`.
2. Create `stories/<story-id>.js` registering `window.STORYBOOK_STORIES["<story-id>"]` (with `vocab`, `chapters`, `pages`, and `quiz`).
3. Add a `<script src="stories/<story-id>.js"></script>` tag in `index.html`.
4. Run `node scripts/generate_storybook_audio.mjs` to audit vocabulary completeness and pre-generate neural TTS MP3 clips.
5. Run `python3 scripts/update_preview_versions.py` and `python3 scripts/check_site.py`.
