#!/usr/bin/env node
/* Pre-generates low-latency, lightweight neural TTS MP3 audio clips for every
   vocabulary word + kid-friendly English definition in Wonder Storybook.
   Also audits every story page to verify 100% of non-stop-words have a definition
   and audio file.

   Usage:
     node scripts/generate_storybook_audio.mjs            # generate missing MP3s + audit
     node scripts/generate_storybook_audio.mjs --check    # audit only (no network)
     node scripts/generate_storybook_audio.mjs --force    # regenerate all MP3s
*/
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const STORYBOOK_DIR = path.join(ROOT, "games", "wonder-storybook");
const VOICE = process.env.STORYBOOK_TTS_VOICE || "en-US-JennyNeural";
const CHECK_ONLY = process.argv.includes("--check");
const FORCE = process.argv.includes("--force");

function loadStorybookContext() {
  const sandbox = { window: {} };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);

  const files = [
    path.join(STORYBOOK_DIR, "stopwords.js"),
    path.join(STORYBOOK_DIR, "stories", "catalog.js"),
    path.join(STORYBOOK_DIR, "stories", "aladdin.js")
  ];
  for (const file of files) {
    vm.runInContext(fs.readFileSync(file, "utf8"), sandbox, { filename: file });
  }
  return sandbox.window;
}

function auditStory(story, textHelper) {
  const missingDefinitions = new Set();
  const usedVocabKeys = new Set();

  for (const chapter of story.chapters) {
    for (const page of chapter.pages) {
      for (const paragraph of page.paragraphs) {
        const tokens = paragraph.match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || [];
        for (const raw of tokens) {
          const clean = textHelper.normalizeWord(raw);
          if (Object.prototype.hasOwnProperty.call(story.vocab, clean)) {
            usedVocabKeys.add(clean);
            continue;
          }
          if (!textHelper.isStopWord(raw)) {
            missingDefinitions.add(clean);
          }
        }
      }
    }
  }
  return { missingDefinitions: [...missingDefinitions].sort(), usedVocabKeys: [...usedVocabKeys].sort() };
}

async function synthesizeClip(tts, spokenText, outFile) {
  const tmpRaw = outFile + ".raw.mp3";
  const { audioStream } = tts.toStream(spokenText);
  const chunks = [];
  for await (const chunk of audioStream) {
    chunks.push(chunk);
  }
  fs.writeFileSync(tmpRaw, Buffer.concat(chunks));
  // Compress to lightweight 24kbps mono MP3 (~10-16 KB per clip) for instant playback
  execFileSync("ffmpeg", [
    "-y", "-loglevel", "error",
    "-i", tmpRaw,
    "-ac", "1", "-ar", "22050", "-b:a", "24k",
    outFile
  ]);
  fs.unlinkSync(tmpRaw);
}

async function main() {
  const ctx = loadStorybookContext();
  const readyStories = ctx.STORYBOOK_CATALOG.stories.filter((s) => s.ready);
  let hasErrors = false;

  for (const meta of readyStories) {
    const story = ctx.STORYBOOK_STORIES[meta.id];
    if (!story) {
      console.error(`Missing story data for ${meta.id}`);
      process.exit(1);
    }

    const { missingDefinitions, usedVocabKeys } = auditStory(story, ctx.StorybookText);
    if (missingDefinitions.length > 0) {
      console.error(`[${meta.id}] Non-stop-words missing from vocab:`, missingDefinitions.join(", "));
      hasErrors = true;
    }

    const audioDir = path.join(STORYBOOK_DIR, "audio", meta.id);
    fs.mkdirSync(audioDir, { recursive: true });

    const vocabKeys = Object.keys(story.vocab).sort();
    const toGenerate = [];
    for (const key of vocabKeys) {
      const target = path.join(audioDir, `${key}.mp3`);
      if (FORCE || !fs.existsSync(target) || fs.statSync(target).size < 256) {
        toGenerate.push(key);
      }
    }

    if (CHECK_ONLY) {
      if (toGenerate.length > 0) {
        console.error(`[${meta.id}] Missing ${toGenerate.length} MP3 clips:`, toGenerate.slice(0, 10).join(", "));
        hasErrors = true;
      } else {
        console.log(`[${meta.id}] Audit OK: ${usedVocabKeys.length} clickable vocab words, ${vocabKeys.length} MP3 clips present.`);
      }
      continue;
    }

    if (toGenerate.length > 0) {
      console.log(`[${meta.id}] Generating ${toGenerate.length} neural TTS clips with ${VOICE}...`);
      const concurrency = 4;
      let cursor = 0;

      async function worker() {
        const tts = new MsEdgeTTS();
        await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
        while (cursor < toGenerate.length) {
          const idx = cursor++;
          const key = toGenerate[idx];
          const entry = story.vocab[key];
          const target = path.join(audioDir, `${key}.mp3`);
          const spoken = `${entry.word}. ${entry.definition}`;
          let attempt = 0;
          while (attempt < 3) {
            try {
              await synthesizeClip(tts, spoken, target);
              break;
            } catch (err) {
              attempt++;
              if (attempt >= 3) throw err;
              await new Promise((r) => setTimeout(r, 400 * attempt));
            }
          }
          if ((idx + 1) % 20 === 0 || idx + 1 === toGenerate.length) {
            console.log(`  [${meta.id}] ${idx + 1}/${toGenerate.length} ready`);
          }
        }
      }

      await Promise.all(Array.from({ length: Math.min(concurrency, toGenerate.length) }, () => worker()));
    } else {
      console.log(`[${meta.id}] All ${vocabKeys.length} MP3 clips already exist.`);
    }
  }

  if (hasErrors) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("Audio generation failed:", err);
  process.exit(1);
});
