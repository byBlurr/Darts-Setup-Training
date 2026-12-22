const SCORES = [
    // 1-Dart Setups (33-52)
    { score: 33, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S1 (33 − 32 = 1)" },
    { score: 34, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S2 (34 − 32 = 2)" },
    { score: 35, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S3 (35 − 32 = 3)" },
    { score: 36, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S4 (36 − 32 = 4)" },
    { score: 37, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S5 (37 − 32 = 5)" },
    { score: 38, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S6 (38 − 32 = 6)" },
    { score: 39, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S7 (39 − 32 = 7)" },
    { score: 41, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S9 (41 − 32 = 9)" },
    { score: 42, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S10 (42 − 32 = 10)" },
    { score: 43, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S11 (43 − 32 = 11)" },
    { score: 44, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S12 (44 − 32 = 12)" },
    { score: 45, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S13 (45 − 32 = 13)" },
    { score: 46, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S14 (46 − 32 = 14)" },
    { score: 47, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S15 (47 − 32 = 15)" },
    { score: 48, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S16 (48 − 32 = 16)" },
    { score: 49, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S17 (49 − 32 = 17)" },
    { score: 50, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S18 (50 − 32 = 18)" },
    { score: 51, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S19 (51 − 32 = 19)" },
    { score: 52, tier: "1dart", label: "1-Dart Setup", maxDarts: 2, example: "S20 (52 − 32 = 20)" },

    // 2-Dart Routes (53-92)
    { score: 56, tier: "2dart", label: "2-Dart Route", maxDarts: 2, example: "S20 → S4 or S16 → S8" },
    { score: 61, tier: "2dart", label: "2-Dart Route", maxDarts: 2, example: "S20 → S9 or T11 → D14 (S19 → S10 for D16)" },
    { score: 64, tier: "2dart", label: "2-Dart Route", maxDarts: 2, example: "S16 → S16 or S20 → S12" },
    { score: 67, tier: "2dart", label: "2-Dart Route", maxDarts: 2, example: "S20 → S15 or S19 → S16" },
    { score: 71, tier: "2dart", label: "2-Dart Route", maxDarts: 2, example: "S20 → S19 or T13 → D16 (1 dart: T13 = 39!)" },
    { score: 72, tier: "2dart", label: "2-Dart Route", maxDarts: 2, example: "S20 → S20 or T12 → S4" },
    { score: 78, tier: "2dart", label: "2-Dart Route", maxDarts: 2, example: "T14 → S4 or T10 → S16" },
    { score: 82, tier: "2dart", label: "2-Dart Route", maxDarts: 2, example: "Bull (50) or T14 → S8" },
    { score: 86, tier: "2dart", label: "2-Dart Route", maxDarts: 2, example: "T18 (54) or T14 → S12" },
    { score: 89, tier: "2dart", label: "2-Dart Route", maxDarts: 2, example: "T19 (57) or T15 → S12" },
    { score: 92, tier: "2dart", label: "2-Dart Route", maxDarts: 2, example: "T20 (60) or T16 → S12" },

    // Ton+ Finishes (93-140)
    { score: 95, tier: "ton", label: "Ton+ Finish", maxDarts: 2, example: "T20 → S3 or T19 → S6" },
    { score: 98, tier: "ton", label: "Ton+ Finish", maxDarts: 2, example: "T20 → S6 or T16 → S18" },
    { score: 100, tier: "ton", label: "Ton+ Finish", maxDarts: 2, example: "T20 → S8 or T16 → S20" },
    { score: 101, tier: "ton", label: "Ton+ Finish", maxDarts: 2, example: "T20 → S9 or T17 → S18" },
    { score: 104, tier: "ton", label: "Ton+ Finish", maxDarts: 2, example: "T20 → S12 or T18 → S18" },
    { score: 107, tier: "ton", label: "Ton+ Finish", maxDarts: 2, example: "T20 → S15 or T19 → S18" },
    { score: 110, tier: "ton", label: "Ton+ Finish", maxDarts: 2, example: "T20 → S18 or T19 → D10.5 (invalid) → T18 → D12 (or S24 invalid)" },
    { score: 112, tier: "ton", label: "Ton+ Finish", maxDarts: 2, example: "T20 → S20 or T16 → D16 (T16 = 48, 112 − 48 = 64 → no, T20 + S20 = 80!)" },
    { score: 128, tier: "ton", label: "Ton+ Finish", maxDarts: 2, example: "T18 → T14 or T20 → D18" },
    { score: 134, tier: "ton", label: "Ton+ Finish", maxDarts: 2, example: "T20 → T14 or T18 → T16" },
    { score: 140, tier: "ton", label: "Ton+ Finish", maxDarts: 2, example: "T20 → T16" }
];

function parseDartToken(raw) {
    const token = raw.trim().toUpperCase();
    if (!token) return null;

    if (token === "BULL" || token === "DB" || token === "50" || token === "D25") {
        return { label: "Bull", value: 50 };
    }
    if (token === "OB" || token === "SB" || token === "25" || token === "S25") {
        return { label: "OB (25)", value: 25 };
    }

    const match = token.match(/^([SDT]?)(\d{1,2})$/);
    if (!match) return null;

    const mult = match[1] || "S";
    const num = parseInt(match[2], 10);
    if (num < 1 || num > 20) return null;

    const factor = mult === "T" ? 3 : mult === "D" ? 2 : 1;
    return { label: `${mult}${num}`, value: num * factor };
}
let currentMode = "all";
let currentQuestion = null;
let lastScore = null;
let selectedMult = "S";
let chosenDarts = [];
let answered = false;
let stats = { hits: 0, total: 0, streak: 0 };

const tierBadge = document.getElementById("tierBadge");
const scoreNumber = document.getElementById("scoreNumber");
const dartsLeftEl = document.getElementById("dartsLeft");
const remainingScoreEl = document.getElementById("remainingScore");
const dartsHint = document.getElementById("dartsHint");
const hintBox = document.getElementById("hintBox");
const toggleHintBtn = document.getElementById("toggleHintBtn");
const traySlots = document.getElementById("traySlots");
const textRouteInput = document.getElementById("textRouteInput");
const feedbackBox = document.getElementById("feedbackBox");
const submitBtn = document.getElementById("submitBtn");
const nextBtn = document.getElementById("nextBtn");
const numGrid = document.getElementById("numGrid");

// Build 1-20 keypad buttons
for (let n = 1; n <= 20; n++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "num-btn";
    btn.dataset.num = n;
    btn.textContent = n;
    btn.addEventListener("click", () => addDart(`${selectedMult}${n}`));
    numGrid.appendChild(btn);
}

function getPool() {
    if (currentMode === "all") return SCORES;
    return SCORES.filter(q => q.tier === currentMode);
}

function updateStatsUI() {
    document.getElementById("statScore").textContent = stats.hits;
    document.getElementById("statTotal").textContent = stats.total;
    const acc = stats.total === 0 ? 0 : Math.round((stats.hits / stats.total) * 100);
    document.getElementById("statAcc").textContent = acc + "%";
    document.getElementById("statStreak").textContent = stats.streak;
}

function renderTray() {
    const cleared = chosenDarts.reduce((sum, d) => sum + d.value, 0);
    const rem = currentQuestion.score - cleared;

    dartsLeftEl.textContent = currentQuestion.maxDarts - chosenDarts.length;
    remainingScoreEl.textContent = rem;
    remainingScoreEl.className = rem === 32 ? "rem-target" : rem < 32 ? "rem-bust" : "rem-neutral";

    if (chosenDarts.length === 0) {
        traySlots.innerHTML = `<span class="tray-placeholder">Tap darts below or type (e.g. T20 S9)</span>`;
        submitBtn.disabled = true;
        return;
    }

    submitBtn.disabled = answered;
    traySlots.innerHTML = chosenDarts
        .map(d => `<div class="dart-chip">${d.label} <span>(-${d.value})</span></div>`)
        .join("") + `<div class="dart-chip finish-chip">→ D16</div>`;
}

function addDart(tokenStr) {
    if (answered || chosenDarts.length >= currentQuestion.maxDarts) return;
    const parsed = parseDartToken(tokenStr);
    if (!parsed) return;
    chosenDarts.push(parsed);
    textRouteInput.value = chosenDarts.map(d => d.label).join(" ");
    renderTray();
}

function removeLastDart() {
    if (answered || chosenDarts.length === 0) return;
    chosenDarts.pop();
    textRouteInput.value = chosenDarts.map(d => d.label).join(" ");
    renderTray();
}

function checkRoute() {
    if (answered) return;

    // Sync from text box if user typed directly
    const rawText = textRouteInput.value.trim();
    if (rawText) {
        const parts = rawText.split(/[\s,→+\-]+/).filter(Boolean);
        const parsedList = parts.map(parseDartToken);
        if (parsedList.some(p => p === null) || parsedList.length === 0 || parsedList.length > currentQuestion.maxDarts) {
            feedbackBox.className = "feedback bad visible";
            feedbackBox.innerHTML = `<strong>Invalid dart format.</strong> Use 1 or 2 valid darts like <code>S13</code>, <code>T20 S9</code>, or <code>Bull</code>.`;
            return;
        }
        chosenDarts = parsedList;
        renderTray();
    }

    if (chosenDarts.length === 0) return;

    answered = true;
    stats.total += 1;

    const cleared = chosenDarts.reduce((sum, d) => sum + d.value, 0);
    const remaining = currentQuestion.score - cleared;
    const routeText = chosenDarts.map(d => d.label).join(" → ");

    if (remaining === 32) {
        stats.hits += 1;
        stats.streak += 1;
        feedbackBox.className = "feedback ok visible";
        feedbackBox.innerHTML = `<strong>Spot on! (${routeText})</strong> ${currentQuestion.score} − ${cleared} = <strong>32 (D16)</strong>.`;
    } else {
        stats.streak = 0;
        const reason = remaining < 2
            ? `That leaves ${remaining} (bust / no double left).`
            : `That leaves ${remaining} instead of 32.`;
        feedbackBox.className = "feedback bad visible";
        feedbackBox.innerHTML = `<strong>Not quite (${routeText} = ${cleared} pts).</strong> ${reason}<br>One clean route: <strong>${currentQuestion.example}</strong>`;
    }

    updateStatsUI();
    submitBtn.disabled = true;
    nextBtn.classList.add("visible");
}

function loadQuestion() {
    answered = false;
    chosenDarts = [];
    textRouteInput.value = "";
    feedbackBox.className = "feedback";
    feedbackBox.innerHTML = "";
    nextBtn.classList.remove("visible");
    hintBox.classList.remove("visible");
    toggleHintBtn.textContent = "Show Suggested Route";

    const pool = getPool();
    let candidate;
    do {
        candidate = pool[Math.floor(Math.random() * pool.length)];
    } while (pool.length > 1 && candidate.score === lastScore);

    currentQuestion = candidate;
    lastScore = candidate.score;

    tierBadge.textContent = candidate.label;
    scoreNumber.textContent = candidate.score;
    dartsHint.textContent = `Up to ${candidate.maxDarts} setup dart(s) before D16`;
    hintBox.textContent = `${candidate.score} − 32 = ${candidate.score - 32} points to clear. Example: ${candidate.example}`;

    renderTray();
}

// Event Listeners
document.getElementById("multRow").addEventListener("click", (e) => {
    const btn = e.target.closest(".mult-btn");
    if (!btn) return;
    document.querySelectorAll(".mult-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedMult = btn.dataset.mult;
});

document.querySelectorAll(".special-row .num-btn").forEach(btn => {
    btn.addEventListener("click", () => addDart(btn.dataset.dart));
});

document.getElementById("undoBtn").addEventListener("click", removeLastDart);
submitBtn.addEventListener("click", checkRoute);
nextBtn.addEventListener("click", loadQuestion);

textRouteInput.addEventListener("input", () => {
    if (answered) return;
    const parts = textRouteInput.value.trim().split(/[\s,→+\-]+/).filter(Boolean);
    const parsed = parts.map(parseDartToken).filter(Boolean);
    if (parsed.length <= currentQuestion.maxDarts) {
        chosenDarts = parsed;
        const cleared = chosenDarts.reduce((sum, d) => sum + d.value, 0);
        const rem = currentQuestion.score - cleared;
        remainingScoreEl.textContent = rem;
        remainingScoreEl.className = rem === 32 ? "rem-target" : rem < 32 ? "rem-bust" : "rem-neutral";
        submitBtn.disabled = chosenDarts.length === 0;
    }
});

textRouteInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        if (answered) loadQuestion();
        else checkRoute();
    }
});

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

loadQuestion();