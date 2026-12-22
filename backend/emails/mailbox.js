/**
 * The school's own mailbox (Nodemailer, SSL): the second way out for the emails.
 *
 * Brevo's plan has a number of emails per day. Past it Brevo still answers "accepted",
 * but keeps the email and sends it another day: a sign-in code would arrive expired.
 * brevoService.js then hands the emails to this mailbox instead.
 *
 * Settings (backend/.env):
 *   mail, pwd_mail       the address and its password (EMAIL_USER, EMAIL_PASS when absent)
 *   EMAIL_HOST           smtp.hostinger.com when absent; EMAIL_PORT is 465, always SSL
 *   MAILBOX_DAILY_MAX    emails this mailbox may send in 24 hours (default 300). The last
 *                        MAILBOX_KEEP (default 50) are only for the emails a person is
 *                        waiting for: codes and passwords.
 *
 * The password is never logged, nor is it part of an error message.
 */
const fs = require('fs');
const nodemailer = require('nodemailer');

const DAY_MS = 24 * 60 * 60 * 1000;
/** How long a sign-in that worked, or was refused, is trusted before it is tried again. */
const GOOD_FOR_MS = 30 * 60 * 1000;
const REFUSED_FOR_MS = 10 * 60 * 1000;
/** The mailbox said it has sent too much: it is left alone this long. */
const FULL_FOR_MS = 60 * 60 * 1000;

const clean = (v) => String(v || '').trim();
/** An address as it was pasted in the settings: a mark left behind it ("name@site.com:") is not part of it. */
const address = (v) => clean(v).replace(/[\s:;,]+$/, '');
const positive = (v, otherwise) => {
    const n = Number(v);
    return v !== undefined && v !== '' && Number.isFinite(n) && n >= 0 ? Math.floor(n) : otherwise;
};

function settings() {
    const own = address(process.env.mail) && process.env.pwd_mail;
    return {
        user: own ? address(process.env.mail) : address(process.env.EMAIL_USER),
        pass: own ? String(process.env.pwd_mail) : String(process.env.EMAIL_PASS || ''),
        host: clean(process.env.EMAIL_HOST) || 'smtp.hostinger.com',
        port: positive(process.env.EMAIL_PORT, 465) || 465,
        max: positive(process.env.MAILBOX_DAILY_MAX, 300),
        keep: positive(process.env.MAILBOX_KEEP, 50),
    };
}

const configured = () => {
    const s = settings();
    return !!(s.user && s.pass);
};

// ── The connection ──
// Two of them: a small queue for ordinary emails (two at a time, so that a big send does not
// open a hundred connections), and a direct one for the codes, which never wait behind it.
let made = null; // { key, queue, direct }
function transports() {
    const s = settings();
    const key = `${s.user}\n${s.pass}\n${s.host}\n${s.port}`;
    if (made && made.key === key) return made;
    if (made) made.queue.close();
    const common = {
        host: s.host,
        port: s.port,
        secure: true, // SSL from the first byte; the certificate is checked
        auth: { user: s.user, pass: s.pass },
        tls: { minVersion: 'TLSv1.2', servername: s.host },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 30000,
        // An email never reads a file or an address of the server by itself.
        disableFileAccess: true,
        disableUrlAccess: true,
    };
    made = {
        key,
        queue: nodemailer.createTransport({ ...common, pool: true, maxConnections: 2, maxMessages: 50 }),
        direct: nodemailer.createTransport(common),
    };
    checked = null;
    return made;
}

// ── May it be used now? ──
let checked = null; // { ok, at }
let checking = null;
let fullUntil = 0;
let sentAt = [];

function sentToday() {
    const from = Date.now() - DAY_MS;
    if (sentAt.length && sentAt[0] < from) sentAt = sentAt.filter((t) => t >= from);
    return sentAt.length;
}

/** What went wrong, in a few words for the log: never the password, never the whole answer. */
const reason = (err) => [err && err.code, err && err.responseCode, err && err.command].filter(Boolean).join(' ') || 'unknown error';

/** The mailbox accepts the address and its password (asked again from time to time). */
async function signInWorks() {
    const { direct } = transports();
    if (checked && Date.now() - checked.at < (checked.ok ? GOOD_FOR_MS : REFUSED_FOR_MS)) return checked.ok;
    if (!checking) {
        checking = direct.verify().then(() => true, (err) => {
            console.error(`❌ Mailbox: sign-in failed (${reason(err)}). Check mail and pwd_mail in backend/.env.`);
            return false;
        }).then((ok) => {
            checked = { ok, at: Date.now() };
            checking = null;
            return ok;
        });
    }
    return checking;
}

/**
 * Whether an email can leave from here now. `urgent`: a code or a password; it may use
 * the last emails of the day, which the other ones leave free.
 */
async function ready({ urgent = false } = {}) {
    if (!configured() || Date.now() < fullUntil) return false;
    const s = settings();
    if (sentToday() >= (urgent ? s.max : Math.max(0, s.max - s.keep))) return false;
    return signInWorks();
}

// ── Sending ──
/** Attachments as Nodemailer wants them: the content itself, read here. */
function attachmentsOf(list) {
    return (Array.isArray(list) ? list : []).map((a) => {
        const filename = a.filename || a.name || 'attachment';
        if (a.path && fs.existsSync(a.path)) return { filename, content: fs.readFileSync(a.path) };
        if (Buffer.isBuffer(a.content)) return { filename, content: a.content };
        return a.content ? { filename, content: String(a.content), encoding: 'base64' } : null;
    }).filter(Boolean);
}

/**
 * Sends one email. `from`, `to`, `cc`, `bcc`, `replyTo`: { email, name } (lists for the
 * three in the middle). The sender is always the mailbox itself, under the name asked for:
 * a mail server refuses another address, and so would the reader's.
 */
async function send({ from, to, cc, bcc, replyTo, subject, html, text, headers, attachments, urgent = false }) {
    const s = settings();
    const { queue, direct } = transports();
    const person = (p) => ({ name: p.name || '', address: p.email });
    const answerTo = replyTo || (from && from.email && from.email.toLowerCase() !== s.user.toLowerCase() ? from : null);
    sentAt.push(Date.now());
    try {
        const info = await (urgent ? direct : queue).sendMail({
            from: { name: (from && from.name) || 'Learn French with Natives', address: s.user },
            to: to.map(person),
            ...(cc && cc.length ? { cc: cc.map(person) } : {}),
            ...(bcc && bcc.length ? { bcc: bcc.map(person) } : {}),
            ...(answerTo ? { replyTo: person(answerTo) } : {}),
            subject,
            html,
            text,
            ...(headers ? { headers } : {}),
            attachments: attachmentsOf(attachments),
        });
        return { messageId: info.messageId, success: true, via: 'mailbox' };
    } catch (err) {
        sentAt.pop();
        if (err.code === 'EAUTH') checked = { ok: false, at: Date.now() };
        // "Too many emails": the wording differs, the codes are these. The address of a reader
        // that does not exist answers 550 too, so the words are read as well.
        const said = String(err.response || '');
        if (/quota|limit|too many|rate/i.test(said) && [421, 450, 451, 452, 550, 552, 554].includes(Number(err.responseCode))) {
            fullUntil = Date.now() + FULL_FOR_MS;
            console.error('❌ Mailbox: its own daily limit is reached. It is left alone for an hour.');
        }
        const failure = new Error(`Mailbox failed: ${reason(err)}`);
        failure.status = Number(err.responseCode) || null;
        throw failure;
    }
}

/** For a check by hand (scripts/test-mailbox.js): the settings without the password. */
function describe() {
    const s = settings();
    return { address: s.user, host: s.host, port: s.port, ssl: true, configured: configured(), max: s.max, keep: s.keep, sentToday: sentToday() };
}

module.exports = { configured, ready, send, describe };
