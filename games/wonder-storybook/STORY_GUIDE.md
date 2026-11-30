# Wonder Storybook — Story Creation Standard & Story Bible

To guarantee consistent visual quality, faithful characters, and age-appropriate English across every story we add to Wonder Storybook, follow these mandatory rules before writing text or generating artwork.

## 1. Decouple Reader Age from Character Age & Plot
- **Reader level (Grade 2 / age 7)** controls **sentence length** and **vocabulary difficulty** only.
- **Never infantilize characters or rewrite core relationships** just because the reader is young:
  - If a classic hero and heroine are young adults who fall in love and marry (e.g., Aladdin and Princess Jasmine), keep them as young adults of matching age and tell their love/marriage arc warmly and honestly in clear, simple English (`young man`, `princess`, `marry`, `truly loved`).
  - Do not shrink teen/young-adult heroes into small children or replace canonical romance with vague "best friends" phrasing.

## 2. Lock a Story Bible & Character Sheet First
Before writing page text or illustration prompts, define a locked Character Sheet for the story:
- **Exact Age & Proportions**: e.g., Aladdin (~18-year-old slender athletic young man) and Princess Jasmine (~18-year-old graceful young woman, matching age and height).
- **Fixed Outfit & Silhouette**: Keep each character's face, hairstyle, skin tone, and clothing consistent from page to page (only changing outfits when the plot explicitly calls for a costume change, such as Prince Ali's royal parade attire).
- **Unified Art Direction**: One cohesive hand-painted storybook watercolor & gouache style across every page, full-bleed 4:3 framing, no embedded text, no borders.
- **Visual-Only Prompting**: Describe characters by their concrete visual traits (age, hair, outfit, colors, pose, setting, lighting) rather than trademarked studio names so image generation stays reliable and unblocked.

## 3. Zero Mixed-Media Downgrades (All-Painted Pages)
- **Never mix AI-painted illustrations with simple geometric code-drawn SVGs inside the same book.**
- Every page in a 12-page story must have its own dedicated, full-bleed painted illustration (`images/<story-id>-p1.jpg` through `images/<story-id>-p12.jpg`, optimized to ~140–180 KB JPG each, ~1.8 MB per 12-page story).
- Because high-resolution artwork is generated in batches of up to 6 images per pass, plan 12-page stories in **two passes of 6 pages** (Pass 1: Pages 1–6; Pass 2: Pages 7–12), passing key Pass 1 character paintings as visual references into Pass 2 for locked face and costume continuity.

## 4. Vocabulary, Audio & Cleanup Discipline
- Keep Grade K–1 everyday words in `stopwords.js` so only useful Grade-2 target vocabulary words are highlighted and clickable.
- Run `node scripts/generate_storybook_audio.mjs` so 100% of clickable words have pre-generated neural MP3 clips (`en-US-JennyNeural`, 24 kbps mono) and **zero unused/orphan MP3 or image files** remain.

## 5. Pre-Delivery Visual & Narrative QA
Before marking any story complete:
1. Visually inspect every generated image side-by-side to verify character age, matching couple proportions, costume continuity, and painterly consistency.
2. Confirm no page falls back to placeholder/geometric SVG art.
3. Run `node scripts/test_wonder_storybook.cjs`, `python3 scripts/update_preview_versions.py`, and `python3 scripts/check_site.py`.
