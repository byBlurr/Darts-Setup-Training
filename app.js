// All valid single-dart segments
const ALL_DART_OPTIONS = new Array(
  { label: "Bull", val: 50 },
  { label: "OB", val: 25 }
);
for (let n = 20; n >= 1; n--) {
  ALL_DART_OPTIONS.push({ label: `T${n}`, val: n * 3 });
  ALL_DART_OPTIONS.push({ label: `D${n}`, val: n * 2 });
  ALL_DART_OPTIONS.push({ label: `S${n}`, val: n });
}

// Find a clean, realistic setup example for any (score -> targetValue)
function findCleanRoute(score, targetVal) {
  const needed = score - targetVal;
  if (needed <= 0) return null;

  const ordered = ALL_DART_OPTIONS.filter(d => d.label.startsWith("S"))
    .concat(ALL_DART_OPTIONS.filter(d => d.label.startsWith("T") || d.label === "Bull"))
    .concat(ALL_DART_OPTIONS.filter(d => d.label.startsWith("D") || d.label === "OB"));

  for (const d1 of ordered) {
    if (d1.val === needed) return d1.label;
  }

  const openers = new Array(
    { label: "T20", val: 60 },
    { label: "T19", val: 57 },
    { label: "T18", val: 54 },
    { label: "T17", val: 51 },
    { label: "T16", val: 48 },
    { label: "T15", val: 45 },
    { label: "T14", val: 42 },
    { label: "S20", val: 20 },
    { label: "S19", val: 19 },
    { label: "S18", val: 18 },
    { label: "S16", val: 16 }
  ).concat(ordered);

  for (const d1 of openers) {
    const rem = needed - d1.val;
    if (rem <= 0) continue;
    for (const d2 of ordered) {
      if (d2.val === rem) return `${d1.label} → ${d2.label}`;
    }
  }
  return null;
}

// Dynamically build question pool for any chosen target double (D1–D20 or Bull)
function buildPoolForTarget(targetVal) {
  const pool = new Array();

  // 1-Dart Setups: targetVal + 1 up to targetVal + 20
  for (let add = 1; add <= 20; add++) {
    const s = targetVal + add;
    if (s <= 170) {
      pool.push({
        score: s,
        tier: "1dart",
        label: "1-Dart Setup",
        maxDarts: 2,
        example: `S${add} (${s} − ${targetVal} = ${add})`
      });
    }
  }

  // 2-Dart Routes: targetVal + 24 up to targetVal + 60
  const twoDartOffsets = new Array(24, 29, 32, 35, 39, 40, 46, 50, 54, 57, 60);
  twoDartOffsets.forEach(add => {
    const s = targetVal + add;
    const route = findCleanRoute(s, targetVal);
    if (s <= 170 && route) {
      pool.push({
        score: s,
        tier: "2dart",
        label: "2-Dart Route",
        maxDarts: 2,
        example: route
      });
    }
  });

  // Ton+ Finishes: targetVal + 63 up to targetVal + 108 (capped at 170)
  const tonOffsets = new Array(63, 66, 68, 69, 72, 75, 78, 80, 96, 102, 108);
  tonOffsets.forEach(add => {
    const s = targetVal + add;
    const route = findCleanRoute(s, targetVal);
    if (s <= 170 && route) {
      pool.push({
        score: s,
        tier: "ton",
        label: "Ton+ Finish",
        maxDarts: 2,
        example: route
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
  if (d === 16) opt.selected = true;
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
  return btn;
}

for (let n = 20; n >= 1; n--) {
  colSingles.appendChild(makeSegBtn(`S${n}`, n, "seg-s"));
  colDoubles.appendChild(makeSegBtn(`D${n}`, n * 2, "seg-d"));
  colTrebles.appendChild(makeSegBtn(`T${n}`, n * 3, "seg-t"));
}
let targetDoubleNum = 16; // 1..20 or 25 (Bull)
let currentMode = "all";
let currentQuestion = null;
let lastScore = null;
let chosenDarts = new Array();
let answered = false;
let stats = { hits: 0, total: 0, streak: 0 };

const headerTarget = document.getElementById("headerTarget");
const tierBadge = document.getElementById("tierBadge");
const scoreNumber = document.getElementById("scoreNumber");
const dartsLeftEl = document.getElementById("dartsLeft");
const remainingScoreEl = document.getElementById("remainingScore");
const dartsHint = document.getElementById("dartsHint");
const hintBox = document.getElementById("hintBox");
const toggleHintBtn = document.getElementById("toggleHintBtn");
const traySlots = document.getElementById("traySlots");
const feedbackBox = document.getElementById("feedbackBox");
const actionBtn = document.getElementById("actionBtn");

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

function updateCheatSheet() {
  const t = getTargetInfo();
  document.getElementById("cheatSummary").textContent = `Quick Maths Cheat Sheet (How to Find ${t.full})`;

  const samples = new Array(3, 7, 9, 11, 13, 15, 16, 17, 19)
    .map(add => `<div class="cheat-pill">${t.value + add} → S${add}</div>`)
    .join("");

  document.getElementById("cheatContent").innerHTML = `
    <div>
      <strong>1. Scores ${t.value + 1} to ${t.value + 20} (Subtract ${t.value}):</strong><br />
      Subtract <strong>${t.value}</strong> from your score to find your single setup bed.
      <div class="cheat-grid">${samples}</div>
    </div>
    <div>
      <strong>2. Scores ${t.value + 21} to ${t.value + 60} (2-Dart Zone):</strong><br />
      Take out a big single or treble first so you land inside the 1-dart setup window (${t.value + 1}–${t.value + 20}), or hit one treble/Bull straight onto <strong>${t.value}</strong>.
    </div>
    <div>
      <strong>3. Ton+ Finishes (${t.value + 61}+):</strong><br />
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
}

function setBoardDisabled(disabled) {
  document.querySelectorAll(".seg-btn").forEach(btn => {
    btn.disabled = disabled;
  });
}

function syncActionButton() {
  const t = getTargetInfo();
  if (answered) {
    actionBtn.textContent = "Next Score →";
    actionBtn.className = "action-btn next-mode";
    actionBtn.disabled = false;
  } else {
    actionBtn.textContent = `Check Route → Leave ${t.value}`;
    actionBtn.className = "action-btn check-mode";
    actionBtn.disabled = chosenDarts.length === 0;
  }
}

function renderTray() {
  const t = getTargetInfo();
  const cleared = chosenDarts.reduce((sum, d) => sum + d.value, 0);
  const rem = currentQuestion.score - cleared;
  const dartsRemaining = currentQuestion.maxDarts - chosenDarts.length;

  dartsLeftEl.textContent = dartsRemaining;
  remainingScoreEl.textContent = rem;
  remainingScoreEl.className = rem === t.value ? "rem-target" : rem < t.value ? "rem-bust" : "rem-neutral";

  setBoardDisabled(answered || dartsRemaining === 0);
  syncActionButton();

  if (chosenDarts.length === 0) {
    traySlots.innerHTML = `<span class="tray-placeholder">Tap any segment below to build your setup</span>`;
    return;
  }

  traySlots.innerHTML = chosenDarts
    .map(d => `<div class="dart-chip">${d.label} <span>(-${d.value})</span></div>`)
    .join("") + `<div class="dart-chip finish-chip">→ ${t.label}</div>`;
}

function addDart(label, value) {
  if (answered || chosenDarts.length >= currentQuestion.maxDarts) return;
  chosenDarts.push({ label, value: Number(value) });
  renderTray();
}

function removeLastDart() {
  if (answered || chosenDarts.length === 0) return;
  chosenDarts.pop();
  renderTray();
}

function clearAllDarts() {
  if (answered || chosenDarts.length === 0) return;
  chosenDarts = new Array();
  renderTray();
}

function checkRoute() {
  if (answered || chosenDarts.length === 0) return;

  const t = getTargetInfo();
  answered = true;
  stats.total += 1;

  const cleared = chosenDarts.reduce((sum, d) => sum + d.value, 0);
  const remaining = currentQuestion.score - cleared;
  const routeText = chosenDarts.map(d => d.label).join(" → ");

  if (remaining === t.value) {
    stats.hits += 1;
    stats.streak += 1;
    feedbackBox.className = "feedback ok visible";
    feedbackBox.innerHTML = `<strong>Spot on! (${routeText})</strong> ${currentQuestion.score} − ${cleared} = <strong>${t.full}</strong>.`;
  } else {
    stats.streak = 0;
    const reason = remaining < 2
      ? `That leaves ${remaining} (bust / no double left).`
      : `That leaves ${remaining} instead of ${t.value}.`;
    feedbackBox.className = "feedback bad visible";
    feedbackBox.innerHTML = `<strong>Not quite (${routeText} = ${cleared} pts).</strong> ${reason}<br>One clean route: <strong>${currentQuestion.example}</strong>`;
  }

  updateStatsUI();
  setBoardDisabled(true);
  syncActionButton();
}

function loadQuestion() {
  const t = getTargetInfo();
  answered = false;
  chosenDarts = new Array();
  feedbackBox.className = "feedback";
  feedbackBox.innerHTML = "";
  hintBox.classList.remove("visible");
  toggleHintBtn.textContent = "Show Suggested Route";

  headerTarget.textContent = t.full;

  const pool = getPool();
  let candidate;
  do {
    candidate = pool[Math.floor(Math.random() * pool.length)];
  } while (pool.length > 1 && candidate.score === lastScore);

  currentQuestion = candidate;
  lastScore = candidate.score;

  tierBadge.textContent = candidate.label;
  scoreNumber.textContent = candidate.score;
  dartsHint.textContent = `Up to ${candidate.maxDarts} setup dart(s) before ${t.label}`;
  hintBox.textContent = `${candidate.score} − ${t.value} = ${candidate.score - t.value} points to clear. Example: ${candidate.example}`;

  renderTray();
}

function setTargetDouble(dblNum) {
  targetDoubleNum = Number(dblNum);
  lastScore = null;

  document.querySelectorAll(".dbl-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.dbl) === targetDoubleNum);
  });
  allDoublesSelect.value = String(targetDoubleNum);

  updateCheatSheet();
  loadQuestion();
}

// Event Listeners
actionBtn.addEventListener("click", () => {
  if (answered) {
    loadQuestion();
  } else {
    checkRoute();
  }
});

document.getElementById("quickDoubles").addEventListener("click", (e) => {
  const btn = e.target.closest(".dbl-btn");
  if (!btn) return;
  setTargetDouble(btn.dataset.dbl);
});

allDoublesSelect.addEventListener("change", (e) => {
  setTargetDouble(e.target.value);
});

document.querySelector(".card").addEventListener("click", (e) => {
  const segBtn = e.target.closest(".seg-btn");
  if (segBtn && !segBtn.disabled) {
    addDart(segBtn.dataset.label, segBtn.dataset.val);
  }
});

document.getElementById("undoBtn").addEventListener("click", removeLastDart);
document.getElementById("clearAllBtn").addEventListener("click", clearAllDarts);

toggleHintBtn.addEventListener("click", () => {
  const open = hintBox.classList.toggle("visible");
  toggleHintBtn.textContent = open ? "Hide Suggested Route" : "Show Suggested Route";
});

document.getElementById("modeSelector").addEventListener("click", (e) => {
  const btn = e.target.closest(".mode-btn");
  if (!btn) return;
  document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentMode = btn.dataset.mode;
  loadQuestion();
});

updateCheatSheet();
loadQuestion();
