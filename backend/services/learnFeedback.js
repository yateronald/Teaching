/**
 * Feedback of the learning space: what learners think of the platform (stars
 * and a comment), the features they ask for and the courses they would like.
 * Tables: migration 047.
 *
 * The window that asks for feedback is decided here, not in the page: the page
 * may only ask "is it time?". It is time when all of this is true:
 *   - the account is a learner's or a student's, and did not say "do not ask again";
 *   - the account is a few days old and has really studied (several activities,
 *     on more than one day);
 *   - new activities were finished since the window was last shown (so it does
 *     not come back after every course);
 *   - nothing was sent recently, and the date of the next window has passed.
 * Each time it is shown the next date moves away: two weeks if it was only
 * seen, one to four months after "later" (longer each time), three months
 * after an answer.
 */
const { hasTable } = require('./schemaFeatures');
const { clean } = require('./learnSupport');

const KINDS = ['feedback', 'feature', 'course'];
const STATUSES = ['new', 'read', 'planned', 'done', 'declined'];
const SOURCES = ['page', 'prompt'];
const LIMITS = { commentMin: 5, commentMax: 2000, noteMax: 2000, perDay: 6, mine: 30, page: 30 };

const RULES = {
    roles: ['learner', 'student'],
    /** Not in the first days of an account. */
    accountDays: 3,
    /** Activities finished in all, on how many different days, and how many since the last window. */
    activities: 5,
    days: 2,
    fresh: 4,
    /** Days without a window after: feedback sent from the page, a window only seen, "later" (1st, 2nd, then), an answer. */
    afterPage: 60,
    afterSeen: 14,
    afterLater: [30, 60, 120],
    afterAnswer: 90,
};

class FeedbackError extends Error {
    constructor(status, code, message, extra) {
        super(message);
        this.status = status;
        this.code = code;
        this.extra = extra || null;
    }
}

const ready = (db) => hasTable(db, 'learn_feedback');
const likeOf = (q) => `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
const DAY = 24 * 60 * 60 * 1000;

// ── The learner's side ───────────────────────────────────────────────────────

/** What the learner is told about an entry: received, planned or done (never "declined"). */
const publicStatus = (s) => (s === 'planned' || s === 'done' ? s : 'received');

async function listMine(db, userId) {
    const rows = await db.all(
        `SELECT id, kind, rating, comment, status, created_at FROM learn_feedback
          WHERE user_id = $1 ORDER BY id DESC LIMIT ${LIMITS.mine}`, [userId]);
    return rows.map((r) => ({
        id: Number(r.id), kind: r.kind, rating: r.rating == null ? null : Number(r.rating),
        comment: r.comment || '', status: publicStatus(r.status), at: r.created_at,
    }));
}

async function submit(db, user, input, { io } = {}) {
    const kind = KINDS.includes(input?.kind) ? input.kind : 'feedback';
    const source = SOURCES.includes(input?.source) ? input.source : 'page';
    const stars = Number(input?.rating);
    // Stars belong to an opinion on the platform; a request is words.
    const rating = kind === 'feedback' && Number.isInteger(stars) && stars >= 1 && stars <= 5 ? stars : null;
    const comment = clean(input?.comment, LIMITS.commentMax);
    if (kind === 'feedback' && rating === null) throw new FeedbackError(400, 'RATING_REQUIRED', 'Please choose a number of stars.');
    if (kind !== 'feedback' && comment.length < LIMITS.commentMin) {
        throw new FeedbackError(400, 'COMMENT_REQUIRED', 'Please describe your request in a few words.');
    }

    // The same thing sent twice (a double click): the first one is kept.
    const twin = await db.get(
        `SELECT id FROM learn_feedback
          WHERE user_id = $1 AND kind = $2 AND COALESCE(comment, '') = $3 AND rating IS NOT DISTINCT FROM $4
            AND created_at > now() - interval '2 minutes'
          ORDER BY id DESC LIMIT 1`, [user.id, kind, comment, rating]);
    if (twin) return { id: Number(twin.id), duplicate: true };

    const today = await db.get(
        `SELECT COUNT(*)::int AS n FROM learn_feedback WHERE user_id = $1 AND created_at > now() - interval '24 hours'`, [user.id]);
    if ((today?.n || 0) >= LIMITS.perDay) {
        throw new FeedbackError(429, 'TOO_MANY_TODAY', 'Thank you! You have already sent several messages today. Please try again tomorrow.');
    }

    const lang = ['en', 'fr'].includes(input?.lang) ? input.lang : null;
    const context = JSON.stringify(input?.context && typeof input.context === 'object' ? input.context : {});
    const quiet = source === 'prompt' ? RULES.afterAnswer : RULES.afterPage;
    // The entry, and the window's calendar (no window for a while after any feedback), together.
    const row = await db.get(
        `WITH f AS (
            INSERT INTO learn_feedback (user_id, kind, rating, comment, source, lang, context)
            VALUES ($1, $2, $3, NULLIF($4, ''), $5, $6, $7::jsonb)
            RETURNING id
         ), p AS (
            INSERT INTO learn_feedback_prompts (user_id, last_answered_at, next_at, dismissed, updated_at)
            SELECT $1, CASE WHEN $5 = 'prompt' THEN now() END, now() + make_interval(days => $8), 0, now() FROM f
            ON CONFLICT (user_id) DO UPDATE SET
                last_answered_at = CASE WHEN $5 = 'prompt' THEN now() ELSE learn_feedback_prompts.last_answered_at END,
                dismissed = 0,
                next_at = GREATEST(COALESCE(learn_feedback_prompts.next_at, now()), now() + make_interval(days => $8)),
                updated_at = now()
            RETURNING user_id
         )
         SELECT f.id, (SELECT COUNT(*) FROM p) AS kept FROM f`,
        [user.id, kind, rating, comment, source, lang, context, quiet]);
    if (!row?.id) throw new FeedbackError(500, 'FAILED', 'Your feedback could not be saved.');
    void tellAdmins(db, io);
    return { id: Number(row.id), duplicate: false };
}

/** Is it time to ask this account for feedback? (See the rules at the top of the file.) */
async function promptDue(db, user, now = Date.now()) {
    if (!user || !RULES.roles.includes(user.role)) return { due: false, why: 'role' };
    const created = new Date(user.created_at || 0).getTime();
    if (!created || now - created < RULES.accountDays * DAY) return { due: false, why: 'new_account' };

    const state = await db.get(
        `SELECT p.last_shown_at, p.next_at, p.opted_out,
                (SELECT MAX(f.created_at) FROM learn_feedback f WHERE f.user_id = me.id) AS last_feedback_at
           FROM (SELECT $1::int AS id) me LEFT JOIN learn_feedback_prompts p ON p.user_id = me.id`, [user.id]);
    if (state?.opted_out) return { due: false, why: 'opted_out' };
    if (state?.next_at && new Date(state.next_at).getTime() > now) return { due: false, why: 'not_yet' };
    if (state?.last_feedback_at && now - new Date(state.last_feedback_at).getTime() < RULES.afterPage * DAY) {
        return { due: false, why: 'recent_feedback' };
    }

    if (!(await hasTable(db, 'learn_activity_events'))) return { due: false, why: 'no_activity' };
    const since = state?.last_shown_at || new Date(0).toISOString();
    const act = await db.get(
        `SELECT COUNT(*)::int AS total,
                COUNT(DISTINCT (occurred_at AT TIME ZONE 'UTC')::date)::int AS days,
                COUNT(*) FILTER (WHERE occurred_at > $2::timestamptz)::int AS fresh
           FROM learn_activity_events WHERE user_id = $1`, [user.id, since]);
    if ((act?.total || 0) < RULES.activities || (act?.days || 0) < RULES.days) return { due: false, why: 'little_activity' };
    if (state?.last_shown_at && (act?.fresh || 0) < RULES.fresh) return { due: false, why: 'nothing_new' };
    return { due: true, why: 'due' };
}

/** The window was shown, put off, or refused for good: the next date moves away. Never brings it closer. */
async function promptAction(db, userId, action) {
    if (action === 'seen') {
        await db.run(
            `INSERT INTO learn_feedback_prompts (user_id, shown, last_shown_at, next_at, updated_at)
             VALUES ($1, 1, now(), now() + make_interval(days => $2), now())
             ON CONFLICT (user_id) DO UPDATE SET
                shown = learn_feedback_prompts.shown + 1,
                last_shown_at = now(),
                next_at = GREATEST(COALESCE(learn_feedback_prompts.next_at, now()), now() + make_interval(days => $2)),
                updated_at = now()`, [userId, RULES.afterSeen]);
        return { ok: true };
    }
    if (action === 'later') {
        const [first, second, then] = RULES.afterLater;
        await db.run(
            `INSERT INTO learn_feedback_prompts (user_id, dismissed, next_at, updated_at)
             VALUES ($1, 1, now() + make_interval(days => $2), now())
             ON CONFLICT (user_id) DO UPDATE SET
                dismissed = learn_feedback_prompts.dismissed + 1,
                next_at = GREATEST(COALESCE(learn_feedback_prompts.next_at, now()), now() + make_interval(days =>
                    CASE WHEN learn_feedback_prompts.dismissed >= 2 THEN $4::int
                         WHEN learn_feedback_prompts.dismissed = 1 THEN $3::int ELSE $2::int END)),
                updated_at = now()`, [userId, first, second, then]);
        return { ok: true };
    }
    if (action === 'never') {
        await db.run(
            `INSERT INTO learn_feedback_prompts (user_id, opted_out, updated_at) VALUES ($1, true, now())
             ON CONFLICT (user_id) DO UPDATE SET opted_out = true, updated_at = now()`, [userId]);
        return { ok: true };
    }
    throw new FeedbackError(400, 'BAD_ACTION', 'Unknown action.');
}

// ── The administrators' side ─────────────────────────────────────────────────

let adminCache = { at: 0, ids: [] };
async function tellAdmins(db, io) {
    if (!io) return;
    try {
        if (Date.now() - adminCache.at > 60 * 1000) {
            const rows = await db.all("SELECT id FROM users WHERE role = 'admin' AND is_active = true");
            adminCache = { at: Date.now(), ids: rows.map((r) => Number(r.id)) };
        }
        const counts = await alerts(db);
        for (const id of adminCache.ids) io.to(`user:${id}`).emit('feedback:update', counts);
    } catch (err) {
        console.error('[learn-feedback] could not notify the administrators:', err.message);
    }
}

async function alerts(db) {
    const row = await db.get("SELECT COUNT(*)::int AS waiting FROM learn_feedback WHERE status = 'new'");
    return { waiting: row?.waiting || 0 };
}

async function summary(db) {
    const s = await db.get(
        `SELECT COUNT(*)::int AS total,
                COUNT(*) FILTER (WHERE status = 'new')::int AS fresh,
                COUNT(*) FILTER (WHERE created_at > now() - interval '30 days')::int AS last30,
                COUNT(*) FILTER (WHERE kind = 'feedback')::int AS feedback,
                COUNT(*) FILTER (WHERE kind = 'feature')::int AS feature,
                COUNT(*) FILTER (WHERE kind = 'course')::int AS course,
                COUNT(rating)::int AS rated,
                ROUND(AVG(rating), 2)::float AS average,
                ROUND(AVG(rating) FILTER (WHERE created_at > now() - interval '30 days'), 2)::float AS average30,
                COUNT(*) FILTER (WHERE rating = 1)::int AS r1,
                COUNT(*) FILTER (WHERE rating = 2)::int AS r2,
                COUNT(*) FILTER (WHERE rating = 3)::int AS r3,
                COUNT(*) FILTER (WHERE rating = 4)::int AS r4,
                COUNT(*) FILTER (WHERE rating = 5)::int AS r5
           FROM learn_feedback`);
    const p = await db.get(
        `SELECT COALESCE(SUM(shown), 0)::int AS shown,
                COUNT(*) FILTER (WHERE last_answered_at IS NOT NULL)::int AS answered,
                COUNT(*) FILTER (WHERE opted_out)::int AS opted_out
           FROM learn_feedback_prompts`);
    return {
        total: s?.total || 0, fresh: s?.fresh || 0, last30: s?.last30 || 0,
        kinds: { feedback: s?.feedback || 0, feature: s?.feature || 0, course: s?.course || 0 },
        rated: s?.rated || 0, average: s?.average ?? null, average30: s?.average30 ?? null,
        stars: [1, 2, 3, 4, 5].map((n) => ({ stars: n, n: s?.[`r${n}`] || 0 })),
        prompt: { shown: p?.shown || 0, answered: p?.answered || 0, opted_out: p?.opted_out || 0 },
    };
}

async function listForAdmin(db, { kind = '', rating = '', status = '', q = '', page = 1 } = {}) {
    const where = ['TRUE'];
    const params = [];
    if (KINDS.includes(kind)) { params.push(kind); where.push(`f.kind = $${params.length}`); }
    if (STATUSES.includes(status)) { params.push(status); where.push(`f.status = $${params.length}`); }
    const stars = Number(rating);
    if (Number.isInteger(stars) && stars >= 1 && stars <= 5) { params.push(stars); where.push(`f.rating = $${params.length}`); }
    const search = clean(String(q || ''), 80).replace(/\s+/g, ' ');
    if (search) {
        params.push(likeOf(search));
        const like = `$${params.length}`;
        where.push(`(f.comment ILIKE ${like} OR u.email ILIKE ${like} OR (u.first_name || ' ' || COALESCE(u.last_name, '')) ILIKE ${like})`);
    }
    const size = LIMITS.page;
    const at = Math.max(1, Math.min(500, Number(page) || 1));
    const total = await db.get(
        `SELECT COUNT(*)::int AS n FROM learn_feedback f JOIN users u ON u.id = f.user_id WHERE ${where.join(' AND ')}`, [...params]);
    const rows = await db.all(
        `SELECT f.id, f.user_id, f.kind, f.rating, f.comment, f.source, f.lang, f.context, f.status, f.admin_note,
                f.reviewed_at, f.created_at, u.first_name, u.last_name, u.email
           FROM learn_feedback f JOIN users u ON u.id = f.user_id
          WHERE ${where.join(' AND ')}
          ORDER BY f.id DESC
          LIMIT ${size} OFFSET ${(at - 1) * size}`, [...params]);
    return {
        items: rows.map((r) => ({
            id: Number(r.id), kind: r.kind, rating: r.rating == null ? null : Number(r.rating), comment: r.comment || '',
            source: r.source, lang: r.lang || null, status: r.status, note: r.admin_note || '',
            context: r.context && typeof r.context === 'object' ? r.context : {},
            reviewed_at: r.reviewed_at || null, created_at: r.created_at,
            learner: { id: Number(r.user_id), name: `${r.first_name || ''} ${r.last_name || ''}`.trim() || 'Learner', email: r.email || '' },
        })),
        total: total?.n || 0, page: at, pageSize: size,
    };
}

/** Read, planned, done, declined (or new again), and a note for the team. */
async function review(db, admin, id, { status, note } = {}, { io } = {}) {
    const fid = Number(id);
    if (!Number.isSafeInteger(fid) || fid <= 0) throw new FeedbackError(404, 'NOT_FOUND', 'This entry does not exist.');
    const sets = ['reviewed_by = $2', 'reviewed_at = now()'];
    const params = [fid, admin.id];
    if (status !== undefined) {
        if (!STATUSES.includes(status)) throw new FeedbackError(400, 'BAD_STATUS', 'Unknown status.');
        params.push(status);
        sets.push(`status = $${params.length}`);
    }
    if (note !== undefined) {
        params.push(clean(String(note ?? ''), LIMITS.noteMax));
        sets.push(`admin_note = NULLIF($${params.length}, '')`);
    }
    if (params.length === 2) throw new FeedbackError(400, 'NOTHING', 'Nothing to change.');
    const row = await db.get(`UPDATE learn_feedback SET ${sets.join(', ')} WHERE id = $1 RETURNING id, status, admin_note`, params);
    if (!row) throw new FeedbackError(404, 'NOT_FOUND', 'This entry does not exist.');
    void tellAdmins(db, io);
    return { id: Number(row.id), status: row.status, note: row.admin_note || '' };
}

module.exports = {
    KINDS, STATUSES, LIMITS, RULES, FeedbackError, ready,
    listMine, submit, promptDue, promptAction,
    alerts, summary, listForAdmin, review,
};
