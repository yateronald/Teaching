/**
 * Server side of the learner's study habits (frontend/src/learn/habits/model.ts):
 * daily goal, seconds studied per day, streak freezes, welcome answers,
 * celebrated modules, the word deck (spaced repetition) and the mistakes
 * notebook. Part of the progress JSON of learn_user_progress.
 *
 * Every field is rebuilt from scratch: unknown keys are dropped, strings are
 * cut and stripped of control characters, numbers are clamped, record keys
 * must match a strict pattern, and every collection is capped. Merging is
 * monotonic (the latest review of a word wins, days are unions, counters keep
 * their maximum), so a stale tab can never erase newer work.
 */

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const KEY_RE = /^[a-z][a-z0-9]{1,15}$/;
const ID_RE = /^[a-zA-Z0-9.:_-]{1,120}$/;
const CEL_RE = /^[a-zA-Z0-9.:_-]{1,120}$/;
const FREEZE_RE = /^\d{4}-\d{2}-\d{2}\+\d{1,4}$/;
const LEVELS = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'test']);
const REASONS = new Set(['exam', 'work', 'travel', 'life', 'school', 'culture']);
// A daily goal is a preset or the learner's own number of minutes (5 to 240: under 5
// minutes would make the daily-goal points too easy).
const goalOk = (n) => Number.isInteger(n) && n >= 5 && n <= 240;
const STEP_KINDS = new Set(['mcq', 'fill', 'order', 'match', 'categorize', 'dictation', 'conjugate', 'hotspot', 'dialogue', 'speak', 'write', 'flashcards', 'concept']);

const MAX_WORDS = 2000;
const MAX_MISTAKES = 400;
const TIME_DAYS = 120;
const MAX_DAY_SECONDS = 6 * 60 * 60;
const MAX_TS = 1e14;

const isObj = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const num = (v, min, max, fallback = 0) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};
const int = (v, min, max, fallback = 0) => Math.round(num(v, min, max, fallback));
const str = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max) : '');
const path = (v) => {
    const s = str(v, 240);
    return /^\/(learn|fr\/apprendre)\//.test(s) && !s.includes('//') ? s : '';
};

function cleanCard(raw) {
    if (!isObj(raw)) return null;
    const w = str(raw.w, 80);
    if (!w) return null;
    const card = {
        w,
        a: int(raw.a, 0, MAX_TS, 0),
        d: int(raw.d, 0, MAX_TS, 0),
        t: int(raw.t, 0, MAX_TS, 0),
        i: int(raw.i, 0, 730, 0),
        z: int(raw.z, 130, 300, 250),
        r: int(raw.r, 0, 100000, 0),
        l: int(raw.l, 0, 100000, 0),
    };
    const e = str(raw.e, 120); if (e) card.e = e;
    const f = str(raw.f, 120); if (f) card.f = f;
    const x = str(raw.x, 160); if (x) card.x = x;
    const s = str(raw.s, 120); if (s && ID_RE.test(s)) card.s = s;
    const p = path(raw.p); if (p) card.p = p;
    const o = int(raw.o, 0, MAX_TS, 0); if (o) card.o = o;
    if (raw.m === 1 || raw.m === true) card.m = 1;
    if (raw.x0 === 1 || raw.x0 === true) card.x0 = 1;
    return card;
}

function cleanMistake(raw) {
    if (!isObj(raw)) return null;
    const l = str(raw.l, 120);
    const c = str(raw.c, 80);
    const k = str(raw.k, 16);
    const q = str(raw.q, 200);
    const p = path(raw.p);
    if (!ID_RE.test(l) || !ID_RE.test(c) || !STEP_KINDS.has(k) || !q || !p) return null;
    const out = {
        l, c, k, q, p,
        i: int(raw.i, 0, 500, 0),
        n: int(raw.n, 1, 100000, 1),
        a: int(raw.a, 0, MAX_TS, 0),
        t: int(raw.t, 0, MAX_TS, 0),
        fx: int(raw.fx, 0, MAX_TS, 0),
    };
    const ans = str(raw.ans, 200); if (ans) out.ans = ans;
    const lt = str(raw.lt, 120); if (lt) out.lt = lt;
    return out;
}

function capRecord(rec, max, at) {
    const entries = Object.entries(rec);
    if (entries.length <= max) return rec;
    entries.sort((x, y) => at(y[1]) - at(x[1]));
    return Object.fromEntries(entries.slice(0, max));
}

const cardTime = (c) => Math.max(c.t, c.x0 ? c.d : 0);

function mergeWords(cur, inc) {
    const out = {};
    for (const src of [cur, inc]) {
        if (!isObj(src)) continue;
        for (const [k, raw] of Object.entries(src).slice(0, MAX_WORDS * 2)) {
            if (!KEY_RE.test(k)) continue;
            const card = cleanCard(raw);
            if (!card) continue;
            const prev = out[k];
            if (!prev) { out[k] = card; continue; }
            const pick = cardTime(card) > cardTime(prev) || (cardTime(card) === cardTime(prev) && card.r > prev.r) ? card : prev;
            out[k] = { ...pick, a: Math.min(prev.a || pick.a, card.a || pick.a) };
        }
    }
    return capRecord(out, MAX_WORDS, c => (c.x0 ? 0 : Math.max(c.t, c.a)));
}

function mergeMistakes(cur, inc) {
    const out = {};
    for (const src of [cur, inc]) {
        if (!isObj(src)) continue;
        for (const [k, raw] of Object.entries(src).slice(0, MAX_MISTAKES * 2)) {
            if (!KEY_RE.test(k)) continue;
            const m = cleanMistake(raw);
            if (!m) continue;
            const prev = out[k];
            if (!prev) { out[k] = m; continue; }
            const latest = m.t >= prev.t ? m : prev;
            out[k] = { ...latest, n: Math.max(prev.n, m.n), a: Math.min(prev.a, m.a), t: Math.max(prev.t, m.t), fx: latest.fx };
        }
    }
    return capRecord(out, MAX_MISTAKES, m => m.t);
}

function mergeTime(cur, inc) {
    const out = {};
    // A day still to come has no study time (the learner's own day may be one ahead of the server's).
    const latest = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
    for (const src of [cur, inc]) {
        if (!isObj(src)) continue;
        for (const [d, s] of Object.entries(src).slice(0, TIME_DAYS * 2)) {
            if (!DAY_RE.test(d) || d > latest) continue;
            out[d] = Math.max(out[d] || 0, int(s, 0, MAX_DAY_SECONDS, 0));
        }
    }
    const keys = Object.keys(out).sort();
    for (const k of keys.slice(0, Math.max(0, keys.length - TIME_DAYS))) delete out[k];
    return out;
}

function mergeFreeze(cur, inc) {
    const earned = new Set();
    const used = new Set();
    for (const src of [cur, inc]) {
        if (!isObj(src)) continue;
        for (const e of Array.isArray(src.earned) ? src.earned.slice(0, 120) : []) if (typeof e === 'string' && FREEZE_RE.test(e)) earned.add(e);
        for (const u of Array.isArray(src.used) ? src.used.slice(0, 120) : []) if (typeof u === 'string' && DAY_RE.test(u)) used.add(u);
    }
    return { earned: [...earned].slice(-60), used: [...used].sort().slice(-60) };
}

function cleanOnboarding(raw) {
    if (!isObj(raw) || !REASONS.has(raw.reason) || !LEVELS.has(raw.level) || !goalOk(Number(raw.minutes))) return null;
    return { reason: raw.reason, level: raw.level, minutes: Number(raw.minutes), at: int(raw.at, 0, MAX_TS, 0) };
}

/** The habit fields of a merged progress (only the keys that have something). */
function mergeHabits(cur, inc) {
    const c = isObj(cur) ? cur : {};
    const i = isObj(inc) ? inc : {};
    const out = {};

    const curGoal = goalOk(Number(c.dailyGoal)) ? Number(c.dailyGoal) : null;
    const incGoal = goalOk(Number(i.dailyGoal)) ? Number(i.dailyGoal) : null;
    const curAt = int(c.dailyGoalAt, 0, MAX_TS, 0);
    const incAt = int(i.dailyGoalAt, 0, MAX_TS, 0);
    if (incGoal && (!curGoal || incAt >= curAt)) { out.dailyGoal = incGoal; out.dailyGoalAt = Math.max(curAt, incAt); }
    else if (curGoal) { out.dailyGoal = curGoal; out.dailyGoalAt = curAt; }

    const time = mergeTime(c.time, i.time);
    if (Object.keys(time).length) out.time = time;

    const freeze = mergeFreeze(c.freeze, i.freeze);
    if (freeze.earned.length || freeze.used.length) out.freeze = freeze;

    const co = cleanOnboarding(c.onboarding);
    const io = cleanOnboarding(i.onboarding);
    const ob = !io ? co : (!co || io.at >= co.at ? io : co);
    if (ob) out.onboarding = ob;

    const celebrated = [...new Set([
        ...(Array.isArray(c.celebrated) ? c.celebrated : []),
        ...(Array.isArray(i.celebrated) ? i.celebrated.slice(0, 600) : []),
    ].filter(x => typeof x === 'string' && CEL_RE.test(x)))].slice(-300);
    if (celebrated.length) out.celebrated = celebrated;

    const words = mergeWords(c.words, i.words);
    if (Object.keys(words).length) out.words = words;

    const mistakes = mergeMistakes(c.mistakes, i.mistakes);
    if (Object.keys(mistakes).length) out.mistakes = mistakes;

    return out;
}

// ── Reading habits on the server (reminder emails, admin insights) ──

const dayOf = (date, tz) => {
    try {
        return new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'UTC', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
    } catch {
        return date.toISOString().slice(0, 10);
    }
};

function shiftDay(day, n) {
    const [y, m, d] = day.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

/** Streak up to `today` (or yesterday), counting freezes, like the website does. */
function streakOf(progress, today) {
    const set = new Set([
        ...(Array.isArray(progress?.days) ? progress.days : []),
        ...(Array.isArray(progress?.freeze?.used) ? progress.freeze.used : []),
    ]);
    let cursor = set.has(today) ? today : shiftDay(today, -1);
    let n = 0;
    while (set.has(cursor) && n < 5000) { n++; cursor = shiftDay(cursor, -1); }
    return n;
}

module.exports = { mergeHabits, streakOf, dayOf, shiftDay, MAX_WORDS, MAX_MISTAKES };
