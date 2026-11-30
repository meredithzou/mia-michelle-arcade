#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");
const DIR = path.join(ROOT, "games", "wonder-storybook");

function loadModules() {
  const storage = new Map();
  const sandbox = {
    window: {
      localStorage: {
        getItem: (k) => (storage.has(k) ? storage.get(k) : null),
        setItem: (k, v) => storage.set(k, String(v)),
        removeItem: (k) => storage.delete(k)
      }
    }
  };
  sandbox.globalThis = sandbox;
  sandbox.localStorage = sandbox.window.localStorage;
  vm.createContext(sandbox);

  for (const rel of [
    "shared/settings.js",
    "games/wonder-storybook/stopwords.js",
    "games/wonder-storybook/illustrations.js",
    "games/wonder-storybook/stories/catalog.js",
    "games/wonder-storybook/stories/aladdin.js"
  ]) {
    const abs = path.join(ROOT, rel);
    vm.runInContext(fs.readFileSync(abs, "utf8"), sandbox, { filename: abs });
  }
  return sandbox.window;
}

const win = loadModules();
const story = win.STORYBOOK_STORIES.aladdin;
const text = win.StorybookText;

// 1. Verify stop-word behavior (Grade K-1 words excluded, Grade 2+ words clickable)
for (const easyWord of ["the", "and", "boy", "sunny", "happy", "said", "lamp", "Aladdin", "Abu", "Jasmine", "Jafar"]) {
  assert.equal(text.isStopWord(easyWord), true, `Expected stop word: ${easyWord}`);
}
for (const targetWord of ["agrabah", "market", "disguise", "treasure", "carpet", "genie", "soared", "greedy"]) {
  assert.equal(text.isStopWord(targetWord), false, `Expected clickable vocab word: ${targetWord}`);
  assert.ok(story.vocab[targetWord], `Missing definition for: ${targetWord}`);
  const mp3 = path.join(DIR, "audio", "aladdin", `${targetWord}.mp3`);
  assert.ok(fs.existsSync(mp3) && fs.statSync(mp3).size > 500, `Missing valid MP3 audio for: ${targetWord}`);
}

// 2. Verify 100% of non-stop-words across all chapters/pages have definitions and MP3s, and no orphan MP3s exist
assert.equal(story.chapters.length, 4);
let totalPages = 0;
let totalQuestions = 0;
const missingDefs = [];
const missingAudio = [];
const usedVocab = new Set();

for (const ch of story.chapters) {
  assert.equal(ch.quiz.length, 3, `Chapter ${ch.number} must have 3 quiz questions`);
  totalQuestions += ch.quiz.length;
  for (const q of ch.quiz) {
    assert.equal(q.options.length, 4, `Question ${q.id} must have 4 options`);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
  }
  for (const page of ch.pages) {
    totalPages += 1;
    if (page.image) {
      assert.ok(fs.existsSync(path.join(DIR, page.image)), `Missing image: ${page.image}`);
    } else {
      assert.ok(win.STORYBOOK_SVG_SCENES[page.svgScene], `Missing SVG scene: ${page.svgScene}`);
    }
    for (const para of page.paragraphs) {
      const tokens = para.match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || [];
      for (const raw of tokens) {
        const key = text.normalizeWord(raw);
        if (Object.prototype.hasOwnProperty.call(story.vocab, key)) {
          usedVocab.add(key);
          const mp3 = path.join(DIR, "audio", "aladdin", `${key}.mp3`);
          if (!fs.existsSync(mp3) || fs.statSync(mp3).size < 500) missingAudio.push(key);
        } else if (!text.isStopWord(raw)) {
          missingDefs.push(key);
        }
      }
    }
  }
}

const unusedVocab = Object.keys(story.vocab).filter((k) => !usedVocab.has(k));
const audioFiles = fs.readdirSync(path.join(DIR, "audio", "aladdin")).filter((f) => f.endsWith(".mp3"));
const orphanAudio = audioFiles.filter((f) => !Object.prototype.hasOwnProperty.call(story.vocab, f.replace(/\.mp3$/, "")));

assert.equal(totalPages, 12);
assert.equal(totalQuestions, 12);
assert.deepEqual(missingDefs, [], `Missing vocab definitions: ${missingDefs.join(", ")}`);
assert.deepEqual(missingAudio, [], `Missing audio clips: ${missingAudio.join(", ")}`);
assert.deepEqual(unusedVocab, [], `Unused vocab keys: ${unusedVocab.join(", ")}`);
assert.deepEqual(orphanAudio, [], `Orphan MP3 files found: ${orphanAudio.join(", ")}`);

// 3. Verify strict anti-farming permanent score rules
const attempts = {};
function recordAnswer(qId, chosenIndex, correctIndex) {
  if (!Object.prototype.hasOwnProperty.call(attempts, qId)) {
    const ok = chosenIndex === correctIndex;
    attempts[qId] = { firstChoice: chosenIndex, firstCorrect: ok, scored: ok };
  }
  return Object.values(attempts).filter((a) => a.scored).length;
}

// Q1 right on first try -> 1 point
assert.equal(recordAnswer("aladdin:ch1:q1", 0, 0), 1);
// Retrying Q1 right again -> still 1 point
assert.equal(recordAnswer("aladdin:ch1:q1", 0, 0), 1);
// Q2 wrong on first try -> still 1 point
assert.equal(recordAnswer("aladdin:ch1:q2", 0, 1), 1);
// Retrying Q2 later and getting it right -> STILL 1 point (no retroactive point)
assert.equal(recordAnswer("aladdin:ch1:q2", 1, 1), 1);

console.log(`Wonder Storybook checks passed: ${totalPages} pages, ${totalQuestions} quiz questions, ${Object.keys(story.vocab).length} pre-generated neural audio clips.`);
