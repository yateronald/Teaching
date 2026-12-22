/**
 * The reading (ce) and listening (co) series of the exam practice, and which of them open
 * for a learner who has no exam plan:
 *
 *   free     the first FREE_SERIES of each skill (or those an administrator chose), for everyone;
 *   offered  a number of series after the free ones, opened by a gift between two dates
 *            (table learn_exam_series_grants, migration 053: see learnOffers.js), or by a
 *            free trial (table learn_trials, migration 054: see learnTrials.js).
 *
 * The number is all that is written: which series it opens is worked out here, from the same
 * list learners see, on every request. Two gifts at once add up. Nothing in a request can
 * widen it, and a gift ended by the team closes its series on the next request.
 *
 * Each gift comes with its own FREE_ATTEMPTS on each series: results handed in before the
 * gift began (an earlier gift, a plan that has ended) do not use them up.
 */
const { hasTable } = require('./schemaFeatures');

// Table names come from this list only, never from a request.
const ROOM = {
    ce: { type: 'ce_series', series: 'tcf_ce_series', questions: 'tcf_ce_questions', attempts: 'tcf_ce_quiz_attempts', setting: 'exam_free_ce', minutes: 60 },
    co: { type: 'co_series', series: 'tcf_co_series', questions: 'tcf_co_questions', attempts: 'tcf_co_quiz_attempts', setting: 'exam_free_co', minutes: 35 },
};
const TEST_SKILLS = Object.keys(ROOM);
/** A learner without an exam plan gets this many series of reading and of listening. */
const FREE_SERIES = 2;
/** ...and may hand each series in this many times (the offered ones too). */
const FREE_ATTEMPTS = 3;
/** "Every series", in a gift. */
const ALL_SERIES = 999;
const MAX_SERIES = 200;
/** After a gift ends: the time left to finish a test already begun and read its correction (an SQL interval). */
const CLOSING = '2 hours';
const CATALOG_MS = 60 * 1000;

const intParam = (v) => { const n = Number(v); return Number.isInteger(n) && n > 0 ? n : null; };

/** "Série 2" comes before "Série 10": by the first number in the name, then by name. */
const numberIn = (name) => { const m = String(name || '').match(/\d{1,6}/); return m ? Number(m[0]) : null; };
const byName = (a, b) => (numberIn(a.name) ?? 1e9) - (numberIn(b.name) ?? 1e9)
    || String(a.name).localeCompare(String(b.name), 'fr') || a.id - b.id;

let catalogCache = { at: 0, value: null };
/**
 * The series of reading and of listening, in the order learners see them, and
 * the free ones: those an administrator chose (learn_settings: exam_free_ce,
 * exam_free_co, a list of series numbers), or else the first FREE_SERIES that
 * have questions.
 */
async function seriesCatalog(db) {
    if (catalogCache.value && Date.now() - catalogCache.at < CATALOG_MS) return catalogCache.value;
    const chosen = {};
    try {
        const rows = await db.all("SELECT key, value FROM learn_settings WHERE key IN ('exam_free_ce', 'exam_free_co')");
        rows.forEach(r => { chosen[r.key] = String(r.value || '').split(/[^0-9]+/).map(intParam).filter(Boolean); });
    } catch {
        // No settings yet: the first series of each skill.
    }
    const value = {};
    for (const skill of TEST_SKILLS) {
        const room = ROOM[skill];
        value[skill] = { list: [], free: [] };
        if (!(await hasTable(db, room.attempts)) || !(await hasTable(db, room.series))) continue;
        const rows = await db.all(
            `SELECT s.id, s.name, s.description, s.duration_minutes${skill === 'co' ? ', s.intro_audio_kdrive_file_id' : ''},
                    COUNT(q.id)::int AS questions, COALESCE(SUM(q.points), 0) AS points
               FROM ${room.series} s LEFT JOIN ${room.questions} q ON q.series_id = s.id
              GROUP BY s.id`);
        const list = rows.map(row => ({
            id: Number(row.id),
            name: row.name,
            description: row.description || null,
            minutes: Number(row.duration_minutes) > 0 ? Number(row.duration_minutes) : room.minutes,
            questions: Number(row.questions) || 0,
            points: Math.round(Number(row.points)) || 0,
            // Where the spoken instructions are kept: used here only, never sent.
            intro: row.intro_audio_kdrive_file_id || null,
        })).sort(byName);
        const ready = list.filter(s => s.questions > 0);
        const picked = (chosen[room.setting] || []).map(id => ready.find(s => s.id === id)).filter(Boolean);
        value[skill] = { list, free: (picked.length ? picked : ready).slice(0, FREE_SERIES).map(s => s.id) };
    }
    catalogCache = { at: Date.now(), value };
    return value;
}

/** The series a gift opens, first to last: those with questions, after the free ones. */
const afterFree = (shelf) => (shelf ? shelf.list.filter(s => s.questions > 0 && !shelf.free.includes(s.id)) : []);

const offersReady = (db) => hasTable(db, 'learn_exam_series_grants');

/** How many series there are to give in each skill, for the administrators' form. */
async function offerable(db) {
    const catalog = await seriesCatalog(db);
    const out = {};
    for (const skill of TEST_SKILLS) out[skill] = { free: catalog[skill].free.length, more: afterFree(catalog[skill]).length };
    return out;
}

/**
 * Which series these gifts open in a skill: a Map from the number of the series to
 * { until, since, trial }, the days its gift ends and began, and whether it is the free trial. The gift that lasts longest opens the first ones, the next gift the
 * following ones, and so on to the end of the list.
 */
function spread(gifts, skill, shelf) {
    const more = afterFree(shelf);
    const open = new Map();
    for (const g of [...gifts].sort((a, b) => new Date(b.ends_at) - new Date(a.ends_at))) {
        const n = Number(g[`${skill}_series`]) || 0;
        for (let i = 0; i < n && open.size < more.length; i += 1) open.set(more[open.size].id, { until: g.ends_at, since: g.starts_at, trial: g.trial === true });
    }
    return open;
}

/**
 * The series offered to one learner, per skill:
 *   open     Map(series id → { until, since, trial }), now
 *   closing  the same for series whose gift ended less than two hours ago: a test begun before
 *            the end can be finished and its correction read; nothing new can be started
 * A gift ended by the team (revoked_at) opens nothing at all, at once.
 */
async function offeredSeries(db, userId) {
    const out = {};
    for (const skill of TEST_SKILLS) out[skill] = { open: new Map(), closing: new Map() };
    // Two tables with the same columns: the gifts, and the free trial.
    const sources = [
        (await offersReady(db)) && ['learn_exam_series_grants', false],
        (await hasTable(db, 'learn_trials')) && ['learn_trials', true],
    ].filter(Boolean);
    if (!sources.length) return out;
    const rows = await db.all(
        sources.map(([table, trial]) => `
            SELECT ce_series, co_series, starts_at, ends_at, (ends_at > now()) AS active, ${trial} AS trial
              FROM ${table}
             WHERE user_id = $1 AND revoked_at IS NULL AND starts_at <= now() AND ends_at > now() - INTERVAL '${CLOSING}'`).join(' UNION ALL '), [userId]);
    if (!rows.length) return out;
    const catalog = await seriesCatalog(db);
    const active = rows.filter(r => r.active);
    for (const skill of TEST_SKILLS) {
        const open = spread(active, skill, catalog[skill]);
        out[skill] = {
            open,
            closing: new Map([...spread(rows, skill, catalog[skill])].filter(([id]) => !open.has(id))),
        };
    }
    return out;
}

module.exports = {
    CLOSING, ROOM, TEST_SKILLS, FREE_SERIES, FREE_ATTEMPTS, ALL_SERIES, MAX_SERIES,
    numberIn, seriesCatalog, afterFree, offersReady, offerable, spread, offeredSeries,
};
