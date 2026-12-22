/**
 * Monotonic, non-destructive merge helpers for learner progress, practice
 * activities, and guided study-path state.
 *
 * Guarantees that partial payloads (PATCH), stale browser tabs, or repeated
 * syncs never erase existing server scores, XP, streak days, or completion
 * history.
 */

const { mergeHabits } = require('./learnHabitsMerge');

const EMPTY_PROGRESS = Object.freeze({ v: 1, lessons: {}, finals: {}, xp: 0, days: [], badges: [] });
const EMPTY_PRACTICE = Object.freeze({ dialogues: {}, ear: {}, dictations: {}, docs: {}, missions: {} });

const VALID_GOALS = new Set(['complete', 'exams', 'tcf', 'tef', 'diploma', 'fluency']);
const VALID_LEVELS = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const VALID_RECENT_KINDS = new Set([
    'lesson', 'final', 'course_test', 'placement',
    'text', 'mission', 'dialogue', 'ear', 'doc', 'dictation', 'drill',
    'game', 'story', 'daily',
]);
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const SAFE_KEY_RE = /^[a-zA-Z0-9.:_-]{1,120}$/;

const LIMITS = Object.freeze({
    lessons: 10000,
    finals: 2000,
    texts: 1000,
    courseTests: 500,
    games: 100,
    story: 500,
    videos: 1000,
    days: 365,
    badges: 60,
    recent: 60,
    dialogues: 1000,
    ear: 1000,
    dictations: 1000,
    docs: 1000,
    missions: 1000,
    drills: 1000,
});

const isObj = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const cleanNum = (v, min, max, fallback = 0) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
};
const cleanStr = (v, max = 160) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, '').trim().slice(0, max) : '');

function cleanRecentItem(raw) {
    if (!isObj(raw)) return null;
    const id = cleanStr(raw.id, 120);
    const kind = cleanStr(raw.kind, 24);
    const title = cleanStr(raw.title, 180);
    if (!id || !SAFE_KEY_RE.test(id) || !VALID_RECENT_KINDS.has(kind) || !title) return null;
    const at = Math.round(cleanNum(raw.at, 0, 1e14, 0));
    if (at <= 0) return null;

    const item = {
        id,
        kind,
        title,
        path: cleanStr(raw.path, 240) || '/learn/',
        at,
    };
    const subtitle = cleanStr(raw.subtitle, 160);
    if (subtitle) item.subtitle = subtitle;
    if (raw.score !== undefined && raw.score !== null && Number.isFinite(Number(raw.score))) {
        item.score = cleanNum(raw.score, 0, 1e6, 0);
    }
    if (raw.maxScore !== undefined && raw.maxScore !== null && Number.isFinite(Number(raw.maxScore))) {
        item.maxScore = cleanNum(raw.maxScore, 1, 1e6, 1);
    }
    if (raw.pct !== undefined && raw.pct !== null && Number.isFinite(Number(raw.pct))) {
        item.pct = Math.round(cleanNum(raw.pct, 0, 100, 0));
    }
    if (raw.xp !== undefined && raw.xp !== null && Number.isFinite(Number(raw.xp))) {
        item.xp = Math.round(cleanNum(raw.xp, 0, 1e5, 0));
    }
    return item;
}

function isoDayFromMs(ms) {
    const n = Number(ms);
    if (!Number.isFinite(n) || n <= 0) return '1970-01-01';
    return new Date(n).toISOString().slice(0, 10);
}

function mergeRecentLists(curList, incList) {
    const byKey = new Map();
    const ingest = (arr) => {
        if (!Array.isArray(arr)) return;
        for (const raw of arr.slice(0, LIMITS.recent * 2)) {
            const item = cleanRecentItem(raw);
            if (!item) continue;
            const dayKey = isoDayFromMs(item.at);
            const key = `${item.kind}:${item.id}:${dayKey}`;
            const prev = byKey.get(key);
            if (!prev || item.at > prev.at || (item.pct ?? -1) > (prev.pct ?? -1) || (item.score !== undefined && prev.score === undefined)) {
                byKey.set(key, item);
            }
        }
    };
    ingest(curList);
    ingest(incList);
    return [...byKey.values()]
        .sort((a, b) => b.at - a.at)
        .slice(0, LIMITS.recent);
}

function mergeProgress(curRaw, incRaw) {
    const cur = isObj(curRaw) ? curRaw : EMPTY_PROGRESS;
    const inc = isObj(incRaw) ? incRaw : {};

    const lessons = { ...(isObj(cur.lessons) ? cur.lessons : {}) };
    if (isObj(inc.lessons)) {
        for (const [k, v] of Object.entries(inc.lessons).slice(0, LIMITS.lessons)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = lessons[k];
            const best = cleanNum(v.best, 0, 1, 0);
            const at = cleanNum(v.at, 0, 1e14, prev?.at || Date.now());
            const attempts = Math.round(cleanNum(v.attempts, 0, 100000, 1));
            lessons[k] = {
                best: Math.max(cleanNum(prev?.best, 0, 1, 0), best),
                at: Math.max(cleanNum(prev?.at, 0, 1e14, 0), at),
                attempts: Math.max(cleanNum(prev?.attempts, 0, 100000, 0), attempts),
            };
        }
    }

    const finals = { ...(isObj(cur.finals) ? cur.finals : {}) };
    if (isObj(inc.finals)) {
        for (const [k, v] of Object.entries(inc.finals).slice(0, LIMITS.finals)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = finals[k];
            const best = cleanNum(v.best, 0, 1, 0);
            const at = cleanNum(v.at, 0, 1e14, prev?.at || Date.now());
            finals[k] = {
                best: Math.max(cleanNum(prev?.best, 0, 1, 0), best),
                passed: Boolean(prev?.passed) || Boolean(v.passed),
                at: Math.max(cleanNum(prev?.at, 0, 1e14, 0), at),
            };
        }
    }

    const texts = { ...(isObj(cur.texts) ? cur.texts : {}) };
    if (isObj(inc.texts)) {
        for (const [k, v] of Object.entries(inc.texts).slice(0, LIMITS.texts)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = texts[k];
            const maxTotal = Math.max(
                Math.round(cleanNum(prev?.total, 1, 100, 1)),
                Math.round(cleanNum(v.total, 1, 100, prev?.total || 5)),
            );
            const best = Math.round(cleanNum(v.best, 0, maxTotal, 0));
            const at = cleanNum(v.at, 0, 1e14, prev?.at || Date.now());
            const attempts = Math.round(cleanNum(v.attempts, 0, 100000, 1));
            texts[k] = {
                best: Math.max(cleanNum(prev?.best, 0, maxTotal, 0), best),
                total: maxTotal,
                at: Math.max(cleanNum(prev?.at, 0, 1e14, 0), at),
                attempts: Math.max(cleanNum(prev?.attempts, 0, 100000, 0), attempts),
            };
        }
    }

    const courseTests = { ...(isObj(cur.courseTests) ? cur.courseTests : {}) };
    if (isObj(inc.courseTests)) {
        for (const [k, v] of Object.entries(inc.courseTests).slice(0, LIMITS.courseTests)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v) || !VALID_LEVELS.has(v.level)) continue;
            const prev = courseTests[k];
            const at = cleanNum(v.at, 0, 1e14, prev?.at || Date.now());
            if (!prev || at >= cleanNum(prev.at, 0, 1e14, 0)) courseTests[k] = { level: v.level, at };
        }
    }

    const games = { ...(isObj(cur.games) ? cur.games : {}) };
    if (isObj(inc.games)) {
        for (const [k, v] of Object.entries(inc.games).slice(0, LIMITS.games)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = games[k];
            games[k] = {
                best: Math.max(cleanNum(prev?.best, 0, 1e6, 0), cleanNum(v.best, 0, 1e6, 0)),
                plays: Math.max(Math.round(cleanNum(prev?.plays, 0, 1e6, 0)), Math.round(cleanNum(v.plays, 0, 1e6, 0))),
                at: Math.max(cleanNum(prev?.at, 0, 1e14, 0), cleanNum(v.at, 0, 1e14, prev?.at || Date.now())),
            };
        }
    }

    const story = { ...(isObj(cur.story) ? cur.story : {}) };
    if (isObj(inc.story)) {
        for (const [k, v] of Object.entries(inc.story).slice(0, LIMITS.story)) {
            if (!SAFE_KEY_RE.test(k)) continue;
            story[k] = Math.max(cleanNum(story[k], 0, 3, 0), Math.round(cleanNum(v, 0, 3, 0)));
        }
    }

    // Course videos: the latest position, how far it was watched, and when the end was reached.
    const videos = { ...(isObj(cur.videos) ? cur.videos : {}) };
    if (isObj(inc.videos)) {
        for (const [k, v] of Object.entries(inc.videos).slice(0, LIMITS.videos)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = isObj(videos[k]) ? videos[k] : undefined;
            const at = cleanNum(v.at, 0, 1e14, 0);
            const prevAt = cleanNum(prev?.at, 0, 1e14, 0);
            const done = Math.max(cleanNum(prev?.done, 0, 1e14, 0), cleanNum(v.done, 0, 1e14, 0));
            videos[k] = {
                sec: cleanNum(!prev || at >= prevAt ? v.sec : prev.sec, 0, 36000, 0),
                max: Math.max(cleanNum(prev?.max, 0, 36000, 0), cleanNum(v.max, 0, 36000, 0)),
                at: Math.max(prevAt, at),
                ...(done ? { done } : {}),
            };
        }
    }

    const daySet = new Set([
        ...(Array.isArray(cur.days) ? cur.days : []).filter(d => typeof d === 'string' && DAY_RE.test(d)),
        ...(Array.isArray(inc.days) ? inc.days : []).filter(d => typeof d === 'string' && DAY_RE.test(d)),
    ]);
    const days = [...daySet].sort().slice(-LIMITS.days);

    const badgeSet = new Set([
        ...(Array.isArray(cur.badges) ? cur.badges : []).filter(b => typeof b === 'string' && SAFE_KEY_RE.test(b)),
        ...(Array.isArray(inc.badges) ? inc.badges : []).filter(b => typeof b === 'string' && SAFE_KEY_RE.test(b)),
    ]);
    const badges = [...badgeSet].slice(0, LIMITS.badges);

    let placement = isObj(cur.placement) ? cur.placement : undefined;
    if (isObj(inc.placement) && VALID_LEVELS.has(inc.placement.level)) {
        const incAt = cleanNum(inc.placement.at, 0, 1e14, Date.now());
        if (!placement || incAt >= cleanNum(placement.at, 0, 1e14, 0)) {
            placement = { level: inc.placement.level, score: cleanNum(inc.placement.score, 0, 1, 0), at: incAt };
        }
    }

    let last = isObj(cur.last) ? cur.last : undefined;
    if (isObj(inc.last) && typeof inc.last.path === 'string') {
        const incAt = cleanNum(inc.last.at, 0, 1e14, Date.now());
        if (!last || incAt >= cleanNum(last.at, 0, 1e14, 0)) {
            last = {
                path: cleanStr(inc.last.path, 220),
                title: cleanStr(inc.last.title, 160),
                course: cleanStr(inc.last.course, 160),
                at: incAt,
            };
        }
    }

    let daily = isObj(cur.daily) ? cur.daily : undefined;
    if (isObj(inc.daily) && typeof inc.daily.day === 'string' && DAY_RE.test(inc.daily.day)) {
        const incGuesses = Array.isArray(inc.daily.guesses) ? inc.daily.guesses.slice(0, 12).map(g => cleanStr(g, 60)) : [];
        const curGuesses = Array.isArray(daily?.guesses) ? daily.guesses : [];
        const sameDay = daily && inc.daily.day === daily.day;
        const newerDay = !daily || inc.daily.day > (daily.day || '');
        if (newerDay || sameDay) {
            const pickIncGuesses = newerDay
                || Boolean(inc.daily.won && !daily.won)
                || (Boolean(inc.daily.won) === Boolean(daily.won) && incGuesses.length >= curGuesses.length);
            const nextGuesses = pickIncGuesses ? incGuesses : curGuesses;
            const nextWon = newerDay ? Boolean(inc.daily.won) : (Boolean(daily.won) || Boolean(inc.daily.won));
            const nextLastWin = typeof inc.daily.lastWin === 'string' && DAY_RE.test(inc.daily.lastWin)
                ? (!daily?.lastWin || inc.daily.lastWin >= daily.lastWin ? inc.daily.lastWin : daily.lastWin)
                : daily?.lastWin;
            daily = {
                day: inc.daily.day,
                guesses: nextGuesses,
                won: nextWon,
                streak: newerDay
                    ? Math.round(cleanNum(inc.daily.streak, 0, 5000, daily?.streak || 0))
                    : Math.max(Math.round(cleanNum(daily?.streak, 0, 5000, 0)), Math.round(cleanNum(inc.daily.streak, 0, 5000, 0))),
                ...(nextLastWin ? { lastWin: nextLastWin } : {}),
                wins: Math.max(Math.round(cleanNum(daily?.wins, 0, 5000, 0)), Math.round(cleanNum(inc.daily.wins, 0, 5000, 0))),
            };
        }
    }

    const recent = mergeRecentLists(cur.recent, inc.recent);
    const storyVoice = inc.storyVoice === 'm' || inc.storyVoice === 'f' ? inc.storyVoice : (cur.storyVoice === 'm' ? 'm' : 'f');
    const name = cleanStr(inc.name, 60) || cleanStr(cur.name, 60) || undefined;

    const validWeeklyGoal = (v) => Number.isInteger(Number(v)) && Number(v) >= 1 && Number(v) <= 7;
    const curGoalAt = cleanNum(cur.weeklyGoalAt, 0, 1e14, 0);
    const incGoalAt = cleanNum(inc.weeklyGoalAt, 0, 1e14, 0);
    let weeklyGoal = validWeeklyGoal(cur.weeklyGoal) ? Number(cur.weeklyGoal) : undefined;
    let weeklyGoalAt = curGoalAt > 0 ? curGoalAt : undefined;
    if (validWeeklyGoal(inc.weeklyGoal) && (!weeklyGoal || incGoalAt >= curGoalAt)) {
        weeklyGoal = Number(inc.weeklyGoal);
        weeklyGoalAt = Math.max(curGoalAt, incGoalAt || Date.now());
    }

    return {
        v: 1,
        lessons,
        finals,
        xp: Math.round(Math.max(cleanNum(cur.xp, 0, 1e8, 0), cleanNum(inc.xp, 0, 1e8, 0))),
        days,
        badges,
        ...(recent.length ? { recent } : {}),
        ...(Object.keys(texts).length ? { texts } : {}),
        ...(Object.keys(courseTests).length ? { courseTests } : {}),
        ...(Object.keys(games).length ? { games } : {}),
        ...(Object.keys(story).length ? { story } : {}),
        ...(Object.keys(videos).length ? { videos } : {}),
        ...(placement ? { placement } : {}),
        ...(daily ? { daily } : {}),
        ...(last ? { last } : {}),
        ...(name ? { name } : {}),
        ...(weeklyGoal ? { weeklyGoal, weeklyGoalAt } : {}),
        // Daily goal, time, freezes, welcome answers, word deck, mistakes (learnHabitsMerge.js).
        ...mergeHabits(cur, inc),
        storyVoice,
    };
}

/** One result of a practice: points, out of how many, and when. */
function cleanDrill(raw, fallbackAt) {
    const of = Math.round(cleanNum(raw.of, 1, 1000, 1));
    return { got: Math.round(cleanNum(raw.got, 0, of, 0)), of, at: cleanNum(raw.at, 0, 1e14, fallbackAt) };
}

function mergePractice(curRaw, incRaw) {
    const cur = isObj(curRaw) ? curRaw : EMPTY_PRACTICE;
    const inc = isObj(incRaw) ? incRaw : {};

    const dialogues = { ...(isObj(cur.dialogues) ? cur.dialogues : {}) };
    if (isObj(inc.dialogues)) {
        for (const [k, v] of Object.entries(inc.dialogues).slice(0, LIMITS.dialogues)) {
            if (!SAFE_KEY_RE.test(k) || !Array.isArray(v) || v.length < 2) continue;
            const prev = dialogues[k];
            const score = Math.round(cleanNum(v[0], 0, 100, 0));
            const total = Math.round(cleanNum(v[1], 1, 100, 1));
            const prevScore = Array.isArray(prev) ? Math.round(cleanNum(prev[0], 0, 100, 0)) : -1;
            const prevTotal = Array.isArray(prev) ? Math.round(cleanNum(prev[1], 1, 100, 1)) : 1;
            dialogues[k] = [Math.max(prevScore, score), Math.max(prevTotal, total)];
        }
    }

    const dialogueAt = { ...(isObj(cur.dialogueAt) ? cur.dialogueAt : {}) };
    if (isObj(inc.dialogueAt)) {
        for (const [k, v] of Object.entries(inc.dialogueAt).slice(0, LIMITS.dialogues)) {
            if (!SAFE_KEY_RE.test(k)) continue;
            const at = cleanNum(v, 0, 1e14, 0);
            if (at > 0) dialogueAt[k] = Math.max(cleanNum(dialogueAt[k], 0, 1e14, 0), at);
        }
    }

    const ear = { ...(isObj(cur.ear) ? cur.ear : {}) };
    if (isObj(inc.ear)) {
        for (const [k, v] of Object.entries(inc.ear).slice(0, LIMITS.ear)) {
            if (!SAFE_KEY_RE.test(k)) continue;
            ear[k] = Math.max(cleanNum(ear[k], 0, 100, 0), Math.round(cleanNum(v, 0, 100, 0)));
        }
    }

    const earAt = { ...(isObj(cur.earAt) ? cur.earAt : {}) };
    if (isObj(inc.earAt)) {
        for (const [k, v] of Object.entries(inc.earAt).slice(0, LIMITS.ear)) {
            if (!SAFE_KEY_RE.test(k)) continue;
            const at = cleanNum(v, 0, 1e14, 0);
            if (at > 0) earAt[k] = Math.max(cleanNum(earAt[k], 0, 1e14, 0), at);
        }
    }

    const dictations = { ...(isObj(cur.dictations) ? cur.dictations : {}) };
    if (isObj(inc.dictations)) {
        for (const [k, v] of Object.entries(inc.dictations).slice(0, LIMITS.dictations)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = dictations[k];
            const grade = cleanNum(v.grade, 0, 20, 0);
            const pct = cleanNum(v.pct, 0, 100, 0);
            const attempts = Math.round(cleanNum(v.attempts, 0, 100000, 1));
            const at = cleanNum(v.at, 0, 1e14, prev?.at || Date.now());
            const mode = ['guided', 'sentence', 'challenge', 'exam'].includes(v.mode) ? v.mode : (prev?.mode || 'guided');
            dictations[k] = {
                grade: Math.max(cleanNum(prev?.grade, 0, 20, 0), grade),
                pct: Math.max(cleanNum(prev?.pct, 0, 100, 0), pct),
                mode: grade >= cleanNum(prev?.grade, 0, 20, 0) ? mode : (prev?.mode || mode),
                attempts: Math.max(cleanNum(prev?.attempts, 0, 100000, 0), attempts),
                at: Math.max(cleanNum(prev?.at, 0, 1e14, 0), at),
            };
        }
    }

    const docs = { ...(isObj(cur.docs) ? cur.docs : {}) };
    if (isObj(inc.docs)) {
        for (const [k, v] of Object.entries(inc.docs).slice(0, LIMITS.docs)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = docs[k];
            const maxTotal = Math.max(
                Math.round(cleanNum(prev?.total, 1, 100, 1)),
                Math.round(cleanNum(v.total, 1, 100, prev?.total || 1)),
            );
            const correct = Math.round(cleanNum(v.correct, 0, maxTotal, 0));
            const at = cleanNum(v.at, 0, 1e14, prev?.at || Date.now());
            docs[k] = {
                correct: Math.max(cleanNum(prev?.correct, 0, maxTotal, 0), correct),
                total: maxTotal,
                at: Math.max(cleanNum(prev?.at, 0, 1e14, 0), at),
            };
        }
    }

    const missions = { ...(isObj(cur.missions) ? cur.missions : {}) };
    if (isObj(inc.missions)) {
        for (const [k, v] of Object.entries(inc.missions).slice(0, LIMITS.missions)) {
            if (!SAFE_KEY_RE.test(k)) continue;
            const prevAt = cleanNum(missions[k], 0, 1e14, 0);
            const at = cleanNum(v, 0, 1e14, prevAt || Date.now());
            if (at > 0 && (!prevAt || at > prevAt)) missions[k] = at;
        }
    }

    // Grammar and vocabulary practice: the best result of each one, and the last time it was done.
    const drills = { ...(isObj(cur.drills) ? cur.drills : {}) };
    if (isObj(inc.drills)) {
        for (const [k, v] of Object.entries(inc.drills).slice(0, LIMITS.drills)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = isObj(drills[k]) ? drills[k] : undefined;
            const next = cleanDrill(v, prev?.at || Date.now());
            if (!prev) { drills[k] = next; continue; }
            const known = cleanDrill(prev, 0);
            const best = next.got / next.of > known.got / known.of ? next : known;
            drills[k] = { got: best.got, of: best.of, at: Math.max(known.at, next.at) };
        }
        // An account keeps a bounded number of results, the latest ones.
        const kept = Object.entries(drills);
        if (kept.length > LIMITS.drills) {
            kept.sort((a, b) => cleanNum(b[1]?.at, 0, 1e14, 0) - cleanNum(a[1]?.at, 0, 1e14, 0));
            kept.slice(LIMITS.drills).forEach(([k]) => { delete drills[k]; });
        }
    }

    return {
        dialogues,
        ear,
        dictations,
        docs,
        missions,
        ...(Object.keys(dialogueAt).length ? { dialogueAt } : {}),
        ...(Object.keys(earAt).length ? { earAt } : {}),
        ...(Object.keys(drills).length ? { drills } : {}),
    };
}

function mergeStudyPath(cur, inc) {
    const valid = (x) => isObj(x) && VALID_GOALS.has(x.goal) && VALID_LEVELS.has(x.level);
    const c = valid(cur) ? cur : null;
    const i = valid(inc) ? inc : null;
    if (!i) return c;
    if (!c) {
        return {
            goal: i.goal,
            level: i.level,
            picked: Boolean(i.picked),
            updatedAt: cleanNum(i.updatedAt, 0, 1e14, Date.now()),
        };
    }
    const iAt = cleanNum(i.updatedAt, 0, 1e14, 0);
    const cAt = cleanNum(c.updatedAt, 0, 1e14, 0);
    // Never let an unpicked default snapshot erase an explicitly picked study path.
    if (c.picked && !i.picked && iAt === 0) return c;
    if (iAt >= cAt || (i.picked && !c.picked)) {
        return {
            goal: i.goal,
            level: i.level,
            picked: Boolean(i.picked) || Boolean(c.picked),
            updatedAt: Math.max(iAt, cAt, Date.now()),
        };
    }
    return c;
}

/**
 * Extracts deduplicated, audit-ready activity rows for PostgreSQL `learn_activity_events`
 * from merged progress + practice state (capped at 200 most recent events).
 */
function extractActivityEvents(progressRaw, practiceRaw) {
    const p = isObj(progressRaw) ? progressRaw : EMPTY_PROGRESS;
    const pr = isObj(practiceRaw) ? practiceRaw : EMPTY_PRACTICE;
    const byKey = new Map();

    const putEvent = (ev) => {
        if (!ev || !ev.kind || !ev.itemId || !SAFE_KEY_RE.test(ev.itemId)) return;
        const at = cleanNum(ev.at, 0, 1e14, 0);
        if (at <= 0) return;
        const dayKey = isoDayFromMs(at);
        const eventKey = `${ev.kind}:${ev.itemId}:${dayKey}`.slice(0, 160);
        const existing = byKey.get(eventKey);
        if (!existing || at > existing.at || (ev.pct ?? -1) > (existing.pct ?? -1)) {
            byKey.set(eventKey, {
                eventKey,
                kind: cleanStr(ev.kind, 24),
                itemId: cleanStr(ev.itemId, 120),
                title: cleanStr(ev.title, 200) || cleanStr(ev.itemId, 120),
                subtitle: cleanStr(ev.subtitle, 180) || null,
                path: cleanStr(ev.path, 260) || null,
                score: ev.score !== undefined && ev.score !== null && Number.isFinite(Number(ev.score)) ? Number(ev.score) : null,
                maxScore: ev.maxScore !== undefined && ev.maxScore !== null && Number.isFinite(Number(ev.maxScore)) ? Number(ev.maxScore) : null,
                pct: ev.pct !== undefined && ev.pct !== null && Number.isFinite(Number(ev.pct)) ? Math.round(cleanNum(ev.pct, 0, 100, 0)) : null,
                xp: Math.round(cleanNum(ev.xp, 0, 1e5, 0)),
                at,
                occurredAtIso: new Date(at).toISOString(),
            });
        }
    };

    if (Array.isArray(p.recent)) {
        for (const r of p.recent) {
            const item = cleanRecentItem(r);
            if (!item) continue;
            putEvent({
                kind: item.kind,
                itemId: item.id,
                title: item.title,
                subtitle: item.subtitle,
                path: item.path,
                score: item.score,
                maxScore: item.maxScore,
                pct: item.pct,
                xp: item.xp,
                at: item.at,
            });
        }
    }

    for (const [id, r] of Object.entries(isObj(p.lessons) ? p.lessons : {})) {
        if (!isObj(r) || !r.at) continue;
        putEvent({ kind: 'lesson', itemId: id, title: id, pct: Math.round(cleanNum(r.best, 0, 1, 0) * 100), at: r.at });
    }
    for (const [id, r] of Object.entries(isObj(p.finals) ? p.finals : {})) {
        if (!isObj(r) || !r.at) continue;
        putEvent({ kind: 'final', itemId: id, title: id, pct: Math.round(cleanNum(r.best, 0, 1, 0) * 100), at: r.at });
    }
    for (const [id, r] of Object.entries(isObj(p.texts) ? p.texts : {})) {
        if (!isObj(r) || !r.at) continue;
        const total = Math.max(1, Math.round(cleanNum(r.total, 1, 100, 1)));
        const best = Math.round(cleanNum(r.best, 0, total, 0));
        putEvent({ kind: 'text', itemId: id, title: id, score: best, maxScore: total, pct: Math.round((best * 100) / total), at: r.at });
    }
    for (const [id, r] of Object.entries(isObj(p.games) ? p.games : {})) {
        if (!isObj(r) || !r.at) continue;
        putEvent({ kind: 'game', itemId: id, title: id, score: r.best, at: r.at });
    }
    if (isObj(p.placement) && p.placement.at) {
        putEvent({
            kind: 'placement',
            itemId: 'placement',
            title: String(p.placement.level || 'A1'),
            pct: Math.round(cleanNum(p.placement.score, 0, 1, 0) * 100),
            at: p.placement.at,
        });
    }

    for (const [id, r] of Object.entries(isObj(pr.dictations) ? pr.dictations : {})) {
        if (!isObj(r) || !r.at) continue;
        putEvent({ kind: 'dictation', itemId: id, title: id, score: r.grade, maxScore: 20, pct: Math.round(cleanNum(r.pct, 0, 100, 0)), at: r.at });
    }
    for (const [id, r] of Object.entries(isObj(pr.docs) ? pr.docs : {})) {
        if (!isObj(r) || !r.at) continue;
        const total = Math.max(1, Math.round(cleanNum(r.total, 1, 100, 1)));
        const correct = Math.round(cleanNum(r.correct, 0, total, 0));
        putEvent({ kind: 'doc', itemId: id, title: id, score: correct, maxScore: total, pct: Math.round((correct * 100) / total), at: r.at });
    }
    const dlgAt = isObj(pr.dialogueAt) ? pr.dialogueAt : {};
    for (const [id, v] of Object.entries(isObj(pr.dialogues) ? pr.dialogues : {})) {
        if (!Array.isArray(v) || v.length < 2 || !dlgAt[id]) continue;
        const total = Math.max(1, Math.round(cleanNum(v[1], 1, 100, 1)));
        const score = Math.round(cleanNum(v[0], 0, total, 0));
        putEvent({ kind: 'dialogue', itemId: id, title: id, score, maxScore: total, pct: Math.round((score * 100) / total), at: dlgAt[id] });
    }
    const earAtMap = isObj(pr.earAt) ? pr.earAt : {};
    for (const [id, score] of Object.entries(isObj(pr.ear) ? pr.ear : {})) {
        if (!earAtMap[id]) continue;
        putEvent({ kind: 'ear', itemId: id, title: id, score: Number(score) || 0, at: earAtMap[id] });
    }
    for (const [id, at] of Object.entries(isObj(pr.missions) ? pr.missions : {})) {
        if (!at) continue;
        putEvent({ kind: 'mission', itemId: id, title: id, pct: 100, at });
    }
    for (const [id, r] of Object.entries(isObj(pr.drills) ? pr.drills : {})) {
        if (!isObj(r) || !r.at) continue;
        const { got, of, at } = cleanDrill(r, 0);
        putEvent({ kind: 'drill', itemId: id, title: id, score: got, maxScore: of, pct: Math.round((got * 100) / of), at });
    }

    return [...byKey.values()].sort((a, b) => b.at - a.at).slice(0, 200);
}

module.exports = {
    EMPTY_PROGRESS,
    EMPTY_PRACTICE,
    mergeProgress,
    mergePractice,
    mergeStudyPath,
    extractActivityEvents,
};
