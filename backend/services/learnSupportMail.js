/**
 * What leaves the website when something happens in Support.
 *
 *   - An answer from the team: one email to the learner, unless their space is
 *     open right now (they see the red number at once) or an email about the
 *     same ticket left less than ten minutes ago (several answers, one email).
 *   - A new ticket: a notification in every administrator's console, and an
 *     email to LEARN_SUPPORT_NOTIFY_EMAIL when that address is set.
 *
 * Nothing here can make a request fail: an email that does not leave is logged.
 *   LEARN_SUPPORT_EMAILS=off   no email at all
 *   LEARN_EMAIL_DRY_RUN=true   emails are written to the log instead of sent
 */
const { sendEmail } = require('../emails/brevoService');
const templates = require('../emails/templates/learnSupport');
const { maskEmail } = require('./emailIdentity');
const { createBulkNotifications } = require('./notificationService');
const events = require('./learnEvents');
const { refOf } = require('./learnSupport');

const QUIET_MINUTES = 10;
const emailsOn = () => String(process.env.LEARN_SUPPORT_EMAILS || '').toLowerCase() !== 'off';
const dryRun = () => String(process.env.LEARN_EMAIL_DRY_RUN || '').toLowerCase() === 'true';
const siteBase = () => String(process.env.LEARN_SITE_URL || process.env.FRONTEND_URL || 'https://www.learnfrenchwithnatives.com').trim().replace(/\/+$/, '');
/** The Support page of the learner's space (the same addresses as frontend/src/learn/paths.ts). */
const threadUrl = (lang, ref) => `${siteBase()}${lang === 'fr' ? '/fr/apprendre/assistance/' : '/learn/support/'}?ticket=${encodeURIComponent(ref)}`;
const deskUrl = (id) => `${siteBase()}/app/online-courses/support?ticket=${id}`;

async function deliver(to, mail, what) {
    if (dryRun()) {
        console.log(`[learn-support] (dry run) ${what} to ${maskEmail(to)}: ${mail.subject}`);
        return true;
    }
    const from = process.env.EMAIL_FROM || process.env.EMAIL_USER || 'support@learnfrenchwithnatives.com';
    const fromName = process.env.EMAIL_FROM_NAME || 'Learn French with Natives';
    try {
        await sendEmail({ from: from.includes('<') ? from : `${fromName} <${from}>`, to, subject: mail.subject, html: mail.html, text: mail.text });
        return true;
    } catch (err) {
        console.error(`[learn-support] ${what} failed to ${maskEmail(to)}:`, err.message);
        return false;
    }
}

/** After an answer from the team (`row` is the ticket as adminReply returns it). */
async function mailAnswer(db, row, body) {
    try {
        if (!emailsOn() || !row?.user_id) return false;
        if (events.isConnected(row.user_id)) return false;
        // One email per ticket and per quiet period: whoever sets the time first sends it.
        const claim = await db.get(
            `UPDATE learn_support_tickets SET learner_emailed_at = now()
              WHERE id = $1 AND (learner_emailed_at IS NULL OR learner_emailed_at < now() - interval '${QUIET_MINUTES} minutes')
              RETURNING id`, [row.id]);
        if (!claim) return false;
        const user = await db.get('SELECT email, first_name, preferred_lang FROM users WHERE id = $1 AND is_active = true', [row.user_id]);
        if (!user?.email) return false;
        const lang = row.lang || (user.preferred_lang === 'fr' ? 'fr' : 'en');
        const ref = refOf(row.id);
        const mail = templates.supportReply({
            lang, name: user.first_name, ref, subject: row.subject, body, url: threadUrl(lang, ref), resolved: row.status === 'resolved',
        });
        return await deliver(user.email, mail, 'answer');
    } catch (err) {
        console.error('[learn-support] answer email skipped:', err.message);
        return false;
    }
}

/** After a learner opened a ticket. */
async function announceTicket(db, ticket, user) {
    const from = `${user.first_name || ''} ${user.last_name || ''}`.trim() || 'A learner';
    try {
        const admins = await db.all("SELECT id FROM users WHERE role = 'admin' AND is_active = true");
        await createBulkNotifications(db, admins.map((a) => a.id), {
            type: 'support_ticket',
            title: 'New support ticket',
            message: `${from} opened ${ticket.ref}: “${ticket.subject}”.`,
            link: `/app/online-courses/support?ticket=${ticket.id}`,
            entity_type: 'support_ticket',
            entity_id: ticket.id,
        });
    } catch (err) {
        console.error('[learn-support] notification skipped:', err.message);
    }
    const to = String(process.env.LEARN_SUPPORT_NOTIFY_EMAIL || '').trim();
    if (!to || !emailsOn()) return;
    const mail = templates.supportNewTicket({ ref: ticket.ref, subject: ticket.subject, body: ticket.description, from, url: deskUrl(ticket.id) });
    await deliver(to, mail, 'new ticket');
}

module.exports = { mailAnswer, announceTicket, threadUrl };
