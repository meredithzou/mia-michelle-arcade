/* Grade-1 and earlier English stop words (Dolch Pre-Primer, Primer, Grade 1,
   basic function words, pronouns, numbers, and common everyday inflections).
   Words in this set stay plain, unclickable text so young readers focus on
   clear, useful Grade-2 vocabulary words. */
(function (root) {
  "use strict";

  var WORDS = [
    // Articles, conjunctions, prepositions, determiners
    "a", "an", "the", "and", "or", "but", "if", "so", "as", "at", "by", "for",
    "from", "in", "into", "of", "off", "on", "onto", "out", "over", "to",
    "under", "up", "upon", "with", "about", "after", "again", "all", "almost",
    "also", "always", "any", "around", "away", "back", "because", "before",
    "behind", "below", "beside", "between", "both", "down", "each", "even",
    "ever", "every", "few", "first", "here", "how", "just", "last", "many",
    "more", "most", "much", "near", "never", "next", "no", "not", "now",
    "often", "once", "only", "other", "own", "right", "same", "some", "soon",
    "still", "such", "than", "that", "then", "there", "these", "this", "those",
    "through", "too", "until", "very", "well", "what", "when", "where",
    "which", "while", "who", "why", "yet", "across", "along", "past", "toward",
    "together", "without", "inside", "outside", "above", "far",

    // Pronouns & possessives
    "i", "me", "my", "mine", "myself", "you", "your", "yours", "yourself",
    "he", "him", "his", "himself", "she", "her", "hers", "herself", "it",
    "its", "itself", "we", "us", "our", "ours", "they", "them", "their",
    "theirs", "someone", "something", "nothing", "anything", "everyone",
    "everything", "anyone", "one", "ones", "nobody",

    // Auxiliary & very common Grade K-1 verbs + everyday forms
    "am", "is", "are", "was", "were", "be", "been", "being",
    "have", "has", "had", "having",
    "do", "does", "did", "done", "doing",
    "can", "could", "will", "would", "shall", "should", "may", "might", "must",
    "go", "goes", "going", "went", "gone",
    "come", "comes", "coming", "came",
    "get", "gets", "getting", "got",
    "make", "makes", "making", "made",
    "take", "takes", "taking", "took", "taken",
    "give", "gives", "giving", "gave", "given",
    "see", "sees", "seeing", "saw", "seen",
    "look", "looks", "looking", "looked",
    "say", "says", "saying", "said",
    "tell", "tells", "telling", "told",
    "ask", "asks", "asking", "asked",
    "call", "calls", "calling", "called",
    "know", "knows", "knew", "known",
    "think", "thinks", "thinking", "thought",
    "want", "wants", "wanted",
    "need", "needs", "needed",
    "use", "uses", "using", "used",
    "find", "finds", "finding", "found",
    "put", "puts", "putting",
    "let", "lets", "letting",
    "keep", "keeps", "kept",
    "hold", "holds", "holding", "held",
    "bring", "brings", "brought",
    "run", "runs", "running", "ran",
    "walk", "walks", "walking", "walked",
    "step", "steps", "stepped",
    "sit", "sits", "sitting", "sat",
    "stand", "stands", "standing", "stood",
    "turn", "turns", "turning", "turned",
    "open", "opens", "opening", "opened",
    "close", "closes", "closed",
    "shut", "shuts",
    "stop", "stops", "stopped",
    "start", "starts", "started",
    "begin", "begins", "began",
    "try", "tries", "trying", "tried",
    "help", "helps", "helping", "helped",
    "play", "plays", "playing", "played",
    "live", "lives", "living", "lived",
    "like", "likes", "liked",
    "love", "loves", "loved",
    "feel", "feels", "felt",
    "hear", "hears", "heard",
    "eat", "eats", "eating", "ate",
    "drink", "drinks", "drank",
    "sleep", "sleeps", "sleeping", "slept",
    "wait", "waits", "waiting", "waited",
    "watch", "watches", "watching", "watched",
    "show", "shows", "showed",
    "pull", "pulls", "pulled",
    "push", "pushes", "pushed",
    "pick", "picks", "picked",
    "drop", "drops", "dropped",
    "fall", "falls", "fell",
    "fly", "flies", "flying", "flew",
    "jump", "jumps", "jumped",
    "smile", "smiles", "smiling", "smiled",
    "laugh", "laughs", "laughing", "laughed",
    "cry", "cries", "cried",
    "stay", "stays", "stayed",
    "move", "moves", "moved",
    "leave", "leaves", "left",
    "reach", "reaches", "reached",
    "pass", "passes", "passed",
    "fill", "fills", "filled",
    "climb", "climbs", "climbing", "climbed",
    "rub", "rubs", "rubbing", "rubbed",
    "send", "sends", "sent",
    "save", "saves", "saved",
    "share", "shares", "shared",
    "set", "sets", "met", "meet", "meets",
    "carry", "carries", "carried",
    "touch", "touches", "touched",
    "wear", "wears", "wore",
    "grow", "grows", "grew",
    "shine", "shines", "shone",
    "glow", "glows", "glowed", "glowing",
    "lift", "lifts", "lifted",
    "hide", "hides", "hid", "hidden",
    "follow", "follows", "followed",
    "grab", "grabs", "grabbed",
    "shout", "shouts", "shouted",
    "yell", "yells", "yelled",
    "race", "races", "raced", "racing",
    "zoom", "zooms", "zoomed", "zooming",
    "hop", "hops", "hopped",
    "wave", "waves", "waved", "waving",
    "wish", "wishes", "wished",
    "win", "wins", "won",
    "ride", "rides", "rode", "riding",
    "speak", "speaks", "spoke",
    "talk", "talks", "talked",
    "hand", "hands", "handed",
    "head", "heads",
    "eyes", "eye", "face", "feet", "foot", "arm", "arms", "finger", "fingers",
    "ear", "ears", "mouth", "heart", "voice", "name", "shoulder", "shoulders",

    // Basic Grade K-1 nouns, adjectives, time, colors, numbers
    "boy", "girl", "man", "woman", "mother", "mom", "father", "dad", "friend",
    "friends", "people", "king", "queen", "child", "children", "family", "pet",
    "day", "days", "night", "nights", "morning", "evening", "time", "times",
    "year", "years", "month", "months", "way", "thing", "things", "place",
    "home", "house", "room", "door", "wall", "walls", "floor", "ground",
    "earth", "sky", "sun", "moon", "star", "stars", "light", "dark", "fire",
    "water", "air", "wind", "dust", "rock", "rocks", "stone", "stones", "sand",
    "hill", "hills", "tree", "trees", "fruit", "flower", "flowers", "garden",
    "road", "path", "street", "streets", "city", "town", "shop", "food", "bread",
    "loaf", "apple", "apples", "cup", "box", "bag", "ring", "lamp", "lamps",
    "map", "gold", "silver", "book", "story", "word", "words", "plan", "side",
    "top", "end", "part", "front", "middle", "world", "rules", "rule", "hat",
    "vest", "tail", "wings", "cave", "stairs", "steps", "hall", "spot", "trick",
    "big", "small", "little", "tiny", "tall", "long", "short", "high", "low",
    "wide", "deep", "full", "empty", "heavy", "soft", "hard", "warm", "hot",
    "cold", "cool", "sweet", "bright", "shiny", "old", "new", "young", "good",
    "best", "better", "bad", "great", "fine", "nice", "kind", "happy", "glad",
    "sad", "mad", "angry", "safe", "free", "fast", "quick", "slow", "quiet",
    "loud", "true", "real", "ready", "sure", "whole", "round", "flat", "fun",
    "funny", "silly", "huge", "nice", "sunny", "starry", "angry", "dirty",
    "red", "blue", "green", "yellow", "white", "black", "brown", "pink",
    "purple", "orange", "golden",
    "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
    "hundred", "second", "third", "final",
    "yes", "oh", "hey", "hello", "please", "thank", "thanks", "sorry", "today",
    "later", "really", "safely", "softly", "quick", "quickly", "suddenly",
    "beat", "become", "biggest", "brain", "caught", "changed", "choose", "chose",
    "cleared", "cute", "dream", "else", "everywhere", "friendly", "greatest",
    "guessed", "hiding", "kids", "led", "life", "meant", "mountains", "named",
    "neck", "noisy", "none", "paying", "poor", "popped", "quietly", "rich",
    "rose", "smart", "snake", "sunlight", "surprise", "thousand", "tight",
    "truth", "warmly", "worried", "fallen", "simple", "truly",

    // Common contractions & possessives
    "don't", "doesn't", "didn't", "can't", "couldn't", "won't", "wouldn't",
    "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't", "hadn't",
    "i'm", "i'll", "i've", "i'd", "you're", "you'll", "you've", "he's",
    "she's", "it's", "we're", "we'll", "they're", "they'll", "that's",
    "there's", "what's", "who's", "let's", "aladdin's", "abu's", "jasmine's",
    "jafar's", "genie's", "sultan's", "iago's",

    // Familiar story names & sounds
    "aladdin", "abu", "jasmine", "jafar", "ali", "princess", "prince",
    "poof", "whoosh", "boom", "squawk"
  ];

  var STOP_SET = new Set(WORDS);

  function normalizeWord(token) {
    if (!token) return "";
    return String(token)
      .toLowerCase()
      .replace(/^[^a-z]+|[^a-z]+$/g, "")
      .replace(/\u2019/g, "'");
  }

  function isStopWord(rawToken, extraStopSet) {
    var clean = normalizeWord(rawToken);
    if (!clean || clean.length <= 2) return true;
    if (STOP_SET.has(clean)) return true;
    if (extraStopSet && extraStopSet.has(clean)) return true;
    return false;
  }

  root.STORYBOOK_STOP_WORDS = STOP_SET;
  root.StorybookText = Object.freeze({
    normalizeWord: normalizeWord,
    isStopWord: isStopWord
  });
})(typeof window !== "undefined" ? window : globalThis);
