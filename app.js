const STORAGE_KEY = "darts_checkout_trainer_v1";

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function saveState(stateObj) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateObj));
  } catch (e) {
    // Ignore storage quota / private-mode errors
  }
}

// Dynamically build question pool for any chosen target double (D1–D20 or Bull)
function buildPoolForTarget(targetVal) {
  const pool = new Array();

  // Direct 1-Dart Double Finishes (including target itself + popular outs like 32, 36, 40, 50)
  const directOuts = new Array(targetVal, 32, 36, 40, 50);
  const seenScores = new Set();
  directOuts.forEach(s => {
    if (s >= 2 && s <= 50 && !seenScores.has(s)) {
      seenScores.add(s);
      pool.push({
        score: s,
        tier: "1dart",
        label: "Direct Finish / Setup",
        maxDarts: 2
      });
    }
  });

  // 1-Dart Setups: targetVal + 1 up to targetVal + 20
  for (let add = 1; add <= 20; add++) {
    const s = targetVal + add;
    if (s <= 170 && !seenScores.has(s)) {
      seenScores.add(s);
      pool.push({
        score: s,
        tier: "1dart",
        label: "1-Dart Setup",
        maxDarts: 2
      });
    }
  }

  // 2-Dart Routes: targetVal + 24 up to targetVal + 60
  const twoDartOffsets = new Array(24, 29, 32, 35, 39, 40, 46, 50, 54, 57, 60);
  twoDartOffsets.forEach(add => {
    const s = targetVal + add;
    if (s <= 170 && !seenScores.has(s)) {
      seenScores.add(s);
      pool.push({
        score: s,
        tier: "2dart",
        label: "2-Dart Route",
        maxDarts: 2
      });
    }
  });

  // Ton+ Finishes: targetVal + 63 up to targetVal + 108 (capped at 170)
  const tonOffsets = new Array(63, 66, 68, 69, 72, 75, 78, 80, 96, 102, 108);
  tonOffsets.forEach(add => {
    const s = targetVal + add;
    if (s <= 170 && !seenScores.has(s)) {
      seenScores.add(s);
      pool.push({
        score: s,
        tier: "ton",
        label: "Ton+ Finish",
        maxDarts: 2
      });
    }
  });

  return pool;
}

// Populate dropdown with D1–D20 and Bull
const allDoublesSelect = document.getElementById("allDoublesSelect");
for (let d = 1; d <= 20; d++) {
  const opt = document.createElement("option");
  opt.value = d;
  opt.textContent = `Target: D${d} (${d * 2})`;
  allDoublesSelect.appendChild(opt);
}
const bullOpt = document.createElement("option");
bullOpt.value = 25;
bullOpt.textContent = "Target: Bullseye (50)";
allDoublesSelect.appendChild(bullOpt);

// Build No-Scroll 3-Column Segment Board (Singles 20-1, Doubles D20-D1, Trebles T20-T1)
const colSingles = document.getElementById("colSingles");
const colDoubles = document.getElementById("colDoubles");
const colTrebles = document.getElementById("colTrebles");

function makeSegBtn(label, val, cls) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `seg-btn ${cls}`;
  btn.textContent = label;
  btn.dataset.label = label;
  btn.dataset.val = val;
  btn.disabled = true;
  return btn;
}

for (let n = 20; n >= 1; n--) {
  colSingles.appendChild(makeSegBtn(`S${n}`, n, "seg-s"));
  colDoubles.appendChild(makeSegBtn(`D${n}`, n * 2, "seg-d"));
  colTrebles.appendChild(makeSegBtn(`T${n}`, n * 3, "seg-t"));
}
const saved = loadSavedState();

let targetDoubleNum = saved && saved.targetDoubleNum ? Number(saved.targetDoubleNum) : 16;
let currentMode = saved && saved.currentMode ? saved.currentMode : "all";
let timerSeconds = saved && typeof saved.timerSeconds === "number" ? saved.timerSeconds : 5;

let isSessionActive = false;
let currentQuestion = null;
let lastScore = null;
let chosenDarts = new Array();
let isTransitioning = false;
let timerInterval = null;
let timeRemaining = timerSeconds;

let stats = saved && saved.stats
  ? {
      hits: Number(saved.stats.hits) || 0,
      total: Number(saved.stats.total) || 0,
      streak: Number(saved.stats.streak) || 0,
      bestStreak: Number(saved.stats.bestStreak) || 0
    }
  : { hits: 0, total: 0, streak: 0, bestStreak: 0 };

let scoreStats = saved && saved.scoreStats && typeof saved.scoreStats === "object"
  ? saved.scoreStats
  : {};

const sessionToggleBtn = document.getElementById("sessionToggleBtn");
const headerTarget = document.getElementById("headerTarget");
const timerBadge = document.getElementById("timerBadge");
const scoreNumber = document.getElementById("scoreNumber");
const dartsLeftEl = document.getElementById("dartsLeft");
const routeTray = document.getElementById("routeTray");
const traySlots = document.getElementById("traySlots");
const undoBtn = document.getElementById("undoBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const actionBtn = document.getElementById("actionBtn");
const scoreHistoryContent = document.getElementById("scoreHistoryContent");

function persistAll() {
  saveState({
    targetDoubleNum,
    currentMode,
    timerSeconds,
    stats,
    scoreStats
  });
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function updateTimerDisplay() {
  timerBadge.classList.remove("timer-untimed", "timer-warn", "timer-danger");

  if (timerSeconds <= 0) {
    timerBadge.textContent = "Not Timed";
    timerBadge.classList.add("timer-untimed");
    return;
  }

  if (!isSessionActive) {
    timerBadge.textContent = `${timerSeconds.toFixed(1)}s`;
    timerBadge.classList.add("timer-untimed");
    return;
  }

  const clamped = Math.max(0, timeRemaining);
  timerBadge.textContent = `${clamped.toFixed(1)}s`;

  if (clamped <= 1.2) {
    timerBadge.classList.add("timer-danger");
  } else if (clamped <= 2.5) {
    timerBadge.classList.add("timer-warn");
  }
}

function triggerFailEffect() {
  routeTray.classList.remove("tray-error");
  void routeTray.offsetWidth;
  routeTray.classList.add("tray-error");
  setTimeout(() => routeTray.classList.remove("tray-error"), 350);
}

function handleTimeoutFail() {
  if (!isSessionActive) return;
  stopTimer();
  isTransitioning = true;
  setBoardDisabled(true);
  actionBtn.disabled = true;

  stats.total += 1;
  stats.streak = 0;
  recordScoreAttempt(currentQuestion.score, false);
  updateStatsUI();
  persistAll();

  chosenDarts = new Array();
  renderTray();
  triggerFailEffect();

  setTimeout(() => {
    if (isSessionActive) {
      loadQuestion();
    }
  }, 360);
}

function startQuestionTimer() {
  stopTimer();
  timeRemaining = timerSeconds;
  updateTimerDisplay();

  if (!isSessionActive || timerSeconds <= 0) return;

  const endTime = performance.now() + timerSeconds * 1000;
  timerInterval = setInterval(() => {
    if (!isSessionActive || isTransitioning) return;
    const left = (endTime - performance.now()) / 1000;
    if (left <= 0) {
      timeRemaining = 0;
      updateTimerDisplay();
      handleTimeoutFail();
    } else {
      timeRemaining = left;
      updateTimerDisplay();
    }
  }, 100);
}

function recordScoreAttempt(score, isHit) {
  const key = String(score);
  if (!scoreStats[key]) {
    scoreStats[key] = { hits: 0, attempts: 0 };
  }
  scoreStats[key].attempts += 1;
  if (isHit) {
    scoreStats[key].hits += 1;
  }
}

function renderScoreHistory() {
  const entries = Object.keys(scoreStats)
    .map(scoreKey => {
      const item = scoreStats[scoreKey];
      const attempts = Number(item.attempts) || 0;
      const hits = Number(item.hits) || 0;
      const misses = attempts - hits;
      const acc = attempts > 0 ? Math.round((hits / attempts) * 100) : 0;
      return { score: Number(scoreKey), hits, attempts, misses, acc };
    })
    .filter(entry => entry.attempts >= 2);

  if (entries.length === 0) {
    scoreHistoryContent.innerHTML = `<div class="history-empty">Attempt any starting score at least twice to rank your best &amp; worst numbers.</div>`;
    return;
  }

  const bestList = entries
    .slice()
    .sort((a, b) => (b.acc - a.acc) || (b.hits - a.hits) || (a.score - b.score))
    .slice(0, 5);

  const worstList = entries
    .slice()
    .sort((a, b) => (a.acc - b.acc) || (b.misses - a.misses) || (b.score - a.score))
    .slice(0, 5);

  const renderRows = list => list
    .map(r => `<div class="history-row"><span class="history-score">${r.score}</span><span class="history-meta">${r.acc}% (${r.hits}/${r.attempts})</span></div>`)
    .join("");

  scoreHistoryContent.innerHTML = `
    <div class="history-col">
      <div class="history-title best">Best Starting Scores</div>
      ${renderRows(bestList)}
    </div>
    <div class="history-col">
      <div class="history-title worst">Worst Starting Scores</div>
      ${renderRows(worstList)}
    </div>
  `;
}

function getTargetInfo() {
  if (targetDoubleNum === 25) {
    return { label: "Bull", value: 50, full: "Bull (50)" };
  }
  return {
    label: `D${targetDoubleNum}`,
    value: targetDoubleNum * 2,
    full: `D${targetDoubleNum} (${targetDoubleNum * 2})`
  };
}

function isDoubleOrBull(dartObj) {
  if (!dartObj) return false;
  return dartObj.label.startsWith("D") || dartObj.label.startsWith("Bull");
}

function isSuccessfulRoute() {
  if (!currentQuestion || chosenDarts.length === 0) return false;
  const t = getTargetInfo();
  const cleared = chosenDarts.reduce((sum, d) => sum + d.value, 0);
  const remaining = currentQuestion.score - cleared;
  const lastDart = chosenDarts[chosenDarts.length - 1];

  const leftTargetDouble = remaining === t.value;
  const checkedOutDirectly = remaining === 0 && isDoubleOrBull(lastDart);

  return leftTargetDouble || checkedOutDirectly;
}
function updateCheatSheet() {
  const t = getTargetInfo();
  document.getElementById("cheatSummary").textContent = `Quick Maths Cheat Sheet (How to Find ${t.full})`;

  const samples = new Array(3, 7, 9, 11, 13, 15, 16, 17, 19)
    .map(add => `<div class="cheat-pill">${t.value + add} → S${add}</div>`)
    .join("");

  document.getElementById("cheatContent").innerHTML = `
    <div>
      <strong>1. Direct Double Finish (2–40 &amp; 50):</strong><br />
      If you're already on a double (like <strong>40 → D20</strong>) or leave one after dart 1 (like <strong>60 → S20, D20</strong>), tapping the finishing double checks out immediately.
    </div>
    <div>
      <strong>2. Scores ${t.value + 1} to ${t.value + 20} (Subtract ${t.value}):</strong><br />
      Subtract <strong>${t.value}</strong> from your score to find your single setup bed.
      <div class="cheat-grid">${samples}</div>
    </div>
    <div>
      <strong>3. Scores ${t.value + 21} to ${t.value + 60} (2-Dart Zone):</strong><br />
      Take out a big single or treble first so you land inside the 1-dart setup window (${t.value + 1}–${t.value + 20}), or hit one treble/Bull straight onto <strong>${t.value}</strong>.
    </div>
    <div>
      <strong>4. Ton+ Finishes (${t.value + 61}+):</strong><br />
      Hit <strong>T20 (60)</strong> or <strong>T19 (57)</strong> first, then subtract <strong>${t.value}</strong> from what remains.
    </div>
  `;
}

function getPool() {
  const t = getTargetInfo();
  const fullPool = buildPoolForTarget(t.value);
  if (currentMode === "all") return fullPool;
  return fullPool.filter(q => q.tier === currentMode);
}

function updateStatsUI() {
  document.getElementById("statScore").textContent = stats.hits;
  document.getElementById("statTotal").textContent = stats.total;
  const acc = stats.total === 0 ? 0 : Math.round((stats.hits / stats.total) * 100);
  document.getElementById("statAcc").textContent = acc + "%";
  document.getElementById("statStreak").textContent = stats.streak;
  document.getElementById("statBest").textContent = stats.bestStreak;
  renderScoreHistory();
}

function setBoardDisabled(disabled) {
  document.querySelectorAll(".seg-btn").forEach(btn => {
    btn.disabled = disabled;
  });
}

function renderIdleState() {
  const t = getTargetInfo();
  stopTimer();
  isSessionActive = false;
  isTransitioning = false;
  currentQuestion = null;
  chosenDarts = new Array();

  sessionToggleBtn.textContent = "▶ Start Session";
  sessionToggleBtn.classList.remove("end-mode");
  sessionToggleBtn.classList.add("start-mode");

  headerTarget.textContent = t.full;
  scoreNumber.textContent = "--";
  dartsLeftEl.textContent = "2";
  updateTimerDisplay();

  setBoardDisabled(true);
  undoBtn.disabled = true;
  clearAllBtn.disabled = true;
  actionBtn.disabled = true;
  actionBtn.textContent = `Check Route → Leave ${t.value} or Checkout`;
  traySlots.innerHTML = `<span class="tray-placeholder">Press Start Session to begin</span>`;
}

function startSession() {
  isSessionActive = true;
  lastScore = null;
  sessionToggleBtn.textContent = "■ End Session";
  sessionToggleBtn.classList.remove("start-mode");
  sessionToggleBtn.classList.add("end-mode");
  loadQuestion();
}

function renderTray() {
  if (!isSessionActive || !currentQuestion) {
    renderIdleState();
    return;
  }

  const t = getTargetInfo();
  const dartsRemaining = currentQuestion.maxDarts - chosenDarts.length;

  dartsLeftEl.textContent = dartsRemaining;
  setBoardDisabled(isTransitioning || dartsRemaining === 0);

  undoBtn.disabled = isTransitioning || chosenDarts.length === 0;
  clearAllBtn.disabled = isTransitioning || chosenDarts.length === 0;
  actionBtn.textContent = `Check Route → Leave ${t.value} or Checkout`;
  actionBtn.disabled = isTransitioning || chosenDarts.length === 0;

  if (chosenDarts.length === 0) {
    traySlots.innerHTML = `<span class="tray-placeholder">Tap any segment below to build your setup or checkout</span>`;
    return;
  }

  const cleared = chosenDarts.reduce((sum, d) => sum + d.value, 0);
  const remaining = currentQuestion.score - cleared;
  const lastDart = chosenDarts[chosenDarts.length - 1];
  const checkedOutDirectly = remaining === 0 && isDoubleOrBull(lastDart);

  const endChip = checkedOutDirectly
    ? `<div class="dart-chip finish-chip">✓ Game Shot!</div>`
    : `<div class="dart-chip finish-chip">→ ${t.label}</div>`;

  traySlots.innerHTML = chosenDarts
    .map(d => `<div class="dart-chip">${d.label}</div>`)
    .join("") + endChip;
}

function addDart(label, value) {
  if (!isSessionActive || isTransitioning || chosenDarts.length >= currentQuestion.maxDarts) return;

  chosenDarts.push({ label, value: Number(value) });
  renderTray();

  if (isSuccessfulRoute() || chosenDarts.length >= currentQuestion.maxDarts) {
    isTransitioning = true;
    stopTimer();
    setBoardDisabled(true);
    actionBtn.disabled = true;
    setTimeout(() => {
      isTransitioning = false;
      if (isSessionActive) {
        checkRoute();
      }
    }, 180);
  }
}

function removeLastDart() {
  if (!isSessionActive || isTransitioning || chosenDarts.length === 0) return;
  chosenDarts.pop();
  renderTray();
}

function clearAllDarts() {
  if (!isSessionActive || isTransitioning || chosenDarts.length === 0) return;
  chosenDarts = new Array();
  renderTray();
}

function checkRoute() {
  if (!isSessionActive || chosenDarts.length === 0) return;

  const hit = isSuccessfulRoute();
  stats.total += 1;
  recordScoreAttempt(currentQuestion.score, hit);

  if (hit) {
    stopTimer();
    stats.hits += 1;
    stats.streak += 1;
    if (stats.streak > stats.bestStreak) {
      stats.bestStreak = stats.streak;
    }
    updateStatsUI();
    persistAll();
    loadQuestion();
  } else {
    stats.streak = 0;
    updateStatsUI();
    persistAll();
    chosenDarts = new Array();
    renderTray();
    triggerFailEffect();
  }
}

function loadQuestion() {
  if (!isSessionActive) {
    renderIdleState();
    return;
  }

  const t = getTargetInfo();
  isTransitioning = false;
  chosenDarts = new Array();
  headerTarget.textContent = t.full;

  const pool = getPool();
  let candidate;
  do {
    candidate = pool[Math.floor(Math.random() * pool.length)];
  } while (pool.length > 1 && candidate.score === lastScore);

  currentQuestion = candidate;
  lastScore = candidate.score;

  scoreNumber.textContent = candidate.score;

  renderTray();
  startQuestionTimer();
}

function syncSettingsUI() {
  document.querySelectorAll(".dbl-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.dbl) === targetDoubleNum);
  });
  allDoublesSelect.value = String(targetDoubleNum);

  document.querySelectorAll(".timer-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.sec) === timerSeconds);
  });

  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === currentMode);
  });
}

function setTargetDouble(dblNum) {
  targetDoubleNum = Number(dblNum);
  lastScore = null;

  syncSettingsUI();
  persistAll();
  updateCheatSheet();
  if (isSessionActive) {
    loadQuestion();
  } else {
    renderIdleState();
  }
}

// Event Listeners
sessionToggleBtn.addEventListener("click", () => {
  if (isSessionActive) {
    renderIdleState();
  } else {
    startSession();
  }
});

actionBtn.addEventListener("click", checkRoute);

document.getElementById("quickDoubles").addEventListener("click", (e) => {
  const btn = e.target.closest(".dbl-btn");
  if (!btn) return;
  setTargetDouble(btn.dataset.dbl);
});

allDoublesSelect.addEventListener("change", (e) => {
  setTargetDouble(e.target.value);
});

document.getElementById("timerSelector").addEventListener("click", (e) => {
  const btn = e.target.closest(".timer-btn");
  if (!btn) return;
  timerSeconds = Number(btn.dataset.sec);
  syncSettingsUI();
  persistAll();
  if (isSessionActive) {
    startQuestionTimer();
  } else {
    updateTimerDisplay();
  }
});

document.querySelector(".card").addEventListener("click", (e) => {
  const segBtn = e.target.closest(".seg-btn");
  if (segBtn && !segBtn.disabled) {
    addDart(segBtn.dataset.label, segBtn.dataset.val);
  }
});

undoBtn.addEventListener("click", removeLastDart);
clearAllBtn.addEventListener("click", clearAllDarts);

document.getElementById("modeSelector").addEventListener("click", (e) => {
  const btn = e.target.closest(".mode-btn");
  if (!btn) return;
  currentMode = btn.dataset.mode;
  syncSettingsUI();
  persistAll();
  if (isSessionActive) {
    loadQuestion();
  }
});

document.getElementById("resetStatsBtn").addEventListener("click", () => {
  stats = { hits: 0, total: 0, streak: 0, bestStreak: 0 };
  scoreStats = {};
  updateStatsUI();
  persistAll();
});

// Initialize from saved state in idle mode
syncSettingsUI();
updateStatsUI();
updateCheatSheet();
renderIdleState();
