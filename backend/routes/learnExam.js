/**
 * /api/learn/exam: the Exam section of the website learner's space.
 *
 *   GET  /practice                         the four skills: what is open, the learner's record
 *   GET  /browse                           what there is to practise in one skill, one level at a time:
 *                                          the series (reading, listening), or years, months and
 *                                          subjects (writing, speaking), each marked open, free or premium
 *   GET  /overview                         the exam dashboard (same figures as the Exam Simulator's own)
 *   GET  /results                          every result, newest first (filter by skill, paginated)
 *   GET  /goal        PUT /goal            the learner's exam goal
 *   POST /request                          asks the team for a plan, when it cannot be bought online
 *
 * The free series (reading and listening), and those a gift opens, run in the
 * Exam Simulator's own exam pages, shown inside the learner's space. Those pages
 * get, under /room, the addresses they already know, in the same format:
 *   GET  /room/tcf/student/:skill/series/:id                      an open series WITHOUT its answers
 *   POST /room/tcf/student/:skill/series/:id/start                opens or resumes the attempt
 *   PUT  /room/tcf/student/:skill/attempts/:attemptId/progress    saves the answers given so far
 *   POST /room/tcf/student/:skill/series/:id/submit               hands the copy in; it is graded here
 *   GET  /room/tcf/student/:skill/attempts/:attemptId/correction  correction of one of the learner's own results
 *   GET  /room/tcf/student/ce/questions/:id/image                 pictures and recordings of the free series
 *   GET  /room/tcf/student/co/questions/:id/audio|image
 *   GET  /room/tcf/student/co/series/:id/intro-audio
 *
 * How it is kept safe:
 *   - Website session only (HttpOnly cookie, checked on every request with the
 *     account's access read from the database); writes must come from the site, as JSON.
 *   - The free series are chosen by the server (FREE_SERIES per skill), and so
 *     are those a gift opens for this learner until its last day (examSeries.js:
 *     the gift holds a number, the server turns it into series, on every
 *     request). An address under /room names a series, and only these open: any
 *     other number is refused, for every account, with or without a plan, and
 *     so are its pictures and its recordings.
 *   - A free trial (learnTrials.js) opens reading and listening series the same way, and
 *     writing or speaking as an exam plan would: each skill is asked for by itself (opensAll).
 *   - A learner without a plan hands each of these series in FREE_ATTEMPTS times;
 *     the count is read again when the copy is handed in.
 *   - A test begun before a gift ended can be finished; nothing can be started after.
 *   - /browse lists names and figures only (no question, no document, no
 *     recording). "Premium" is a label there: what a plan opens is opened by
 *     the Exam Simulator, behind its own sign-in, device limit and checks.
 *   - Answer keys leave the server only inside a graded result.
 *   - The clock is the database's. A copy handed in after the time counts as it
 *     was last saved.
 *   - Everything is scoped to the signed-in learner; identifiers are whole numbers
 *     or the request is refused. Table names never come from a request.
 */
const express = require('express');
const path = require('path');
const rateLimit = require('express-rate-limit');
const { ipKeyGenerator } = require('express-rate-limit');
const site = require('../services/siteSession');
const access = require('../services/learnAccess');
const trials = require('../services/learnTrials');
const candidates = require('../services/candidateService');
const examScale = require('../services/examScale');
const aiCredits = require('../services/aiCreditService');
const examSeries = require('../services/examSeries');
const { hasTable } = require('../services/schemaFeatures');
const examSpace = require('./examSpace');
const { examRoom } = require('./tcfExamPrep');

const router = express.Router();

router.use((req, res, next) => {
    res.setHeader('Cache-Control', 'private, no-store');
    next();
});
router.use(site.siteWriteGuard);
router.use(site.siteAuth({ required: true }));

const limit = (max, windowMs = 60 * 1000) => rateLimit({
    windowMs,
    limit: max,
    keyGenerator: (req) => (req.siteUser ? `u:${req.siteUser.id}` : `ip:${ipKeyGenerator(req.ip)}`),
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests. Please wait a moment.', code: 'TOO_MANY' },
});
const HOUR = 60 * 60 * 1000;
const TEN_MINUTES = 10 * 60 * 1000;
router.use(limit(240));

const fail = (res, status, code, error, extra = {}) => res.status(status).json({ error, code, ...extra });
const intParam = (v) => { const n = Number(v); return Number.isInteger(n) && n > 0 ? n : null; };

/* ── What there is to practise ── */

// Table names come from these lists only (ROOM: services/examSeries.js), never from a request.
const { ROOM, TEST_SKILLS, FREE_SERIES, FREE_ATTEMPTS, numberIn, seriesCatalog } = examSeries;
const SUBJECTS = {
    ee: {
        type: 'ee_combinaison', years: 'tcf_ee_years', months: 'tcf_ee_months', leaves: 'tcf_ee_combinaisons',
        practised: "SELECT COUNT(DISTINCT combinaison_id)::int AS n FROM tcf_ee_simulations WHERE student_id = $1 AND status = 'completed'",
    },
    eo: {
        type: 'eo_partie', years: 'tcf_eo_years', months: 'tcf_eo_months', leaves: 'tcf_eo_parties',
        practised: "SELECT COUNT(DISTINCT partie_id)::int AS n FROM eo_simulations WHERE user_id = $1 AND status = 'completed' AND partie_id IS NOT NULL",
    },
};
const GRACE_SECONDS = 90;
const MAX_ANSWERS = 200;
const SETTLE_MS = 60 * 1000;

const hasExamPlan = (req) => !!req.siteAccess.exam;
/** The free trial of the signed-in learner while it runs, or null. */
const trialNow = (req) => (req.siteAccess.trial?.state === 'running' ? req.siteAccess.trial : null);
/** True when the whole of a skill is open: an exam plan, or a trial that includes writing or speaking. */
const opensAll = (req, skill) => hasExamPlan(req) || !!trialNow(req)?.skills.includes(skill);

/** The series a gift opens for the signed-in learner (read once per request; a plan opens them all by itself). */
function offeredTo(req) {
    if (!req.offeredSeries) req.offeredSeries = examSeries.offeredSeries(req.db, req.siteUser.id);
    return req.offeredSeries;
}

/**
 * The series of a skill with this number, when this learner may open it here: a free one
 * (gate 'free'), one a gift opens ('gift'), or one whose gift has just ended ('closing': a
 * test already begun can be finished, its correction read, and nothing else). Null otherwise.
 * since: the day its gift began; only the tests begun from then on count against its attempts
 * (null: they all count).
 */
async function openSeriesById(req, skill, seriesId) {
    const id = Number(seriesId);
    const shelf = (await seriesCatalog(req.db))[skill];
    const series = shelf ? shelf.list.find(s => s.id === id) : null;
    if (!series) return null;
    if (shelf.free.includes(id)) return { ...series, gate: 'free', since: null };
    const offered = (await offeredTo(req))[skill];
    if (offered.open.has(id)) return { ...series, gate: 'gift', since: offered.open.get(id).since };
    return offered.closing.has(id) ? { ...series, gate: 'closing', since: offered.closing.get(id).since } : null;
}

/**
 * The same series, for its recordings and pictures. Once its gift has ended they are sent only
 * to a learner with a test of their own on it, to finish it or read its correction.
 */
async function filesOf(req, skill, seriesId) {
    const series = await openSeriesById(req, skill, seriesId);
    if (series?.gate !== 'closing') return series;
    const own = await req.db.get(`SELECT 1 AS ok FROM ${ROOM[skill].attempts} WHERE series_id = $1 AND student_id = $2 LIMIT 1`, [series.id, req.siteUser.id]);
    return own ? series : null;
}

let countCache = { at: 0, value: null };
/** How much there is to practise in each skill (shown on the cards; no content). */
async function catalogCounts(db) {
    if (countCache.value && Date.now() - countCache.at < SETTLE_MS) return countCache.value;
    const count = async (table) => {
        try {
            return Number((await db.get(`SELECT COUNT(*)::int AS n FROM ${table}`))?.n) || 0;
        } catch {
            return 0;
        }
    };
    const [ce, co, ee, eo] = await Promise.all([
        count('tcf_ce_series'), count('tcf_co_series'), count('tcf_ee_combinaisons'), count('tcf_eo_parties'),
    ]);
    countCache = { at: Date.now(), value: { ce, co, ee, eo } };
    return countCache.value;
}

/* ── Attempts: the same tables, clock and grading as the Exam Simulator ── */

/** Answers as saved during the test: well-formed entries only. */
function readDraft(raw) {
    let list = raw;
    if (typeof raw === 'string') { try { list = JSON.parse(raw || '[]'); } catch { list = []; } }
    if (!Array.isArray(list)) return [];
    return list
        .filter(a => a && Number.isInteger(Number(a.question_id)) && Number(a.question_id) > 0)
        .slice(0, MAX_ANSWERS)
        .map(a => ({
            question_id: Number(a.question_id),
            selected_answer: ['A', 'B', 'C', 'D'].includes(a.selected_answer) ? a.selected_answer : null,
            flagged: a.flagged === true,
        }));
}

/** The learner's unfinished attempt on a series, timed on the database clock. */
async function openAttempt(db, skill, seriesId, userId) {
    const room = ROOM[skill];
    return db.get(`
        SELECT a.id, a.series_id, a.answers,
               (CASE WHEN s.duration_minutes > 0 THEN s.duration_minutes ELSE ${room.minutes} END) * 60 AS limit_seconds,
               EXTRACT(EPOCH FROM (LOCALTIMESTAMP - a.started_at))::int AS elapsed_seconds
          FROM ${room.attempts} a
          JOIN ${room.series} s ON s.id = a.series_id
         WHERE a.series_id = $1 AND a.student_id = $2 AND a.completed_at IS NULL
         ORDER BY a.id DESC LIMIT 1`, [seriesId, userId]);
}
const secondsLeft = (a) => Math.max(0, Number(a.limit_seconds) - Number(a.elapsed_seconds));
const isLate = (a) => Number(a.elapsed_seconds) > Number(a.limit_seconds) + GRACE_SECONDS;

const dropOpenAttempts = (db, skill, seriesId, userId) => db.run(
    `DELETE FROM ${ROOM[skill].attempts} WHERE series_id = $1 AND student_id = $2 AND completed_at IS NULL`, [seriesId, userId]);

/** Grades an open attempt and closes it. Returns the result, or null if it was already closed. */
async function gradeAttempt(db, skill, attempt, answers, { auto, late }) {
    const room = ROOM[skill];
    const withText = skill === 'ce' && await examRoom.ceTextReady(db);
    const questions = await db.all(
        `SELECT id, correct_answer, points, cefr_level ${withText ? ', explanation' : ''}
           FROM ${room.questions} WHERE series_id = $1 ORDER BY question_order ASC`,
        [attempt.series_id]);
    const { correctCount, earnedPoints, gradedAnswers } = examRoom.gradeMcq(questions, answers);
    const totalPoints = questions.reduce((sum, q) => sum + parseFloat(q.points), 0);
    const scorePercentage = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
    const cefr = examRoom.computeCefrLevel(earnedPoints);
    const timeSpent = Math.min(Number(attempt.elapsed_seconds), Number(attempt.limit_seconds));

    const done = await db.get(
        `UPDATE ${room.attempts} SET
           completed_at = CURRENT_TIMESTAMP, time_spent_seconds = $1, correct_count = $2, earned_points = $3,
           total_points = $4, total_questions = $5, score_percentage = $6, cefr_level = $7, is_auto_submitted = $8, answers = $9
         WHERE id = $10 AND completed_at IS NULL RETURNING id`,
        [timeSpent, correctCount, earnedPoints, totalPoints, questions.length, scorePercentage, cefr,
            auto, JSON.stringify(gradedAnswers), attempt.id]);
    if (!done) return null;

    // The same answer as the Exam Simulator gives its own exam page.
    return {
        attempt_id: Number(attempt.id),
        correct_count: correctCount,
        total_questions: questions.length,
        earned_points: earnedPoints,
        total_points: totalPoints,
        score_percentage: scorePercentage,
        cefr_level: cefr,
        nclc: examScale.nclcForPoints(skill, earnedPoints),
        next: examScale.nextPointSteps(skill, earnedPoints),
        levels: examRoom.ceLevels(gradedAnswers),
        time_spent_seconds: timeSpent,
        is_auto_submitted: !!auto,
        late: !!late,
        // The key leaves the server here only: inside a copy that is graded and closed.
        answers: gradedAnswers,
        ...(withText ? { explanations: Object.fromEntries(questions.filter(q => q.explanation).map(q => [q.id, q.explanation])) } : {}),
    };
}

/**
 * An attempt left open past its time (and its grace) is collected as it stood
 * when it has answers, and discarded when it has none. Returns the attempt
 * that can still be resumed, if any.
 */
async function settleAttempt(db, skill, seriesId, userId, { limited = false, since = null } = {}) {
    const open = await openAttempt(db, skill, seriesId, userId);
    if (!open) return null;
    if (secondsLeft(open) > 0) return open;
    // Between the end of the time and the end of the grace, the exam page is handing the copy in: it is left alone.
    if (!isLate(open)) return null;
    const draft = readDraft(open.answers);
    // Without a plan, a copy left open beside the last free attempt is not collected: the limit holds here too.
    const used = limited && (await seriesRecord(db, skill, seriesId, userId, since)).used >= FREE_ATTEMPTS;
    if (!used && draft.some(a => a.selected_answer)) await gradeAttempt(db, skill, open, draft, { auto: true, late: true });
    else await db.run(`DELETE FROM ${ROOM[skill].attempts} WHERE id = $1 AND completed_at IS NULL`, [open.id]);
    return null;
}

/** The learner's record on one series: results handed in, those that count against the limit (begun since the gift did, if one opens it), and the best one. */
async function seriesRecord(db, skill, seriesId, userId, since = null) {
    const room = ROOM[skill];
    const [count, best] = await Promise.all([
        db.get(
            `SELECT COUNT(*)::int AS n, COUNT(*) FILTER (WHERE $3::timestamptz IS NULL OR COALESCE(started_at, completed_at) >= $3::timestamptz)::int AS used
               FROM ${room.attempts} WHERE series_id = $1 AND student_id = $2 AND completed_at IS NOT NULL`, [seriesId, userId, since]),
        db.get(`SELECT earned_points, total_points, score_percentage, cefr_level FROM ${room.attempts}
                 WHERE series_id = $1 AND student_id = $2 AND completed_at IS NOT NULL ORDER BY earned_points DESC, id DESC LIMIT 1`, [seriesId, userId]),
    ]);
    return { attempts: Number(count?.n) || 0, used: Number(count?.used) || 0, best: best || null };
}

/** Results handed in on each offered series, from tests begun since its gift did: Map(series id → number). */
async function usedOnOffered(db, skill, userId, offered) {
    const ids = [...offered.keys()];
    if (!ids.length) return new Map();
    const rows = await db.all(
        `SELECT o.id, COUNT(a.id)::int AS n
           FROM unnest($2::int[], $3::timestamptz[]) AS o(id, since)
           LEFT JOIN ${ROOM[skill].attempts} a
             ON a.series_id = o.id AND a.student_id = $1 AND a.completed_at IS NOT NULL AND COALESCE(a.started_at, a.completed_at) >= o.since
          GROUP BY o.id`, [userId, ids, ids.map(id => offered.get(id).since)]);
    return new Map(rows.map(r => [Number(r.id), Number(r.n)]));
}

/** A question as the learner gets it: never its answer, never where its files are kept. */
async function learnerQuestions(db, skill, seriesId, { withKey = false } = {}) {
    if (skill === 'ce') {
        const withText = await examRoom.ceTextReady(db);
        const rows = await db.all(`
            SELECT id, question_order, question_text, option_a, option_b, option_c, option_d, cefr_level, points, image_url
                   ${withText ? ', passage_text' : ''}${withKey ? ', correct_answer' : ''}${withKey && withText ? ', explanation' : ''}
              FROM tcf_ce_questions WHERE series_id = $1 ORDER BY question_order ASC`, [seriesId]);
        return rows.map(({ image_url, passage_text, ...q }) => ({
            ...q,
            id: Number(q.id),
            passage_text: passage_text || null,
            has_audio: false,
            has_image: !!examRoom.ceImageRef(image_url),
        }));
    }
    const rows = await db.all(`
        SELECT id, question_order, question_text, option_a, option_b, option_c, option_d, cefr_level, points,
               audio_kdrive_file_id, image_kdrive_file_id${withKey ? ', correct_answer' : ''}
          FROM tcf_co_questions WHERE series_id = $1 ORDER BY question_order ASC`, [seriesId]);
    return rows.map(({ audio_kdrive_file_id, image_kdrive_file_id, ...q }) => ({
        ...q,
        id: Number(q.id),
        passage_text: null,
        has_audio: !!audio_kdrive_file_id,
        has_image: !!image_kdrive_file_id,
    }));
}

/** The learner's plan, as far as the exam is concerned. */
async function planOf(req) {
    const a = req.siteAccess;
    return {
        tier: a.staff ? 'staff' : a.plan,
        exam: !!a.exam,
        exam_tier: a.exam?.tier || null,
        until: a.exam?.until || null,
        via: a.exam?.via || null,
        // Premium made of Standard + Exam Simulator bought separately (learnAccess.planState).
        combined: !!a.combined,
        // Had a plan before: the words are "renew", not "discover".
        expired: !a.exam && await access.hadExpiredExamLicense(req.db, req.siteUser.id).catch(() => false),
        // The free trial (running, or ended not long ago), for somebody without an exam plan.
        trial: a.exam ? null : trials.publicTrial(a.trial),
    };
}

/**
 * AI corrections left (writing, speaking). Without a plan the number is only shown: the
 * subjects stay closed, whatever it is (a plan is checked where a test starts).
 */
async function creditsOf(req) {
    if (req.siteAccess.staff) return null;
    if (!hasExamPlan(req)) {
        try {
            const row = await req.db.get('SELECT ee_credits, eo_credits FROM student_ai_credits WHERE user_id = $1', [req.siteUser.id]);
            return { ee: Number(row?.ee_credits) || 0, eo: Number(row?.eo_credits) || 0 };
        } catch {
            return null;
        }
    }
    const balance = await aiCredits.getBalance(req.db, req.siteUser.id).catch(() => null);
    return balance ? { ee: Number(balance.ee_credits) || 0, eo: Number(balance.eo_credits) || 0 } : null;
}

const skillParam = (req, res) => {
    const skill = String(req.params.skill || '').toLowerCase();
    if (TEST_SKILLS.includes(skill)) return skill;
    fail(res, 404, 'NO_TEST', 'There is no free test for this skill.');
    return null;
};

/** What a gift opens in a skill: how many series, and the day the first of them closes. */
function offerOf(offered) {
    if (!offered || !offered.open.size) return null;
    const all = [...offered.open.values()];
    const ends = all.map(o => new Date(o.until).getTime());
    // trial: they all come from the free trial, no gift among them.
    return { series: offered.open.size, until: new Date(Math.min(...ends)).toISOString(), trial: all.every(o => o.trial) };
}

/* ── The practice page ── */

router.get('/practice', async (req, res) => {
    try {
        const uid = req.siteUser.id;
        const [shelves, counts, all, plan, offered] = await Promise.all([
            seriesCatalog(req.db), catalogCounts(req.db), examSpace.history(req.db, uid, { limit: 400 }), planOf(req), offeredTo(req),
        ]);
        const skills = examSpace.SKILLS.map(skill => {
            const summary = examSpace.skillSummary(skill, all.filter(a => a.skill === skill));
            return {
                skill,
                total: counts[skill] || 0,
                open: opensAll(req, skill),
                // How many series a learner without a plan may practise (reading, listening).
                free: shelves[skill]?.free.length ? { series: shelves[skill].free.length, attempts_max: FREE_ATTEMPTS } : null,
                // The series a gift opens on top of them, until this day.
                offered: plan.exam ? null : offerOf(offered[skill]),
                attempts: summary.attempts,
                best: summary.best,
                estimate: summary.estimate,
                last_at: summary.last_at,
            };
        });
        res.json({ plan, skills, credits: await creditsOf(req), free_attempts: FREE_ATTEMPTS, free_series: FREE_SERIES });
    } catch (err) {
        console.error('[learn-exam] practice failed:', err.message);
        fail(res, 500, 'FAILED', 'Could not load the exam practice.');
    }
});

/* ── Browsing a skill: series, or years, months and subjects ── */

/** The best result on an item, with its level: points out of 699 (reading, listening) or a mark out of 20. */
function bestOf(skill, raw) {
    if (raw == null) return null;
    if (TEST_SKILLS.includes(skill)) {
        const score = Math.round(Number(raw));
        return { score, max: 699, cefr: examScale.cefrForPoints(score), nclc: examScale.nclcForPoints(skill, score) };
    }
    const score = examScale.officialScore(Number(raw));
    return { score, max: 20, cefr: examScale.cefrFor(score), nclc: examScale.nclcFor(score) };
}

/**
 * What the learner sees of each item: its name and figures, their own record
 * on it, and whether it is open (a plan), free (no plan needed: a free series,
 * or one a gift opens until offered_until) or premium.
 */
async function leavesFor(req, skill, rows, { free = [], offered = null } = {}) {
    const type = (ROOM[skill] || SUBJECTS[skill]).type;
    const plan = opensAll(req, skill);
    const withRecord = await examRoom.attachLeafProgress(req.db, req.siteUser.id, rows.map(r => ({ ...r, type, content_id: r.id })));
    const used = !plan && offered ? await usedOnOffered(req.db, skill, req.siteUser.id, offered.open) : null;
    return withRecord.map((r, i) => {
        const p = r.progress || { attempts: 0, best: null, last_at: null, running: false };
        const until = !plan && offered ? offered.open.get(r.id)?.until || null : null;
        // A gift that has just ended leaves the test already begun open, so that it can be handed in.
        const isFree = free.includes(r.id) || !!until || (!!offered && offered.closing.has(r.id) && p.running);
        const ready = r.questions === undefined || r.questions > 0;
        const left = !plan && isFree ? Math.max(0, FREE_ATTEMPTS - (until ? used.get(r.id) || 0 : p.attempts)) : null;
        const gate = plan ? 'open' : isFree ? 'free' : 'premium';
        return {
            id: r.id,
            type,
            name: r.name,
            number: numberIn(r.name) ?? i + 1,
            questions: r.questions ?? null,
            points: r.points || null,
            minutes: r.minutes ?? null,
            // The topic of a writing subject is part of what a plan opens: a locked card carries its name only.
            theme: gate === 'premium' ? null : r.theme || null,
            access: gate,
            offered_until: until,
            // A test left open on a series that is now closed is not something to resume.
            state: !ready ? 'soon' : p.running && gate !== 'premium' ? 'running' : p.attempts > 0 ? 'done' : 'new',
            attempts: p.attempts,
            attempts_left: left,
            best: bestOf(skill, p.best),
            last_at: p.last_at,
        };
    });
}

router.get('/browse', async (req, res) => {
    try {
        const skill = examSpace.SKILLS.includes(req.query.skill) ? req.query.skill : null;
        if (!skill) return fail(res, 400, 'INVALID', 'Choose a skill.');
        const uid = req.siteUser.id;
        const plan = opensAll(req, skill);
        const trial = hasExamPlan(req) ? null : trialNow(req);
        const base = { skill, plan: { exam: plan, trial: plan && trial ? { until: trial.until } : null }, credits: await creditsOf(req), free_attempts: FREE_ATTEMPTS };

        if (ROOM[skill]) {
            const shelf = (await seriesCatalog(req.db))[skill];
            const offered = plan ? null : (await offeredTo(req))[skill];
            // A copy left open past its time is collected first, so that the list tells the truth.
            if (!plan && shelf.list.length) {
                const left = await req.db.all(
                    `SELECT DISTINCT series_id FROM ${ROOM[skill].attempts} WHERE student_id = $1 AND completed_at IS NULL`, [uid]);
                for (const id of left.map(r => Number(r.series_id))) {
                    if (shelf.free.includes(id) || offered.open.has(id) || offered.closing.has(id)) {
                        const gift = shelf.free.includes(id) ? null : offered.open.get(id) || offered.closing.get(id);
                        await settleAttempt(req.db, skill, id, uid, { limited: true, since: gift?.since ?? null });
                    }
                }
            }
            const items = await leavesFor(req, skill, shelf.list.map(({ intro, description, ...s }) => s), { free: shelf.free, offered });
            return res.json({
                ...base, level: 'series', path: [], folders: [], items, free_series: shelf.free.length, offered: offerOf(offered),
                totals: { items: items.length, practised: items.filter(i => i.attempts > 0).length },
            });
        }

        const t = SUBJECTS[skill];
        if (!(await hasTable(req.db, t.years))) {
            return res.json({ ...base, level: 'year', path: [], folders: [], items: [], totals: { items: 0, practised: 0 } });
        }
        // How far the learner is in the whole skill, shown at every level.
        const [counts, practised] = await Promise.all([
            catalogCounts(req.db),
            req.db.get(t.practised, [uid]).catch(() => null),
        ]);
        base.totals = { items: counts[skill] || 0, practised: Number(practised?.n) || 0 };
        const yearId = req.query.year === undefined ? null : intParam(req.query.year);
        const monthId = req.query.month === undefined ? null : intParam(req.query.month);
        if ((req.query.year !== undefined && !yearId) || (req.query.month !== undefined && !monthId)) {
            return fail(res, 400, 'INVALID', 'Invalid section.');
        }

        if (monthId) {
            const month = await req.db.get(
                `SELECT m.id, m.month, m.month_name, y.id AS year_id, y.year FROM ${t.months} m JOIN ${t.years} y ON y.id = m.year_id WHERE m.id = $1`, [monthId]);
            if (!month) return fail(res, 404, 'NOT_FOUND', 'This section does not exist.');
            const rows = await req.db.all(`SELECT id, name FROM ${t.leaves} WHERE month_id = $1 ORDER BY display_order ASC, id ASC`, [monthId]);
            return res.json({
                ...base, level: 'subject', folders: [],
                path: [
                    { kind: 'year', id: Number(month.year_id), year: Number(month.year) },
                    { kind: 'month', id: Number(month.id), year: Number(month.year), month: Number(month.month), name: month.month_name },
                ],
                items: await leavesFor(req, skill, rows.map(r => ({ id: Number(r.id), name: r.name }))),
            });
        }

        if (yearId) {
            const year = await req.db.get(`SELECT id, year FROM ${t.years} WHERE id = $1`, [yearId]);
            if (!year) return fail(res, 404, 'NOT_FOUND', 'This section does not exist.');
            const months = await req.db.all(
                `SELECT m.id, m.month, m.month_name, COUNT(l.id)::int AS items
                   FROM ${t.months} m LEFT JOIN ${t.leaves} l ON l.month_id = m.id
                  WHERE m.year_id = $1 GROUP BY m.id ORDER BY m.month ASC`, [yearId]);
            return res.json({
                ...base, level: 'month', items: [],
                path: [{ kind: 'year', id: Number(year.id), year: Number(year.year) }],
                folders: months.map(m => ({
                    kind: 'month', id: Number(m.id), year: Number(year.year), month: Number(m.month), name: m.month_name, items: Number(m.items) || 0,
                })),
            });
        }

        const years = await req.db.all(
            `SELECT y.id, y.year, COUNT(DISTINCT m.id)::int AS months, COUNT(l.id)::int AS items
               FROM ${t.years} y LEFT JOIN ${t.months} m ON m.year_id = y.id LEFT JOIN ${t.leaves} l ON l.month_id = m.id
              GROUP BY y.id ORDER BY y.year DESC, y.id DESC`);
        return res.json({
            ...base, level: 'year', path: [], items: [],
            folders: years.map(y => ({ kind: 'year', id: Number(y.id), year: Number(y.year), months: Number(y.months) || 0, items: Number(y.items) || 0 })),
        });
    } catch (err) {
        console.error('[learn-exam] browse failed:', err.message);
        return fail(res, 500, 'FAILED', 'Could not load this section.');
    }
});

/* ── The dashboard ── */

router.get('/overview', async (req, res) => {
    try {
        // 'learner': the goal belongs to the dashboard, whatever the account's role in the portal.
        const [overview, plan] = await Promise.all([examSpace.buildOverview(req.db, req.siteUser.id, 'learner'), planOf(req)]);
        res.json({ ...overview, plan });
    } catch (err) {
        console.error('[learn-exam] overview failed:', err.message);
        fail(res, 500, 'FAILED', 'Could not load your exam dashboard.');
    }
});

router.get('/results', async (req, res) => {
    try {
        const skill = examSpace.SKILLS.includes(req.query.skill) ? req.query.skill : null;
        const max = Math.min(Math.max(parseInt(req.query.limit, 10) || 30, 1), 100);
        const offset = Math.min(Math.max(parseInt(req.query.offset, 10) || 0, 0), 2000);
        const all = await examSpace.history(req.db, req.siteUser.id, { skill, limit: 2000 });
        const counts = examSpace.SKILLS.reduce((o, k) => ({ ...o, [k]: 0 }), {});
        if (!skill) all.forEach(a => { counts[a.skill]++; });
        else counts[skill] = all.length;
        res.json({ total: all.length, counts, items: all.slice(offset, offset + max), limit: max, offset });
    } catch (err) {
        console.error('[learn-exam] results failed:', err.message);
        fail(res, 500, 'FAILED', 'Could not load your results.');
    }
});

const BLANK_GOAL = { target_exam: 'tcf_canada', target_nclc: null, exam_date: null };

router.get('/goal', async (req, res) => {
    try {
        res.json(await candidates.getGoal(req.db, req.siteUser.id) || BLANK_GOAL);
    } catch (err) {
        console.error('[learn-exam] goal failed:', err.message);
        fail(res, 500, 'FAILED', 'Could not load your exam goal.');
    }
});

router.put('/goal', limit(30, HOUR), async (req, res) => {
    try {
        const { goal, error } = candidates.readGoal(req.body || {}, { withNotes: false });
        if (error) return fail(res, 400, 'INVALID', error);
        if (!Object.keys(goal).length) return fail(res, 400, 'INVALID', 'Nothing to update.');
        const saved = await candidates.saveGoal(req.db, req.siteUser.id, goal, req.siteUser.id);
        if (!saved) return fail(res, 503, 'UNAVAILABLE', 'Exam goals are not available yet.');
        return res.json(await candidates.getGoal(req.db, req.siteUser.id) || BLANK_GOAL);
    } catch (err) {
        console.error('[learn-exam] goal not saved:', err.message);
        return fail(res, 500, 'FAILED', 'Could not save your exam goal.');
    }
});

/* ── The exam room: the open series, in the Exam Simulator's own format ── */

// The learner's space shows the Exam Simulator's own exam pages. Those pages
// ask for /tcf/student/... addresses: the same addresses exist here, under
// /room, behind the website session. They open the free series, and those a gift
// opens for this learner. Any other series is refused, for every account, with or
// without a plan (a plan is used through the Exam Simulator's own addresses,
// behind its own checks).

const room = express.Router();
router.use('/room/tcf/student', room);

const NOT_FREE = 'This series is part of the Exam Simulator plans. The free series are on your Exam practice page.';
const NO_ATTEMPT = 'Attempt not found or already submitted';
const USED = 'You have used your free attempts on this series.';

const notOpen = (res) => fail(res, 403, 'NOT_FREE_TEST', NOT_FREE);
/** The open series the address names, or null (the refusal is already sent) when it names anything else. */
async function namedSeries(req, res, skill, rawId) {
    const id = intParam(rawId);
    const series = id ? await openSeriesById(req, skill, id) : null;
    if (!series) notOpen(res);
    return series;
}

/** True (after answering) when a learner without a plan has no attempt left on this series. */
async function freeAttemptsUsed(req, res, skill, series) {
    if (hasExamPlan(req)) return false;
    const done = await seriesRecord(req.db, skill, series.id, req.siteUser.id, series.since);
    if (done.used < FREE_ATTEMPTS) return false;
    fail(res, 403, 'FREE_TESTS_USED', USED, { attempts_max: FREE_ATTEMPTS });
    return true;
}

// GET /room/tcf/student/:skill/series/:id: an open series without its answers, the learner's record, a running attempt
room.get('/:skill/series/:id', async (req, res) => {
    try {
        const skill = skillParam(req, res);
        if (!skill) return undefined;
        const series = await namedSeries(req, res, skill, req.params.id);
        if (!series) return undefined;
        const uid = req.siteUser.id;
        const running = await settleAttempt(req.db, skill, series.id, uid, { limited: !hasExamPlan(req), since: series.since });
        if (series.gate === 'closing' && !running) return notOpen(res);
        const questions = await learnerQuestions(req.db, skill, series.id);
        const record = await seriesRecord(req.db, skill, series.id, uid, series.since);
        // The first recordings and pictures are fetched while the learner reads the instructions.
        if (skill === 'co') {
            req.db.all('SELECT audio_kdrive_file_id, image_kdrive_file_id FROM tcf_co_questions WHERE series_id = $1 ORDER BY question_order ASC LIMIT 6', [series.id])
                .then(rows => examRoom.warmExamMedia([series.intro, ...rows.flatMap(r => [r.audio_kdrive_file_id, r.image_kdrive_file_id])].filter(Boolean), 4))
                .catch(() => {});
        }
        const best = record.best;
        return res.json({
            id: series.id,
            name: series.name,
            description: series.description,
            duration_minutes: series.minutes,
            total_questions: series.questions,
            total_points: series.points || 699,
            // The listening page only needs to know that an introduction exists, never where it is kept.
            ...(skill === 'co' ? { intro_audio_kdrive_file_id: series.intro ? 1 : null } : {}),
            questions,
            best_attempt: best ? {
                score_percentage: best.score_percentage,
                cefr_level: best.cefr_level,
                earned_points: best.earned_points,
                total_points: best.total_points,
                nclc: examScale.nclcForPoints(skill, Number(best.earned_points)),
            } : null,
            attempt_count: record.attempts,
            max_attempts: FREE_ATTEMPTS,
            // Reading resumes where the learner was; listening starts again from the first recording, as in the exam.
            running: running && skill === 'ce' ? {
                attempt_id: Number(running.id),
                remaining_seconds: secondsLeft(running),
                answered: readDraft(running.answers).filter(a => a.selected_answer).length,
            } : null,
        });
    } catch (err) {
        console.error('[learn-exam] series failed:', err.message);
        return fail(res, 500, 'FAILED', 'Could not load the test.');
    }
});

// POST /room/tcf/student/:skill/series/:id/start: resumes the running reading attempt, or opens a new one
room.post('/:skill/series/:id/start', limit(12, HOUR), async (req, res) => {
    try {
        const skill = skillParam(req, res);
        if (!skill) return undefined;
        const series = await namedSeries(req, res, skill, req.params.id);
        if (!series) return undefined;
        const uid = req.siteUser.id;

        const running = await settleAttempt(req.db, skill, series.id, uid, { limited: !hasExamPlan(req), since: series.since });
        if (running && skill === 'ce' && req.body?.restart !== true) {
            return res.json({ attempt_id: Number(running.id), remaining_seconds: secondsLeft(running), answers: readDraft(running.answers), resumed: true });
        }
        // The gift has ended: the test already begun can be finished, not started again.
        if (series.gate === 'closing') return notOpen(res);
        if (await freeAttemptsUsed(req, res, skill, series)) return undefined;
        await dropOpenAttempts(req.db, skill, series.id, uid);

        const row = await req.db.get(
            `INSERT INTO ${ROOM[skill].attempts} (series_id, student_id, total_questions, total_points)
             SELECT $1::int, $2::int, COUNT(*)::int, COALESCE(SUM(points), 0) FROM ${ROOM[skill].questions} WHERE series_id = $1::int
             RETURNING id, started_at`, [series.id, uid]);
        // One copy open at a time: two starts sent together leave the newer one only.
        await req.db.run(
            `DELETE FROM ${ROOM[skill].attempts} WHERE series_id = $1 AND student_id = $2 AND completed_at IS NULL AND id < $3`,
            [series.id, uid, row.id]);
        return res.json({
            attempt_id: Number(row.id), started_at: row.started_at,
            remaining_seconds: series.minutes * 60, answers: [], resumed: false,
        });
    } catch (err) {
        console.error('[learn-exam] start failed:', err.message);
        return fail(res, 500, 'FAILED', 'Could not start the test.');
    }
});

/** The learner's open attempt with this number, on an open series of the skill. */
async function openLearnerAttempt(req, skill, attemptId) {
    const r = ROOM[skill];
    const row = await req.db.get(
        `SELECT series_id FROM ${r.attempts} WHERE id = $1 AND student_id = $2 AND completed_at IS NULL`, [attemptId, req.siteUser.id]);
    if (!row || !(await openSeriesById(req, skill, row.series_id))) return null;
    const attempt = await openAttempt(req.db, skill, row.series_id, req.siteUser.id);
    return attempt && Number(attempt.id) === attemptId ? attempt : null;
}

// PUT /room/tcf/student/:skill/attempts/:attemptId/progress: saves the answers given so far
room.put('/:skill/attempts/:attemptId/progress', limit(900, HOUR), async (req, res) => {
    try {
        const skill = skillParam(req, res);
        if (!skill) return undefined;
        const attemptId = intParam(req.params.attemptId);
        const list = req.body?.answers;
        if (!attemptId || !Array.isArray(list) || list.length > MAX_ANSWERS) return fail(res, 400, 'INVALID', 'answers array required');
        const attempt = await openLearnerAttempt(req, skill, attemptId);
        if (!attempt) return fail(res, 404, 'NO_ATTEMPT', NO_ATTEMPT);
        if (isLate(attempt)) return fail(res, 409, 'TIME_UP', 'Time is up for this attempt.');
        await req.db.run(`UPDATE ${ROOM[skill].attempts} SET answers = $1 WHERE id = $2 AND completed_at IS NULL`,
            [JSON.stringify(readDraft(list)), attempt.id]);
        return res.json({ saved: true, remaining_seconds: secondsLeft(attempt) });
    } catch (err) {
        console.error('[learn-exam] progress not saved:', err.message);
        return fail(res, 500, 'FAILED', 'Could not save your answers.');
    }
});

// POST /room/tcf/student/:skill/series/:id/submit: hands the copy in; it is graded here
room.post('/:skill/series/:id/submit', limit(30, HOUR), async (req, res) => {
    try {
        const skill = skillParam(req, res);
        if (!skill) return undefined;
        const series = await namedSeries(req, res, skill, req.params.id);
        if (!series) return undefined;
        const attemptId = intParam(req.body?.attempt_id);
        const list = req.body?.answers;
        if (!attemptId || !Array.isArray(list) || list.length > MAX_ANSWERS) {
            return fail(res, 400, 'INVALID', 'attempt_id and answers array required');
        }
        const uid = req.siteUser.id;
        const attempt = await openAttempt(req.db, skill, series.id, uid);
        if (!attempt || Number(attempt.id) !== attemptId) return fail(res, 404, 'NO_ATTEMPT', NO_ATTEMPT);
        // A copy opened beside the last free one is not graded: the count is read again here, not only at the start.
        if (await freeAttemptsUsed(req, res, skill, series)) {
            await dropOpenAttempts(req.db, skill, series.id, uid);
            return undefined;
        }
        // Past the time (and its grace), the copy counts as it was last saved, not as sent now.
        const late = isLate(attempt);
        const answers = late ? readDraft(attempt.answers) : readDraft(list);
        const result = await gradeAttempt(req.db, skill, attempt, answers, { auto: late || req.body.is_auto_submitted === true, late });
        if (!result) return fail(res, 409, 'ALREADY_SUBMITTED', 'This attempt was already submitted.');
        return res.json(result);
    } catch (err) {
        console.error('[learn-exam] submit failed:', err.message);
        return fail(res, 500, 'FAILED', 'Could not hand in your test. Please try again.');
    }
});

// GET /room/tcf/student/:skill/attempts/:attemptId/correction: correction of one of the learner's own results
room.get('/:skill/attempts/:attemptId/correction', limit(120, TEN_MINUTES), async (req, res) => {
    try {
        const skill = skillParam(req, res);
        if (!skill) return undefined;
        const id = intParam(req.params.attemptId);
        if (!id) return fail(res, 400, 'INVALID', 'Invalid attempt');
        const r = ROOM[skill];
        const attempt = await req.db.get(
            `SELECT a.id, a.series_id, a.started_at, a.completed_at, a.time_spent_seconds, a.total_questions, a.correct_count,
                    a.total_points, a.earned_points, a.score_percentage, a.cefr_level, a.is_auto_submitted, a.answers, s.name AS series_name
               FROM ${r.attempts} a JOIN ${r.series} s ON s.id = a.series_id
              WHERE a.id = $1 AND a.student_id = $2 AND a.completed_at IS NOT NULL`, [id, req.siteUser.id]);
        if (!attempt) return fail(res, 404, 'NOT_FOUND', 'Attempt not found');
        // A result on another series keeps its score here; its questions are read in the Exam Simulator, with a plan.
        if (!(await openSeriesById(req, skill, attempt.series_id))) {
            return fail(res, 403, 'PLAN_REQUIRED', 'The correction of this series needs an active exam plan.');
        }
        let answers = attempt.answers;
        if (typeof answers === 'string') { try { answers = JSON.parse(answers); } catch { answers = []; } }
        answers = Array.isArray(answers) ? answers : [];
        const earned = Number(attempt.earned_points);
        return res.json({
            ...attempt,
            id: Number(attempt.id),
            nclc: examScale.nclcForPoints(skill, earned),
            next: examScale.nextPointSteps(skill, earned),
            levels: examRoom.ceLevels(answers),
            questions: await learnerQuestions(req.db, skill, attempt.series_id, { withKey: true }),
            answers,
        });
    } catch (err) {
        console.error('[learn-exam] correction failed:', err.message);
        return fail(res, 500, 'FAILED', 'Could not load this correction.');
    }
});

/* ── Pictures and recordings of the open series ── */

const IMAGE_TYPES = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif' };
const mediaLimit = limit(600, TEN_MINUTES);

/** Sends a file of an open series. Kept by the learner's own browser for an hour, never by anything shared. */
async function sendFile(res, fileId, type) {
    const buf = await examRoom.getExamMedia(fileId);
    res.setHeader('Cache-Control', 'private, max-age=3600');
    res.setHeader('Vary', 'Cookie');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Disposition', 'inline');
    res.setHeader('Content-Type', type);
    res.setHeader('Content-Length', buf.length);
    return res.end(buf);
}
/** The same answer whether the file is missing or belongs to another series. */
const noFile = (res) => fail(res, 404, 'NOT_FOUND', 'Not found.');
const mediaFailed = (res, err) => {
    console.error('[learn-exam] media failed:', err.message);
    if (!res.headersSent) fail(res, 502, 'MEDIA', 'This file could not be loaded. Please try again.');
};

// GET /room/tcf/student/ce/questions/:id/image: the document of a reading question
room.get('/ce/questions/:id/image', mediaLimit, async (req, res) => {
    try {
        const id = intParam(req.params.id);
        const q = id ? await req.db.get('SELECT series_id, image_url FROM tcf_ce_questions WHERE id = $1', [id]) : null;
        const ref = q && examRoom.ceImageRef(q.image_url);
        if (!ref || !(await filesOf(req, 'ce', q.series_id))) return noFile(res);
        return await sendFile(res, ref.fileId, IMAGE_TYPES[ref.ext] || 'image/png');
    } catch (err) {
        return mediaFailed(res, err);
    }
});

const coQuestion = (db, id) => db.get(
    'SELECT series_id, audio_kdrive_file_id, image_kdrive_file_id, image_file_name FROM tcf_co_questions WHERE id = $1', [id]);

// GET /room/tcf/student/co/questions/:id/audio: the recording of a listening question
room.get('/co/questions/:id/audio', mediaLimit, async (req, res) => {
    try {
        const id = intParam(req.params.id);
        const q = id ? await coQuestion(req.db, id) : null;
        if (!q || !q.audio_kdrive_file_id || !(await filesOf(req, 'co', q.series_id))) return noFile(res);
        // Sent as plain bytes, as the Exam Simulator does: the player gives them their type.
        return await sendFile(res, q.audio_kdrive_file_id, 'application/octet-stream');
    } catch (err) {
        return mediaFailed(res, err);
    }
});

// GET /room/tcf/student/co/questions/:id/image: the picture of a listening question
room.get('/co/questions/:id/image', mediaLimit, async (req, res) => {
    try {
        const id = intParam(req.params.id);
        const q = id ? await coQuestion(req.db, id) : null;
        if (!q || !q.image_kdrive_file_id || !(await filesOf(req, 'co', q.series_id))) return noFile(res);
        return await sendFile(res, q.image_kdrive_file_id, IMAGE_TYPES[path.extname(q.image_file_name || '').toLowerCase()] || 'image/jpeg');
    } catch (err) {
        return mediaFailed(res, err);
    }
});

// GET /room/tcf/student/co/series/:id/intro-audio: the spoken instructions of a listening series
room.get('/co/series/:id/intro-audio', mediaLimit, async (req, res) => {
    try {
        const series = await filesOf(req, 'co', intParam(req.params.id));
        if (!series || !series.intro) return noFile(res);
        return await sendFile(res, series.intro, 'application/octet-stream');
    } catch (err) {
        return mediaFailed(res, err);
    }
});

// Anything else under /room is not part of the open series.
room.use((req, res) => fail(res, 404, 'NOT_FOUND', 'Not found.'));

/* ── "I would like this plan" (when it cannot be bought online) ── */

const REQUEST_PLANS = { exam: 'Exam Simulator', premium: 'Premium' };
const REQUEST_PERIODS = { monthly: '1 month', quarterly: '3 months', semiannual: '6 months', yearly: '12 months' };

router.post('/request', limit(6, HOUR), async (req, res) => {
    try {
        const plan = REQUEST_PLANS[req.body?.plan] ? req.body.plan : null;
        const period = REQUEST_PERIODS[req.body?.period] ? req.body.period : null;
        if (!plan || !period) return fail(res, 400, 'INVALID', 'Choose a plan and a duration.');
        const a = req.siteAccess;
        if (a.staff) return fail(res, 409, 'STAFF', 'Team accounts already have full access.');
        if ((plan === 'exam' && a.exam) || (plan === 'premium' && a.plan === 'premium')) {
            return fail(res, 409, 'ALREADY_ACTIVE', 'This plan is already active on your account.');
        }
        // The holder of the courses asks for the Exam Simulator, not for Premium (learnAccess.planState).
        if (!access.canBuy(a, plan)) {
            return fail(res, 409, 'PLAN_COVERED', 'You already have the courses: ask for the Exam Simulator, and your plan becomes Premium.');
        }
        const note = String(req.body?.message || '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim();
        const message = `[Exam section] ${REQUEST_PLANS[plan]} · ${REQUEST_PERIODS[period]}${note ? ` — ${note}` : ''}`.slice(0, 500);
        // One open request per person: asking again updates what they would like.
        const row = await req.db.get(
            `INSERT INTO learn_premium_requests (user_id, message) VALUES ($1, $2)
             ON CONFLICT (user_id) WHERE status = 'open' DO UPDATE SET message = EXCLUDED.message
             RETURNING id, created_at, (xmax = 0) AS inserted`,
            [req.siteUser.id, message]);
        if (row?.inserted) {
            await access.logAccess(req.db, { userId: req.siteUser.id, actorId: req.siteUser.id, action: 'premium_requested', detail: { plan, period, from: 'exam' } });
        }
        return res.json({ ok: true, already: !row?.inserted, created_at: row?.created_at || null });
    } catch (err) {
        console.error('[learn-exam] request failed:', err.message);
        return fail(res, 500, 'FAILED', 'Could not send your request. Please try again.');
    }
});

module.exports = router;
module.exports.FREE_ATTEMPTS = FREE_ATTEMPTS;
module.exports.FREE_SERIES = FREE_SERIES;
