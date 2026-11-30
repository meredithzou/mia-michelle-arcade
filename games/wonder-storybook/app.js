/* Wonder Storybook — interactive reader, pre-generated neural audio player,
   bookmark manager, and anti-farming permanent-score chapter quizzes. */
(function () {
  "use strict";

  var CATALOG = window.STORYBOOK_CATALOG;
  var STORIES = window.STORYBOOK_STORIES || {};
  var TEXT = window.StorybookText;
  var SVGS = window.STORYBOOK_SVG_SCENES || {};

  var $ = function (id) { return document.getElementById(id); };

  // Local versioned storage using ArcadeSettings (same pattern as other Arcade games)
  var store = window.ArcadeSettings.create({
    key: "arcade.settings.wonder-storybook",
    version: 1,
    defaults: {
      bookmarks: {},
      lastRead: {},
      quizAttempts: {},
      wordsExplored: [],
      fontScale: "normal"
    },
    normalize: function (candidate, d) {
      if (candidate.bookmarks && typeof candidate.bookmarks === "object") {
        Object.keys(candidate.bookmarks).forEach(function (storyId) {
          var entry = candidate.bookmarks[storyId];
          if (entry && Number.isInteger(entry.pageIndex) && entry.pageIndex >= 0) {
            d.bookmarks[storyId] = {
              pageIndex: entry.pageIndex,
              updatedAt: typeof entry.updatedAt === "string" ? entry.updatedAt : ""
            };
          }
        });
      }
      if (candidate.lastRead && typeof candidate.lastRead === "object") {
        Object.keys(candidate.lastRead).forEach(function (storyId) {
          var idx = candidate.lastRead[storyId];
          if (Number.isInteger(idx) && idx >= 0) d.lastRead[storyId] = idx;
        });
      }
      if (candidate.quizAttempts && typeof candidate.quizAttempts === "object") {
        Object.keys(candidate.quizAttempts).forEach(function (qId) {
          var rec = candidate.quizAttempts[qId];
          if (rec && typeof rec.firstCorrect === "boolean" && Number.isInteger(rec.firstChoice)) {
            d.quizAttempts[qId] = {
              firstChoice: rec.firstChoice,
              firstCorrect: rec.firstCorrect,
              scored: rec.firstCorrect === true
            };
          }
        });
      }
      if (Array.isArray(candidate.wordsExplored)) {
        var seen = new Set();
        candidate.wordsExplored.forEach(function (w) {
          if (typeof w === "string" && w.length > 0 && !seen.has(w)) {
            seen.add(w);
            d.wordsExplored.push(w);
          }
        });
      }
      d.fontScale = candidate.fontScale === "large" ? "large" : "normal";
      return d;
    }
  });

  var progress = store.load();

  function saveProgress() {
    store.save(progress);
  }

  // Permanent score is always derived strictly from first-attempt correct quiz answers,
  // making score-farming or double-counting impossible.
  function getPermanentScore() {
    var total = 0;
    Object.keys(progress.quizAttempts).forEach(function (qId) {
      if (progress.quizAttempts[qId] && progress.quizAttempts[qId].scored === true) {
        total += 1;
      }
    });
    return total;
  }

  function getStoryChapterScore(story, chapter) {
    var earned = 0;
    var attempted = 0;
    chapter.quiz.forEach(function (q) {
      var rec = progress.quizAttempts[q.id];
      if (rec) {
        attempted += 1;
        if (rec.scored) earned += 1;
      }
    });
    return { earned: earned, attempted: attempted, total: chapter.quiz.length };
  }

  function getStoryCompletedCount(story) {
    var attempted = 0;
    var earned = 0;
    var total = 0;
    story.chapters.forEach(function (ch) {
      var s = getStoryChapterScore(story, ch);
      attempted += s.attempted;
      earned += s.earned;
      total += s.total;
    });
    return { attempted: attempted, earned: earned, total: total };
  }

  // Flatten chapters -> pages for smooth page-turning
  function flattenPages(story) {
    var flat = [];
    story.chapters.forEach(function (chapter, chIdx) {
      chapter.pages.forEach(function (page, pIdx) {
        flat.push({
          chapterIndex: chIdx,
          chapter: chapter,
          pageInChapter: pIdx,
          isLastInChapter: pIdx === chapter.pages.length - 1,
          page: page
        });
      });
    });
    return flat;
  }

  // Runtime UI state
  var ui = {
    view: "library", // "library" | "reader"
    storyId: null,
    pages: [],
    pageIndex: 0,
    mode: "page", // "page" | "quiz" | "summary"
    quizChapterIndex: 0,
    quizQuestionIndex: 0,
    quizSessionAnswers: {},
    activeWordKey: null,
    fullscreen: false
  };

  // Single reusable audio element + preloaded blob cache for ultra-low latency on iPad Safari
  var audioEl = new Audio();
  audioEl.preload = "auto";
  var audioBlobCache = new Map();
  var audioLoadingPromises = new Map();
  var audioPlayToken = 0;

  function buildAudioUrl(storyId, vocabKey) {
    var base = (CATALOG.audioBaseUrl || "./audio").replace(/\/+$/, "");
    return base + "/" + encodeURIComponent(storyId) + "/" + encodeURIComponent(vocabKey) + ".mp3";
  }

  function preloadAudio(storyId, vocabKey) {
    var cacheKey = storyId + ":" + vocabKey;
    if (audioBlobCache.has(cacheKey) || audioLoadingPromises.has(cacheKey)) {
      return audioLoadingPromises.get(cacheKey);
    }
    var url = buildAudioUrl(storyId, vocabKey);
    var p = fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.blob();
      })
      .then(function (blob) {
        var objUrl = URL.createObjectURL(blob);
        audioBlobCache.set(cacheKey, objUrl);
        return objUrl;
      })
      .catch(function () {
        return null;
      })
      .finally(function () {
        audioLoadingPromises.delete(cacheKey);
      });
    audioLoadingPromises.set(cacheKey, p);
    return p;
  }

  function preloadCurrentPageAudio() {
    var story = STORIES[ui.storyId];
    var item = ui.pages[ui.pageIndex];
    if (!story || !item) return;
    var keys = new Set();
    item.page.paragraphs.forEach(function (para) {
      var tokens = para.match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || [];
      tokens.forEach(function (raw) {
        var key = TEXT.normalizeWord(raw);
        if (Object.prototype.hasOwnProperty.call(story.vocab, key) && !TEXT.isStopWord(raw)) {
          keys.add(key);
        }
      });
    });
    keys.forEach(function (k) {
      preloadAudio(story.id, k);
    });
  }

  function setAudioPlayingVisual(playing, statusText) {
    var btn = $("sbReplayAudio");
    var status = $("sbAudioStatus");
    if (btn) btn.classList.toggle("playing", !!playing);
    if (status && typeof statusText === "string") status.textContent = statusText;
  }

  function stopAudio() {
    audioPlayToken += 1;
    try {
      audioEl.pause();
      audioEl.currentTime = 0;
    } catch (_) {}
    setAudioPlayingVisual(false);
  }

  function playVocabAudio(storyId, vocabKey) {
    var token = ++audioPlayToken;
    var cacheKey = storyId + ":" + vocabKey;
    var src = audioBlobCache.get(cacheKey) || buildAudioUrl(storyId, vocabKey);

    try {
      if (navigator.audioSession && navigator.audioSession.type !== "play-and-record") {
        navigator.audioSession.type = "playback";
      }
    } catch (_) {}

    setAudioPlayingVisual(true, "Reading word and meaning…");
    audioEl.onended = function () {
      if (token === audioPlayToken) setAudioPlayingVisual(false, "Tap Listen Again to replay");
    };
    audioEl.onerror = function () {
      if (token === audioPlayToken) setAudioPlayingVisual(false, "Audio could not load right now");
    };

    try {
      audioEl.pause();
      audioEl.src = src;
      audioEl.currentTime = 0;
      var playPromise = audioEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {
          if (token === audioPlayToken) {
            setAudioPlayingVisual(false, "Tap Listen Again to play audio");
          }
        });
      }
    } catch (_) {
      setAudioPlayingVisual(false, "Tap Listen Again to play audio");
    }
  }

  // Toast helper
  var toastTimer = null;
  function showToast(msg) {
    var el = $("sbToast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2200);
  }

  // Update header stats everywhere
  function updateScoreDisplays() {
    var score = getPermanentScore();
    var words = progress.wordsExplored.length;
    $("sbHeaderScore").textContent = String(score);
    $("sbHeaderWords").textContent = String(words);
    $("sbReaderScore").textContent = String(score);
  }

  // Render Story Library (Bookshelf)
  function renderLibrary() {
    ui.view = "library";
    stopAudio();
    closeVocabPanel();
    $("sbLibraryView").hidden = false;
    $("sbReaderView").hidden = true;
    $("sbLibraryHeader").hidden = false;
    updateScoreDisplays();

    var readyStories = CATALOG.stories.filter(function (s) { return s.ready && STORIES[s.id]; });
    var upcomingStories = CATALOG.stories.filter(function (s) { return !s.ready; });

    var featuredWrap = $("sbFeaturedStories");
    featuredWrap.innerHTML = "";

    readyStories.forEach(function (meta) {
      var story = STORIES[meta.id];
      var flat = flattenPages(story);
      var bm = progress.bookmarks[meta.id];
      var last = progress.lastRead[meta.id];
      var stats = getStoryCompletedCount(story);
      var pct = stats.total ? Math.round((stats.attempted / stats.total) * 100) : 0;

      var card = document.createElement("article");
      card.className = "sb-featured";

      var primaryLabel = bm
        ? "Continue from Bookmark (Page " + (bm.pageIndex + 1) + ")"
        : Number.isInteger(last) && last > 0
          ? "Continue Reading (Page " + (last + 1) + ")"
          : "Start Reading";

      var startIndex = bm ? Math.min(bm.pageIndex, flat.length - 1) : (Number.isInteger(last) ? Math.min(last, flat.length - 1) : 0);

      card.innerHTML =
        '<div class="sb-featured-media">' +
        '<img src="' + meta.coverImage + '" alt="' + escapeAttr(meta.coverAlt) + '" referrerpolicy="no-referrer" />' +
        '</div>' +
        '<div class="sb-featured-body">' +
        '<p class="sb-kicker">' + escapeHtml(meta.authorNote) + '</p>' +
        '<h3>' + escapeHtml(meta.title) + '</h3>' +
        '<p class="sb-featured-desc">' + escapeHtml(meta.subtitle) + '</p>' +
        '<div class="sb-meta-line">' +
        '<span>' + escapeHtml(meta.ageRange) + '</span><span class="sb-sep" aria-hidden="true">·</span>' +
        '<span class="tabular">' + meta.chaptersCount + ' Chapters</span><span class="sb-sep" aria-hidden="true">·</span>' +
        '<span class="tabular">' + meta.pagesCount + ' Pages</span><span class="sb-sep" aria-hidden="true">·</span>' +
        '<strong class="tabular">Quiz Points: ' + stats.earned + ' / ' + stats.total + '</strong>' +
        '</div>' +
        '<div class="sb-progress-track" aria-label="Quiz completion ' + pct + '%">' +
        '<div class="sb-progress-fill" style="width:' + pct + '%"></div>' +
        '</div>' +
        '<div class="sb-featured-actions">' +
        '<button type="button" class="sb-btn sb-btn-primary" data-open-story="' + meta.id + '" data-start-page="' + startIndex + '">' + escapeHtml(primaryLabel) + '</button>' +
        (startIndex > 0
          ? '<button type="button" class="sb-btn" data-open-story="' + meta.id + '" data-start-page="0">Read from Page 1</button>'
          : '') +
        '</div>' +
        '</div>';

      featuredWrap.appendChild(card);
    });

    featuredWrap.querySelectorAll("[data-open-story]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openStory(btn.dataset.openStory, Number(btn.dataset.startPage) || 0);
      });
    });

    var shelfGrid = $("sbUpcomingShelf");
    shelfGrid.innerHTML = "";
    upcomingStories.forEach(function (meta) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sb-upcoming-card";
      btn.innerHTML =
        '<div>' +
        '<p class="sb-kicker">' + escapeHtml(meta.authorNote) + '</p>' +
        '<h4>' + escapeHtml(meta.title) + '</h4>' +
        '<p>' + escapeHtml(meta.subtitle) + '</p>' +
        '</div>' +
        '<div class="sb-upcoming-foot">How new stories plug in →</div>';
      btn.addEventListener("click", function () {
        openInfoModal(
          meta.title,
          "Wonder Storybook is built so new stories can be added as clean, standalone story packs. Drop a new file into games/wonder-storybook/stories/, register it in catalog.js, and run node scripts/generate_storybook_audio.mjs to pre-generate neural audio for every new word."
        );
      });
      shelfGrid.appendChild(btn);
    });
  }

  // Open a story in Reader View
  function openStory(storyId, pageIndex) {
    var story = STORIES[storyId];
    if (!story) return;
    ui.view = "reader";
    ui.storyId = storyId;
    ui.pages = flattenPages(story);
    ui.pageIndex = Math.max(0, Math.min(pageIndex || 0, ui.pages.length - 1));
    ui.mode = "page";

    $("sbLibraryView").hidden = true;
    $("sbReaderView").hidden = false;
    $("sbLibraryHeader").hidden = true;

    populateChapterSelect(story);
    renderReader();
  }

  function populateChapterSelect(story) {
    var select = $("sbChapterSelect");
    select.innerHTML = "";
    var runningPage = 0;
    story.chapters.forEach(function (ch, idx) {
      var optPage = document.createElement("option");
      optPage.value = "page:" + runningPage;
      optPage.textContent = "Chapter " + ch.number + ": " + ch.title;
      select.appendChild(optPage);

      var optQuiz = document.createElement("option");
      var s = getStoryChapterScore(story, ch);
      optQuiz.value = "quiz:" + idx;
      optQuiz.textContent = "  Quiz · Chapter " + ch.number + " (" + s.earned + "/" + s.total + " pts)";
      select.appendChild(optQuiz);

      runningPage += ch.pages.length;
    });
  }

  function syncChapterSelect() {
    var select = $("sbChapterSelect");
    if (ui.mode === "quiz" || ui.mode === "summary") {
      select.value = "quiz:" + ui.quizChapterIndex;
      return;
    }
    var item = ui.pages[ui.pageIndex];
    if (!item) return;
    // Find first page index of current chapter
    var firstIdx = 0;
    for (var i = 0; i < ui.pages.length; i++) {
      if (ui.pages[i].chapterIndex === item.chapterIndex) {
        firstIdx = i;
        break;
      }
    }
    select.value = "page:" + firstIdx;
  }

  function renderReader() {
    var story = STORIES[ui.storyId];
    if (!story) return;

    updateScoreDisplays();
    populateChapterSelect(story);
    syncChapterSelect();

    var isPage = ui.mode === "page";
    $("sbSpread").hidden = !isPage;
    $("sbBookNav").hidden = !isPage;
    $("sbQuizView").hidden = ui.mode !== "quiz";
    $("sbSummaryView").hidden = ui.mode !== "summary";

    if (isPage) {
      renderStoryPage(story);
    } else if (ui.mode === "quiz") {
      renderQuizQuestion(story);
    } else if (ui.mode === "summary") {
      renderQuizSummary(story);
    }
  }

  function renderStoryPage(story) {
    closeVocabPanel();
    stopAudio();

    var item = ui.pages[ui.pageIndex];
    if (!item) return;

    progress.lastRead[story.id] = ui.pageIndex;
    saveProgress();

    // Update bookmark button & ribbon
    var bm = progress.bookmarks[story.id];
    var isBookmarkedHere = !!(bm && bm.pageIndex === ui.pageIndex);
    var bmBtn = $("sbBookmarkBtn");
    bmBtn.classList.toggle("sb-btn-active", isBookmarkedHere);
    bmBtn.setAttribute("aria-pressed", isBookmarkedHere ? "true" : "false");
    $("sbBookmarkLabel").textContent = isBookmarkedHere ? "Bookmarked" : "Bookmark";
    $("sbRibbon").classList.toggle("visible", isBookmarkedHere);

    // Jump-to-bookmark quick pill button if bookmark exists on another page
    var jumpBtn = $("sbJumpBookmarkBtn");
    if (bm && bm.pageIndex !== ui.pageIndex) {
      jumpBtn.hidden = false;
      jumpBtn.textContent = "Go to Bookmark (P." + (bm.pageIndex + 1) + ")";
    } else {
      jumpBtn.hidden = true;
    }

    // Render Artwork
    var artFrame = $("sbArtFrame");
    artFrame.innerHTML = "";
    if (item.page.image) {
      var img = document.createElement("img");
      img.src = item.page.image;
      img.alt = item.page.imageAlt || item.page.heading;
      img.referrerPolicy = "no-referrer";
      img.onerror = function () {
        artFrame.innerHTML =
          '<div class="sb-art-fallback"><strong>' + escapeHtml(item.page.heading) + '</strong></div>';
      };
      artFrame.appendChild(img);
    } else if (item.page.svgScene && SVGS[item.page.svgScene]) {
      artFrame.innerHTML = SVGS[item.page.svgScene]();
    }

    $("sbArtCaption").textContent = item.page.caption || "";
    $("sbPageMeta").textContent = "Chapter " + item.chapter.number + " · " + item.chapter.title;
    $("sbPageHeading").textContent = item.page.heading;

    // Render Story Paragraphs with Stop-Word Filtering
    var proseEl = $("sbProse");
    proseEl.classList.toggle("large-text", progress.fontScale === "large");
    proseEl.innerHTML = "";

    var exploredSet = new Set(progress.wordsExplored);
    item.page.paragraphs.forEach(function (para) {
      var p = document.createElement("p");
      var parts = para.split(/([A-Za-z]+(?:['’][A-Za-z]+)?)/g);
      parts.forEach(function (segment) {
        if (!segment) return;
        if (/^[A-Za-z]+(?:['’][A-Za-z]+)?$/.test(segment)) {
          var key = TEXT.normalizeWord(segment);
          var hasDef = Object.prototype.hasOwnProperty.call(story.vocab, key);
          if (hasDef && !TEXT.isStopWord(segment)) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "vocab-word" + (exploredSet.has(key) ? " explored" : "");
            btn.dataset.vocabKey = key;
            btn.textContent = segment;
            btn.addEventListener("click", function (ev) {
              ev.stopPropagation();
              openVocabWord(story.id, key, btn);
            });
            p.appendChild(btn);
            return;
          }
        }
        p.appendChild(document.createTextNode(segment));
      });
      proseEl.appendChild(p);
    });

    // Update page turner buttons
    $("sbPrevBtn").disabled = ui.pageIndex === 0;
    var nextBtn = $("sbNextBtn");
    if (item.isLastInChapter) {
      nextBtn.textContent = "Chapter " + item.chapter.number + " Quiz →";
    } else {
      nextBtn.textContent = "Next Page →";
    }
    $("sbPageCounter").textContent = "Page " + (ui.pageIndex + 1) + " of " + ui.pages.length;

    // Warm up MP3 cache for every clickable word on this page for zero-latency playback
    preloadCurrentPageAudio();
  }

  // Vocabulary Popover
  function openVocabWord(storyId, vocabKey, triggerBtn) {
    var story = STORIES[storyId];
    if (!story || !story.vocab[vocabKey]) return;
    var entry = story.vocab[vocabKey];

    // Highlight active word in prose
    document.querySelectorAll(".vocab-word.active-word").forEach(function (el) {
      el.classList.remove("active-word");
    });
    if (triggerBtn) {
      triggerBtn.classList.add("active-word");
      triggerBtn.classList.add("explored");
    }

    ui.activeWordKey = vocabKey;

    if (progress.wordsExplored.indexOf(vocabKey) === -1) {
      progress.wordsExplored.push(vocabKey);
      saveProgress();
      updateScoreDisplays();
    }

    $("sbVocabWord").textContent = entry.word;
    $("sbVocabPos").textContent = entry.partOfSpeech;
    $("sbVocabDef").textContent = entry.definition;
    $("sbVocabPanel").classList.add("open");
    $("sbVocabPanel").setAttribute("aria-hidden", "false");

    playVocabAudio(storyId, vocabKey);
  }

  function closeVocabPanel() {
    ui.activeWordKey = null;
    $("sbVocabPanel").classList.remove("open");
    $("sbVocabPanel").setAttribute("aria-hidden", "true");
    document.querySelectorAll(".vocab-word.active-word").forEach(function (el) {
      el.classList.remove("active-word");
    });
  }

  // Chapter Quiz Flow (3 Multiple-Choice Questions, Strict First-Try Scoring)
  function startChapterQuiz(chapterIndex) {
    closeVocabPanel();
    stopAudio();
    ui.mode = "quiz";
    ui.quizChapterIndex = chapterIndex;
    ui.quizQuestionIndex = 0;
    ui.quizSessionAnswers = {};
    renderReader();
  }

  function renderQuizQuestion(story) {
    var chapter = story.chapters[ui.quizChapterIndex];
    var q = chapter.quiz[ui.quizQuestionIndex];
    var existingRecord = progress.quizAttempts[q.id];
    var sessionAnswer = ui.quizSessionAnswers[q.id];

    $("sbQuizKicker").textContent =
      "Chapter " + chapter.number + " Quiz · Question " + (ui.quizQuestionIndex + 1) + " of " + chapter.quiz.length;

    if (existingRecord && !sessionAnswer) {
      $("sbQuizMode").textContent = existingRecord.scored
        ? "Practice review · Already earned +1 point on first try"
        : "Practice review · First-try score already recorded (no extra points)";
    } else if (!existingRecord) {
      $("sbQuizMode").textContent = "First try · Answer correctly to earn +1 permanent point";
    } else {
      $("sbQuizMode").textContent = sessionAnswer.awardedPoint
        ? "Permanent point added"
        : "Answer reviewed";
    }

    $("sbQuizQuestion").textContent = q.question;

    var optionsEl = $("sbQuizOptions");
    optionsEl.innerHTML = "";
    var letters = ["A", "B", "C", "D"];

    q.options.forEach(function (optText, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sb-option";

      var stateText = "";
      if (sessionAnswer) {
        btn.disabled = true;
        if (idx === q.correctIndex) {
          btn.classList.add("is-correct");
          stateText = "✓ Correct";
        } else if (idx === sessionAnswer.chosenIndex) {
          btn.classList.add("is-wrong");
          stateText = "✕ Your choice";
        }
      }

      btn.innerHTML =
        '<span class="sb-option-letter">' + letters[idx] + '</span>' +
        '<span>' + escapeHtml(optText) + '</span>' +
        (stateText ? '<span class="sb-option-state">' + stateText + '</span>' : '');

      if (!sessionAnswer) {
        btn.addEventListener("click", function () {
          submitQuizChoice(story, chapter, q, idx);
        });
      }
      optionsEl.appendChild(btn);
    });

    var fbEl = $("sbQuizFeedback");
    if (sessionAnswer) {
      fbEl.hidden = false;
      fbEl.className = "sb-quiz-feedback " + (sessionAnswer.isCorrect ? "good" : "miss");
      var headline = "";
      if (sessionAnswer.isFirstAttempt) {
        headline = sessionAnswer.isCorrect
          ? "✓ Right answer! You earned +1 permanent point."
          : "✕ Not quite — the right answer is \"" + q.options[q.correctIndex] + "\".";
      } else {
        headline = sessionAnswer.isCorrect
          ? "✓ Great job! (Practice mode — no extra points added)"
          : "✕ Good try — the right answer is \"" + q.options[q.correctIndex] + "\".";
      }
      fbEl.innerHTML = "<strong>" + escapeHtml(headline) + "</strong>" + escapeHtml(q.explanation);
    } else {
      fbEl.hidden = true;
    }

    var nextQBtn = $("sbQuizNextBtn");
    nextQBtn.disabled = !sessionAnswer;
    nextQBtn.textContent =
      ui.quizQuestionIndex === chapter.quiz.length - 1 ? "See Chapter Score →" : "Next Question →";
  }

  function submitQuizChoice(story, chapter, q, chosenIndex) {
    var isCorrect = chosenIndex === q.correctIndex;
    var isFirstAttempt = !Object.prototype.hasOwnProperty.call(progress.quizAttempts, q.id);
    var awardedPoint = false;

    if (isFirstAttempt) {
      // Permanently lock first-attempt outcome:
      // - Right on first try -> +1 permanent point
      // - Wrong on first try -> 0 points forever for this question (even if answered right on a later retry)
      progress.quizAttempts[q.id] = {
        firstChoice: chosenIndex,
        firstCorrect: isCorrect,
        scored: isCorrect
      };
      awardedPoint = isCorrect;
      saveProgress();
      updateScoreDisplays();
    }

    ui.quizSessionAnswers[q.id] = {
      chosenIndex: chosenIndex,
      isCorrect: isCorrect,
      isFirstAttempt: isFirstAttempt,
      awardedPoint: awardedPoint
    };

    renderQuizQuestion(story);
  }

  function renderQuizSummary(story) {
    var chapter = story.chapters[ui.quizChapterIndex];
    var runRight = 0;
    var newPoints = 0;
    chapter.quiz.forEach(function (q) {
      var ans = ui.quizSessionAnswers[q.id];
      if (ans && ans.isCorrect) runRight += 1;
      if (ans && ans.awardedPoint) newPoints += 1;
    });
    var chStats = getStoryChapterScore(story, chapter);
    var hasNextChapter = ui.quizChapterIndex < story.chapters.length - 1;

    $("sbSummaryKicker").textContent = "Chapter " + chapter.number + " Complete";
    $("sbSummaryTitle").textContent = hasNextChapter
      ? "Way to go, reader!"
      : "You finished " + story.title + "!";
    $("sbSummaryDesc").textContent = newPoints > 0
      ? "You earned " + newPoints + " new permanent point" + (newPoints === 1 ? "" : "s") + " in this chapter. Your total score is saved on this device."
      : "Nice reading practice! Each question awards its permanent point on the very first try, so your saved total stays right where it belongs.";

    $("sbSumRun").textContent = runRight + " / " + chapter.quiz.length;
    $("sbSumChapter").textContent = chStats.earned + " / " + chStats.total;
    $("sbSumTotal").textContent = String(getPermanentScore());

    var continueBtn = $("sbSummaryContinueBtn");
    if (hasNextChapter) {
      continueBtn.textContent = "Start Chapter " + (chapter.number + 1) + " →";
      continueBtn.onclick = function () {
        var nextPageIdx = 0;
        for (var i = 0; i < ui.pages.length; i++) {
          if (ui.pages[i].chapterIndex === ui.quizChapterIndex + 1) {
            nextPageIdx = i;
            break;
          }
        }
        ui.pageIndex = nextPageIdx;
        ui.mode = "page";
        renderReader();
      };
    } else {
      continueBtn.textContent = "Back to Story Library";
      continueBtn.onclick = function () {
        renderLibrary();
      };
    }

    $("sbSummaryRetryBtn").onclick = function () {
      startChapterQuiz(ui.quizChapterIndex);
    };
  }

  // Fullscreen toggle (Native Fullscreen API + seamless iPad Safari fallback)
  function syncFullscreenButton() {
    var active = ui.fullscreen || !!document.fullscreenElement || !!document.webkitFullscreenElement;
    document.body.classList.toggle("is-fullscreen", active);
    var btn = $("sbFullscreenBtn");
    if (btn) {
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("sb-btn-active", active);
      $("sbFullscreenLabel").textContent = active ? "Exit Full Screen" : "Full Screen";
    }
  }

  function toggleFullscreen() {
    var currentlyNative = !!(document.fullscreenElement || document.webkitFullscreenElement);
    if (currentlyNative || ui.fullscreen) {
      ui.fullscreen = false;
      if (currentlyNative) {
        var exitFn = document.exitFullscreen || document.webkitExitFullscreen;
        if (exitFn) {
          try { Promise.resolve(exitFn.call(document)).catch(function () {}); } catch (_) {}
        }
      }
      syncFullscreenButton();
      return;
    }

    ui.fullscreen = true;
    var rootEl = document.documentElement;
    var reqFn = rootEl.requestFullscreen || rootEl.webkitRequestFullscreen;
    if (reqFn) {
      try {
        Promise.resolve(reqFn.call(rootEl)).catch(function () {});
      } catch (_) {}
    }
    syncFullscreenButton();
  }

  document.addEventListener("fullscreenchange", function () {
    if (!document.fullscreenElement) ui.fullscreen = false;
    syncFullscreenButton();
  });
  document.addEventListener("webkitfullscreenchange", function () {
    if (!document.webkitFullscreenElement) ui.fullscreen = false;
    syncFullscreenButton();
  });

  // Word Collection & Backup Modals
  function openWordsModal() {
    var story = STORIES.aladdin;
    var list = $("sbWordsList");
    list.innerHTML = "";
    if (progress.wordsExplored.length === 0) {
      list.innerHTML = "<p>Tap any dotted word while reading a story to hear it and add it to your collection.</p>";
    } else {
      progress.wordsExplored.slice().sort().forEach(function (key) {
        var entry = story && story.vocab[key];
        if (!entry) return;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "sb-word-btn";
        b.textContent = entry.word;
        b.addEventListener("click", function () {
          $("sbWordsModal").hidden = true;
          openVocabWord("aladdin", key, null);
        });
        list.appendChild(b);
      });
    }
    $("sbWordsModal").hidden = false;
  }

  function openBackupModal() {
    $("sbBackupCode").value = JSON.stringify(progress);
    $("sbBackupModal").hidden = false;
  }

  function openInfoModal(title, body) {
    $("sbInfoTitle").textContent = title;
    $("sbInfoBody").textContent = body;
    $("sbInfoModal").hidden = false;
  }

  // Utilities
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  // Wire up controls
  function bindEvents() {
    $("sbOpenWordsBtn").addEventListener("click", openWordsModal);
    $("sbOpenBackupBtn").addEventListener("click", openBackupModal);
    $("sbCloseWordsBtn").addEventListener("click", function () { $("sbWordsModal").hidden = true; });
    $("sbCloseBackupBtn").addEventListener("click", function () { $("sbBackupModal").hidden = true; });
    $("sbCloseInfoBtn").addEventListener("click", function () { $("sbInfoModal").hidden = true; });

    ["sbWordsModal", "sbBackupModal", "sbInfoModal"].forEach(function (id) {
      $(id).addEventListener("click", function (ev) {
        if (ev.target === $(id)) $(id).hidden = true;
      });
    });

    $("sbCopyBackupBtn").addEventListener("click", function () {
      var code = $("sbBackupCode").value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () {
          showToast("Progress code copied");
        }).catch(function () {
          $("sbBackupCode").select();
          showToast("Select and copy the code above");
        });
      } else {
        $("sbBackupCode").select();
        showToast("Select and copy the code above");
      }
    });

    $("sbRestoreBackupBtn").addEventListener("click", function () {
      try {
        var parsed = JSON.parse($("sbBackupCode").value.trim());
        if (!parsed || typeof parsed !== "object") throw new Error("Invalid");
        store.save(parsed);
        progress = store.load();
        updateScoreDisplays();
        if (ui.view === "library") renderLibrary();
        else renderReader();
        $("sbBackupModal").hidden = true;
        showToast("Progress restored");
      } catch (_) {
        showToast("Please paste a valid saved progress code");
      }
    });

    $("sbBackToLibraryBtn").addEventListener("click", function () {
      if (ui.fullscreen || document.fullscreenElement) toggleFullscreen();
      renderLibrary();
    });

    $("sbChapterSelect").addEventListener("change", function (ev) {
      var val = ev.target.value;
      if (val.indexOf("page:") === 0) {
        ui.pageIndex = Number(val.slice(5)) || 0;
        ui.mode = "page";
        renderReader();
      } else if (val.indexOf("quiz:") === 0) {
        startChapterQuiz(Number(val.slice(5)) || 0);
      }
    });

    $("sbBookmarkBtn").addEventListener("click", function () {
      if (!ui.storyId || ui.mode !== "page") return;
      var current = progress.bookmarks[ui.storyId];
      if (current && current.pageIndex === ui.pageIndex) {
        delete progress.bookmarks[ui.storyId];
        saveProgress();
        renderStoryPage(STORIES[ui.storyId]);
        showToast("Bookmark removed");
      } else {
        progress.bookmarks[ui.storyId] = {
          pageIndex: ui.pageIndex,
          updatedAt: new Date().toISOString()
        };
        saveProgress();
        renderStoryPage(STORIES[ui.storyId]);
        showToast("Bookmarked Page " + (ui.pageIndex + 1));
      }
    });

    $("sbJumpBookmarkBtn").addEventListener("click", function () {
      var bm = progress.bookmarks[ui.storyId];
      if (!bm) return;
      ui.pageIndex = Math.min(bm.pageIndex, ui.pages.length - 1);
      ui.mode = "page";
      renderReader();
    });

    $("sbFontToggleBtn").addEventListener("click", function () {
      progress.fontScale = progress.fontScale === "large" ? "normal" : "large";
      saveProgress();
      $("sbFontToggleBtn").textContent = progress.fontScale === "large" ? "Text: Large" : "Text: Standard";
      $("sbProse").classList.toggle("large-text", progress.fontScale === "large");
    });

    $("sbFullscreenBtn").addEventListener("click", toggleFullscreen);

    $("sbPrevBtn").addEventListener("click", function () {
      if (ui.pageIndex > 0) {
        ui.pageIndex -= 1;
        renderReader();
      }
    });

    $("sbNextBtn").addEventListener("click", function () {
      var item = ui.pages[ui.pageIndex];
      if (!item) return;
      if (item.isLastInChapter) {
        startChapterQuiz(item.chapterIndex);
      } else if (ui.pageIndex < ui.pages.length - 1) {
        ui.pageIndex += 1;
        renderReader();
      }
    });

    $("sbQuizBackToStoryBtn").addEventListener("click", function () {
      // Return to last page of the quiz's chapter
      var lastIdx = 0;
      ui.pages.forEach(function (item, idx) {
        if (item.chapterIndex === ui.quizChapterIndex) lastIdx = idx;
      });
      ui.pageIndex = lastIdx;
      ui.mode = "page";
      renderReader();
    });

    $("sbQuizNextBtn").addEventListener("click", function () {
      var story = STORIES[ui.storyId];
      var chapter = story.chapters[ui.quizChapterIndex];
      if (ui.quizQuestionIndex < chapter.quiz.length - 1) {
        ui.quizQuestionIndex += 1;
        renderQuizQuestion(story);
      } else {
        ui.mode = "summary";
        renderReader();
      }
    });

    $("sbCloseVocabBtn").addEventListener("click", function () {
      stopAudio();
      closeVocabPanel();
    });

    $("sbReplayAudio").addEventListener("click", function () {
      if (ui.activeWordKey) {
        playVocabAudio(ui.storyId || "aladdin", ui.activeWordKey);
      }
    });

    // Close vocab drawer when tapping outside
    document.addEventListener("click", function (ev) {
      var panel = $("sbVocabPanel");
      if (!panel.classList.contains("open")) return;
      if (!panel.contains(ev.target) && !ev.target.closest(".vocab-word")) {
        stopAudio();
        closeVocabPanel();
      }
    });

    // Keyboard shortcuts for smooth desktop/iPad keyboard reading
    document.addEventListener("keydown", function (ev) {
      if (ev.target && /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return;
      if (ev.key === "Escape") {
        if ($("sbVocabPanel").classList.contains("open")) {
          stopAudio();
          closeVocabPanel();
          return;
        }
        if (!$("sbWordsModal").hidden) { $("sbWordsModal").hidden = true; return; }
        if (!$("sbBackupModal").hidden) { $("sbBackupModal").hidden = true; return; }
        if (!$("sbInfoModal").hidden) { $("sbInfoModal").hidden = true; return; }
        if (ui.fullscreen) toggleFullscreen();
        return;
      }
      if (ui.view !== "reader" || ui.mode !== "page") return;
      if (ev.key === "ArrowRight") $("sbNextBtn").click();
      else if (ev.key === "ArrowLeft") $("sbPrevBtn").click();
      else if (ev.key.toLowerCase() === "f") toggleFullscreen();
    });

    // Gentle swipe left/right on book spread for iPad page-turning
    var touchStartX = 0;
    var touchStartY = 0;
    $("sbBook").addEventListener("touchstart", function (ev) {
      if (ui.mode !== "page" || ev.touches.length !== 1) return;
      touchStartX = ev.touches[0].clientX;
      touchStartY = ev.touches[0].clientY;
    }, { passive: true });

    $("sbBook").addEventListener("touchend", function (ev) {
      if (ui.mode !== "page" || ev.changedTouches.length !== 1) return;
      var dx = ev.changedTouches[0].clientX - touchStartX;
      var dy = ev.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) $("sbNextBtn").click();
        else $("sbPrevBtn").click();
      }
    }, { passive: true });
  }

  // Boot
  $("sbFontToggleBtn").textContent = progress.fontScale === "large" ? "Text: Large" : "Text: Standard";
  bindEvents();
  renderLibrary();
})();
