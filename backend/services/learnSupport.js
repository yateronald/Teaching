/**
 * Support (help desk) of the learning space: tickets and their conversation.
 *
 * A learner opens a ticket (a subject and a description) and talks with the
 * administrators in it. The ticket number is its id, shown as "LF-10001".
 * Each side has its own count of unread messages. Tables: migration 047.
 *
 * Rules kept here, for the website and for the administrators alike:
 *   - a learner only ever reads and writes their own tickets (every query
 *     carries their id; a number that is not theirs is "not found");
 *   - internal notes never leave the administrators' side;
 *   - text is plain text: cleaned and cut to length here, never HTML;
 *   - every write is one statement (the ticket and its message change
 *     together or not at all).
 */
const { hasTable } = require('./schemaFeatures');
const events = require('./learnEvents');

const CATEGORIES = ['question', 'technical', 'billing', 'course', 'exam', 'account', 'other'];
const STATUSES = ['open', 'received', 'in_progress', 'resolved', 'closed'];
const PRIORITIES = ['low', 'normal', 'high'];
const VIEWS = ['active', 'unread', 'resolved', 'closed', 'archived', 'all'];
/** What an administrator may set by hand, and what each status may become. */
const ADMIN_STATUSES = STATUSES;

const LIMITS = {
    subjectMin: 3, subjectMax: 120,
    descriptionMin: 10, descriptionMax: 4000,
    messageMax: 4000, noteMax: 2000,
    /** Tickets one account may open in 24 hours, and tickets it may have open at once. */
    perDay: 5, openAtOnce: 8,
    /** Messages one account may send in a ticket per hour. */
    perHour: 40,
    list: 100, thread: 600, page: 30,
};

class SupportError extends Error {
    constructor(status, code, message, extra) {
        super(message);
        this.status = status;
        this.code = code;
        this.extra = extra || null;
    }
}

const ready = (db) => hasTable(db, 'learn_support_tickets');

/** "LF-10001" from a ticket id, and back (also accepts the bare number). */
const refOf = (id) => `LF-${id}`;
function idOf(ref) {
    const m = /^(?:LF-?)?(\d{5,15})$/i.exec(String(ref ?? '').trim());
    if (!m) return null;
    const id = Number(m[1]);
    return Number.isSafeInteger(id) ? id : null;
}

/** Plain text as people typed it: no control characters, no endless blank lines, cut to length. */
function clean(value, max) {
    if (typeof value !== 'string') return '';
    return value
        .replace(/\r\n?/g, '\n')
        // eslint-disable-next-line no-control-regex
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
        .slice(0, max)
        .trim();
}
/** One line (a subject). */
const cleanLine = (value, max) => clean(value, max * 2).replace(/\s+/g, ' ').slice(0, max).trim();
const previewOf = (body) => body.replace(/\s+/g, ' ').slice(0, 140);
const likeOf = (q) => `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;

// ── What each side sees ──────────────────────────────────────────────────────

const LEARNER_TICKET = `id, subject, category, status, learner_unread, messages, last_message_at, last_message_by,
    last_preview, created_at, resolved_at, closed_at`;

function learnerTicket(t) {
    return {
        ref: refOf(t.id),
        subject: t.subject,
        category: t.category,
        status: t.status,
        unread: Number(t.learner_unread) || 0,
        messages: Number(t.messages) || 0,
        last_at: t.last_message_at,
        last_by: t.last_message_by === 'admin' ? 'support' : 'me',
        preview: t.last_preview || '',
        created_at: t.created_at,
        // A closed ticket takes no more replies; a resolved one opens again with a reply.
        can_reply: t.status !== 'closed',
        can_resolve: !['resolved', 'closed'].includes(t.status),
    };
}

const learnerMessage = (m) => ({
    id: Number(m.id),
    by: m.author_role === 'admin' ? 'support' : 'me',
    kind: m.kind,
    body: m.kind === 'message' ? m.body : '',
    status: m.kind === 'status' ? m.status : null,
    at: m.created_at,
});

const ADMIN_TICKET = `t.id, t.user_id, t.subject, t.category, t.status, t.priority, t.lang, t.admin_unread, t.learner_unread,
    t.messages, t.last_message_at, t.last_message_by, t.last_preview, t.first_reply_at, t.resolved_at, t.closed_at,
    t.archived_at, t.created_at, u.first_name, u.last_name, u.email`;

function adminTicket(t) {
    return {
        id: Number(t.id),
        ref: refOf(t.id),
        subject: t.subject,
        category: t.category,
        status: t.status,
        priority: t.priority,
        lang: t.lang || null,
        unread: Number(t.admin_unread) || 0,
        learner_unread: Number(t.learner_unread) || 0,
        messages: Number(t.messages) || 0,
        last_at: t.last_message_at,
        last_by: t.last_message_by,
        preview: t.last_preview || '',
        first_reply_at: t.first_reply_at || null,
        resolved_at: t.resolved_at || null,
        closed_at: t.closed_at || null,
        archived: !!t.archived_at,
        archived_at: t.archived_at || null,
        created_at: t.created_at,
        learner: {
            id: Number(t.user_id),
            name: `${t.first_name || ''} ${t.last_name || ''}`.trim() || 'Learner',
            email: t.email || '',
        },
    };
}

// ── Telling the other side ───────────────────────────────────────────────────

let adminCache = { at: 0, ids: [] };
async function adminIds(db) {
    if (Date.now() - adminCache.at < 60 * 1000) return adminCache.ids;
    const rows = await db.all("SELECT id FROM users WHERE role = 'admin' AND is_active = true");
    adminCache = { at: Date.now(), ids: rows.map((r) => Number(r.id)) };
    return adminCache.ids;
}

/** Every administrator's open console learns that something changed (a hint: the page reads the numbers again). */
async function tellAdmins(db, io, payload) {
    if (!io) return;
    try {
        const counts = await alerts(db);
        for (const id of await adminIds(db)) io.to(`user:${id}`).emit('support:update', { ...payload, ...counts });
    } catch (err) {
        console.error('[learn-support] could not notify the administrators:', err.message);
    }
}

const tellLearner = (userId) => events.notifySupport(userId);

// ── The learner's side ───────────────────────────────────────────────────────

async function unreadFor(db, userId) {
    const row = await db.get(
        `SELECT COALESCE(SUM(learner_unread), 0)::int AS unread, COUNT(*)::int AS tickets
           FROM learn_support_tickets WHERE user_id = $1 AND learner_unread > 0`, [userId]);
    return { unread: row?.unread || 0, tickets: row?.tickets || 0 };
}

async function listForLearner(db, userId) {
    const rows = await db.all(
        `SELECT ${LEARNER_TICKET} FROM learn_support_tickets
          WHERE user_id = $1
          ORDER BY (status IN ('resolved', 'closed')), last_message_at DESC
          LIMIT ${LIMITS.list}`, [userId]);
    const tickets = rows.map(learnerTicket);
    return {
        tickets,
        unread: tickets.reduce((n, t) => n + t.unread, 0),
        open: tickets.filter((t) => !['resolved', 'closed'].includes(t.status)).length,
    };
}

/** What a learner may still open: a few tickets a day, a few open at once. */
async function quotaFor(db, userId) {
    const row = await db.get(
        `SELECT COUNT(*) FILTER (WHERE created_at > now() - interval '24 hours')::int AS today,
                COUNT(*) FILTER (WHERE status NOT IN ('resolved', 'closed'))::int AS open
           FROM learn_support_tickets WHERE user_id = $1`, [userId]);
    return { today: row?.today || 0, open: row?.open || 0 };
}

async function createTicket(db, user, input, { io } = {}) {
    const subject = cleanLine(input?.subject, LIMITS.subjectMax);
    const description = clean(input?.description, LIMITS.descriptionMax);
    const category = CATEGORIES.includes(input?.category) ? input.category : 'question';
    if (subject.length < LIMITS.subjectMin) throw new SupportError(400, 'SUBJECT_REQUIRED', 'Please give your request a subject.');
    if (description.length < LIMITS.descriptionMin) {
        throw new SupportError(400, 'DESCRIPTION_REQUIRED', 'Please describe your request in a few words.');
    }

    // The same request sent twice (a double click, a slow connection): the first one is the ticket.
    const twin = await db.get(
        `SELECT id FROM learn_support_tickets
          WHERE user_id = $1 AND subject = $2 AND created_at > now() - interval '2 minutes'
          ORDER BY id DESC LIMIT 1`, [user.id, subject]);
    if (twin) return { ref: refOf(twin.id), duplicate: true };

    const quota = await quotaFor(db, user.id);
    if (quota.open >= LIMITS.openAtOnce) {
        throw new SupportError(429, 'TOO_MANY_OPEN', 'You already have several open tickets. Please reply in one of them.', { limit: LIMITS.openAtOnce });
    }
    if (quota.today >= LIMITS.perDay) {
        throw new SupportError(429, 'TOO_MANY_TODAY', 'You have opened several tickets today. Please reply in one of them, or try again tomorrow.', { limit: LIMITS.perDay });
    }

    const lang = ['en', 'fr'].includes(input?.lang) ? input.lang : null;
    const context = JSON.stringify(input?.context && typeof input.context === 'object' ? input.context : {});
    const row = await db.get(
        `WITH t AS (
            INSERT INTO learn_support_tickets
                (user_id, subject, category, lang, context, admin_unread, messages, last_message_by, last_preview)
            VALUES ($1, $2, $3, $4, $5::jsonb, 1, 1, 'learner', $7)
            RETURNING id
         ), m AS (
            INSERT INTO learn_support_messages (ticket_id, author_id, author_role, kind, body)
            SELECT id, $1, 'learner', 'message', $6 FROM t
            RETURNING id
         )
         SELECT t.id, (SELECT COUNT(*) FROM m) AS written FROM t`,
        [user.id, subject, category, lang, context, description, previewOf(description)]);
    if (!row?.id) throw new SupportError(500, 'FAILED', 'The ticket could not be created.');

    const ref = refOf(row.id);
    tellLearner(user.id);
    void tellAdmins(db, io, { kind: 'ticket', id: Number(row.id), ref, subject, from: user.first_name || 'A learner' });
    return { ref, id: Number(row.id), subject, description, category, duplicate: false };
}

async function ownTicket(db, userId, ref) {
    const id = idOf(ref);
    if (!id) return null;
    return db.get(`SELECT ${LEARNER_TICKET} FROM learn_support_tickets WHERE id = $1 AND user_id = $2`, [id, userId]);
}

async function threadForLearner(db, userId, ref, { markRead = true } = {}) {
    let ticket = await ownTicket(db, userId, ref);
    if (!ticket) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    const messages = await db.all(
        `SELECT id, author_role, kind, body, status, created_at
           FROM learn_support_messages
          WHERE ticket_id = $1 AND kind <> 'note'
          ORDER BY id
          LIMIT ${LIMITS.thread}`, [ticket.id]);
    if (markRead && Number(ticket.learner_unread) > 0) {
        await db.run(
            'UPDATE learn_support_tickets SET learner_unread = 0 WHERE id = $1 AND user_id = $2 AND learner_unread > 0',
            [ticket.id, userId]);
        ticket = { ...ticket, learner_unread: 0 };
        tellLearner(userId);
    }
    return { ticket: learnerTicket(ticket), messages: messages.map(learnerMessage) };
}

async function hourlyCount(db, ticketId, authorId) {
    const row = await db.get(
        `SELECT COUNT(*)::int AS n FROM learn_support_messages
          WHERE ticket_id = $1 AND author_id = $2 AND kind = 'message' AND created_at > now() - interval '1 hour'`,
        [ticketId, authorId]);
    return row?.n || 0;
}

async function learnerReply(db, user, ref, text, { io } = {}) {
    const body = clean(text, LIMITS.messageMax);
    if (!body) throw new SupportError(400, 'MESSAGE_REQUIRED', 'Please write your message.');
    const ticket = await ownTicket(db, user.id, ref);
    if (!ticket) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    if (ticket.status === 'closed') throw new SupportError(409, 'TICKET_CLOSED', 'This ticket is closed. Please open a new one.');
    if (await hourlyCount(db, ticket.id, user.id) >= LIMITS.perHour) {
        throw new SupportError(429, 'TOO_MANY', 'Too many messages. Please wait a moment.');
    }
    // A reply to a resolved ticket opens it again (and brings it back from the archive).
    const row = await db.get(
        `WITH old AS (
            SELECT id, status AS was FROM learn_support_tickets WHERE id = $1 AND user_id = $2 FOR UPDATE
         ), t AS (
            UPDATE learn_support_tickets x SET
                status = CASE WHEN old.was = 'resolved' THEN 'open' ELSE x.status END,
                resolved_at = CASE WHEN old.was = 'resolved' THEN NULL ELSE x.resolved_at END,
                archived_at = CASE WHEN old.was = 'resolved' THEN NULL ELSE x.archived_at END,
                archived_by = CASE WHEN old.was = 'resolved' THEN NULL ELSE x.archived_by END,
                admin_unread = x.admin_unread + 1,
                messages = x.messages + 1,
                last_message_at = now(), last_message_by = 'learner', last_preview = $4, updated_at = now()
            FROM old
            WHERE x.id = old.id AND old.was <> 'closed'
            RETURNING x.id, old.was, x.status
         ), m AS (
            INSERT INTO learn_support_messages (ticket_id, author_id, author_role, kind, body, status)
            SELECT id, $2::int, 'learner', 'status', '', 'open'::varchar FROM t WHERE was = 'resolved'
            UNION ALL
            SELECT id, $2::int, 'learner', 'message', $3::text, NULL::varchar FROM t
            RETURNING id
         )
         SELECT t.id, t.was, t.status, (SELECT COUNT(*) FROM m) AS written FROM t`,
        [ticket.id, user.id, body, previewOf(body)]);
    if (!row) throw new SupportError(409, 'TICKET_CLOSED', 'This ticket is closed. Please open a new one.');
    void tellAdmins(db, io, { kind: 'message', id: Number(row.id), ref: refOf(row.id), subject: ticket.subject, from: user.first_name || 'A learner' });
    return threadForLearner(db, user.id, ref, { markRead: false });
}

/** "My problem is solved": the learner closes the conversation themself. */
async function learnerResolve(db, user, ref, { io } = {}) {
    const ticket = await ownTicket(db, user.id, ref);
    if (!ticket) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    if (['resolved', 'closed'].includes(ticket.status)) return threadForLearner(db, user.id, ref, { markRead: false });
    const row = await db.get(
        `WITH t AS (
            UPDATE learn_support_tickets SET
                status = 'resolved', resolved_at = now(), admin_unread = admin_unread + 1, updated_at = now()
            WHERE id = $1 AND user_id = $2 AND status NOT IN ('resolved', 'closed')
            RETURNING id
         ), m AS (
            INSERT INTO learn_support_messages (ticket_id, author_id, author_role, kind, body, status)
            SELECT id, $2::int, 'learner', 'status', '', 'resolved' FROM t
            RETURNING id
         )
         SELECT t.id, (SELECT COUNT(*) FROM m) AS written FROM t`, [ticket.id, user.id]);
    if (row) void tellAdmins(db, io, { kind: 'status', id: Number(row.id), ref: refOf(row.id), subject: ticket.subject, status: 'resolved' });
    return threadForLearner(db, user.id, ref, { markRead: false });
}

// ── The administrators' side ─────────────────────────────────────────────────

const VIEW_SQL = {
    active: "t.archived_at IS NULL AND t.status IN ('open', 'received', 'in_progress')",
    unread: 't.archived_at IS NULL AND t.admin_unread > 0',
    resolved: "t.archived_at IS NULL AND t.status = 'resolved'",
    closed: "t.archived_at IS NULL AND t.status = 'closed'",
    archived: 't.archived_at IS NOT NULL',
    all: 'TRUE',
};

/** The red number of the administrators: unread messages, and tickets nobody has taken yet. */
async function alerts(db) {
    const row = await db.get(
        `SELECT COALESCE(SUM(admin_unread), 0)::int AS unread,
                COUNT(*) FILTER (WHERE admin_unread > 0)::int AS tickets,
                COUNT(*) FILTER (WHERE status = 'open')::int AS waiting
           FROM learn_support_tickets
          WHERE archived_at IS NULL AND (admin_unread > 0 OR status = 'open')`);
    return { unread: row?.unread || 0, tickets: row?.tickets || 0, waiting: row?.waiting || 0 };
}

async function listForAdmin(db, { view = 'active', q = '', category = '', page = 1 } = {}) {
    const where = [VIEW_SQL[VIEWS.includes(view) ? view : 'active']];
    const params = [];
    const search = cleanLine(String(q || ''), 80);
    if (search) {
        const id = idOf(search);
        params.push(likeOf(search));
        const like = `$${params.length}`;
        let cond = `(t.subject ILIKE ${like} OR u.email ILIKE ${like} OR (u.first_name || ' ' || COALESCE(u.last_name, '')) ILIKE ${like})`;
        if (id) {
            params.push(id);
            cond = `(t.id = $${params.length} OR ${cond})`;
        }
        where.push(cond);
    }
    if (CATEGORIES.includes(category)) {
        params.push(category);
        where.push(`t.category = $${params.length}`);
    }
    const size = LIMITS.page;
    const at = Math.max(1, Math.min(500, Number(page) || 1));
    const total = await db.get(
        `SELECT COUNT(*)::int AS n FROM learn_support_tickets t JOIN users u ON u.id = t.user_id WHERE ${where.join(' AND ')}`,
        [...params]);
    const rows = await db.all(
        `SELECT ${ADMIN_TICKET}
           FROM learn_support_tickets t JOIN users u ON u.id = t.user_id
          WHERE ${where.join(' AND ')}
          ORDER BY (t.admin_unread > 0) DESC, (t.priority = 'high') DESC, t.last_message_at DESC
          LIMIT ${size} OFFSET ${(at - 1) * size}`, [...params]);
    const counts = await db.get(
        `SELECT COUNT(*) FILTER (WHERE ${VIEW_SQL.active})::int AS active,
                COUNT(*) FILTER (WHERE ${VIEW_SQL.unread})::int AS unread,
                COUNT(*) FILTER (WHERE ${VIEW_SQL.resolved})::int AS resolved,
                COUNT(*) FILTER (WHERE ${VIEW_SQL.closed})::int AS closed,
                COUNT(*) FILTER (WHERE ${VIEW_SQL.archived})::int AS archived,
                COUNT(*)::int AS "all"
           FROM learn_support_tickets t`);
    return { tickets: rows.map(adminTicket), total: total?.n || 0, page: at, pageSize: size, counts: counts || {} };
}

async function adminRow(db, id) {
    return db.get(
        `SELECT ${ADMIN_TICKET}, t.context, u.role AS user_role, u.country, u.created_at AS user_created_at
           FROM learn_support_tickets t JOIN users u ON u.id = t.user_id
          WHERE t.id = $1`, [id]);
}

async function threadForAdmin(db, ref, { markRead = true } = {}) {
    const id = idOf(ref);
    let row = id ? await adminRow(db, id) : null;
    if (!row) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    const messages = await db.all(
        `SELECT m.id, m.author_id, m.author_role, m.kind, m.body, m.status, m.created_at, a.first_name, a.last_name
           FROM learn_support_messages m LEFT JOIN users a ON a.id = m.author_id
          WHERE m.ticket_id = $1
          ORDER BY m.id
          LIMIT ${LIMITS.thread}`, [id]);
    const read = markRead && Number(row.admin_unread) > 0;
    if (read) {
        await db.run('UPDATE learn_support_tickets SET admin_unread = 0 WHERE id = $1 AND admin_unread > 0', [id]);
        row = { ...row, admin_unread: 0 };
    }
    // What else this person has asked, and what they hold: the context of an answer.
    const others = await db.all(
        `SELECT id, subject, status, created_at FROM learn_support_tickets
          WHERE user_id = $1 AND id <> $2 ORDER BY id DESC LIMIT 8`, [row.user_id, id]);
    const plans = await db.all(
        `SELECT tier, ends_at FROM learn_licenses
          WHERE user_id = $1 AND revoked_at IS NULL AND starts_at <= now() AND (ends_at IS NULL OR ends_at > now())
          ORDER BY tier`, [row.user_id]).catch(() => []);
    const trialEnd = plans.length ? null : (await require('./learnTrials').running(db, row.user_id).catch(() => null))?.until;
    const ticket = adminTicket(row);
    return {
        read,
        ticket: {
            ...ticket,
            context: row.context && typeof row.context === 'object' ? row.context : {},
            learner: {
                ...ticket.learner,
                role: row.user_role,
                country: row.country || null,
                since: row.user_created_at,
                plans: trialEnd ? [{ tier: 'trial', until: trialEnd }] : plans.map((p) => ({ tier: p.tier, until: p.ends_at || null })),
                others: others.map((o) => ({ ref: refOf(o.id), subject: o.subject, status: o.status, created_at: o.created_at })),
            },
        },
        messages: messages.map((m) => ({
            id: Number(m.id),
            role: m.author_role,
            kind: m.kind,
            body: m.body,
            status: m.kind === 'status' ? m.status : null,
            at: m.created_at,
            author: m.author_role === 'admin'
                ? `${m.first_name || ''} ${m.last_name || ''}`.trim() || 'Administrator'
                : null,
        })),
    };
}

/**
 * The SQL that moves a ticket to another status (as `nxt` of the `old` rows):
 * the dates of the end of the conversation follow, and a ticket that is open
 * again leaves the archive.
 */
const STATUS_SET = `
    status = old.nxt,
    resolved_at = CASE WHEN old.nxt = 'resolved' THEN COALESCE(x.resolved_at, now())
                       WHEN old.nxt = 'closed' THEN x.resolved_at ELSE NULL END,
    closed_at = CASE WHEN old.nxt = 'closed' THEN COALESCE(x.closed_at, now()) ELSE NULL END,
    archived_at = CASE WHEN old.nxt IN ('resolved', 'closed') THEN x.archived_at ELSE NULL END,
    archived_by = CASE WHEN old.nxt IN ('resolved', 'closed') THEN x.archived_by ELSE NULL END`;

/**
 * An answer to the learner. With `status` ("resolved" or "closed") the ticket
 * moves there with the answer; otherwise a ticket nobody had taken becomes
 * "in progress".
 */
async function adminReply(db, admin, ref, { body: text, status } = {}, { io } = {}) {
    const id = idOf(ref);
    const body = clean(text, LIMITS.messageMax);
    if (!id) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    if (!body) throw new SupportError(400, 'MESSAGE_REQUIRED', 'Please write your answer.');
    const wanted = ['resolved', 'closed'].includes(status) ? status : null;
    const row = await db.get(
        `WITH old AS (
            SELECT id, status AS was,
                   (CASE WHEN $4::varchar IS NOT NULL THEN $4::varchar
                         WHEN status IN ('open', 'received') THEN 'in_progress'
                         ELSE status END)::varchar AS nxt
              FROM learn_support_tickets WHERE id = $1 FOR UPDATE
         ), t AS (
            UPDATE learn_support_tickets x SET ${STATUS_SET},
                learner_unread = x.learner_unread + 1,
                admin_unread = 0,
                messages = x.messages + 1,
                first_reply_at = COALESCE(x.first_reply_at, now()),
                last_message_at = now(), last_message_by = 'admin', last_preview = $5, updated_at = now()
            FROM old
            WHERE x.id = old.id AND old.was <> 'closed'
            RETURNING x.id, x.user_id, x.subject, x.lang, x.learner_emailed_at, old.was, x.status
         ), m AS (
            INSERT INTO learn_support_messages (ticket_id, author_id, author_role, kind, body, status)
            SELECT id, $2::int, 'admin', 'message', $3::text, NULL::varchar FROM t
            UNION ALL
            SELECT id, $2::int, 'admin', 'status', '', status FROM t WHERE was <> status
            RETURNING id
         )
         SELECT t.*, (SELECT COUNT(*) FROM m) AS written FROM t`,
        [id, admin.id, body, wanted, previewOf(body)]);
    if (!row) {
        const there = await db.get('SELECT status FROM learn_support_tickets WHERE id = $1', [id]);
        if (!there) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
        throw new SupportError(409, 'TICKET_CLOSED', 'This ticket is closed. Open it again to answer.');
    }
    tellLearner(row.user_id);
    void tellAdmins(db, io, { kind: 'reply', id, ref: refOf(id) });
    return { row, body };
}

/** A note between administrators: the learner never sees it and is not told. */
async function adminNote(db, admin, ref, text) {
    const id = idOf(ref);
    const body = clean(text, LIMITS.noteMax);
    if (!id) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    if (!body) throw new SupportError(400, 'MESSAGE_REQUIRED', 'Please write your note.');
    const row = await db.get(
        `INSERT INTO learn_support_messages (ticket_id, author_id, author_role, kind, body)
         SELECT id, $2, 'admin', 'note', $3 FROM learn_support_tickets WHERE id = $1
         RETURNING id`, [id, admin.id, body]);
    if (!row) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    return { id: Number(row.id) };
}

/** Received, working on it, resolved, closed, or open again. The learner is told. */
async function adminSetStatus(db, admin, ref, status, { io } = {}) {
    const id = idOf(ref);
    if (!id) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    if (!ADMIN_STATUSES.includes(status)) throw new SupportError(400, 'BAD_STATUS', 'Unknown status.');
    const row = await db.get(
        `WITH old AS (
            SELECT id, status AS was, $3::varchar AS nxt FROM learn_support_tickets WHERE id = $1 FOR UPDATE
         ), t AS (
            UPDATE learn_support_tickets x SET ${STATUS_SET},
                learner_unread = x.learner_unread + 1,
                updated_at = now()
            FROM old
            WHERE x.id = old.id AND old.was <> old.nxt
            RETURNING x.id, x.user_id, x.status
         ), m AS (
            INSERT INTO learn_support_messages (ticket_id, author_id, author_role, kind, body, status)
            SELECT id, $2::int, 'admin', 'status', '', status FROM t
            RETURNING id
         )
         SELECT t.*, (SELECT COUNT(*) FROM m) AS written FROM t`, [id, admin.id, status]);
    if (!row) {
        const there = await db.get('SELECT status FROM learn_support_tickets WHERE id = $1', [id]);
        if (!there) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
        return { changed: false, status: there.status };
    }
    tellLearner(row.user_id);
    void tellAdmins(db, io, { kind: 'status', id, ref: refOf(id), status });
    return { changed: true, status: row.status };
}

/** Out of the lists (and back): only a ticket that is resolved or closed. */
async function adminArchive(db, admin, ref, archived, { io } = {}) {
    const id = idOf(ref);
    if (!id) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    const row = archived
        ? await db.get(
            `UPDATE learn_support_tickets SET archived_at = now(), archived_by = $2, admin_unread = 0, updated_at = now()
              WHERE id = $1 AND status IN ('resolved', 'closed') AND archived_at IS NULL RETURNING id`, [id, admin.id])
        : await db.get(
            `UPDATE learn_support_tickets SET archived_at = NULL, archived_by = NULL, updated_at = now()
              WHERE id = $1 AND archived_at IS NOT NULL RETURNING id`, [id]);
    if (!row) {
        const there = await db.get('SELECT status, archived_at FROM learn_support_tickets WHERE id = $1', [id]);
        if (!there) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
        if (archived && !there.archived_at) {
            throw new SupportError(409, 'NOT_FINISHED', 'Only a resolved or closed ticket can be archived.');
        }
        return { changed: false, archived: !!there.archived_at };
    }
    void tellAdmins(db, io, { kind: 'archive', id, ref: refOf(id) });
    return { changed: true, archived: !!archived };
}

async function adminSetPriority(db, ref, priority) {
    const id = idOf(ref);
    if (!id) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    if (!PRIORITIES.includes(priority)) throw new SupportError(400, 'BAD_PRIORITY', 'Unknown priority.');
    const row = await db.get(
        'UPDATE learn_support_tickets SET priority = $2, updated_at = now() WHERE id = $1 RETURNING id', [id, priority]);
    if (!row) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    return { priority };
}

/** "Keep it for later": the ticket shows as unread again. */
async function adminMarkUnread(db, ref, { io } = {}) {
    const id = idOf(ref);
    if (!id) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    const row = await db.get(
        `UPDATE learn_support_tickets SET admin_unread = GREATEST(admin_unread, 1)
          WHERE id = $1 AND archived_at IS NULL RETURNING id`, [id]);
    if (!row) throw new SupportError(404, 'NOT_FOUND', 'This ticket does not exist.');
    void tellAdmins(db, io, { kind: 'unread', id, ref: refOf(id) });
    return { unread: true };
}

module.exports = {
    CATEGORIES, STATUSES, PRIORITIES, VIEWS, LIMITS, SupportError,
    ready, refOf, idOf, clean, cleanLine,
    unreadFor, listForLearner, createTicket, threadForLearner, learnerReply, learnerResolve,
    alerts, listForAdmin, threadForAdmin, adminReply, adminNote, adminSetStatus, adminArchive, adminSetPriority, adminMarkUnread,
};
