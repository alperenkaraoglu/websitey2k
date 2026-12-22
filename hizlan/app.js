(function () {
  "use strict";

  const ALLOWED_MODES = new Set(["stream", "prompt"]);
  const ALLOWED_CATEGORIES = new Set(["all", "bash", "netsec", "python", "cpp", "sql"]);
  const ALLOWED_DATA_CATEGORIES = new Set(["bash", "netsec", "python", "cpp", "sql"]);
  const ALLOWED_DURATIONS = new Set([30, 60, 120, 180]);
  const BEST_KEY_RE = /^(stream|prompt):(all|bash|netsec|python|cpp|sql):(30|60|120|180)$/;
  const BEST_STORAGE_KEY = "hizlan_best_v3";
  const MAX_STORAGE_BYTES = 4096;
  const MAX_BEST_VALUE = 2000;
  const MAX_INPUT_BURST = 8;
  const MAX_PROMPT_LEN = 160;
  const SPECIAL_RE = /[^a-zA-Z0-9\s]/;
  const WORD_CHAR_RE = /[a-zA-Z0-9_]/;

  function validateSnippets(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.filter((item) => (
      item &&
      typeof item === "object" &&
      typeof item.id === "string" &&
      ALLOWED_DATA_CATEGORIES.has(item.category) &&
      typeof item.description === "string" &&
      typeof item.code === "string" &&
      item.code.length > 0 &&
      item.code.length <= 1000
    ));
  }

  function validateTasks(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.filter((item) => (
      item &&
      typeof item === "object" &&
      typeof item.id === "string" &&
      ALLOWED_DATA_CATEGORIES.has(item.category) &&
      typeof item.task === "string" &&
      Array.isArray(item.answers) &&
      item.answers.length > 0 &&
      item.answers.every((a) => typeof a === "string" && a.length > 0 && a.length <= MAX_PROMPT_LEN)
    ));
  }

  const ALL_SNIPPETS = validateSnippets(window.HIZLAN_SNIPPETS);
  const ALL_TASKS = validateTasks(window.HIZLAN_TASKS);

  const CATEGORY_LABELS = {
    all: "Tümü",
    bash: "Linux",
    netsec: "Ağ",
    python: "Python",
    cpp: "C++",
    sql: "SQL"
  };

  const CATEGORY_SLUGS = {
    all: "tumu",
    bash: "linux",
    netsec: "ag",
    python: "python",
    cpp: "cpp",
    sql: "sql"
  };

  const TOPIC_META = {
    all: {
      title: "Tüm konular",
      streamSub: "karışık terminal ve yazılım pratiği",
      promptSub: "tüm dillerden komut hatırlama pratiği"
    },
    bash: {
      title: "Linux ve Bash",
      streamSub: "dizin, dosya, izin ve süreç komutları",
      promptSub: "günlük Linux komutlarını ezberden yaz"
    },
    netsec: {
      title: "Ağ ve siber güvenlik",
      streamSub: "nmap, netcat, dns ve http keşif araçları",
      promptSub: "temel ağ teşhis ve keşif komutlarını çağır"
    },
    python: {
      title: "Python temelleri",
      streamSub: "değişkenler, listeler, döngüler ve fonksiyonlar",
      promptSub: "tek satırlık temel Python ifadelerini yaz"
    },
    cpp: {
      title: "C++ temelleri",
      streamSub: "akış kontrolü, vektörler ve standart giriş/çıkış",
      promptSub: "temel C++ deyim ve tanımlamalarını tamamla"
    },
    sql: {
      title: "Veritabanı ve SQL",
      streamSub: "sorgulama, filtreleme, tablo yapısı ve birleştirme",
      promptSub: "SQL sorgularını ezberden kur (büyük/küçük harf esnek)"
    }
  };

  const PREFERS_REDUCED_MOTION = typeof window.matchMedia === "function"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // DOM
  const hiddenInput = document.getElementById("hiddenInput");
  const terminalStage = document.getElementById("terminalStage");
  const terminalStream = document.getElementById("terminalStream");
  const timerDisplay = document.getElementById("timerDisplay");
  const liveWpm = document.getElementById("liveWpm");
  const bestBadge = document.getElementById("bestBadge");
  const termPath = document.getElementById("termPath");
  const topicHeader = document.getElementById("topicHeader");
  const topicTitle = document.getElementById("topicTitle");
  const topicSub = document.getElementById("topicSub");
  const timerBarFill = document.getElementById("timerBarFill");
  const dockAcc = document.getElementById("dockAcc");
  const dockKeys = document.getElementById("dockKeys");
  const progressLabel = document.getElementById("progressLabel");
  const shortcutsHint = document.getElementById("shortcutsHint");

  const editorView = document.getElementById("editorView");
  const resultsView = document.getElementById("resultsView");
  const modeBtns = Array.from(document.querySelectorAll("#modeGroup [data-mode]"));
  const categoryBtns = Array.from(document.querySelectorAll("#categoryGroup [data-category]"));
  const durationBtns = Array.from(document.querySelectorAll("#durationGroup [data-duration]"));
  const resetBtn = document.getElementById("resetBtn");

  const resultsSubtitle = document.getElementById("resultsSubtitle");
  const resultsBestText = document.getElementById("resultsBestText");
  const clearBestBtn = document.getElementById("clearBestBtn");
  const resNetWpm = document.getElementById("resNetWpm");
  const resPrimaryLabel = document.getElementById("resPrimaryLabel");
  const resOverallAcc = document.getElementById("resOverallAcc");
  const resSpecialAcc = document.getElementById("resSpecialAcc");
  const sparklineWrap = document.getElementById("sparklineWrap");
  const errorKeysList = document.getElementById("errorKeysList");
  const newTestBtn = document.getElementById("newTestBtn");
  const repeatSetBtn = document.getElementById("repeatSetBtn");

  // Settings & Session State
  let mode = "stream"; // 'stream' | 'prompt'
  let category = "all";
  let durationSec = 60;

  let queue = [];
  let lastSessionQueue = [];
  let queueIndex = 0;
  let historyItems = []; // max last 2 displayed

  // Stream mode state
  let currentSnippet = null;
  let chars = [];
  let cursor = 0;

  // Prompt (Komut Refleksi) mode state
  let currentTask = null;
  let typedInput = "";
  let hintRevealed = false;
  let hintUsedThisTask = false;
  let hintToggleBtn = null;

  // Timing & UI state
  let started = false;
  let finished = false;
  let startTimeMs = 0;
  let timerId = null;
  let lastRecordedSec = 0;
  let tabArmed = false;
  let tabTimerId = null;
  let lastMouseX = null;
  let lastMouseY = null;
  let isComposing = false;
  let animToggle = false;
  let pathRafId = null;
  let stats = createEmptyStats();

  function createEmptyStats() {
    return {
      completedItems: 0,
      completedCorrectChars: 0,
      streak: 0,
      maxStreak: 0,
      totalKeystrokes: 0,
      correctKeystrokes: 0,
      errorKeystrokes: 0,
      totalSpecial: 0,
      correctSpecial: 0,
      keyStats: Object.create(null),
      timeline: [],
      errorsThisSecond: 0
    };
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function getPool() {
    if (mode === "prompt") {
      if (category === "all") {
        return ALL_TASKS.slice();
      }
      return ALL_TASKS.filter((t) => t.category === category);
    }
    if (category === "all") return ALL_SNIPPETS.slice();
    return ALL_SNIPPETS.filter((s) => s.category === category);
  }

  function getPromptPrefix(cat) {
    if (cat === "sql") return "sql>";
    if (cat === "python") return ">>>";
    if (cat === "cpp") return "c++>";
    return "$";
  }

  function isPromptCaseInsensitive() {
    return Boolean(currentTask && currentTask.category === "sql");
  }

  function normPrompt(str) {
    return isPromptCaseInsensitive() ? str.toLowerCase() : str;
  }

  function formatClock(sec) {
    const clamped = Math.max(0, Math.ceil(sec));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function formatKeyLabel(ch) {
    if (ch === "\n") return "↵";
    if (ch === " ") return "boşluk";
    if (ch === "\t") return "tab";
    return ch;
  }

  // ---------- Storage (hardened against corruption & prototype pollution) ----------
  function loadBestMap() {
    const safe = Object.create(null);
    try {
      const raw = localStorage.getItem(BEST_STORAGE_KEY);
      if (!raw || raw.length > MAX_STORAGE_BYTES) return safe;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return safe;
      for (const key of Object.keys(parsed)) {
        if (!BEST_KEY_RE.test(key)) continue;
        const val = parsed[key];
        if (typeof val === "number" && Number.isInteger(val) && val >= 0 && val <= MAX_BEST_VALUE) {
          safe[key] = val;
        }
      }
      return safe;
    } catch {
      return safe;
    }
  }

  function saveBestMap(map) {
    try {
      const out = Object.create(null);
      for (const key of Object.keys(map)) {
        if (!BEST_KEY_RE.test(key)) continue;
        const val = map[key];
        if (typeof val === "number" && Number.isInteger(val) && val >= 0 && val <= MAX_BEST_VALUE) {
          out[key] = val;
        }
      }
      const serialized = JSON.stringify(out);
      if (serialized.length <= MAX_STORAGE_BYTES) {
        localStorage.setItem(BEST_STORAGE_KEY, serialized);
      }
    } catch {
      // ignore
    }
  }

  function bestKey() {
    return `${mode}:${category}:${durationSec}`;
  }

  function getBestScore() {
    const val = loadBestMap()[bestKey()];
    return typeof val === "number" && Number.isInteger(val) ? val : null;
  }

  function updateBestDisplay() {
    const best = getBestScore();
    const unit = mode === "prompt" ? "çözülen" : "wpm";
    const label = best === null ? "En iyi: —" : `En iyi: ${best} ${unit}`;
    bestBadge.textContent = label;
    resultsBestText.textContent = label;
    clearBestBtn.hidden = best === null;
  }

  // ---------- Focus & Chrome ----------
  function focusInput() {
    if (finished) return;
    try {
      hiddenInput.focus({ preventScroll: true });
    } catch {
      hiddenInput.focus();
    }
    terminalStage.classList.remove("is-unfocused");
  }

  function setTypingVisual(active) {
    document.body.dataset.typing = active ? "true" : "false";
  }

  function clearTabArm() {
    tabArmed = false;
    if (tabTimerId !== null) {
      clearTimeout(tabTimerId);
      tabTimerId = null;
    }
    updateShortcutHint();
  }

  function armTab() {
    clearTabArm();
    tabArmed = true;
    shortcutsHint.textContent = "tab+enter: sıfırla";
    tabTimerId = setTimeout(clearTabArm, 900);
  }

  function updateShortcutHint() {
    shortcutsHint.textContent = "";
    const pairs = finished
      ? [["Enter", "yeniden"], ["Esc", "sıfırla"]]
      : mode === "prompt"
        ? [["Enter", "çalıştır"], ["Tab", "cevap"], ["Esc", "sıfırla"]]
        : [["Enter", "alt satır"], ["Tab+Enter", "yeni"], ["Esc", "sıfırla"]];

    pairs.forEach(([keyLabel, actionLabel]) => {
      const item = document.createElement("span");
      item.className = "sc-item";
      const kbd = document.createElement("kbd");
      kbd.textContent = keyLabel;
      item.appendChild(kbd);
      item.appendChild(document.createTextNode(` ${actionLabel}`));
      shortcutsHint.appendChild(item);
    });
  }

  function updateTopicHeader(animate) {
    const meta = TOPIC_META[category] || TOPIC_META.all;
    const modeSlug = mode === "prompt" ? "hafiza" : "hiz-testi";
    const catSlug = CATEGORY_SLUGS[category] || "tumu";
    const targetPath = `~/${modeSlug}/${catSlug}`;

    const poolUnit = mode === "prompt" ? "görev" : "kod bloğu";
    const subText = mode === "prompt" ? meta.promptSub : meta.streamSub;
    topicTitle.textContent = meta.title;
    topicSub.textContent = `${queue.length} ${poolUnit} · ${subText}`;

    if (pathRafId !== null) {
      cancelAnimationFrame(pathRafId);
      pathRafId = null;
    }

    if (!animate || PREFERS_REDUCED_MOTION) {
      termPath.textContent = targetPath;
      topicHeader.classList.remove("shutter-a", "shutter-b");
      return;
    }

    // 1. Left-to-right amber shutter wipe on #topicHeader (480ms + edge fade)
    animToggle = !animToggle;
    topicHeader.classList.remove("shutter-a", "shutter-b");
    void topicHeader.offsetWidth;
    topicHeader.classList.add(animToggle ? "shutter-a" : "shutter-b");

    // 2. Shell path typewriter (~340ms with trailing '_' cursor)
    const durationMs = 340;
    const startTs = performance.now();
    termPath.textContent = "_";

    function typePath(ts) {
      const progress = Math.min(1, (ts - startTs) / durationMs);
      const count = Math.floor(progress * targetPath.length);
      if (progress < 1) {
        termPath.textContent = `${targetPath.slice(0, count)}_`;
        pathRafId = requestAnimationFrame(typePath);
      } else {
        termPath.textContent = targetPath;
        pathRafId = null;
      }
    }

    pathRafId = requestAnimationFrame(typePath);
  }

  function applyStreamCascade(animate) {
    terminalStream.classList.remove("cascade-a", "cascade-b");
    if (!animate || PREFERS_REDUCED_MOTION) return;
    void terminalStream.offsetWidth;
    terminalStream.classList.add(animToggle ? "cascade-a" : "cascade-b");
    const blocks = terminalStream.querySelectorAll(".t-block");
    blocks.forEach((b, idx) => {
      if (idx < 5) b.classList.add(`stagger-${idx}`);
    });
  }

  function updateProgressLabel() {
    const unit = mode === "prompt" ? "Görev" : "Blok";
    const total = Math.max(1, queue.length);
    progressLabel.textContent = `${unit} ${stats.completedItems + 1} / ${total}`;
  }

  // ---------- Telemetry ----------
  function currentActiveCorrectChars() {
    if (mode === "prompt") {
      const candidate = normPrompt(getBestCandidate(typedInput));
      const typedNorm = normPrompt(typedInput);
      let ok = 0;
      for (let i = 0; i < typedNorm.length; i++) {
        if (i < candidate.length && typedNorm[i] === candidate[i]) ok++;
        else break;
      }
      return ok;
    }
    let ok = 0;
    for (let i = 0; i < chars.length; i++) {
      if (chars[i].state === "typed") ok++;
    }
    return ok;
  }

  function computeWpm(elapsedSec) {
    if (elapsedSec <= 0) return 0;
    const totalChars = stats.completedCorrectChars + currentActiveCorrectChars();
    return Math.round((totalChars / 5) / (elapsedSec / 60));
  }

  function recordKeystroke(expectedCh, isCorrect) {
    stats.totalKeystrokes++;
    if (isCorrect) {
      stats.correctKeystrokes++;
    } else {
      stats.errorKeystrokes++;
      stats.errorsThisSecond++;
    }

    const isSpecial = SPECIAL_RE.test(expectedCh);
    if (isSpecial) {
      stats.totalSpecial++;
      if (isCorrect) stats.correctSpecial++;
    }

    let ks = stats.keyStats[expectedCh];
    if (!ks) {
      ks = { total: 0, errors: 0 };
      stats.keyStats[expectedCh] = ks;
    }
    ks.total++;
    if (!isCorrect) ks.errors++;
  }

  function setTimerRail(remainingRatio) {
    const clamped = Math.max(0, Math.min(1, remainingRatio));
    timerBarFill.setAttribute("width", String(Math.round(clamped * 1000)));
  }

  function updateLiveHud() {
    if (!started) {
      timerDisplay.textContent = formatClock(durationSec);
      liveWpm.textContent = mode === "prompt" ? "0 çözülen" : "0 wpm";
      setTimerRail(finished ? 0 : 1);
      dockAcc.textContent = "Doğruluk: %—";
      dockKeys.textContent = "0 vuruş";
      return;
    }
    const elapsed = (performance.now() - startTimeMs) / 1000;
    const remaining = Math.max(0, durationSec - elapsed);
    timerDisplay.textContent = formatClock(remaining);
    setTimerRail(remaining / durationSec);

    if (mode === "prompt") {
      liveWpm.textContent = stats.streak >= 2
        ? `${stats.completedItems} çözülen · ${stats.streak} seri`
        : `${stats.completedItems} çözülen`;
    } else {
      liveWpm.textContent = `${computeWpm(Math.max(2.0, elapsed))} wpm`;
    }

    if (stats.totalKeystrokes > 0) {
      const acc = Math.round((stats.correctKeystrokes / stats.totalKeystrokes) * 100);
      dockAcc.textContent = `Doğruluk: %${acc}`;
    } else {
      dockAcc.textContent = "Doğruluk: %—";
    }
    dockKeys.textContent = `${stats.totalKeystrokes} vuruş`;
  }

  function startTimer() {
    if (started || finished) return;
    started = true;
    startTimeMs = performance.now();
    lastRecordedSec = 0;
    setTypingVisual(true);

    timerId = setInterval(() => {
      const elapsed = (performance.now() - startTimeMs) / 1000;
      const wholeSec = Math.floor(elapsed);

      while (lastRecordedSec < wholeSec && lastRecordedSec < durationSec) {
        lastRecordedSec++;
        // Smooth early-second denominator so 1st second never spikes to 600+ WPM
        const smoothedSec = Math.max(lastRecordedSec, 2.5);
        stats.timeline.push({
          sec: lastRecordedSec,
          wpm: computeWpm(smoothedSec),
          errors: stats.errorsThisSecond
        });
        stats.errorsThisSecond = 0;
      }

      if (elapsed >= durationSec) {
        finishTest();
        return;
      }
      updateLiveHud();
    }, 100);
  }

  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  // ---------- Stream Mode Rendering ----------
  function isCommandCategory(cat) {
    return cat === "bash" || cat === "netsec";
  }

  function isSingleLineSql(cat, code) {
    return cat === "sql" && !code.includes("\n");
  }

  function buildHistoryBlock(entry) {
    const block = document.createElement("div");
    block.className = "t-block is-history";

    if (entry.type === "prompt") {
      const taskLine = document.createElement("div");
      taskLine.className = "t-line";
      const taskSpan = document.createElement("span");
      taskSpan.className = "t-task";
      taskSpan.textContent = `# ${entry.task}`;
      taskLine.appendChild(taskSpan);
      block.appendChild(taskLine);

      const cmdLine = document.createElement("div");
      cmdLine.className = "t-line";
      const p = document.createElement("span");
      p.className = "t-prefix t-prompt";
      p.textContent = getPromptPrefix(entry.category);
      const code = document.createElement("span");
      code.className = "t-history-code";
      code.textContent = entry.text;
      cmdLine.appendChild(p);
      cmdLine.appendChild(code);
      block.appendChild(cmdLine);
      return block;
    }

    const lines = entry.code.split("\n");
    const cmdStyle = isCommandCategory(entry.category) || isSingleLineSql(entry.category, entry.code);
    const prefixText = entry.category === "sql" ? "sql>" : "$";
    lines.forEach((txt, idx) => {
      const lineEl = document.createElement("div");
      lineEl.className = "t-line";
      const pref = document.createElement("span");
      pref.className = cmdStyle ? "t-prefix t-prompt" : "t-prefix t-lnum";
      pref.textContent = cmdStyle ? prefixText : String(idx + 1);
      const code = document.createElement("span");
      code.className = "t-history-code";
      code.textContent = txt;
      lineEl.appendChild(pref);
      lineEl.appendChild(code);
      block.appendChild(lineEl);
    });
    return block;
  }

  function buildUpcomingSnippetBlock(snippet) {
    const block = document.createElement("div");
    block.className = "t-block is-upcoming";
    const cmdStyle = isCommandCategory(snippet.category) || isSingleLineSql(snippet.category, snippet.code);
    const prefixText = snippet.category === "sql" ? "sql>" : "$";
    const lines = snippet.code.split("\n");
    // Show first 2 lines for multi-line upcoming blocks so the stream stays dense and natural
    const visibleLines = cmdStyle ? lines : lines.slice(0, 2);

    visibleLines.forEach((txt, idx) => {
      const lineEl = document.createElement("div");
      lineEl.className = "t-line";
      const pref = document.createElement("span");
      pref.className = cmdStyle ? "t-prefix t-prompt" : "t-prefix t-lnum";
      pref.textContent = cmdStyle ? prefixText : String(idx + 1);
      const code = document.createElement("span");
      code.className = "t-upcoming-code";
      code.textContent = idx === 1 && lines.length > 2 ? `${txt} ...` : txt;
      lineEl.appendChild(pref);
      lineEl.appendChild(code);
      block.appendChild(lineEl);
    });
    return block;
  }

  function loadStreamItem(snippet) {
    currentSnippet = snippet;
    chars = [];
    cursor = 0;

    terminalStream.textContent = "";
    const frag = document.createDocumentFragment();

    // 1. Recent completed history (up to 2)
    historyItems.slice(-2).forEach((entry) => {
      frag.appendChild(buildHistoryBlock(entry));
    });

    // 2. Active snippet block
    const activeBlock = document.createElement("div");
    activeBlock.className = "t-block is-active";
    const cmdStyle = isCommandCategory(snippet.category) || isSingleLineSql(snippet.category, snippet.code);
    const prefixText = snippet.category === "sql" ? "sql>" : "$";
    const rawLines = snippet.code.split("\n");

    rawLines.forEach((lineText, lineIdx) => {
      const lineEl = document.createElement("div");
      lineEl.className = "t-line";

      const pref = document.createElement("span");
      pref.className = cmdStyle ? "t-prefix t-prompt" : "t-prefix t-lnum";
      pref.setAttribute("aria-hidden", "true");
      pref.textContent = cmdStyle ? prefixText : String(lineIdx + 1);

      const contentEl = document.createElement("span");
      contentEl.className = "t-content";

      let inLeadingSpaces = true;
      for (let colIdx = 0; colIdx < lineText.length; colIdx++) {
        const ch = lineText[colIdx];
        if (ch !== " ") inLeadingSpaces = false;
        const span = document.createElement("span");
        span.className = "ch";
        span.textContent = ch;
        contentEl.appendChild(span);
        chars.push({
          ch,
          state: "pending",
          el: span,
          isLeadingIndent: inLeadingSpaces && ch === " "
        });
      }

      // Every line ends with a visible Enter target (↵) like a real terminal
      const eolSpan = document.createElement("span");
      eolSpan.className = "ch eol";
      eolSpan.textContent = "↵";
      contentEl.appendChild(eolSpan);
      chars.push({
        ch: "\n",
        state: "pending",
        el: eolSpan,
        isLeadingIndent: false
      });

      lineEl.appendChild(pref);
      lineEl.appendChild(contentEl);
      activeBlock.appendChild(lineEl);
    });

    frag.appendChild(activeBlock);

    // 3. Upcoming items flowing naturally below (next 5 for balanced viewport density)
    for (let offset = 1; offset <= 5; offset++) {
      const upcoming = queue[(queueIndex + offset) % queue.length];
      if (upcoming && upcoming.id !== snippet.id) {
        frag.appendChild(buildUpcomingSnippetBlock(upcoming));
      }
    }

    terminalStream.appendChild(frag);
    updateProgressLabel();
    syncStreamCursor();
  }

  function applyCharStyle(item) {
    const el = item.el;
    el.classList.remove("typed", "error", "auto", "cursor", "is-solid", "is-shake");
    if (item.ch === "\n") el.textContent = "↵";
    else if (item.ch === " " && item.state === "error") el.textContent = "·";
    else el.textContent = item.ch;

    if (item.state === "typed") el.classList.add("typed");
    else if (item.state === "error") el.classList.add("error");
    else if (item.state === "auto") el.classList.add("auto");
  }

  function syncStreamCursor() {
    for (let i = 0; i < chars.length; i++) {
      chars[i].el.classList.remove("cursor", "is-solid");
    }
    if (chars.length === 0) return;
    const active = chars[Math.min(cursor, chars.length - 1)];
    active.el.classList.add("cursor");
    if (started && !finished) active.el.classList.add("is-solid");
  }

  function flashStreamError() {
    if (chars.length === 0) return;
    const el = chars[Math.min(cursor, chars.length - 1)].el;
    el.classList.add("is-shake");
    setTimeout(() => el.classList.remove("is-shake"), 130);
  }

  function applyAutoIndentFrom(startIdx) {
    let i = startIdx;
    while (i < chars.length && chars[i].ch === " ") {
      chars[i].state = "auto";
      applyCharStyle(chars[i]);
      i++;
    }
    return i;
  }

  function advanceStreamItem() {
    let correctUser = 0;
    for (let i = 0; i < chars.length; i++) {
      if (chars[i].state === "typed") correctUser++;
    }
    stats.completedItems++;
    stats.completedCorrectChars += correctUser;
    historyItems.push({
      type: "stream",
      category: currentSnippet.category,
      code: currentSnippet.code
    });

    queueIndex++;
    if (queueIndex >= queue.length) {
      queue = shuffle(getPool());
      queueIndex = 0;
    }
    loadStreamItem(queue[queueIndex]);
    updateLiveHud();
  }

  function handleStreamChar(actualCh) {
    if (chars.length === 0) return;
    const item = chars[cursor];

    // Keep line aligned at EOL until Enter is pressed
    if (item.ch === "\n") {
      recordKeystroke("\n", false);
      item.state = "error";
      applyCharStyle(item);
      flashStreamError();
      syncStreamCursor();
      updateLiveHud();
      return;
    }

    const ok = actualCh === item.ch;
    recordKeystroke(item.ch, ok);
    item.state = ok ? "typed" : "error";
    applyCharStyle(item);
    cursor = Math.min(cursor + 1, chars.length - 1);
    syncStreamCursor();
    updateLiveHud();
  }

  function handleStreamEnter() {
    if (chars.length === 0) return;
    const item = chars[cursor];

    if (item.ch === "\n") {
      recordKeystroke("\n", true);
      item.state = "typed";
      applyCharStyle(item);
      const nextIdx = cursor + 1;
      if (nextIdx >= chars.length) {
        advanceStreamItem();
        return;
      }
      cursor = applyAutoIndentFrom(nextIdx);
      syncStreamCursor();
      updateLiveHud();
      return;
    }

    recordKeystroke(item.ch, false);
    item.state = "error";
    applyCharStyle(item);
    flashStreamError();
    syncStreamCursor();
    updateLiveHud();
  }

  function handleStreamBackspace(ctrlWord) {
    if (cursor === 0) return;

    // Find start of current line
    let lineStart = cursor;
    while (lineStart > 0 && chars[lineStart - 1].ch !== "\n") lineStart--;

    // Undo whole auto-indent run + previous newline in a single Backspace
    if (!ctrlWord && cursor > lineStart) {
      let allAuto = true;
      for (let i = lineStart; i < cursor; i++) {
        if (chars[i].state !== "auto") {
          allAuto = false;
          break;
        }
      }
      if (allAuto && lineStart > 0 && chars[lineStart - 1].ch === "\n") {
        for (let i = lineStart - 1; i < cursor; i++) {
          chars[i].state = "pending";
          applyCharStyle(chars[i]);
        }
        cursor = lineStart - 1;
        syncStreamCursor();
        return;
      }
    }

    if (ctrlWord) {
      let target = cursor;
      if (target === lineStart) {
        target = cursor - 1;
      } else {
        while (target > lineStart && chars[target - 1].ch === " ") target--;
        if (target > lineStart) {
          const isWord = WORD_CHAR_RE.test(chars[target - 1].ch);
          while (target > lineStart && chars[target - 1].ch !== " " && WORD_CHAR_RE.test(chars[target - 1].ch) === isWord) {
            target--;
          }
        }
      }
      for (let i = target; i < cursor; i++) {
        chars[i].state = "pending";
        applyCharStyle(chars[i]);
      }
      cursor = target;
      syncStreamCursor();
      return;
    }

    cursor--;
    chars[cursor].state = "pending";
    applyCharStyle(chars[cursor]);
    syncStreamCursor();
  }

  // ---------- Prompt Mode (Görevden Komuta) ----------
  function getBestCandidate(input) {
    const answers = currentTask ? currentTask.answers : [];
    if (answers.length === 0) return "";
    if (input.length > 0) {
      const normIn = normPrompt(input);
      const exactPrefix = answers.find((a) => normPrompt(a).startsWith(normIn));
      if (exactPrefix) return exactPrefix;
    }
    return answers[0];
  }

  function isPromptExactMatch() {
    if (!currentTask) return false;
    const trimmed = normPrompt(typedInput.trim());
    return currentTask.answers.some((a) => normPrompt(a) === trimmed);
  }

  let promptInputContainer = null;

  function updateHintToggleButton() {
    if (!hintToggleBtn) return;
    hintToggleBtn.textContent = hintRevealed ? "Cevabı gizle" : "Cevabı göster";
    hintToggleBtn.setAttribute("aria-pressed", String(hintRevealed));
    hintToggleBtn.setAttribute("aria-label", hintRevealed ? "Cevabı gizle (Tab)" : "Cevabı göster (Tab)");
    hintToggleBtn.classList.toggle("is-shown", hintRevealed);
  }

  function togglePromptHint() {
    if (mode !== "prompt" || finished || !currentTask) return;
    hintRevealed = !hintRevealed;
    if (hintRevealed) {
      hintUsedThisTask = true;
      stats.streak = 0;
    }
    updateHintToggleButton();
    renderPromptActive();
    updateLiveHud();
  }

  function loadPromptTask(task) {
    currentTask = task;
    typedInput = "";
    hintRevealed = false;
    hintUsedThisTask = false;

    terminalStream.textContent = "";
    const frag = document.createDocumentFragment();

    // 1. Recent completed history
    historyItems.slice(-2).forEach((entry) => {
      frag.appendChild(buildHistoryBlock(entry));
    });

    // 2. Active task block
    const activeBlock = document.createElement("div");
    activeBlock.className = "t-block is-active";

    const taskLine = document.createElement("div");
    taskLine.className = "t-task-row";
    const taskEl = document.createElement("span");
    taskEl.className = "t-task";
    taskEl.textContent = `# ${task.task}`;

    hintToggleBtn = document.createElement("button");
    hintToggleBtn.type = "button";
    hintToggleBtn.className = "hint-toggle-btn";
    updateHintToggleButton();
    hintToggleBtn.addEventListener("pointerdown", (e) => {
      // Keep focus in hiddenInput so user can keep typing immediately
      e.preventDefault();
      e.stopPropagation();
      togglePromptHint();
      focusInput();
    });
    hintToggleBtn.addEventListener("click", (e) => {
      // Keyboard activation fallback (e.detail === 0)
      if (e.detail === 0) {
        togglePromptHint();
        focusInput();
      }
    });

    taskLine.appendChild(taskEl);
    taskLine.appendChild(hintToggleBtn);
    activeBlock.appendChild(taskLine);

    const cmdLine = document.createElement("div");
    cmdLine.className = "t-line t-cmd-line";
    const p = document.createElement("span");
    p.className = "t-prefix t-prompt";
    p.textContent = getPromptPrefix(task.category);

    promptInputContainer = document.createElement("span");
    promptInputContainer.className = "t-content";
    cmdLine.appendChild(p);
    cmdLine.appendChild(promptInputContainer);
    activeBlock.appendChild(cmdLine);

    frag.appendChild(activeBlock);

    // 3. Upcoming tasks (next 4 for balanced vertical flow)
    for (let offset = 1; offset <= 4; offset++) {
      const nextTask = queue[(queueIndex + offset) % queue.length];
      if (!nextTask || nextTask.id === task.id) continue;
      const up = document.createElement("div");
      up.className = "t-block is-upcoming";
      const line = document.createElement("div");
      line.className = "t-line";
      const span = document.createElement("span");
      span.className = "t-task";
      span.textContent = `# ${nextTask.task}`;
      line.appendChild(span);
      up.appendChild(line);
      frag.appendChild(up);
    }

    terminalStream.appendChild(frag);
    updateProgressLabel();
    renderPromptActive();
  }

  function renderPromptActive() {
    if (!promptInputContainer || !currentTask) return;
    promptInputContainer.textContent = "";

    const candidate = getBestCandidate(typedInput);
    const normCand = normPrompt(candidate);
    const normTyped = normPrompt(typedInput);
    const matchesPrefix = normCand.startsWith(normTyped);

    // Typed characters
    for (let i = 0; i < typedInput.length; i++) {
      const ch = typedInput[i];
      const span = document.createElement("span");
      const ok = i < normCand.length && normTyped[i] === normCand[i];
      span.className = ok ? "ch typed" : "ch error";
      span.textContent = ch === " " && !ok ? "·" : ch;
      promptInputContainer.appendChild(span);
    }

    // Caret (prominent terminal block cursor)
    const caret = document.createElement("span");
    caret.className = started && !finished ? "p-caret is-solid" : "p-caret";
    caret.setAttribute("aria-hidden", "true");
    promptInputContainer.appendChild(caret);

    // Subtle placeholder hint that disappears immediately on first keystroke or answer reveal
    if (!started && typedInput.length === 0 && !hintRevealed) {
      const placeholder = document.createElement("span");
      placeholder.className = "p-placeholder";
      placeholder.setAttribute("aria-hidden", "true");
      placeholder.textContent = "komutu ezberden yaz...";
      promptInputContainer.appendChild(placeholder);
      return;
    }

    // Ready check when exact match
    if (isPromptExactMatch()) {
      const ready = document.createElement("span");
      ready.className = "p-ready";
      ready.textContent = "↵";
      promptInputContainer.appendChild(ready);
      return;
    }

    // Ghost suggestion ONLY when user manually toggled it via button or Tab
    if (hintRevealed) {
      if (matchesPrefix) {
        const suffix = candidate.slice(typedInput.length);
        if (suffix.length > 0) {
          const ghost = document.createElement("span");
          ghost.className = "p-ghost";
          ghost.textContent = suffix;
          promptInputContainer.appendChild(ghost);
        }
      } else {
        const note = document.createElement("span");
        note.className = "p-hint-note";
        note.textContent = `# cevap: ${currentTask.answers[0]}`;
        promptInputContainer.appendChild(note);
      }
    }
  }

  function handlePromptChar(actualCh) {
    if (!currentTask || typedInput.length >= MAX_PROMPT_LEN) return;
    const prevCandidate = getBestCandidate(typedInput);
    const nextInput = typedInput + actualCh;
    const nextNorm = normPrompt(nextInput);
    const nextMatch = currentTask.answers.some((a) => normPrompt(a).startsWith(nextNorm));

    if (nextMatch) {
      const expected = prevCandidate[typedInput.length] || actualCh;
      recordKeystroke(expected, true);
      typedInput = nextInput;
    } else {
      const expected = prevCandidate[typedInput.length] || prevCandidate[prevCandidate.length - 1] || actualCh;
      recordKeystroke(expected, false);
      typedInput = nextInput;
    }

    renderPromptActive();
    updateLiveHud();
  }

  function handlePromptEnter() {
    if (!currentTask) return;
    if (isPromptExactMatch()) {
      recordKeystroke("\n", true);
      stats.completedItems++;
      stats.completedCorrectChars += typedInput.trim().length + 1;
      if (!hintUsedThisTask) {
        stats.streak++;
        if (stats.streak > stats.maxStreak) stats.maxStreak = stats.streak;
      } else {
        stats.streak = 0;
      }
      historyItems.push({
        type: "prompt",
        category: currentTask.category,
        task: currentTask.task,
        text: typedInput.trim()
      });

      queueIndex++;
      if (queueIndex >= queue.length) {
        queue = shuffle(getPool());
        queueIndex = 0;
      }
      loadPromptTask(queue[queueIndex]);
      updateLiveHud();
      return;
    }

    // Wrong or incomplete Enter only records an error; never auto-reveals the answer
    const candidate = getBestCandidate(typedInput);
    const expected = candidate[typedInput.length] || "\n";
    recordKeystroke(expected, false);
    renderPromptActive();
    updateLiveHud();
  }

  function handlePromptBackspace(ctrlWord) {
    if (typedInput.length === 0) return;
    if (ctrlWord) {
      let target = typedInput.length;
      while (target > 0 && typedInput[target - 1] === " ") target--;
      if (target > 0) {
        const isWord = WORD_CHAR_RE.test(typedInput[target - 1]);
        while (target > 0 && typedInput[target - 1] !== " " && WORD_CHAR_RE.test(typedInput[target - 1]) === isWord) {
          target--;
        }
      }
      typedInput = typedInput.slice(0, target);
    } else {
      typedInput = typedInput.slice(0, -1);
    }
    renderPromptActive();
  }

  // ---------- Unified Key Handlers ----------
  function processChar(actualCh) {
    if (finished || actualCh === "\r") return;
    if (actualCh === "\n") {
      handleEnter();
      return;
    }
    clearTabArm();
    if (!started) startTimer();
    setTypingVisual(true);

    if (mode === "prompt") handlePromptChar(actualCh);
    else handleStreamChar(actualCh);
  }

  function handleEnter() {
    if (finished) {
      resetTest({ shuffle: true });
      return;
    }
    if (tabArmed) {
      clearTabArm();
      resetTest({ shuffle: true });
      return;
    }
    if (!started) startTimer();
    setTypingVisual(true);

    if (mode === "prompt") handlePromptEnter();
    else handleStreamEnter();
  }

  function handleTab() {
    if (finished) return;
    if (mode === "prompt") {
      // Only toggle answer visibility; never arm Tab+Enter reset in prompt mode
      togglePromptHint();
      return;
    }
    // Stream mode: if cursor is on leading indent spaces, complete indent run
    if (chars[cursor] && chars[cursor].isLeadingIndent) {
      if (!started) startTimer();
      setTypingVisual(true);
      cursor = applyAutoIndentFrom(cursor);
      syncStreamCursor();
      updateLiveHud();
      return;
    }
    armTab();
  }

  function handleBackspace(ctrlWord) {
    if (finished) return;
    clearTabArm();
    if (mode === "prompt") handlePromptBackspace(ctrlWord);
    else handleStreamBackspace(ctrlWord);
  }

  // ---------- Finish & Minimal Results ----------
  function finishTest() {
    stopTimer();
    clearTabArm();
    started = false;
    finished = true;
    setTypingVisual(false);
    timerDisplay.textContent = "00:00";
    setTimerRail(0);

    const totalCorrectChars = stats.completedCorrectChars + currentActiveCorrectChars();
    const netWpm = Math.round((totalCorrectChars / 5) / (durationSec / 60));
    const primaryScore = mode === "prompt" ? stats.completedItems : netWpm;
    const overallAcc = stats.totalKeystrokes > 0
      ? (stats.correctKeystrokes / stats.totalKeystrokes) * 100
      : 0;
    const specialAcc = stats.totalSpecial > 0
      ? (stats.correctSpecial / stats.totalSpecial) * 100
      : null;

    if (stats.totalKeystrokes > 0) {
      const map = loadBestMap();
      const prev = map[bestKey()];
      if (typeof prev !== "number" || primaryScore > prev) {
        map[bestKey()] = primaryScore;
        saveBestMap(map);
      }
    }
    updateBestDisplay();

    if (stats.timeline.length < durationSec) {
      stats.timeline.push({
        sec: durationSec,
        wpm: netWpm,
        errors: stats.errorsThisSecond
      });
      stats.errorsThisSecond = 0;
    }

    const modeLabel = mode === "prompt" ? "Hafıza" : "Hız testi";
    resultsSubtitle.textContent = mode === "prompt"
      ? `Süre doldu · ${modeLabel} · ${CATEGORY_LABELS[category]} · ${durationSec}s · en uzun seri: ${stats.maxStreak}`
      : `Süre doldu · ${modeLabel} · ${CATEGORY_LABELS[category]} · ${durationSec}s · ${stats.completedItems} blok`;
    resNetWpm.textContent = String(primaryScore);
    resPrimaryLabel.textContent = mode === "prompt" ? "çözülen" : "wpm";
    resOverallAcc.textContent = stats.totalKeystrokes > 0 ? `%${Math.round(overallAcc)}` : "—";
    resSpecialAcc.textContent = specialAcc !== null ? `%${Math.round(specialAcc)}` : "—";

    renderSparkline();
    renderErrorKeys();

    editorView.hidden = true;
    resultsView.hidden = false;
    document.body.dataset.view = "results";
    updateShortcutHint();
    newTestBtn.focus();
  }

  function renderSparkline() {
    sparklineWrap.textContent = "";
    const pts = stats.timeline;
    if (!pts || pts.length < 2) {
      const p = document.createElement("p");
      p.className = "sparkline-empty";
      p.textContent = "grafik için yeterli veri yok";
      sparklineWrap.appendChild(p);
      return;
    }

    const width = 872;
    const height = 112;
    const padX = 28;
    const padY = 16;
    const plotW = width - padX * 2;
    const plotH = height - padY * 2;
    const maxWpm = Math.max(20, ...pts.map((pt) => pt.wpm));

    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Saniye bazlı WPM grafiği");

    // Minimal baseline and midpoint line
    [0, 0.5, 1].forEach((r) => {
      const y = padY + plotH * (1 - r);
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", String(padX));
      line.setAttribute("x2", String(width - padX));
      line.setAttribute("y1", y.toFixed(1));
      line.setAttribute("y2", y.toFixed(1));
      line.setAttribute("stroke", r === 0 ? "#2e2c28" : "#1d1c1a");
      line.setAttribute("stroke-width", "1");
      svg.appendChild(line);

      const label = document.createElementNS(ns, "text");
      label.setAttribute("x", "0");
      label.setAttribute("y", (y + 4).toFixed(1));
      label.setAttribute("fill", "#918c82");
      label.setAttribute("font-size", "13");
      label.textContent = String(Math.round(maxWpm * r));
      svg.appendChild(label);
    });

    const stepX = plotW / (pts.length - 1);
    const coords = pts.map((pt, i) => ({
      x: padX + i * stepX,
      y: padY + plotH * (1 - pt.wpm / maxWpm),
      errors: pt.errors,
      sec: pt.sec,
      wpm: pt.wpm
    }));

    const d = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#e5a84b");
    path.setAttribute("stroke-width", "1.75");
    svg.appendChild(path);

    coords.forEach((c) => {
      if (c.errors > 0) {
        const dot = document.createElementNS(ns, "circle");
        dot.setAttribute("cx", c.x.toFixed(1));
        dot.setAttribute("cy", c.y.toFixed(1));
        dot.setAttribute("r", "3");
        dot.setAttribute("fill", "#e05a47");
        const title = document.createElementNS(ns, "title");
        title.textContent = `${c.sec}s: ${c.wpm} wpm, ${c.errors} hata`;
        dot.appendChild(title);
        svg.appendChild(dot);
      }
    });

    sparklineWrap.appendChild(svg);
  }

  function renderErrorKeys() {
    errorKeysList.textContent = "";
    const top = Object.entries(stats.keyStats)
      .filter(([, v]) => v.errors > 0)
      .sort((a, b) => b[1].errors - a[1].errors)
      .slice(0, 5);

    if (top.length === 0) {
      errorKeysList.textContent = stats.totalKeystrokes > 0
        ? "yok — hatasız tamamlandı"
        : "veri yok";
      return;
    }

    top.forEach(([ch, v]) => {
      const item = document.createElement("span");
      item.className = "err-item";

      const key = document.createElement("span");
      key.className = "err-key";
      key.textContent = formatKeyLabel(ch);

      const meta = document.createElement("span");
      meta.className = "err-meta";
      meta.textContent = ` (${v.errors})`;

      item.appendChild(key);
      item.appendChild(meta);
      errorKeysList.appendChild(item);
    });
  }

  // ---------- Reset & Controls ----------
  function resetTest(options = {}) {
    const shouldShuffle = options.shuffle !== false;
    const reuseQueue = options.reuseQueue === true && lastSessionQueue.length > 0;

    stopTimer();
    clearTabArm();
    started = false;
    finished = false;
    historyItems = [];
    stats = createEmptyStats();
    hiddenInput.value = "";
    setTypingVisual(false);

    if (reuseQueue) {
      queue = lastSessionQueue.slice();
    } else if (shouldShuffle || queue.length === 0) {
      queue = shuffle(getPool());
    }
    lastSessionQueue = queue.slice();
    queueIndex = 0;

    document.body.dataset.mode = mode;
    document.body.dataset.view = "editor";
    editorView.hidden = false;
    resultsView.hidden = true;

    updateBestDisplay();
    updateLiveHud();
    updateShortcutHint();
    updateTopicHeader(options.animateTransition !== false);

    if (queue.length > 0) {
      if (mode === "prompt") loadPromptTask(queue[0]);
      else loadStreamItem(queue[0]);
      applyStreamCascade(options.animateTransition !== false);
    }
    focusInput();
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextMode = btn.dataset.mode;
      if (!ALLOWED_MODES.has(nextMode)) return;
      mode = nextMode;
      modeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      resetTest({ shuffle: true });
    });
  });

  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextCategory = btn.dataset.category;
      if (!ALLOWED_CATEGORIES.has(nextCategory)) return;
      category = nextCategory;
      categoryBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      resetTest({ shuffle: true });
    });
  });

  durationBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextDuration = Number(btn.dataset.duration);
      if (!ALLOWED_DURATIONS.has(nextDuration)) return;
      durationSec = nextDuration;
      durationBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      resetTest({ shuffle: false, animateTransition: false });
    });
  });

  resetBtn.addEventListener("click", () => resetTest({ shuffle: true }));
  newTestBtn.addEventListener("click", () => resetTest({ shuffle: true }));
  repeatSetBtn.addEventListener("click", () => resetTest({ reuseQueue: true }));

  clearBestBtn.addEventListener("click", () => {
    const map = loadBestMap();
    delete map[bestKey()];
    saveBestMap(map);
    updateBestDisplay();
  });

  terminalStage.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    focusInput();
  });

  hiddenInput.addEventListener("focus", () => {
    terminalStage.classList.remove("is-unfocused");
  });

  hiddenInput.addEventListener("blur", () => {
    if (!finished) {
      terminalStage.classList.add("is-unfocused");
    }
  });

  ["paste", "drop"].forEach((ev) => {
    hiddenInput.addEventListener(ev, (e) => e.preventDefault());
    terminalStage.addEventListener(ev, (e) => e.preventDefault());
  });

  hiddenInput.addEventListener("beforeinput", (e) => {
    if (
      e.inputType === "insertFromPaste" ||
      e.inputType === "insertFromDrop" ||
      e.inputType === "insertFromPasteAsQuotation"
    ) {
      e.preventDefault();
    }
  });

  hiddenInput.addEventListener("compositionstart", () => {
    isComposing = true;
  });

  function ingestText(text) {
    if (typeof text !== "string" || text.length === 0 || text.length > MAX_INPUT_BURST) return;
    for (const ch of text) {
      const code = ch.charCodeAt(0);
      if (code < 32 && ch !== "\n") continue;
      processChar(ch);
    }
  }

  hiddenInput.addEventListener("compositionend", (e) => {
    isComposing = false;
    const text = e.data || hiddenInput.value;
    hiddenInput.value = "";
    ingestText(text);
  });

  hiddenInput.addEventListener("input", (e) => {
    if (isComposing || e.isComposing) return;
    const val = hiddenInput.value;
    if (!val) return;
    hiddenInput.value = "";
    ingestText(val);
  });

  document.addEventListener("keydown", (e) => {
    const target = e.target;
    const isBtn = target && target.tagName === "BUTTON";

    if (e.key === "Escape") {
      e.preventDefault();
      resetTest({ shuffle: true });
      return;
    }

    if (e.altKey && !e.ctrlKey && !e.getModifierState("AltGraph") && e.key.toLowerCase() === "r") {
      e.preventDefault();
      resetTest({ shuffle: true });
      return;
    }

    if (finished) {
      if (e.key === "Enter" && !isBtn) {
        e.preventDefault();
        resetTest({ shuffle: true });
      }
      return;
    }

    if (isBtn && (e.key === "Enter" || e.key === " " || e.key === "Tab")) {
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      focusInput();
      handleTab();
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      focusInput();
      handleEnter();
      return;
    }

    if (e.key === "Backspace") {
      e.preventDefault();
      focusInput();
      handleBackspace(e.ctrlKey && !e.altKey);
      return;
    }

    if (document.activeElement !== hiddenInput && !isBtn && !e.metaKey) {
      const isAltGr = e.ctrlKey && e.altKey;
      if (!e.ctrlKey || isAltGr) {
        focusInput();
      }
    }
  });

  document.addEventListener("mousemove", (e) => {
    if (lastMouseX === null || lastMouseY === null) {
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      return;
    }
    const dist = Math.hypot(e.clientX - lastMouseX, e.clientY - lastMouseY);
    if (dist > 6 && document.body.dataset.typing === "true") {
      setTypingVisual(false);
    }
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });

  resetTest({ shuffle: true });
})();
