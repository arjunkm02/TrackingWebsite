"use strict";
/* ---------- DATA (mirrors the PDF) ---------- */
const GAPS = [0, 1, 2, 4, 8, 15]; // days after the previous stage: R1 D0, R2 +1, R3 +3, R4 +7, R5 +15, R6 +30
const pad = (n) => String(n).padStart(2, "0");
// plan item: [name, count] | [name, count, "tpl with {}"] | [literal, -1]
function build(plan) {
  const out = []; // {n,name}
  plan.forEach((p) => {
    if (p[1] === -1) out.push(p[0]);
    else
      for (let i = 1; i <= p[1]; i++)
        out.push(p[2] ? p[2].replace("{}", pad(i)) : `${p[0]} ${pad(i)}`);
  });
  return out;
}
function buildCurrentAffairs() {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const wds = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const rows = [];
  const cursor = new Date(2027, 0, 1);
  const end = new Date(2027, 11, 31);
  while (cursor <= end) {
    rows.push(
      `${pad(cursor.getDate())} ${months[cursor.getMonth()]} 2027 · ${wds[cursor.getDay()]}`,
    );
    cursor.setDate(cursor.getDate() + 1);
  }
  // Monthly checkpoints replace the old 53 cumulative L-levels.
  const L = [];
  for (let m = 0; m < 12; m++) {
    const lastDay = new Date(2027, m + 1, 0);
    const dayOfYear = Math.round((lastDay - new Date(2027, 0, 1)) / 864e5) + 1;
    const date = `${2027}-${pad(m + 1)}-${pad(lastDay.getDate())}`;
    L.push([dayOfYear, 0, 0, `${months[m]} 2027 monthly compilation`, date]);
  }
  return { rows, L, gaps: Array(12).fill(0) };
}
const CA = buildCurrentAffairs();
const SUBJECTS = [
  {
    id: "ga",
    name: "General / Banking Awareness",
    short: "Banking Awareness",
    unit: "Topics",
    rows: build([
      ["Basics of Banking", 5],
      ["RBI", 3],
      ["Types of Banks", 8],
      ["Types of Accounts", 4],
      ["Inflation and Monetary Policy", 6],
      ["Financial Market", 10],
      ["NPA", 3],
      ["BASEL and RISKS", 4],
      ["FOREIGN TRADE", 3],
      ["Bank Terminologies", 1],
      ["Digital Payment", 3],
      ["Budget", 3],
      ["Banking Ombudsman", 1],
      ["Small Savings Scheme 02", -1],
    ]),
    L: [
      [20, 4, 25, "Basics of Banking to Types of Accounts"],
      [39, 7, 35, "Basics of Banking to NPA"],
      [47, 10, 45, "Basics of Banking to Bank Terminologies"],
      [55, 14, 50, "Basics of Banking to Small Savings Scheme"],
    ],
    gaps: [1, 7, 15, 15],
  },
  {
    id: "rea",
    name: "Reasoning Ability",
    short: "Reasoning",
    unit: "Topics",
    rows: build([
      ["Syllogism", 13],
      ["Inequality", 8],
      ["Blood Relation", 7],
      ["Distance & Direction", 8],
      ["Coding-Decoding", 8],
      ["Alphanumeric Series", 6],
      ["Alphabet & Number Test", 4],
      ["Order & Ranking", 4],
      ["Sequence Puzzle", 4],
      ["Box Puzzle", 4],
      ["Floor Puzzle", 3],
      ["Flat & Stack Puzzle", 4],
      ["Designation Puzzle", 4],
      ["Day Puzzle", 3],
      ["Month Puzzle", 5],
      ["Year & Age Puzzle", 4],
      ["Category or Tabular Puzzle", 3],
      ["Vacant Puzzle", 2],
      ["Uncertain Puzzle", 1],
      ["Linear Seating", 4],
      ["Uncertain Linear Seating", 2],
      ["Vacant Linear Seating", 2],
      ["Parallel Seating", 4],
      ["Circular Seating", 4],
      ["Uncertain Circular Seating", 4],
      ["Square Seating", 4],
      ["Rectangular Seating", 4],
      ["Triangular Seating", 3],
      ["Other Shapes Seating", 2],
      ["Input-Output", 3],
      ["Critical Reasoning", 4],
      ["Data Sufficiency", 3],
    ]),
    L: [
      [36, 4, 30, "Syllogism to Distance & Direction"],
      [58, 8, 35, "Syllogism to Order & Ranking"],
      [77, 13, 40, "Syllogism to Designation Puzzle"],
      [95, 19, 45, "Syllogism to Uncertain Puzzle"],
      [115, 25, 45, "Syllogism to Uncertain Circular Seating"],
      [128, 29, 50, "Syllogism to Other Shapes Seating"],
      [138, 32, 50, "Syllogism to Data Sufficiency"],
    ],
    gaps: [1, 7, 15, 15, 20, 20, 25],
  },
  {
    id: "eng",
    name: "English Language",
    short: "English",
    unit: "Units",
    rows: [
      "NOUN 01",
      "NOUN 02",
      "NOUN 03",
      "NOUN 04",
      "MISCELLANEOUS-Fillers 01",
      "PRONOUN 01",
      "PRONOUN 02",
      "PRONOUN 03",
      "PRONOUN 04",
      "MISCELLANEOUS - Cloze Test 01",
      "ADJECTIVE 01",
      "ADJECTIVE 02",
      "ADJECTIVE 03",
      "ADJECTIVE 04",
      "MISCELLANEOUS -Errors 01",
      "VERB 01",
      "VERB 02",
      "VERB 03",
      "VERB 04",
      "VERB 05",
      "MISCELLANEOUS - Sentence Rearrangement 01",
      "ADVERB 01",
      "ADVERB 02",
      "ADVERB 03",
      "ADVERB 04",
      "MISCELLANEOUS-Vocab Based Questions 01",
      "PREPOSITION 01",
      "PREPOSITION 02",
      "PREPOSITION 03",
      "MISCELLANEOUS 01",
      "CONJUNCTION 01",
      "CONJUNCTION 02",
      "CONJUNCTION 03",
      "MISCELLANEOUS-Errors 01",
      "TENSES 01",
      "TENSES 02",
      "TENSES 03",
      "TENSES 04",
      "TENSES 05",
      "MISCELLANEOUS - Para Jumble 01",
      "Articles 01",
      "Articles 02",
      "Articles 03",
      "MISCELLANEOUS - Starters 01",
      "FILLERS -1",
      "Conditional sentences 01",
      "CLOZE TEST -1",
      "SENTENCE REARRANGEMENT - 1",
      "Word Swap-1",
      "Error Detection-1",
      "Para Jumble-1",
      "Sentence Improvement-1",
      "Prelims based RC-1",
      "Column Based Exercises-1",
      "Word Improvement-1",
      "Vocabulary based questions-1",
      "Phrasal Verbs-1",
      "Prelims based RC-2",
      "FILLERS 2",
      "CLOZE TEST -2",
      "Miscellaneous Questions - 1",
      "SENTENCE REARRANGEMENT -2",
      "Word Swap-2",
      "Error Detection-2",
      "Para Jumble-2",
      "Sentence Improvement-2",
      "Column Based Exercises-2",
      "Word Improvement-2",
      "Miscellaneous Questions -2",
      "Vocabulary based questions-2",
      "Phrasal Verbs-2",
      "Match the column-1",
      "Starters-1",
      "Connectors-1",
      "word usage -1",
      "Miscellaneous Questions -1",
      "Reading Comprehension -1",
      "Match the column-2",
      "Starters-2",
      "Connectors-2",
      "word usage -2",
      "Miscellaneous Questions -2.1",
      "Miscellaneous Questions -2.2",
      "Reading comprehension Miscellaneous based 1",
      "Reading comprehension Miscellaneous based 2",
      "Descriptive 01",
      "Descriptive 02",
      "Descriptive 03",
      "Descriptive 04",
      "Mock 01",
      "Mock 02",
    ],
    L: [
      [21, 8, 25, "NOUN to Sentence Rearrangement"],
      [44, 18, 35, "NOUN to Starters"],
      [57, 31, 40, "NOUN to Phrasal Verbs-1"],
      [71, 45, 45, "NOUN to Phrasal Verbs-2"],
      [83, 56, 45, "NOUN to Miscellaneous Questions -2.1 / -2.2"],
      [91, 59, 50, "NOUN to Mock 01-02"],
    ],
    gaps: [1, 7, 15, 15, 20, 20],
  },
  {
    id: "math",
    name: "Mathematics / Quantitative Aptitude",
    short: "Maths",
    unit: "Topics",
    rows: build([
      ["Vedic Maths Tricks: Calculation Techniques", 4],
      ["Simplification", 2],
      ["Approximation", 2],
      ["Missing Number Series", 2],
      ["Wrong Number Series", 2],
      ["Ratio & Proportion", 5],
      ["Problems on Ages", 2],
      ["Quadratic Inequality", 2],
      ["Partnership", 3],
      ["Mixture & Alligation", 5],
      ["Time & Work", 4],
      ["Pipes & Cisterns", 2],
      ["Speed, Time & Distance", 4],
      ["Problems on Trains", 3],
      ["Boats & Streams", 2],
      ["Percentage", 5],
      ["Profit & Loss", 6],
      ["Simple Interest & Compound Interest", 4],
      ["Average", 4],
      ["Mensuration 2D", 2, "Mensuration 2D - {}"],
      ["Mensuration 3D", 2, "Mensuration 3D - {}"],
      ["Permutations & Combination", 2],
      ["Probability", 2],
      ["Data sufficiency", 3],
      ["Quantity Comparison", 2],
      ["Statement-Based Questions", 2],
      ["Number Series New Pattern Based", 2],
      ["Prelims Level Data Interpretation", 10],
      ["Number System", 4],
      ["Venn Diagram", 2],
      ["Mains Level Quadratic Equations", 3],
      ["Algebra", 2],
      ["Variable-Based Arithmetic & DI", 10],
      ["Mains Level Arithmetic & DI", 25],
    ]),
    L: [
      [12, 5, 25, "Vedic Maths Tricks to Wrong Number Series"],
      [29, 10, 35, "Vedic Maths Tricks to Mixture & Alligation"],
      [44, 15, 40, "Vedic Maths Tricks to Boats & Streams"],
      [63, 19, 45, "Vedic Maths Tricks to Average"],
      [74, 24, 45, "Vedic Maths Tricks to Data sufficiency"],
      [90, 28, 50, "Vedic Maths Tricks to Prelims Level DI"],
      [101, 32, 50, "Vedic Maths Tricks to Algebra"],
      [136, 34, 50, "Vedic Maths Tricks to Mains Level Arithmetic & DI"],
    ],
    gaps: [1, 7, 15, 15, 20, 20, 20, 30],
  },
  {
    id: "ca",
    name: "Current Affairs 2027",
    short: "Current Affairs",
    unit: "Days",
    stages: 6,
    rows: CA.rows,
    L: CA.L,
    gaps: CA.gaps,
  },
];
SUBJECTS.forEach((s) => {
  if (!s.stages) s.stages = 6;
  s.rows = s.rows.map((name, i) => ({ n: i + 1, name }));
  s.blocks = [];
  let start = 1;
  s.L.forEach((l, i) => {
    s.blocks.push({
      from: start,
      to: l[0],
      L: {
        lv: i + 1,
        top: l[1],
        qs: l[2],
        scope: l[3],
        gap: s.gaps[i],
        sunday: l[4] || "",
      },
    });
    start = l[0] + 1;
  });
});
const DESCR = [
  [
    "R1",
    "Same day (Day 0)",
    "10–15 min: revise class notes, consolidate concepts, mark doubts.",
    "Class notes",
  ],
  [
    "R2",
    "Next day (Day +1)",
    "Recall without notes. Redo class questions that were wrong, guessed or slow.",
    "Class notes + class questions",
  ],
  [
    "R3",
    "After 3 days (Day +3)",
    "Selected fresh practice: Class Level Extra, Drona (English/Reasoning/Maths) or Gamechanger MCQs (GA).",
    "Class Level Extra; Drona; Gamechanger",
  ],
  [
    "R4",
    "After 7 days (Day +7)",
    "Short active recall, then selected DPP and chapter-wise PYQs. Target weak areas.",
    "Selected DPP + PYQs",
  ],
  [
    "R5",
    "After 15 days (Day +15)",
    "Timed Chapter Mock 1. Record score, accuracy, time, weak subtopics; analyse every wrong, guessed or slow answer.",
    "Chapter Mock 1 + analysis sheet",
  ],
  [
    "R6",
    "After 30 days (Day +30)",
    "Timed Chapter Mock 2 (different questions). Closed-book recall and review the error log. Tick only after test and analysis.",
    "Chapter Mock 2 + error log",
  ],
];

/* ---------- STATE ---------- */
const KEY = "urbt-v1";
let S = { r: {}, l: {}, notes: "" };
try {
  const x = JSON.parse(localStorage.getItem(KEY));
  if (x) S = Object.assign(S, x);
} catch (e) {}
let canSave = true;
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
    canSave = true;
  } catch (e) {
    canSave = false;
  }
  $("saved").textContent = canSave
    ? "Saved in this browser"
    : "Storage blocked: use Export backup";
}
// One-time migration: discard obsolete CA L1–L53 data; daily R history is preserved.
if (S.caRevisionModel !== 2) {
  for (let i = 1; i <= 53; i++) delete S.l[`ca-L${i}`];
  S.caRevisionModel = 2;
  save();
}

/* ---------- HELPERS ---------- */
const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const ymd = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (s, n) => {
  const d = parse(s);
  d.setDate(d.getDate() + n);
  return ymd(d);
};
const short = (s) => (s ? `${s.slice(8, 10)}/${s.slice(5, 7)}` : "");
const long = (s) =>
  parse(s).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
const today = () => ymd(new Date());
const diff = (a, b) => Math.round((parse(a) - parse(b)) / 864e5);
const rid = (s, n) => `${s.id}-${n}`;
const getR = (s, n) => S.r[rid(s, n)] || {};
const setR = (s, n, st, date) => {
  const k = rid(s, n);
  const o = Object.assign({}, S.r[k]);
  if (date) o[st] = date;
  else delete o[st];
  if (Object.keys(o).length) S.r[k] = o;
  else delete S.r[k];
  save();
};
const getL = (s, lv) => S.l[`${s.id}-L${lv}`] || {};
const setL = (s, lv, o) => {
  S.l[`${s.id}-L${lv}`] = o;
  save();
};

// next pending stage for a row: {st, due|null}
function nextOf(s, n) {
  const r = getR(s, n);
  const max = s.stages || 6;
  for (let st = 1; st <= max; st++)
    if (!r[st]) {
      if (st === 1) return { st, due: null };
      return { st, due: addDays(r[st - 1], GAPS[st - 1]) };
    }
  return null;
}
function rowStatus(s, n) {
  const nx = nextOf(s, n),
    t = today();
  if (!nx) return "mastered";
  if (nx.due && nx.due < t) return "late";
  if (nx.due && nx.due === t) return "due";
  return nx.due
    ? "wait"
    : nx.st === 1 && !Object.keys(getR(s, n)).length
      ? "new"
      : "wait";
}
// L checkpoint readiness
function lInfo(s, b) {
  if (!b.L.qs && b.L.sunday) {
    return {
      have: 0,
      need: 0,
      ready: today() >= b.L.sunday,
      suggest: b.L.sunday,
      revision: true,
    };
  }
  const max = s.stages || 6;
  const inScope = s.rows.filter((r) => r.n <= b.to);
  const doneLast = inScope.filter((r) => getR(s, r.n)[max]);
  const info = {
    have: doneLast.length,
    need: inScope.length,
    ready: doneLast.length === inScope.length,
    suggest: null,
  };
  if (info.ready) {
    let base = doneLast
      .map((r) => getR(s, r.n)[max])
      .sort()
      .pop();
    if (b.L.lv === 1) info.suggest = addDays(base, 1);
    else {
      const prev = getL(s, b.L.lv - 1);
      const fromPrev = prev.date ? addDays(prev.date, b.L.gap) : null;
      info.suggest = fromPrev && fromPrev > base ? fromPrev : base;
    }
  }
  return info;
}
function stats(s) {
  const max = s.stages || 6;
  let steps = 0,
    mastered = 0;
  const per = Array(max).fill(0);
  let due = 0,
    late = 0,
    started = 0;
  s.rows.forEach((r) => {
    const o = getR(s, r.n);
    let c = 0;
    for (let i = 1; i <= max; i++)
      if (o[i]) {
        steps++;
        per[i - 1]++;
        c++;
      }
    if (c === max) mastered++;
    if (c) started++;
    const st = rowStatus(s, r.n);
    if (st === "due") due++;
    if (st === "late") late++;
  });
  const lDone = s.blocks.filter((b) => getL(s, b.L.lv).done).length;
  return {
    steps,
    total: s.rows.length * max,
    mastered,
    per,
    due,
    late,
    lDone,
    lTotal: s.blocks.length,
    rows: s.rows.length,
    started,
  };
}

/* ---------- UI STATE ---------- */
let route = (location.hash || "#home").slice(1);
const ui = { filter: "all", q: "", collapsed: {} };
const SECTIONS = [
  ["home", "Home"],
  ...SUBJECTS.map((s) => [s.id, s.short]),
  ["guide", "How it works"],
  ["notes", "Notes"],
];

function toast(msg, undo) {
  const t = $("toast");
  t.innerHTML =
    esc(msg) +
    (undo
      ? ' &nbsp;<a href="#" id="undo" style="color:inherit;font-weight:700">Undo</a>'
      : "");
  t.hidden = false;
  clearTimeout(toast.h);
  toast.h = setTimeout(() => (t.hidden = true), 4000);
  if (undo)
    $("undo").onclick = (e) => {
      e.preventDefault();
      undo();
      t.hidden = true;
      render();
    };
}

/* ---------- RENDER ---------- */
function renderNav() {
  let dueAll = 0;
  SUBJECTS.forEach((s) => {
    const x = stats(s);
    dueAll += x.due + x.late;
  });
  $("nav").innerHTML = SECTIONS.map(([id, label]) => {
    let extra = "";
    if (id === "home" && dueAll)
      extra = `<span class="badge" title="Revisions due">${dueAll}</span>`;
    const s = SUBJECTS.find((x) => x.id === id);
    if (s) {
      const x = stats(s);
      extra = `<small>${Math.round((x.steps / x.total) * 100)}%</small>`;
    }
    return `<button class="nav-i" data-go="${id}" ${id === route ? 'aria-current="page"' : ""}><span>${label}</span>${extra}</button>`;
  }).join("");
}

function renderHome() {
  const all = SUBJECTS.map((s) => ({ s, x: stats(s) }));
  const steps = all.reduce((a, o) => a + o.x.steps, 0),
    total = all.reduce((a, o) => a + o.x.total, 0);
  const mastered = all.reduce((a, o) => a + o.x.mastered, 0),
    rows = all.reduce((a, o) => a + o.x.rows, 0);
  const started = all.reduce((a, o) => a + o.x.started, 0);
  const untouched = rows - started;
  const lDone = all.reduce((a, o) => a + o.x.lDone, 0),
    lTot = all.reduce((a, o) => a + o.x.lTotal, 0);
  const dueList = [];
  SUBJECTS.forEach((s) =>
    s.rows.forEach((r) => {
      const nx = nextOf(s, r.n);
      if (nx && nx.due && nx.due <= today()) dueList.push({ s, r, nx });
    }),
  );
  dueList.sort((a, b) => a.nx.due.localeCompare(b.nx.due));
  const lReady = [];
  SUBJECTS.forEach((s) =>
    s.blocks.forEach((b) => {
      if (getL(s, b.L.lv).done) return;
      const i = lInfo(s, b);
      if (i.ready && i.suggest <= today()) lReady.push({ s, b, i });
    }),
  );
  const late = dueList.filter((d) => d.nx.due < today()).length;
  const pct = Math.round((steps / total) * 100);

  let h = `<section class="home-hero">
    <div class="eyebrow"><span class="status-dot"></span> SYSTEM ONLINE / BANKING PREP</div>
    <h2>Preparation <em>dashboard</em></h2>
    <p>Your revision command centre. Track completed work, monitor every subject, and clear the next pending revision.</p>
    <div class="hero-meta"><span>Daily R1–R6 · Weekly / Monthly / Quarterly CA</span><span>${rows} TRACKED SUBTOPICS</span><span>${lTot} L-LEVEL CHECKPOINTS</span></div>
  </section>
  <div class="home-section-head"><div><div class="eyebrow">01 / OVERVIEW</div><h2>Current status</h2></div><span class="sub">Live from your tracker</span></div>
  <div class="grid g4 home-stats">
    <div class="card stat-card"><div class="h2">Revision completion</div><div class="big">${pct}<small>%</small></div><div class="bar"><i style="width:${pct}%"></i></div><div class="sub">${steps} / ${total} revision checkpoints completed</div></div>
    <div class="card stat-card"><div class="h2">Topics mastered</div><div class="big">${mastered}<small> / ${rows}</small></div><div class="bar ok"><i style="width:${(mastered / rows) * 100}%"></i></div><div class="sub">All six revisions completed</div></div>
    <div class="card stat-card"><div class="h2">Topics in progress</div><div class="big">${started - mastered}<small> active</small></div><div class="sub">${started} started · ${untouched} not started</div></div>
    <div class="card stat-card"><div class="h2">Pending today</div><div class="big">${dueList.length}<small> tasks</small></div><div class="sub">${late} overdue · ${lReady.length} L-level quiz${lReady.length === 1 ? "" : "zes"} ready</div></div>
  </div>
  <div class="home-section-head"><div><div class="eyebrow">02 / EXECUTION QUEUE</div><h2>Next actions</h2></div><span class="sub">${dueList.length + lReady.length} items need attention</span></div>
  <div class="row-list">
    ${!dueList.length && !lReady.length ? `<div class="empty">No revisions or checkpoints due. Keep the sequence moving by opening a subject and completing its next pending step.</div>` : ""}
    ${lReady.map(({ s, b, i }) => `<div class="due-row"><span class="tag rd">L${b.L.lv}</span><div class="nm"><b>${esc(s.short)} · L${b.L.lv}${s.id === "ca" ? " monthly review" : b.L.qs ? ` checkpoint (${b.L.qs} Qs)` : " Sunday revision"}</b><div>${esc(b.L.scope)}${i.suggest < today() ? ` · suggested ${short(i.suggest)}` : ""}</div></div><button class="done-btn" data-go="${s.id}">Open subject</button></div>`).join("")}
    ${dueList
      .slice(0, 40)
      .map(({ s, r, nx }) => {
        const od = diff(today(), nx.due);
        return `<div class="due-row"><span class="tag ${od > 0 ? "late" : "due"}">R${nx.st}</span><div class="nm"><b>${esc(r.name)}</b><div>${esc(s.short)} · ${od > 0 ? `${od} day${od > 1 ? "s" : ""} overdue` : "due today"}</div></div><button class="done-btn" data-quick="${s.id}|${r.n}|${nx.st}">Mark R${nx.st} done</button></div>`;
      })
      .join("")}
    ${dueList.length > 40 ? `<div class="empty">+ ${dueList.length - 40} more due items. Open a subject and use the Due filter.</div>` : ""}
  </div>
  <div class="home-section-head"><div><div class="eyebrow">03 / SUBJECT INTELLIGENCE</div><h2>Subject progress</h2></div><span class="sub">What you have completed in each subject</span></div>
  <div class="grid g4 subject-grid">${all
    .map(({ s, x }) => {
      const active = x.started - x.mastered,
        pending = x.rows - x.started;
      const percent = Math.round((x.steps / x.total) * 100);
      return `<article class="card subject-card">
      <div class="subject-top"><div><div class="eyebrow">${esc(s.unit.toUpperCase())} / TRACKER</div><h3>${esc(s.short)}</h3></div><span class="subject-percent">${percent}%</span></div>
      <div class="bar"><i style="width:${percent}%"></i></div>
      <div class="subject-numbers"><div><b>${x.steps}</b><span>revisions done</span></div><div><b>${x.mastered}</b><span>mastered</span></div><div><b>${active}</b><span>in progress</span></div><div><b>${pending}</b><span>not started</span></div></div>
      <div class="stage-title">REVISION BREAKDOWN</div>
      <div class="stages">${x.per.map((v, i) => `<span><b title="${v} completed"><i style="height:${(v / Math.max(1, x.rows)) * 100}%"></i></b>R${i + 1}<small>${v}</small></span>`).join("")}</div>
      <div class="subject-foot"><span>L-LEVELS <b>${x.lDone}/${x.lTotal}</b> COMPLETE</span><button class="done-btn" data-go="${s.id}">View details ↗</button></div>
    </article>`;
    })
    .join("")}</div>`;
  return h;
}

function cellHTML(s, r) {
  const o = getR(s, r.n),
    nx = nextOf(s, r.n),
    t = today();
  const max = s.stages || 6;
  let h = "";
  for (let st = 1; st <= max; st++) {
    let cls = "cell",
      txt = "";
    if (o[st]) {
      cls += " done";
      txt = short(o[st]);
    } else if (nx && nx.st === st) {
      if (nx.due) {
        cls += nx.due < t ? " late" : nx.due === t ? " due" : " next";
        txt = short(nx.due);
      } else cls += " next";
    } else cls += " lock";
    h += `<button class="${cls}" data-cell="${s.id}|${r.n}|${st}" aria-label="${esc(r.name)} R${st}${o[st] ? " done " + o[st] : ""}">${txt}</button>`;
  }
  return h;
}

function renderSubject(s) {
  const x = stats(s);
  const max = s.stages || 6;
  const F = [
    ["all", "All"],
    ["due", "Due"],
    ["pending", "Pending"],
    ["mastered", "Mastered"],
  ];
  const stageHeads = Array.from({ length: max }, (_, i) => i + 1)
    .map((i) => `<span style="text-align:center">R${i}</span>`)
    .join("");
  let h = `<div class="card" style="margin-bottom:14px"><div style="display:flex;gap:18px;flex-wrap:wrap;align-items:center">
    <div style="flex:1;min-width:220px"><div class="bar" style="margin-top:0"><i style="width:${(x.steps / x.total) * 100}%"></i></div>
    <div class="sub">${x.rows} ${s.unit.toLowerCase()} · ${x.mastered} mastered · ${x.started} started · ${x.lDone}/${x.lTotal} L checkpoints · R1–R${max}</div></div>
    <div class="sub">Dashed cell = next revision. <span class="tag due">orange</span> due today · <span class="tag late">red</span> overdue · <span class="tag ok">green</span> done</div></div></div>
    <div class="tools"><input class="search" id="q" type="search" placeholder="Search…" value="${esc(ui.q)}" aria-label="Search">
    <div class="seg">${F.map(([k, l]) => `<button data-f="${k}" aria-pressed="${ui.filter === k}">${l}</button>`).join("")}</div></div>
    <div class="tbl"><div class="tr head" style="--cols:${max}"><span>#</span><span>Subtopic</span>${stageHeads}</div>`;
  const q = ui.q.trim().toLowerCase();
  let shown = 0;
  s.blocks.forEach((b, bi) => {
    const rows = s.rows.filter((r) => r.n >= b.from && r.n <= b.to);
    const masteredN = rows.filter((r) => !nextOf(s, r.n)).length;
    const vis = rows.filter((r) => {
      if (q && !r.name.toLowerCase().includes(q)) return false;
      const st = rowStatus(s, r.n);
      if (ui.filter === "due") return st === "due" || st === "late";
      if (ui.filter === "pending") return st !== "mastered";
      if (ui.filter === "mastered") return st === "mastered";
      return true;
    });
    const filtering = q || ui.filter !== "all";
    if (filtering && !vis.length) return;
    const key = `${s.id}-${bi}`,
      open = filtering || !ui.collapsed[key];
    const title =
      b.L.qs === 0
        ? `L${b.L.lv} · ${esc(rows[0].name)} – ${esc(rows[rows.length - 1].name)}`
        : `${esc(s.unit)} 1–${b.L.top === 0 ? "" : b.L.top}${bi ? ` · adds block ${bi + 1}` : ""}`;
    h += `<button class="grp" data-grp="${key}" aria-expanded="${open}"><span class="chev">▼</span><b>${title}</b><span class="sub">rows ${b.from}–${b.to} · ${masteredN}/${rows.length} mastered</span></button>`;
    if (open) {
      vis.forEach((r) => {
        shown++;
        h += `<div class="tr ${nextOf(s, r.n) ? "" : "full"}" style="--cols:${max}"><span class="no">${r.n}</span><span class="nm">${esc(r.name)}</span><span class="cells">${cellHTML(s, r)}</span></div>`;
      });
      if (!filtering) h += lHTML(s, b);
    }
  });
  if (!shown && (q || ui.filter !== "all"))
    h += `<div class="empty">No subtopics match.</div>`;
  h += `</div>`;
  if (s.id === "ca") h += renderCAReviews();
  return h;
}

function lHTML(s, b) {
  const L = getL(s, b.L.lv),
    info = lInfo(s, b),
    l = b.L;
  const revision = !l.qs;
  const pct =
    !revision && L.score !== undefined && L.score !== ""
      ? ` · ${Math.round((L.score / l.qs) * 100)}%`
      : "";
  const status = L.done
    ? `<span class="tag ok">Done${pct}</span>`
    : revision
      ? info.ready
        ? `<span class="tag rd">Revise${info.suggest ? ` · ${long(info.suggest)}` : ""}</span>`
        : `<span class="tag">Sunday ${info.suggest ? long(info.suggest) : ""}</span>`
      : info.ready
        ? `<span class="tag rd">Ready${info.suggest ? ` · from ${long(info.suggest)}` : ""}</span>`
        : `<span class="tag">${info.have}/${info.need} at R${s.stages || 6}</span>`;
  const scoreField = revision
    ? ""
    : `<input type="number" name="sc" min="0" max="${l.qs}" placeholder="Score" value="${L.score ?? ""}" aria-label="Score"><span class="of">/ ${l.qs}</span>`;
  const caMonthly = s.id === "ca";
  return `<div class="lv ${L.done ? "isdone" : ""}"><div><div class="t">${caMonthly ? `${l.scope} · monthly review` : revision ? `L${l.lv} Sunday revision` : `L${l.lv} checkpoint · ${s.unit} 1–${l.top} · ${l.qs} Qs`} ${status}</div>
    <div class="m">${esc(l.scope)}${caMonthly ? " · revise the complete monthly PDF, attempt a monthly mock, and update your error list." : revision ? " · revise the whole week in class. No quiz." : ` · ${l.lv === 1 ? "1 day after final R of included topics" : `${l.gap} days after L${l.lv - 1}, once new topics finish final R`}`}</div></div>
    <form data-lform="${s.id}|${l.lv}"><input type="date" name="d" value="${L.date || ""}" aria-label="${revision ? "Revision date" : "Quiz date"}">
    ${scoreField}
    <label style="display:flex;gap:5px;align-items:center"><input type="checkbox" name="dn" ${L.done ? "checked" : ""}> Done</label></form></div>`;
}

function renderCAReviews() {
  const weekRows = [];
  for (let w = 1; w <= 53; w++) {
    const from = (w - 1) * 7 + 1;
    if (from > 365) break;
    const to = Math.min(w * 7, 365);
    const key = `ca-week-${w}`;
    const item = S.l[key] || {};
    const due = new Date(2027, 0, to);
    const dueLabel = `${pad(due.getDate())} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][due.getMonth()]}`;
    weekRows.push(
      `<div class="lv ${item.done ? "isdone" : ""}"><div><div class="t">Week ${w} · Days ${from}–${to} ${item.done ? '<span class="tag ok">Done</span>' : ""}</div><div class="m">Due ${dueLabel} · revise the week's notes and attempt a weekly quiz. Revisit incorrect and guessed answers.</div></div><form data-ca-review="${key}"><input type="date" name="d" value="${item.date || ""}" aria-label="Week ${w} review date"><label style="display:flex;gap:5px;align-items:center"><input type="checkbox" name="dn" ${item.done ? "checked" : ""}> Done</label></form></div>`,
    );
  }
  const checkpoints = [
    [
      "ca-quarter-1",
      "Q1 · Jan–Mar",
      "31 Mar 2027",
      "Revise high-priority facts, banking/economy updates, forgotten items and mock mistakes.",
    ],
    [
      "ca-quarter-2",
      "Q2 · Apr–Jun",
      "30 Jun 2027",
      "Revise high-priority facts, banking/economy updates, forgotten items and mock mistakes.",
    ],
    [
      "ca-quarter-3",
      "Q3 · Jul–Sep",
      "30 Sep 2027",
      "Revise high-priority facts, banking/economy updates, forgotten items and mock mistakes.",
    ],
    [
      "ca-quarter-4",
      "Q4 · Oct–Dec",
      "31 Dec 2027",
      "Revise high-priority facts, banking/economy updates, forgotten items and mock mistakes.",
    ],
    [
      "ca-annual",
      "Annual cumulative revision",
      "31 Dec 2027",
      "Final annual revision of important current affairs, weak areas and mock-test error log.",
    ],
  ];
  const checkpointHTML = checkpoints
    .map(([key, title, due, desc]) => {
      const item = S.l[key] || {};
      return `<div class="lv ${item.done ? "isdone" : ""}"><div><div class="t">${title} ${item.done ? '<span class="tag ok">Done</span>' : ""}</div><div class="m">Target ${due} · ${desc}</div></div><form data-ca-review="${key}"><input type="date" name="d" value="${item.date || ""}" aria-label="${title} date"><label style="display:flex;gap:5px;align-items:center"><input type="checkbox" name="dn" ${item.done ? "checked" : ""}> Done</label></form></div>`;
    })
    .join("");
  return `<section class="card guide sec"><div class="h2">Weekly consolidation · 2027</div><p class="sub">One review per week. Consolidate the seven days, take a weekly quiz, and revisit only incorrect, guessed or forgotten facts.</p>${weekRows.join("")}</section><section class="card guide sec"><div class="h2">Quarterly & annual consolidation</div><p class="sub">Use these checkpoints for high-priority revision, weak facts and mock-test analysis—not for rereading every daily note from scratch.</p>${checkpointHTML}</section>`;
}

function renderGuide() {
  return `<div class="card guide"><div class="h2">Revision system (R1–R6)</div><div class="scroll"><table>
    <tr><th>Stage</th><th>Timing</th><th>Instructions</th><th>Resources</th></tr>
    ${DESCR.map((d) => `<tr><td><b>${d[0]}</b></td><td>${d[1]}</td><td>${d[2]}</td><td>${d[3]}</td></tr>`).join("")}</table></div>
    <ul><li>Click an empty box to mark that revision done today. Click a done box to change its date or clear it.</li>
    <li>If a revision is missed, do it as soon as possible. The next due date is counted from the actual completion date, never backdated.</li>
    <li>Repair weak concepts and repeated errors within 1–3 days.</li></ul></div>
    <div class="card guide sec"><div class="h2">Cumulative L-level quizzes (one subject only)</div><div class="scroll"><table>
    <tr><th>Subject</th><th>Level</th><th>Covers</th><th>Qs</th><th>Timing</th></tr>
    ${SUBJECTS.map((s) => s.blocks.map((b, i) => `<tr><td>${i ? "" : `<b>${esc(s.name)}</b>`}</td><td>L${b.L.lv}</td><td>${b.L.qs ? `${s.unit} 1–${b.L.top}: ` : ""}${esc(b.L.scope)} (rows 1–${b.to})</td><td>${b.L.qs || "—"}</td><td>${s.id === "ca" ? `End of month · ${long(b.L.sunday)}` : b.L.sunday ? `Sunday class ${long(b.L.sunday)}` : b.L.lv === 1 ? "1 day after final R completion" : `${b.L.gap} days after L${b.L.lv - 1}`}</td></tr>`).join("")).join("")}</table></div>
    <ul><li>L labels show cumulative coverage, not difficulty. Pick difficulty in your quiz app.</li><li>Mixed-subject mocks are reserved for after May 2027.</li></ul></div>`;
}

function render() {
  renderNav();
  const sub = SUBJECTS.find((s) => s.id === route);
  $("title").textContent = sub
    ? sub.name
    : route === "home"
      ? "Today"
      : SECTIONS.find((x) => x[0] === route)[1];
  $("todaylbl").textContent = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const v = $("view");
  const keepQ = document.activeElement && document.activeElement.id === "q";
  if (sub) v.innerHTML = renderSubject(sub);
  else if (route === "guide") v.innerHTML = renderGuide();
  else if (route === "notes") {
    v.innerHTML = `<textarea class="notes" id="notes" placeholder="Doubts, error log, plans…" aria-label="Notes"></textarea>`;
    $("notes").value = S.notes || "";
  } else v.innerHTML = renderHome();
  if (keepQ) {
    const q = $("q");
    q.focus();
    q.setSelectionRange(q.value.length, q.value.length);
  }
}

/* ---------- EVENTS ---------- */
let popCtx = null;
function openPop(btn, sid, n, st) {
  const s = SUBJECTS.find((x) => x.id === sid),
    cur = getR(s, n)[st];
  popCtx = { s, n, st };
  $("pop-t").textContent = `${s.rows[n - 1].name} · R${st}`;
  $("pop-d").value = cur || today();
  $("pop-save").textContent = cur ? "Save date" : "Mark done";
  $("pop-clear").style.display = cur ? "" : "none";
  const p = $("pop");
  p.hidden = false;
  const r = btn.getBoundingClientRect();
  p.style.left = Math.max(8, Math.min(innerWidth - 266, r.left - 100)) + "px";
  p.style.top = Math.min(innerHeight - 190, r.bottom + 6) + "px";
  $("pop-d").focus();
}
const closePop = () => {
  $("pop").hidden = true;
  popCtx = null;
};

document.addEventListener("click", (e) => {
  const t = e.target;
  if (!t.closest("#pop") && !t.closest("[data-cell]")) closePop();
  const go = t.closest("[data-go]");
  if (go) {
    location.hash = go.dataset.go;
    $("side").classList.remove("open");
    return;
  }
  const q = t.closest("[data-quick]");
  if (q) {
    const [sid, n, st] = q.dataset.quick.split("|");
    const s = SUBJECTS.find((x) => x.id === sid);
    setR(s, +n, +st, today());
    toast(`R${st} done · ${s.rows[n - 1].name}`, () => setR(s, +n, +st, null));
    render();
    return;
  }
  const c = t.closest("[data-cell]");
  if (c) {
    const [sid, n, st] = c.dataset.cell.split("|");
    const s = SUBJECTS.find((x) => x.id === sid);
    if (getR(s, +n)[st]) openPop(c, sid, +n, +st);
    else {
      setR(s, +n, +st, today());
      toast(`R${st} marked done today`, () => setR(s, +n, +st, null));
      render();
    }
    return;
  }
  const g = t.closest("[data-grp]");
  if (g) {
    ui.collapsed[g.dataset.grp] = !ui.collapsed[g.dataset.grp];
    render();
    return;
  }
  const f = t.closest("[data-f]");
  if (f) {
    ui.filter = f.dataset.f;
    render();
  }
});
$("pop-save").onclick = () => {
  if (!popCtx || !$("pop-d").value) return;
  setR(popCtx.s, popCtx.n, popCtx.st, $("pop-d").value);
  closePop();
  render();
};
$("pop-clear").onclick = () => {
  if (!popCtx) return;
  setR(popCtx.s, popCtx.n, popCtx.st, null);
  closePop();
  render();
};
$("pop-x").onclick = closePop;
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePop();
});
document.addEventListener("input", (e) => {
  if (e.target.id === "q") {
    ui.q = e.target.value;
    render();
  }
  if (e.target.id === "notes") {
    S.notes = e.target.value;
    clearTimeout(render.h);
    render.h = setTimeout(save, 300);
  }
});
document.addEventListener("change", (e) => {
  const caForm = e.target.closest("[data-ca-review]");
  if (caForm) {
    const key = caForm.dataset.caReview;
    const date = caForm.d.value || (caForm.dn.checked ? today() : "");
    S.l[key] = { date, done: caForm.dn.checked };
    save();
    render();
    return;
  }
  const f = e.target.closest("[data-lform]");
  if (!f) return;
  const [sid, lv] = f.dataset.lform.split("|");
  const s = SUBJECTS.find((x) => x.id === sid);
  const d = f.d.value,
    sc =
      !f.sc || f.sc.value === ""
        ? ""
        : Math.max(0, Math.min(+f.sc.max, +f.sc.value));
  let done = f.dn.checked;
  if (done && !d) {
    f.d.value = today();
  }
  setL(s, +lv, { date: f.d.value, score: sc, done });
  render();
});
$("menu").onclick = () => $("side").classList.toggle("open");
$("theme").onclick = () => {
  const d = document.documentElement;
  const n = d.dataset.theme === "dark" ? "light" : "dark";
  d.dataset.theme = n;
  try {
    localStorage.setItem("urbt-theme", n);
  } catch (e) {}
};
$("export").onclick = () => {
  const blob = new Blob([JSON.stringify(S)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `revision-tracker-${today()}.json`;
  a.click();
  try {
    navigator.clipboard.writeText(JSON.stringify(S)).then(
      () => toast("Backup downloaded and copied to clipboard"),
      () => toast("Backup downloaded"),
    );
  } catch (er) {
    toast("Backup downloaded");
  }
};
$("import").onchange = (e) => {
  const f = e.target.files[0];
  if (!f) return;
  f.text()
    .then((t) => {
      const x = JSON.parse(t);
      if (x && x.r && x.l) {
        S = Object.assign({ notes: "" }, x);
        save();
        render();
        toast("Backup imported");
      } else toast("Not a valid backup");
    })
    .catch(() => toast("Could not read file"));
};
$("reset").onclick = () => {
  if ($("reset").dataset.arm) {
    S = { r: {}, l: {}, notes: "" };
    save();
    render();
    delete $("reset").dataset.arm;
    $("reset").textContent = "Reset all";
    toast("All progress cleared");
  } else {
    $("reset").dataset.arm = 1;
    $("reset").textContent = "Click again to confirm";
    setTimeout(() => {
      delete $("reset").dataset.arm;
      $("reset").textContent = "Reset all";
    }, 4000);
  }
};
addEventListener("hashchange", () => {
  route = (location.hash || "#home").slice(1);
  if (!SECTIONS.some((x) => x[0] === route)) route = "home";
  ui.q = "";
  ui.filter = "all";
  render();
  scrollTo(0, 0);
});
if (!SECTIONS.some((x) => x[0] === route)) route = "home";
(function () {
  let th = null;
  try {
    th = localStorage.getItem("urbt-theme");
  } catch (e) {}
  if (!th && matchMedia("(prefers-color-scheme:dark)").matches) th = "dark";
  if (th) document.documentElement.dataset.theme = th;
})();
render();
