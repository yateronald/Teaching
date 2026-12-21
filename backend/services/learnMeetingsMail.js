/**
 * What leaves the server around learner meetings (services/learnMeetings.js):
 *
 *   - each step of a learner's request: a notification and a live count in every
 *     administrator's console, and an email to the team (LEARN_SUPPORT_NOTIFY_EMAIL when it
 *     is set, else every active administrator; when the learner confirms a time, also the
 *     administrator who suggested it); the learner gets an email when they ask, when other
 *     times are suggested, when it is scheduled and when it is declined;
 *   - a meeting with people added by name: one email to each new person, and one to the
 *     teacher (or other administrator) asked to lead it;
 *   - a meeting cancelled: one email to each person in it.
 *
 * The person's page is told at once when it is open (learnEvents). Nothing here can make
 * a request fail: an email that does not leave is logged.
 *   LEARN_EMAIL_DRY_RUN=true   emails are written to the log instead of sent
 */
const { sendEmail } = require('../emails/brevoService');
const templates = require('../emails/templates/learnMeetings');
const { maskEmail } = require('./emailIdentity');
const { createBulkNotifications } = require('./notificationService');
const events = require('./learnEvents');
const meetings = require('./learnMeetings');

const dryRun = () => String(process.env.LEARN_EMAIL_DRY_RUN || '').toLowerCase() === 'true';
const siteBase = () => String(process.env.LEARN_SITE_URL || process.env.FRONTEND_URL || 'https://www.learnfrenchwithnatives.com').trim().replace(/\/+$/, '');
/** The Meetings page of the learning space (the same addresses as frontend/src/learn/paths.ts). */
const learnerUrl = (lang) => `${siteBase()}${lang === 'fr' ? '/fr/apprendre/reunions/' : '/learn/meetings/'}`;
/** The class platform's meetings (students, teachers, administrators). */
const portalUrl = (meetingId) => `${siteBase()}/app/meetings${meetingId ? `?focus=${meetingId}` : ''}`;
const requestsUrl = (id) => `${siteBase()}/app/meetings?tab=requests${id ? `&request=${id}` : ''}`;
/** One request on the learner's Meetings page. */
const learnerRequestUrl = (lang, id) => `${learnerUrl(lang)}?request=${id}`;
const langOf = (u) => (u?.preferred_lang === 'fr' ? 'fr' : 'en');
const nameOf = (u) => `${u?.first_name || ''} ${u?.last_name || ''}`.trim();

async function deliver(to, mail, what) {
    if (!to) return false;
    if (dryRun()) {
        console.log(`[learn-meetings] (dry run) ${what} to ${maskEmail(to)}: ${mail.subject}`);
        return true;
    }
    const from = process.env.EMAIL_FROM || process.env.EMAIL_USER || 'support@learnfrenchwithnatives.com';
    const fromName = process.env.EMAIL_FROM_NAME || 'Learn French with Natives';
    try {
        await sendEmail({ from: from.includes('<') ? from : `${fromName} <${from}>`, to, subject: mail.subject, html: mail.html, text: mail.text });
        return true;
    } catch (err) {
        console.error(`[learn-meetings] ${what} failed to ${maskEmail(to)}:`, err.message);
        return false;
    }
}

async function adminIds(db) {
    const rows = await db.all("SELECT id FROM users WHERE role = 'admin' AND is_active = true");
    return rows.map((r) => r.id);
}

/**
 * Who receives the team's emails: LEARN_SUPPORT_NOTIFY_EMAIL (one address or several, comma
 * separated) when it is set, else every active administrator of the school. `also`: one more
 * administrator to include (the one who suggested the time a learner confirmed).
 */
async function teamAddresses(db, also = null) {
    const set = String(process.env.LEARN_SUPPORT_NOTIFY_EMAIL || '').split(',').map((x) => x.trim()).filter(Boolean);
    let list = set;
    if (!list.length) {
        const rows = await db.all("SELECT email FROM users WHERE role = 'admin' AND is_active = true AND email IS NOT NULL AND organization_id IS NULL ORDER BY id LIMIT 10")
            .catch(() => []);
        list = rows.map((r) => r.email);
    }
    if (also) list = [...list, also];
    const seen = new Set();
    return list.filter((e) => { const k = String(e).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
}

async function notifyAdmins(db, { title, message, requestId, type = 'meeting_request' }) {
    try {
        await createBulkNotifications(db, await adminIds(db), {
            type, title, message, link: `/app/meetings?tab=requests&request=${requestId}`, entity_type: 'meeting_request', entity_id: requestId,
        });
    } catch (err) {
        console.error('[learn-meetings] notification skipped:', err.message);
    }
}

/** Every administrator's console counts the requests waiting (the menu number). */
async function pushCount(db, io) {
    if (!io) return;
    try {
        const pending = await meetings.pendingCount(db);
        for (const id of await adminIds(db)) io.to(`user:${id}`).emit('meeting-requests:update', { pending });
    } catch (err) {
        console.error('[learn-meetings] live count skipped:', err.message);
    }
}

/** The team's email about one step of a request (see templates.teamRequest). */
async function mailTeam(db, kind, request, user, also = null) {
    const mail = templates.teamRequest({
        kind, from: nameOf(user) || user?.email || 'A learner', email: user?.email, subject: request.subject,
        slots: request.slots, chosen: request.confirmed_start, minutes: request.duration_minutes, timezone: request.timezone,
        message: request.message, url: requestsUrl(request.id),
    });
    for (const to of await teamAddresses(db, also)) await deliver(to, mail, `team: request ${kind}`);
}

/** After a learner asked for a meeting: the team is told, and the learner gets a receipt. */
async function announceRequest(db, request, user, io) {
    const from = nameOf(user) || 'A learner';
    await notifyAdmins(db, { title: 'New meeting request', message: `${from} asks for a meeting: “${request.subject}”.`, requestId: request.id });
    await pushCount(db, io);
    await mailTeam(db, 'new', request, user);
    const lang = langOf(user);
    await deliver(user.email, templates.requestReceived({
        lang, name: user.first_name, subject: request.subject, slots: request.slots, minutes: request.duration_minutes,
        timezone: request.timezone, url: learnerRequestUrl(lang, request.id),
    }), 'request received');
}

/** The learner offered new times: back to the team. */
async function announceRetimed(db, request, user, io) {
    const from = nameOf(user) || 'A learner';
    await notifyAdmins(db, { title: 'New times offered', message: `${from} offers new times for “${request.subject}”.`, requestId: request.id });
    await pushCount(db, io);
    await mailTeam(db, 'retimed', request, user);
}

/** The learner confirmed a suggested time: the team (and whoever suggested it) schedules it. */
async function announceConfirmed(db, request, user, io) {
    const from = nameOf(user) || 'A learner';
    await notifyAdmins(db, { title: 'Time confirmed', message: `${from} confirmed a time for “${request.subject}”: ready to schedule.`, requestId: request.id });
    await pushCount(db, io);
    const proposer = await db.get("SELECT r.proposed_by, u.email FROM meeting_requests r LEFT JOIN users u ON u.id = r.proposed_by AND u.is_active = true AND u.role = 'admin' WHERE r.id = $1", [request.id]).catch(() => null);
    await mailTeam(db, 'confirmed', request, user, proposer?.email || null);
}

/** The learner cancelled their request. */
async function announceRequestCancelled(db, request, user, io) {
    const from = nameOf(user) || 'A learner';
    await notifyAdmins(db, { title: 'Request cancelled', message: `${from} cancelled “${request.subject}”.`, requestId: request.id });
    await pushCount(db, io);
    await mailTeam(db, 'cancelled', request, user);
}

/** The team suggested other times: the learner chooses one (their page is told at once). */
async function announceProposed(db, request, admin) {
    const user = await db.get('SELECT id, email, first_name, preferred_lang FROM users WHERE id = $1 AND is_active = true', [request.user_id]);
    if (!user) return false;
    events.notifyMeetings(user.id);
    const lang = langOf(user);
    return deliver(user.email, templates.timesProposed({
        lang, name: user.first_name, subject: request.subject, slots: request.proposed_slots, minutes: request.duration_minutes,
        timezone: request.timezone, note: request.proposed_note, by: admin?.first_name || null, url: learnerRequestUrl(lang, request.id),
    }), 'times proposed');
}

/**
 * The people just added to a meeting (or, with `changed`, all of them after a new time): an email each (in their language and time zone),
 * and their page refreshed. `request` is the request it answers, when there is one.
 */
async function announceParticipants(db, meeting, people, { host, request = null, changed = false } = {}) {
    const hostName = nameOf(host) || 'Learn French with Natives';
    for (const person of people) {
        events.notifyMeetings(person.id);
        const lang = langOf(person);
        const fromRequest = !!request && Number(request.user_id) === Number(person.id);
        const timezone = fromRequest ? request.timezone : (person.timezone || 'UTC');
        // A student follows their meetings in the class platform; a learner in the learning space.
        const url = person.role === 'student' ? portalUrl(meeting.id) : learnerUrl(lang);
        const sent = await deliver(person.email, templates.meetingScheduled({
            lang, name: person.first_name, title: meeting.title, start: meeting.scheduled_start, end: meeting.scheduled_end,
            timezone, hostName, description: meeting.description, url, fromRequest, changed,
        }), changed ? 'meeting changed' : 'meeting scheduled');
        if (sent) {
            await db.run('UPDATE meeting_participants SET notified_at = now() WHERE meeting_id = $1 AND user_id = $2', [meeting.id, person.id]).catch(() => {});
        }
    }
}

/** The teacher (or another administrator) asked to lead the meeting by someone else. */
async function announceHost(db, meeting, host, assignedBy) {
    if (!host?.email || Number(host.id) === Number(assignedBy?.id)) return false;
    const people = await meetings.participantsOf(db, meeting.id).catch(() => []);
    try {
        await createBulkNotifications(db, [host.id], {
            type: 'meeting_assigned',
            title: 'A meeting for you to lead',
            message: `${nameOf(assignedBy) || 'An administrator'} asked you to lead “${meeting.title}”.`,
            link: `/app/meetings?focus=${meeting.id}`,
            entity_type: 'meeting',
            entity_id: meeting.id,
            sender_id: assignedBy?.id || null,
        });
    } catch (err) {
        console.error('[learn-meetings] host notification skipped:', err.message);
    }
    return deliver(host.email, templates.hostAssigned({
        lang: langOf(host), name: host.first_name, title: meeting.title, start: meeting.scheduled_start, end: meeting.scheduled_end,
        timezone: meeting.host_timezone || host.timezone || 'UTC', people: people.map((p) => nameOf(p) || p.email),
        assignedBy: nameOf(assignedBy), description: meeting.description, url: portalUrl(meeting.id),
    }), 'host assigned');
}

async function announceDeclined(db, request) {
    const user = await db.get('SELECT id, email, first_name, preferred_lang FROM users WHERE id = $1 AND is_active = true', [request.user_id]);
    if (!user) return false;
    events.notifyMeetings(user.id);
    const lang = langOf(user);
    return deliver(user.email, templates.requestDeclined({
        lang, name: user.first_name, subject: request.subject, note: request.admin_note, url: learnerRequestUrl(lang, request.id),
    }), 'request declined');
}

/** Before a meeting is deleted: the people added to it (read first, sent after). */
async function announceCancelled(meeting, people) {
    for (const person of people) {
        events.notifyMeetings(person.id);
        const lang = langOf(person);
        const url = person.role === 'student' ? portalUrl() : learnerUrl(lang);
        await deliver(person.email, templates.meetingCancelled({
            lang, name: person.first_name, title: meeting.title, start: meeting.scheduled_start, end: meeting.scheduled_end,
            timezone: person.timezone || 'UTC', url,
        }), 'meeting cancelled');
    }
}

/** To a learner made a student by an administrator. */
async function announceStudentAccess(user) {
    const lang = langOf(user);
    return deliver(user.email, templates.studentAccess({
        lang, name: user.first_name, needsPassword: user.has_password === false,
        url: `${siteBase()}${lang === 'fr' ? '/fr/apprendre/connexion/' : '/learn/sign-in/'}`,
    }), 'student access');
}

module.exports = {
    announceRequest, announceRetimed, announceConfirmed, announceRequestCancelled, announceProposed,
    announceParticipants, announceHost, announceDeclined, announceCancelled, announceStudentAccess,
    pushCount, learnerUrl, learnerRequestUrl,
};
