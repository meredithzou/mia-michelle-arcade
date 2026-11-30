/* Wonder Storybook catalog and audio hosting configuration.
   To add a new story:
   1. Add its metadata entry to window.STORYBOOK_CATALOG.stories.
   2. Create stories/<story-id>.js registering window.STORYBOOK_STORIES["<story-id>"].
   3. Run `node scripts/generate_storybook_audio.mjs` to pre-generate MP3 clips.
   To host audio in a separate static repo or CDN (e.g. jsDelivr or Cloudflare R2),
   change audioBaseUrl below without modifying any player code. */
(function (root) {
  "use strict";

  root.STORYBOOK_STORIES = root.STORYBOOK_STORIES || {};

  root.STORYBOOK_CATALOG = {
    audioBaseUrl: "./audio",
    voiceLabel: "Warm Neural Narration",
    stories: [
      {
        id: "aladdin",
        title: "Aladdin and the Magic Lamp",
        subtitle: "Join Aladdin, cheeky monkey Abu, Princess Jasmine, Magic Carpet, and the funny blue Genie on a thrilling adventure in Agrabah!",
        authorNote: "Family Storybook Edition",
        ageRange: "Ages 6–8 · Grade 2",
        chaptersCount: 4,
        pagesCount: 12,
        quizCount: 12,
        coverImage: "images/aladdin-carpet.jpg",
        coverAlt: "Aladdin and Princess Jasmine flying across the moonlit sky of Agrabah on a purple and gold Magic Carpet",
        accentColor: "#1E3A5F",
        ready: true
      },
      {
        id: "alice-tea-party",
        title: "Alice and the Clockwork Rabbit",
        subtitle: "Tumble down a mossy burrow into a topsy-turvy garden of riddles and talking teacups.",
        authorNote: "Story Slot · Planned",
        ageRange: "Ages 6–8 · Grade 2",
        chaptersCount: 4,
        pagesCount: 12,
        quizCount: 12,
        coverImage: "",
        coverAlt: "Upcoming storybook preview",
        accentColor: "#2A6F68",
        ready: false
      },
      {
        id: "emerald-road",
        title: "Dorothy and the Golden Brick Road",
        subtitle: "Follow a swirling prairie breeze to a glittering city with three unforgettable friends.",
        authorNote: "Story Slot · Planned",
        ageRange: "Ages 6–8 · Grade 2",
        chaptersCount: 4,
        pagesCount: 12,
        quizCount: 12,
        coverImage: "",
        coverAlt: "Upcoming storybook preview",
        accentColor: "#8A5A2B",
        ready: false
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
