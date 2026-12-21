/**
 * Live meetings for the people of the learning space (migration 051).
 *
 *  - A learner (or a student, from the learning space) asks for a meeting and offers one or
 *    more times, in a time zone of their choice. An administrator schedules it at one of
 *    them (it becomes a meeting with that person in it), suggests other times (the learner
 *    confirms one, then the administrator schedules it, or offers new times), or declines it,
 *    with a word for them.
 *  - An administrator adds learners and students to a meeting by name. Each one sees it on
 *    the Meetings page of their space, and gets an email.
 *  - Nobody here creates a meeting: only an administrator (routes/meetings.js).
 *
 * How a learner enters. Learners have no account in the class platform, so they use the
 * meeting's guest door (routes/publicMeetings.js), without its passcode or its waiting
 * room: the website gives them, and only them, a guest pass already admitted, at most 15
 * minutes before the start. A participant removed from the meeting, or put out of it by
 * the host, cannot come back with an older pass. Students added by name are also trusted
 * in the class platform (meetings.trusted_user_ids), where they see and join it as usual.
 */
const access = require('./meetingAccess');
const { hasTable } = require('./schemaFeatures');

const TOPICS = ['speaking', 'course', 'exam', 'student', 'other'];
const STATUSES = ['pending', 'proposed', 'confirmed', 'scheduled', 'declined', 'cancelled'];
/** Still open: the learner may cancel it, the team may still answer it. */
const OPEN = ['pending', 'proposed', 'confirmed'];
/** Waiting for the team (the menu number): a new request, or a suggested time the learner confirmed. */
const TODO = ['pending', 'confirmed'];
/** The list filters of the administrators' page. */
const FILTERS = ['todo', 'proposed', 'scheduled', 'declined', 'cancelled', 'all', ...STATUSES];
const DURATIONS = [15, 30, 45, 60, 90];
const LIMITS = {
    subjectMin: 4,
    subjectMax: 160,
    messageMax: 1500,
    noteMax: 500,
    pendingMax: 3,
    leadMinutes: 60,
    daysAhead: 90,
    /** How many times a learner may offer in one request, and the team may suggest. */
    slotsMax: 6,
    proposeMax: 4,
    /** A suggested time is at least this far ahead, and a confirmed one still is when confirmed. */
    proposeLeadMinutes: 30,
    proposeDaysAhead: 180,
    durations: DURATIONS,
};
/** The Join button opens this long before the start (the guest door then waits for the host). */
const JOIN_EARLY_MS = 15 * 60 * 1000;
/** Roles that may be added to a meeting by name. */
const PEOPLE_ROLES = ['learner', 'student'];

class MeetingRequestError extends Error {
    constructor(status, code, message, extra) {
        super(message);
        this.status = status;
        this.code = code;
        this.extra = extra;
    }
}
const refuse = (status, code, message, extra) => { throw new MeetingRequestError(status, code, message, extra); };

async function ready(db) {
    return (await hasTable(db, 'meeting_requests')) && (await hasTable(db, 'meeting_participants'));
}

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, max);
const cleanLong = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').replace(/\r\n?/g, '\n').trim().slice(0, max);
const intOf = (v) => (Number.isInteger(Number(v)) && Number(v) > 0 ? Number(v) : null);
const nameOf = (u) => `${u?.first_name || ''} ${u?.last_name || ''}`.trim();

function validZone(tz) {
    if (typeof tz !== 'string' || !tz || tz.length > 80) return false;
    try {
        new Intl.DateTimeFormat('en', { timeZone: tz });
        return true;
    } catch {
        return false;
    }
}

/** Whether the Join button is open now: from 15 minutes before the start until the meeting ends. */
function joinState(m, now = Date.now()) {
    if (m.status === 'ended') return 'ended';
    if (m.status === 'active') return 'live';
    const start = Date.parse(m.scheduled_start);
    const end = Date.parse(m.scheduled_end);
    // Never started and its time long over: the host did not come.
    if (Number.isFinite(end) && now > end + 60 * 60 * 1000) return 'missed';
    if (Number.isFinite(start) && now >= start - JOIN_EARLY_MS) return 'open';
    return 'early';
}

/** A meeting as its participant sees it: never its code, its passcode or the other people. */
function learnerView(row, now = Date.now()) {
    const state = joinState(row, now);
    return {
        id: row.id,
        title: row.title,
        description: row.description || null,
        status: row.status,
        scheduled_start: row.scheduled_start,
        scheduled_end: row.scheduled_end,
        started_at: row.started_at || null,
        ended_at: row.ended_at || null,
        host_name: nameOf({ first_name: row.host_first_name, last_name: row.host_last_name }) || null,
        host_role: row.host_role === 'admin' ? 'admin' : 'teacher',
        join: state,
        can_join: state === 'live' || state === 'open',
    };
}

const REQUEST_FIELDS = `id, topic, subject, message, preferred_start, slots, duration_minutes, timezone, status, admin_note, meeting_id,
    proposed_slots, proposed_note, proposed_at, confirmed_start, confirmed_at, retimed_at, created_at, handled_at, updated_at`;

/**
 * Times offered: ISO strings, each at least `leadMinutes` and at most `daysAhead` days away,
 * on a 5-minute mark; the same minute twice counts once. Returned in order, as ISO (UTC).
 */
function cleanSlots(list, { max, leadMinutes, daysAhead, now = Date.now(), empty = 'TIME_REQUIRED' }) {
    const raw = Array.isArray(list) ? list : [];
    if (raw.length > max) refuse(400, 'TOO_MANY_TIMES', `Offer at most ${max} times.`);
    const seen = new Set();
    const out = [];
    for (const v of raw) {
        const d = new Date(String(v ?? ''));
        if (Number.isNaN(d.getTime())) refuse(400, 'TIME_INVALID', 'One of the times is not a valid date.');
        d.setUTCSeconds(0, 0);
        if (d.getUTCMinutes() % 5) refuse(400, 'TIME_INVALID', 'Choose times on the hour, or every 5 minutes.');
        if (d.getTime() < now + leadMinutes * 60e3) {
            refuse(400, 'TIME_TOO_SOON', leadMinutes >= 60 ? `Choose times at least ${Math.round(leadMinutes / 60)} hour${leadMinutes >= 120 ? 's' : ''} from now.` : `Choose times at least ${leadMinutes} minutes from now.`);
        }
        if (d.getTime() > now + daysAhead * 864e5) refuse(400, 'TIME_TOO_FAR', `Choose times within the next ${daysAhead} days.`);
        const iso = d.toISOString();
        if (!seen.has(iso)) { seen.add(iso); out.push(iso); }
    }
    if (!out.length) refuse(400, empty, 'Choose at least one day and time.');
    return out.sort();
}
/** The times a request offers (older rows: the one preferred time). */
function slotsOf(r) {
    const list = Array.isArray(r?.slots) ? r.slots.filter((x) => typeof x === 'string') : [];
    return list.length ? list : (r?.preferred_start ? [new Date(r.preferred_start).toISOString()] : []);
}

// ═══ The learner ═══

async function listForLearner(db, userId) {
    const [meetings, requests] = await Promise.all([
        db.all(
            `SELECT m.id, m.title, m.description, m.status, m.scheduled_start, m.scheduled_end, m.started_at, m.ended_at,
                    u.first_name AS host_first_name, u.last_name AS host_last_name, u.role AS host_role
               FROM meeting_participants p
               JOIN meetings m ON m.id = p.meeting_id
               LEFT JOIN users u ON u.id = m.teacher_id
              WHERE p.user_id = $1
              ORDER BY m.scheduled_start DESC NULLS LAST
              LIMIT 100`, [userId]),
        // The meeting a request became, when the learner is still in it (its time, for the list).
        db.all(`SELECT r.*, m.scheduled_start AS meeting_start, m.scheduled_end AS meeting_end
                  FROM meeting_requests r
                  LEFT JOIN meeting_participants p ON p.meeting_id = r.meeting_id AND p.user_id = r.user_id
                  LEFT JOIN meetings m ON m.id = p.meeting_id
                 WHERE r.user_id = $1
                 ORDER BY CASE r.status WHEN 'proposed' THEN 0 WHEN 'pending' THEN 1 WHEN 'confirmed' THEN 1 ELSE 2 END, r.created_at DESC LIMIT 50`, [userId]),
    ]);
    const now = Date.now();
    return {
        meetings: meetings.map((m) => learnerView(m, now)),
        requests: requests.map(requestForLearner),
    };
}

/** A request as its learner sees it: their times, and the times suggested to them. */
function requestForLearner(r) {
    return {
        id: r.id, topic: r.topic, subject: r.subject, message: r.message, status: r.status,
        slots: slotsOf(r), duration_minutes: r.duration_minutes, timezone: r.timezone,
        proposed: r.proposed_at ? { slots: Array.isArray(r.proposed_slots) ? r.proposed_slots : [], note: r.proposed_note || null, at: r.proposed_at } : null,
        confirmed_start: r.confirmed_start || null, confirmed_at: r.confirmed_at || null,
        retimed_at: r.retimed_at || null, admin_note: r.admin_note || null, meeting_id: r.meeting_id || null,
        meeting: r.meeting_start ? { scheduled_start: r.meeting_start, scheduled_end: r.meeting_end } : null,
        created_at: r.created_at, handled_at: r.handled_at || null, updated_at: r.updated_at,
    };
}

async function createRequest(db, user, input) {
    const topic = TOPICS.includes(input?.topic) ? input.topic : null;
    if (!topic) refuse(400, 'TOPIC_REQUIRED', 'Choose what the meeting is about.');
    const subject = clean(input?.subject, LIMITS.subjectMax);
    if (subject.length < LIMITS.subjectMin) refuse(400, 'SUBJECT_REQUIRED', `Write a subject of at least ${LIMITS.subjectMin} characters.`);
    const message = cleanLong(input?.message, LIMITS.messageMax) || null;
    const timezone = String(input?.timezone || '').trim();
    if (!validZone(timezone)) refuse(400, 'TIMEZONE_INVALID', 'Choose your time zone.');
    const duration = DURATIONS.includes(Number(input?.duration_minutes)) ? Number(input.duration_minutes) : null;
    if (!duration) refuse(400, 'DURATION_INVALID', 'Choose how long the meeting should last.');
    // Several times are offered in `slots`; one `preferred_start` is still understood.
    const slots = cleanSlots(Array.isArray(input?.slots) ? input.slots : [input?.preferred_start].filter(Boolean), {
        max: LIMITS.slotsMax, leadMinutes: LIMITS.leadMinutes, daysAhead: LIMITS.daysAhead,
    });

    const open = await db.get('SELECT COUNT(*)::int AS n FROM meeting_requests WHERE user_id = $1 AND status = ANY($2::text[])', [user.id, OPEN]);
    if (open.n >= LIMITS.pendingMax) {
        refuse(409, 'TOO_MANY_PENDING', `You already have ${LIMITS.pendingMax} requests in progress. Cancel one or wait for our reply.`);
    }
    const row = await db.get(
        `INSERT INTO meeting_requests (user_id, topic, subject, message, preferred_start, slots, duration_minutes, timezone)
         VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8) RETURNING ${REQUEST_FIELDS}`,
        [user.id, topic, subject, message, slots[0], JSON.stringify(slots), duration, timezone]);
    return requestForLearner(row);
}

async function ownRequest(db, userId, id) {
    const rid = intOf(id);
    const row = rid && await db.get(`SELECT ${REQUEST_FIELDS} FROM meeting_requests WHERE id = $1 AND user_id = $2`, [rid, userId]);
    if (!row) refuse(404, 'NOT_FOUND', 'This request is not in your list.');
    return row;
}

async function cancelRequest(db, userId, id) {
    const rid = intOf(id);
    const row = rid && await db.get(
        `UPDATE meeting_requests SET status = 'cancelled', updated_at = now()
          WHERE id = $1 AND user_id = $2 AND status = ANY($3::text[]) RETURNING ${REQUEST_FIELDS}`, [rid, userId, OPEN]);
    if (!row) refuse(409, 'NOT_OPEN', 'This request cannot be cancelled any more.');
    return requestForLearner(row);
}

/**
 * The learner offers new times (none of the suggested ones suits them, or they changed their
 * plans): the request goes back to the team.
 */
async function retimeRequest(db, userId, id, input) {
    const current = await ownRequest(db, userId, id);
    if (!['pending', 'proposed'].includes(current.status)) refuse(409, 'NOT_OPEN', 'This request cannot be changed any more.');
    const timezone = input?.timezone == null ? current.timezone : String(input.timezone).trim();
    if (!validZone(timezone)) refuse(400, 'TIMEZONE_INVALID', 'Choose your time zone.');
    const slots = cleanSlots(input?.slots, { max: LIMITS.slotsMax, leadMinutes: LIMITS.leadMinutes, daysAhead: LIMITS.daysAhead });
    const row = await db.get(
        `UPDATE meeting_requests SET slots = $3::jsonb, preferred_start = $4, timezone = $5, status = 'pending',
                confirmed_start = NULL, confirmed_at = NULL, retimed_at = now(), updated_at = now()
          WHERE id = $1 AND user_id = $2 AND status IN ('pending', 'proposed') RETURNING ${REQUEST_FIELDS}`,
        [current.id, userId, JSON.stringify(slots), slots[0], timezone]);
    if (!row) refuse(409, 'NOT_OPEN', 'This request cannot be changed any more.');
    return requestForLearner(row);
}

/** The learner accepts one of the times the team suggested: the team then schedules it. */
async function confirmProposal(db, userId, id, start) {
    const current = await ownRequest(db, userId, id);
    if (current.status !== 'proposed') refuse(409, 'NOT_PROPOSED', 'There is no suggested time to confirm on this request.');
    const d = new Date(String(start ?? ''));
    const iso = Number.isNaN(d.getTime()) ? null : d.toISOString();
    const offered = (Array.isArray(current.proposed_slots) ? current.proposed_slots : []).map((x) => new Date(x).toISOString());
    if (!iso || !offered.includes(iso)) refuse(400, 'TIME_NOT_OFFERED', 'Choose one of the times our team suggested.');
    if (d.getTime() < Date.now() + 15 * 60e3) refuse(409, 'TIME_PASSED', 'This time is too close or already over. Offer new times instead.');
    const row = await db.get(
        `UPDATE meeting_requests SET status = 'confirmed', confirmed_start = $3, confirmed_at = now(), updated_at = now()
          WHERE id = $1 AND user_id = $2 AND status = 'proposed' RETURNING ${REQUEST_FIELDS}`, [current.id, userId, iso]);
    if (!row) refuse(409, 'NOT_PROPOSED', 'There is no suggested time to confirm on this request.');
    return requestForLearner(row);
}

/**
 * The learner's pass into a meeting they were added to: a guest of the meeting, already
 * admitted, under their own name. Refused before the Join window, after the end, and to
 * anyone the host put out or the team removed.
 */
async function passFor(db, user, meetingId) {
    const mid = intOf(meetingId);
    const row = mid && await db.get(
        `SELECT p.id AS participant_id, p.guest_id, m.*
           FROM meeting_participants p JOIN meetings m ON m.id = p.meeting_id
          WHERE p.meeting_id = $1 AND p.user_id = $2`, [mid, user.id]);
    if (!row) refuse(404, 'NOT_FOUND', 'This meeting is not in your list.');
    if (!row.is_public) refuse(409, 'NOT_AVAILABLE', 'This meeting cannot be joined from here. Please contact us.');
    const state = joinState(row);
    if (state === 'ended' || state === 'missed') refuse(409, 'ENDED', 'This meeting has ended.');
    if (state === 'early') refuse(409, 'TOO_EARLY', 'You can join 15 minutes before the start.', { opens_at: new Date(Date.parse(row.scheduled_start) - JOIN_EARLY_MS).toISOString() });
    if ((row.kicked_user_ids || []).map(Number).includes(Number(user.id))) refuse(403, 'REMOVED', 'The host removed you from this meeting.');

    const displayName = access.sanitizeDisplayName(nameOf(user)) || 'Learner';
    let guest = row.guest_id
        ? await db.get('SELECT id, status FROM meeting_guests WHERE id = $1 AND meeting_id = $2', [row.guest_id, row.id])
        : null;
    if (guest?.status === 'kicked') refuse(403, 'REMOVED', 'The host removed you from this meeting.');
    // A host's "decline" stands: the pass never turns it back into an admission. The room
    // then treats the learner as any declined guest (wait out the pause, then the waiting
    // room for the host to decide; no more knocking after the third decline).
    if (guest && guest.status !== 'admitted' && guest.status !== 'declined') {
        await db.run("UPDATE meeting_guests SET status = 'admitted', declined_until = NULL, updated_at = CURRENT_TIMESTAMP WHERE id = $1", [guest.id]);
    }
    if (!guest) {
        const id = access.newGuestId();
        guest = await db.get(
            `INSERT INTO meeting_guests (id, meeting_id, display_name, email, status)
             VALUES ($1, $2, $3, $4, 'admitted') RETURNING id, status`,
            [id, row.id, displayName, user.email || null]);
        await db.run('UPDATE meeting_participants SET guest_id = $2 WHERE id = $1', [row.participant_id, guest.id]);
    }
    return {
        code: row.room_name,
        guest_token: access.signGuestToken({ guestId: guest.id, meetingId: row.id, displayName }),
        display_name: displayName,
        email: user.email || null,
    };
}

// ═══ The administrator ═══

async function listRequests(db, { status = 'todo', limit = 100 } = {}) {
    const filter = FILTERS.includes(status) ? status : 'todo';
    const which = filter === 'all' ? null : filter === 'todo' ? TODO : [filter];
    const rows = await db.all(
        `SELECT r.*, u.first_name, u.last_name, u.email, u.role, u.preferred_lang, u.is_active,
                h.first_name AS handled_by_first_name, h.last_name AS handled_by_last_name,
                pb.first_name AS proposed_by_first_name, pb.last_name AS proposed_by_last_name,
                m.title AS meeting_title, m.scheduled_start AS meeting_start, m.scheduled_end AS meeting_end, m.status AS meeting_status,
                t.first_name AS host_first_name, t.last_name AS host_last_name
           FROM meeting_requests r
           JOIN users u ON u.id = r.user_id
           LEFT JOIN users h ON h.id = r.handled_by
           LEFT JOIN users pb ON pb.id = r.proposed_by
           LEFT JOIN meetings m ON m.id = r.meeting_id
           LEFT JOIN users t ON t.id = m.teacher_id
          WHERE ($1::text[] IS NULL OR r.status = ANY($1::text[]))
          ORDER BY CASE r.status WHEN 'confirmed' THEN 0 WHEN 'pending' THEN 1 WHEN 'proposed' THEN 2 ELSE 3 END,
                   CASE WHEN r.status IN ('pending', 'confirmed', 'proposed') THEN COALESCE(r.confirmed_start, r.preferred_start) END ASC,
                   r.updated_at DESC
          LIMIT $2`, [which, Math.min(Math.max(Number(limit) || 100, 1), 300)]);
    const counts = await db.get(
        `SELECT COUNT(*) FILTER (WHERE status IN ('pending', 'confirmed'))::int AS todo,
                COUNT(*) FILTER (WHERE status = 'pending')::int AS pending,
                COUNT(*) FILTER (WHERE status = 'proposed')::int AS proposed,
                COUNT(*) FILTER (WHERE status = 'confirmed')::int AS confirmed,
                COUNT(*) FILTER (WHERE status = 'scheduled')::int AS scheduled,
                COUNT(*) FILTER (WHERE status = 'declined')::int AS declined,
                COUNT(*) FILTER (WHERE status = 'cancelled')::int AS cancelled,
                COUNT(*)::int AS "all"
           FROM meeting_requests`);
    return {
        requests: rows.map((r) => ({
            id: r.id,
            topic: r.topic,
            subject: r.subject,
            message: r.message,
            preferred_start: r.preferred_start,
            slots: slotsOf(r),
            duration_minutes: r.duration_minutes,
            timezone: r.timezone,
            status: r.status,
            admin_note: r.admin_note,
            proposed: r.proposed_at ? {
                slots: Array.isArray(r.proposed_slots) ? r.proposed_slots : [], note: r.proposed_note || null, at: r.proposed_at,
                by_name: nameOf({ first_name: r.proposed_by_first_name, last_name: r.proposed_by_last_name }) || null,
            } : null,
            confirmed_start: r.confirmed_start || null,
            confirmed_at: r.confirmed_at || null,
            retimed_at: r.retimed_at || null,
            created_at: r.created_at,
            updated_at: r.updated_at,
            handled_at: r.handled_at,
            handled_by_name: nameOf({ first_name: r.handled_by_first_name, last_name: r.handled_by_last_name }) || null,
            person: { id: r.user_id, name: nameOf(r) || r.email, email: r.email, role: r.role, lang: r.preferred_lang === 'fr' ? 'fr' : 'en', active: r.is_active !== false },
            meeting: r.meeting_id ? {
                id: r.meeting_id, title: r.meeting_title, scheduled_start: r.meeting_start, scheduled_end: r.meeting_end, status: r.meeting_status,
                host_name: nameOf({ first_name: r.host_first_name, last_name: r.host_last_name }) || null,
            } : null,
        })),
        counts,
    };
}

/** Requests waiting for the team: new ones, and suggested times the learner confirmed. */
async function pendingCount(db) {
    if (!(await ready(db))) return 0;
    const row = await db.get('SELECT COUNT(*)::int AS n FROM meeting_requests WHERE status = ANY($1::text[])', [TODO]);
    return row.n;
}

async function declineRequest(db, admin, id, note) {
    const rid = intOf(id);
    const text = cleanLong(note, LIMITS.noteMax) || null;
    const row = rid && await db.get(
        `UPDATE meeting_requests SET status = 'declined', admin_note = $2, handled_by = $3, handled_at = now(), updated_at = now()
          WHERE id = $1 AND status = ANY($4::text[]) RETURNING *`, [rid, text, admin.id, OPEN]);
    if (!row) refuse(409, 'NOT_PENDING', 'This request was already answered or cancelled.');
    return row;
}

/** The team suggests other times (1 to 4), with a note: the learner confirms one or offers new ones. */
async function proposeTimes(db, admin, id, input) {
    const rid = intOf(id);
    const slots = cleanSlots(input?.slots, {
        max: LIMITS.proposeMax, leadMinutes: LIMITS.proposeLeadMinutes, daysAhead: LIMITS.proposeDaysAhead,
    });
    const note = cleanLong(input?.note, LIMITS.noteMax) || null;
    const row = rid && await db.get(
        `UPDATE meeting_requests SET status = 'proposed', proposed_slots = $2::jsonb, proposed_note = $3, proposed_by = $4, proposed_at = now(),
                confirmed_start = NULL, confirmed_at = NULL, updated_at = now()
          WHERE id = $1 AND status = ANY($5::text[]) RETURNING *`, [rid, JSON.stringify(slots), note, admin.id, OPEN]);
    if (!row) refuse(409, 'NOT_PENDING', 'This request was already answered or cancelled.');
    return row;
}

/** The request is answered by this meeting. Null when it was answered (or cancelled) meanwhile. */
async function markScheduled(db, admin, requestId, meetingId) {
    return db.get(
        `UPDATE meeting_requests SET status = 'scheduled', meeting_id = $2, handled_by = $3, handled_at = now(), updated_at = now()
          WHERE id = $1 AND status = ANY($4::text[]) RETURNING *`, [requestId, meetingId, admin.id, OPEN]);
}

/** A request the team can still schedule (new, waiting for the learner, or confirmed). */
async function pendingRequest(db, id) {
    const rid = intOf(id);
    return rid ? db.get('SELECT * FROM meeting_requests WHERE id = $1 AND status = ANY($2::text[])', [rid, OPEN]) : null;
}

/** Learners and students of the school (company accounts are managed by their company). */
async function searchPeople(db, query, { limit = 20 } = {}) {
    const q = clean(query, 80).toLowerCase();
    const like = `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
    return db.all(
        `SELECT id, first_name, last_name, email, role
           FROM users
          WHERE role = ANY($1::text[]) AND is_active = true AND organization_id IS NULL
            AND ($2 = '' OR lower(first_name || ' ' || COALESCE(last_name, '')) LIKE $3 OR lower(email) LIKE $3)
          ORDER BY CASE WHEN role = 'student' THEN 0 ELSE 1 END, lower(first_name), lower(COALESCE(last_name, '')), id
          LIMIT $4`, [PEOPLE_ROLES, q, like, Math.min(Math.max(Number(limit) || 20, 1), 50)]);
}

/** Who may be added: active learners and students of the school, by id (unknown ids are skipped). */
async function eligiblePeople(db, ids) {
    const list = [...new Set((Array.isArray(ids) ? ids : []).map(intOf).filter(Boolean))].slice(0, 100);
    if (!list.length) return [];
    return db.all(
        `SELECT id, first_name, last_name, email, role, preferred_lang, timezone
           FROM users WHERE id = ANY($1::int[]) AND role = ANY($2::text[]) AND is_active = true AND organization_id IS NULL`,
        [list, PEOPLE_ROLES]);
}

/**
 * Adds people to a meeting without a batch (it is opened to its guest door if it was not).
 * Returns the people actually added (the ones already in it are not counted twice).
 */
async function addParticipants(db, meeting, people, addedBy) {
    if (!people.length) return [];
    if (meeting.batch_id) refuse(400, 'BATCH_MEETING', 'People can be added by name to meetings without a batch only.');
    if (meeting.status === 'ended') refuse(409, 'ENDED', 'This meeting has ended.');
    const added = await db.all(
        `INSERT INTO meeting_participants (meeting_id, user_id, added_by)
         SELECT $1, x, $3 FROM unnest($2::int[]) AS x
         ON CONFLICT (meeting_id, user_id) DO NOTHING RETURNING user_id`,
        [meeting.id, people.map((p) => p.id), addedBy || null]);
    const ids = new Set(added.map((r) => Number(r.user_id)));
    const students = people.filter((p) => ids.has(Number(p.id)) && p.role === 'student').map((p) => p.id);
    await db.run(
        `UPDATE meetings SET is_public = TRUE,
                trusted_user_ids = CASE WHEN cardinality($2::int[]) = 0 THEN trusted_user_ids
                                        ELSE ARRAY(SELECT DISTINCT x FROM unnest(COALESCE(trusted_user_ids, '{}') || $2::int[]) AS x) END,
                updated_at = CURRENT_TIMESTAMP
          WHERE id = $1`, [meeting.id, students]);
    return people.filter((p) => ids.has(Number(p.id)));
}

/** Takes one person out: their pass stops working, and a student is no longer trusted. */
async function removeParticipant(db, meeting, userId) {
    const uid = intOf(userId);
    const row = uid && await db.get('DELETE FROM meeting_participants WHERE meeting_id = $1 AND user_id = $2 RETURNING guest_id', [meeting.id, uid]);
    if (!row) refuse(404, 'NOT_FOUND', 'This person is not in the meeting.');
    if (row.guest_id) {
        await db.run("UPDATE meeting_guests SET status = 'kicked', updated_at = CURRENT_TIMESTAMP WHERE id = $1", [row.guest_id]);
    }
    await db.run('UPDATE meetings SET trusted_user_ids = array_remove(trusted_user_ids, $2::int), updated_at = CURRENT_TIMESTAMP WHERE id = $1', [meeting.id, uid]);
    return { user_id: uid, guest_id: row.guest_id || null };
}

async function participantsOf(db, meetingId) {
    return db.all(
        `SELECT u.id, u.first_name, u.last_name, u.email, u.role, p.created_at AS added_at, p.notified_at,
                g.joined_at, g.status AS guest_status
           FROM meeting_participants p
           JOIN users u ON u.id = p.user_id
           LEFT JOIN meeting_guests g ON g.id = p.guest_id
          WHERE p.meeting_id = $1
          ORDER BY lower(u.first_name), lower(COALESCE(u.last_name, '')), u.id`, [meetingId]);
}

/** Every participant of a meeting with what an email to them needs. */
async function participantsForMail(db, meetingId) {
    return db.all(
        `SELECT u.id, u.first_name, u.last_name, u.email, u.role, u.preferred_lang, u.timezone
           FROM meeting_participants p JOIN users u ON u.id = p.user_id
          WHERE p.meeting_id = $1 AND u.is_active = true`, [meetingId]);
}

module.exports = {
    TOPICS, STATUSES, FILTERS, DURATIONS, LIMITS, JOIN_EARLY_MS, MeetingRequestError,
    ready, validZone, joinState, learnerView, slotsOf,
    listForLearner, createRequest, cancelRequest, retimeRequest, confirmProposal, passFor,
    listRequests, pendingCount, declineRequest, proposeTimes, markScheduled, pendingRequest,
    searchPeople, eligiblePeople, addParticipants, removeParticipant, participantsOf, participantsForMail,
};
