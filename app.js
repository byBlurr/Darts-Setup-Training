const QUESTIONS = [
    // 1-Dart Setups (33-52)
    { score: 33, tier: "1dart", label: "1-Dart Setup", darts: "1 setup dart + D16", correct: "S1", distractors: ["S3", "S17", "S9"], math: "33 − 32 = 1 → Hit Single 1 to leave 32 (D16)." },
    { score: 35, tier: "1dart", label: "1-Dart Setup", darts: "1 setup dart + D16", correct: "S3", distractors: ["S1", "S5", "S19"], math: "35 − 32 = 3 → Hit Single 3 to leave 32 (D16)." },
    { score: 37, tier: "1dart", label: "1-Dart Setup", darts: "1 setup dart + D16", correct: "S5", distractors: ["S7", "S3", "S1"], math: "37 − 32 = 5 → Hit Single 5 to leave 32 (D16)." },
    { score: 39, tier: "1dart", label: "1-Dart Setup", darts: "1 setup dart + D16", correct: "S7", distractors: ["S9", "S3", "S19"], math: "39 − 32 = 7 → Hit Single 7 to leave 32 (D16)." },
    { score: 41, tier: "1dart", label: "1-Dart Setup", darts: "1 setup dart + D16", correct: "S9", distractors: ["S11", "S7", "S1"], math: "41 − 32 = 9 → Hit Single 9 to leave 32 (D16)." },
    { score: 43, tier: "1dart", label: "1-Dart Setup", darts: "1 setup dart + D16", correct: "S11", distractors: ["S9", "S13", "S3"], math: "43 − 32 = 11 → Hit Single 11 to leave 32 (D16)." },
    { score: 45, tier: "1dart", label: "1-Dart Setup", darts: "1 setup dart + D16", correct: "S13", distractors: ["S15", "S11", "S5"], math: "45 − 32 = 13 → Hit Single 13 to leave 32 (D16)." },
    { score: 47, tier: "1dart", label: "1-Dart Setup", darts: "1 setup dart + D16", correct: "S15", distractors: ["S17", "S13", "S7"], math: "47 − 32 = 15 → Hit Single 15 to leave 32 (D16)." },
    { score: 48, tier: "1dart", label: "1-Dart Setup", darts: "1 setup dart + D16", correct: "S16", distractors: ["S14", "S18", "S8"], math: "48 − 32 = 16 → Hit Single 16 (same wedge!) to leave 32 (D16)." },
    { score: 49, tier: "1dart", label: "1-Dart Setup", darts: "1 setup dart + D16", correct: "S17", distractors: ["S19", "S15", "S9"], math: "49 − 32 = 17 → Hit Single 17 to leave 32 (D16)." },
    { score: 51, tier: "1dart", label: "1-Dart Setup", darts: "1 setup dart + D16", correct: "S19", distractors: ["S17", "S15", "S11"], math: "51 − 32 = 19 → Hit Single 19 to leave 32 (D16)." },
    { score: 52, tier: "1dart", label: "1-Dart Setup", darts: "1 setup dart + D16", correct: "S20", distractors: ["S18", "S16", "S12"], math: "52 − 32 = 20 → Hit Single 20 to leave 32 (D16)." },
    // 2-Dart Routes (53-92)
    { score: 61, tier: "2dart", label: "2-Dart Route", darts: "2 setup darts + D16", correct: "S20 → S9", distractors: ["S20 → S11", "S19 → S8", "S16 → S15"], math: "61 − 32 = 29 points to clear → S20 (leaves 41) → S9 (leaves 32)." },
    { score: 64, tier: "2dart", label: "2-Dart Route", darts: "2 setup darts + D16", correct: "S16 → S16", distractors: ["S20 → S14", "S18 → S12", "S16 → S12"], math: "64 − 32 = 32 points to clear → Two Single 16s stay on the exact same wire and leave 32." },
    { score: 67, tier: "2dart", label: "2-Dart Route", darts: "2 setup darts + D16", correct: "S20 → S15", distractors: ["S20 → S13", "S19 → S14", "S17 → S16"], math: "67 − 32 = 35 points to clear → S20 (leaves 47) → S15 (leaves 32)." },
    { score: 71, tier: "2dart", label: "2-Dart Route", darts: "2 setup darts + D16", correct: "S20 → S19", distractors: ["S20 → S17", "S19 → S18", "S20 → S15"], math: "71 − 32 = 39 points to clear → S20 (leaves 51) → S19 (leaves 32)." },
    { score: 72, tier: "2dart", label: "2-Dart Route", darts: "2 setup darts + D16", correct: "S20 → S20", distractors: ["S20 → S16", "S19 → S19", "S18 → S20"], math: "72 − 32 = 40 points to clear → Two Single 20s (40) drop 72 straight onto 32." },
    { score: 78, tier: "2dart", label: "2-Dart Route", darts: "1 or 2 setup darts + D16", correct: "T14 → S4", distractors: ["T18 → S8", "T16 → S2", "T20 → S4"], math: "78 − 32 = 46 points to clear → T14 (42) leaves 36 → S4 leaves 32." },
    { score: 82, tier: "2dart", label: "2-Dart Route", darts: "1 setup dart + D16", correct: "Bull (50)", distractors: ["T20 (60)", "T18 (54)", "T14 (42)"], math: "82 − 32 = 50 → Hitting the Bullseye (50) drops 82 straight onto 32." },
    { score: 86, tier: "2dart", label: "2-Dart Route", darts: "1 setup dart + D16", correct: "T18 (54)", distractors: ["T20 (60)", "T16 (48)", "T19 (57)"], math: "86 − 32 = 54 → T18 scores 54, leaving 32 (D16)." },
    { score: 89, tier: "2dart", label: "2-Dart Route", darts: "1 setup dart + D16", correct: "T19 (57)", distractors: ["T20 (60)", "T17 (51)", "T18 (54)"], math: "89 − 32 = 57 → T19 scores 57, leaving 32 (D16)." },
    { score: 92, tier: "2dart", label: "2-Dart Route", darts: "1 setup dart + D16", correct: "T20 (60)", distractors: ["T19 (57)", "T18 (54)", "T16 (48)"], math: "92 − 32 = 60 → T20 scores 60, leaving 32 (D16)." },

    // Ton+ Finishes (93-140)
    { score: 95, tier: "ton", label: "Ton+ Finish", darts: "2 setup darts + D16", correct: "T20 → S3", distractors: ["T20 → S5", "T19 → S4", "T20 → S1"], math: "95 − 60 (T20) = 35 → 35 − 32 = 3 → S3 leaves 32." },
    { score: 98, tier: "ton", label: "Ton+ Finish", darts: "2 setup darts + D16", correct: "T20 → S6", distractors: ["T20 → S8", "T19 → S7", "T20 → S4"], math: "98 − 60 (T20) = 38 → 38 − 32 = 6 → S6 leaves 32." },
    { score: 100, tier: "ton", label: "Ton+ Finish", darts: "2 setup darts + D16", correct: "T20 → S8", distractors: ["T20 → S10", "T20 → S6", "T19 → S9"], math: "100 − 60 (T20) = 40 → 40 − 32 = 8 → S8 leaves 32." },
    { score: 101, tier: "ton", label: "Ton+ Finish", darts: "2 setup darts + D16", correct: "T20 → S9", distractors: ["T20 → S11", "T20 → S7", "T19 → S10"], math: "101 − 60 (T20) = 41 → 41 − 32 = 9 → S9 leaves 32." },
    { score: 104, tier: "ton", label: "Ton+ Finish", darts: "2 setup darts + D16", correct: "T20 → S12", distractors: ["T20 → S14", "T18 → S16", "T20 → S10"], math: "104 − 60 (T20) = 44 → 44 − 32 = 12 → S12 leaves 32." },
    { score: 107, tier: "ton", label: "Ton+ Finish", darts: "2 setup darts + D16", correct: "T20 → S15", distractors: ["T20 → S17", "T19 → S16", "T20 → S13"], math: "107 − 60 (T20) = 47 → 47 − 32 = 15 → S15 leaves 32." },
    { score: 110, tier: "ton", label: "Ton+ Finish", darts: "2 setup darts + D16", correct: "T20 → S18", distractors: ["T20 → S16", "T19 → S19", "T20 → S20"], math: "110 − 60 (T20) = 50 → 50 − 32 = 18 → S18 leaves 32." },
    { score: 112, tier: "ton", label: "Ton+ Finish", darts: "2 setup darts + D16", correct: "T20 → S20", distractors: ["T20 → S18", "T19 → S19", "T18 → S20"], math: "112 − 60 (T20) = 52 → 52 − 32 = 20 → S20 leaves 32." },
    { score: 128, tier: "ton", label: "Ton+ Finish", darts: "2 setup darts + D16", correct: "T18 → T14", distractors: ["T20 → T14", "T19 → T15", "T18 → T12"], math: "128 − 32 = 96 points needed → T18 (54) + T14 (42) = 96, leaving 32." },
    { score: 134, tier: "ton", label: "Ton+ Finish", darts: "2 setup darts + D16", correct: "T20 → T14", distractors: ["T20 → T16", "T19 → T15", "T20 → T12"], math: "134 − 32 = 102 points needed → T20 (60) + T14 (42) = 102, leaving 32." },
    { score: 140, tier: "ton", label: "Ton+ Finish", darts: "2 setup darts + D16", correct: "T20 → T16", distractors: ["T20 → T18", "T20 → T14", "T19 → T17"], math: "140 − 32 = 108 points needed → T20 (60) + T16 (48) = 108, leaving 32." }
];
let currentMode = "all";
let currentQuestion = null;
let lastScore = null;
let answered = false;
let stats = { hits: 0, total: 0, streak: 0 };

const tierBadge = document.getElementById("tierBadge");
const scoreNumber = document.getElementById("scoreNumber");
const dartsHint = document.getElementById("dartsHint");
const hintBox = document.getElementById("hintBox");
const toggleHintBtn = document.getElementById("toggleHintBtn");
const optionsGrid = document.getElementById("optionsGrid");
const feedbackBox = document.getElementById("feedbackBox");
const nextBtn = document.getElementById("nextBtn");

function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function getPool() {
    if (currentMode === "all") return QUESTIONS;
    return QUESTIONS.filter(q => q.tier === currentMode);
}

function updateStatsUI() {
    document.getElementById("statScore").textContent = stats.hits;
    document.getElementById("statTotal").textContent = stats.total;
    const acc = stats.total === 0 ? 0 : Math.round((stats.hits / stats.total) * 100);
    document.getElementById("statAcc").textContent = acc + "%";
    document.getElementById("statStreak").textContent = stats.streak;
}

function loadQuestion() {
    answered = false;
    feedbackBox.className = "feedback";
    feedbackBox.innerHTML = "";
    nextBtn.classList.remove("visible");
    hintBox.classList.remove("visible");
    toggleHintBtn.textContent = "Show Maths Hint";

    const pool = getPool();
    let candidate;
    do {
        candidate = pool[Math.floor(Math.random() * pool.length)];
    } while (pool.length > 1 && candidate.score === lastScore);

    currentQuestion = candidate;
    lastScore = candidate.score;

    tierBadge.textContent = candidate.label;
    scoreNumber.textContent = candidate.score;
    dartsHint.textContent = candidate.darts;
    hintBox.textContent = candidate.math;

    const choices = shuffle([candidate.correct, ...candidate.distractors]);
    optionsGrid.innerHTML = "";

    choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "opt-btn";
        btn.textContent = choice;
        btn.addEventListener("click", () => handleAnswer(btn, choice));
        optionsGrid.appendChild(btn);
    });
}

function handleAnswer(selectedBtn, choice) {
    if (answered) return;
    answered = true;
    stats.total += 1;

    const isCorrect = choice === currentQuestion.correct;
    const allBtns = optionsGrid.querySelectorAll(".opt-btn");

    allBtns.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === currentQuestion.correct) {
            btn.classList.add("correct");
        }
    });

    if (isCorrect) {
        stats.hits += 1;
        stats.streak += 1;
        feedbackBox.className = "feedback ok visible";
        feedbackBox.innerHTML = `<strong>Spot on!</strong> ${currentQuestion.math}`;
    } else {
        stats.streak = 0;
        selectedBtn.classList.add("wrong");
        feedbackBox.className = "feedback bad visible";
        feedbackBox.innerHTML = `<strong>Not quite — ${currentQuestion.correct} leaves 32.</strong> ${currentQuestion.math}`;
    }

    updateStatsUI();
    nextBtn.classList.add("visible");
}

toggleHintBtn.addEventListener("click", () => {
    const open = hintBox.classList.toggle("visible");
    toggleHintBtn.textContent = open ? "Hide Maths Hint" : "Show Maths Hint";
});

nextBtn.addEventListener("click", loadQuestion);

document.getElementById("modeSelector").addEventListener("click", (e) => {
    const btn = e.target.closest(".mode-btn");
    if (!btn) return;
    document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentMode = btn.dataset.mode;
    loadQuestion();
});

loadQuestion();
                                                                                                                                                                                                                                                                        
]