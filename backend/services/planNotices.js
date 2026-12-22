/**
 * "Your free trial ends in 1 day": the email a person receives before something they use ends,
 * with a button to the plans. Three kinds, each turned on or off by an administrator, with its
 * own number of days (learn_settings, notice_config):
 *
 *   trial  the free trial of a new account
 *   gift   days that were given or earned: gifts of the team (a plan, or exam series), points
 *   plan   a plan that was paid for, or opened by the team
 *
 * What is announced is the real end: periods that follow one another count as one (a gift added
 * after a paid month ends when the gift does), the two halves of a plan are looked at separately
 * (learnAccess.planState), and nothing is said to somebody who loses nothing: a plan that renews
 * by itself, a trial already replaced by a plan, series that an exam plan opens anyway.
 *
 * An end is announced once per person (learn_plan_notices, claimed before the email leaves), and
 * tried again a few times when it could not be sent; it never holds up the next one. For a short period the email never comes before its
 * half: a trial of one day is announced twelve hours before its end.
 *
 * These are messages about the person's own account, not advertising: they do not depend on the
 * learning emails being on. An address that bounces or complained receives nothing.
 */
const { hasTable, hasColumn } = require('./schemaFeatures');
const access = require('./learnAccess');
const examSeries = require('./examSeries');
const trials = require('./learnTrials');
const offers = require('./learnOffers');
const templates = require('../emails/templates/learnPlans');

const { deliver, langOf, planName, siteBase } = offers;
const { MAIL_LANG } = require('../emails/language');

const SETTING = 'notice_config';
const KINDS = ['trial', 'gift', 'plan'];
const MAX_DAYS = 30;
const DEFAULTS = Object.freeze({ trial: { on: true, days: 1 }, gift: { on: true, days: 1 }, plan: { on: true, days: 1 } });
const DAY = 864e5;
/** Two ends closer than this are one email. */
const TOGETHER = 12 * 3600e3;
/** How long to wait after each try that failed (hours); none after the last. */
const WAITS = [0.5, 3, 12];
const MAX_TRIES = WAITS.length + 1;
const MAX_PER_PASS = 200;
const GAP_MS = 250;
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

const ready = (db) => hasTable(db, 'learn_plan_notices');

// ── The settings ────────────────────────────────────────────────────────────

const valid = (k) => k && typeof k.on === 'boolean' && Number.isInteger(k.days) && k.days >= 1 && k.days <= MAX_DAYS;

/** Never set: on, one day before. A database that does not answer is an error, never "on". */
async function getConfig(db) {
    const row = await db.get('SELECT value FROM learn_settings WHERE key = $1', [SETTING]);
    let c = null;
    try { c = row ? JSON.parse(row.value) : null; } catch { c = null; }
    return Object.fromEntries(KINDS.map((k) => [k, valid(c?.[k]) ? { on: c[k].on, days: c[k].days } : { ...DEFAULTS[k] }]));
}

async function saveConfig(db, body, actorId) {
    if (!(await ready(db))) throw new trials.TrialError(503, 'NOT_READY', 'Run the free trial migration first (backend/database/run-free-trial-migration.js).');
    const b = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
    if (Object.keys(b).some((k) => !KINDS.includes(k)) || !KINDS.every((k) => valid(b[k]))) {
        throw new trials.TrialError(400, 'BAD_NOTICES', `Reminder emails: on or off, and between 1 and ${MAX_DAYS} days before the end.`);
    }
    const next = Object.fromEntries(KINDS.map((k) => [k, { on: b[k].on, days: b[k].days }]));
    const before = await getConfig(db);
    await db.run(
        `INSERT INTO learn_settings (key, value, updated_by) VALUES ($1, $2, $3)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
        [SETTING, JSON.stringify(next), actorId]);
    if (JSON.stringify(before) !== JSON.stringify(next)) {
        await access.logAccess(db, { actorId, action: 'notice_settings', detail: { from: before, to: next } });
    }
    return next;
}

/** How many went out in the last 30 days, per kind. */
async function stats(db) {
    const rows = await db.all("SELECT kind, count(*)::int AS n FROM learn_plan_notices WHERE sent_at > now() - INTERVAL '30 days' GROUP BY kind");
    return { trial: 0, gift: 0, plan: 0, ...Object.fromEntries(rows.map((r) => [r.kind, r.n])) };
}

// ── What ends, for one person ───────────────────────────────────────────────

/** Days nobody paid for: given by the team, or earned with points. */
const OFFERED = new Set(['gift', 'points']);
const time = (d) => (d ? new Date(d).getTime() : Infinity);

/** One half of a plan: { end (ms, Infinity: no end), from, tier, offered, last } or null when it is not held. */
function halfOf(licenses, tiers) {
    const rows = licenses.filter((l) => tiers.includes(l.tier));
    if (!rows.length) return null;
    const last = rows.reduce((a, b) => (time(b.ends_at) > time(a.ends_at) ? b : a));
    return {
        end: time(last.ends_at),
        from: Math.min(...rows.map((l) => time(l.starts_at))),
        tier: last.tier,
        offered: rows.every((l) => OFFERED.has(l.source)),
        last: OFFERED.has(last.source) ? 'gift' : 'plan',
    };
}

/**
 * Everything that ends for a person and that they would lose, soonest first (nothing is written):
 *   { at, from, kind, what: 'trial'|'offered'|'plan'|'series', tier, keeps: [{ tier, until }], also? }
 *   also: a second end that the same email speaks of (the other half of a plan)
 *   licenses  active or to come: { tier, source, starts_at, ends_at }
 *   renews    the plans a subscription pays again by itself: ['standard', …]
 *   series    exam series offered by gifts: { starts_at, ends_at }
 *   trial     learnTrials.trialOf, or null
 *   free      true when every course is open to everyone (learnMode.js)
 */
function endsOf({ licenses = [], renews = [], series = [], trial = null, free = false }) {
    const never = (tiers, half) => (renews.some((t) => tiers.includes(t)) ? { ...(half || { from: 0, tier: tiers[0], offered: false, last: 'plan' }), end: Infinity } : half);
    const courses = never(access.COURSE_TIERS, halfOf(licenses, access.COURSE_TIERS));
    const exam = never(access.EXAM_TIERS, halfOf(licenses, access.EXAM_TIERS));
    const out = [];
    const wordOf = (h) => (h.offered ? 'offered' : 'plan');
    const keep = (tier, h) => ({ tier, until: h.end === Infinity ? null : new Date(h.end) });
    // A free trial that runs past an end keeps the courses open all the same, and the exam when it opens all of it.
    const trialPast = (end) => trial?.state === 'running' && time(trial.until) >= end;
    const trialKeeps = (end) => (trialPast(end) ? [{ tier: 'trial', until: new Date(trial.until) }] : []);
    if (courses && exam && Math.abs(courses.end - exam.end) < TOGETHER && !trialPast(Math.min(courses.end, exam.end))) {
        const [first, second] = courses.end <= exam.end ? [courses, exam] : [exam, courses];
        const offered = courses.offered && exam.offered;
        out.push({
            at: first.end, also: second.end, from: Math.min(courses.from, exam.from), tier: 'premium', keeps: [],
            what: offered ? 'offered' : 'plan', kind: courses.last === 'gift' && exam.last === 'gift' ? 'gift' : 'plan',
        });
    } else {
        for (const [h, own, other, otherTier] of [[courses, 'standard', exam, 'exam'], [exam, 'exam', courses, 'standard']]) {
            if (!h || h.end === Infinity || (free && h === courses && h.tier === 'standard')) continue;
            if (trialPast(h.end) && trials.opensAll(trial, { tier: own })) continue;
            const stays = other && other.end > h.end ? [keep(otherTier, other)] : [];
            out.push({ at: h.end, from: h.from, tier: h.tier === 'premium' ? 'premium' : own, keeps: [...stays, ...trialKeeps(h.end)], what: wordOf(h), kind: h.last });
        }
    }
    if (series.length) {
        const at = Math.max(...series.map((s) => time(s.ends_at)));
        const covered = (exam && exam.end > at - TOGETHER) || (trialPast(at) && trials.opensAll(trial, { series: { ce: 1, co: 1 } }));
        if (!covered) out.push({ at, from: Math.min(...series.map((s) => time(s.starts_at))), tier: null, keeps: [...(courses && courses.end > at + TOGETHER ? [keep('standard', courses)] : []), ...trialKeeps(at)], what: 'series', kind: 'gift' });
    }
    if (trial?.state === 'running') {
        const at = time(trial.until);
        const replaced = [courses, exam].some((h) => h && h.end > at);
        const nothing = free && !trial.ce && !trial.co && !trial.ee && !trial.eo;
        if (!replaced && !nothing) out.push({ at, from: time(trial.starts_at), tier: null, keeps: [], what: 'trial', kind: 'trial', trial });
    }
    return out.filter((e) => Number.isFinite(e.at)).sort((a, b) => a.at - b.at);
}

/** The ends to announce now, or null: the first one that is due, and those that come at the same time. */
function dueNow(ends, config, now = Date.now()) {
    const due = ends.find((e) => {
        const c = config[e.kind];
        if (!c?.on || e.at <= now) return false;
        return now >= Math.max(e.at - c.days * DAY, e.from + (e.at - e.from) / 2);
    });
    if (!due) return null;
    const group = ends.filter((e) => e.at > now && Math.abs(e.at - due.at) < TOGETHER);
    // The trial, then a plan, then series: the most important one gives the email its words.
    const weight = { trial: 0, plan: 1, offered: 1, series: 2 };
    const main = group.reduce((a, b) => (weight[b.what] < weight[a.what] ? b : a));
    return { main, group };
}

const keyOf = (at) => `end:${new Date(at).toISOString().slice(0, 16)}`;

// ── The emails ──────────────────────────────────────────────────────────────

/** "23 December 2026 at 14:30", in the person's own time zone. */
function momentLabel(at, lang, tz) {
    const locale = lang === 'fr' ? 'fr-FR' : 'en-GB';
    const say = (timeZone) => {
        const day = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone }).format(new Date(at));
        const hour = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone }).format(new Date(at));
        return lang === 'fr' ? `${day.replace(/^1 /, '1er ')} à ${hour.replace(':', ' h ')}` : `${day} at ${hour}`;
    };
    const plain = !tz || tz === 'UTC';
    if (!plain) { try { return say(tz); } catch { /* an unknown time zone: UTC, said so */ } }
    return `${say('UTC')} (UTC)`;
}

/** "in 1 day", "in 12 hours". */
function inLabel(at, lang, now = Date.now()) {
    const fr = lang === 'fr';
    const hours = Math.max(1, Math.round((at - now) / 3600e3));
    if (hours >= 20) {
        const d = Math.max(1, Math.round(hours / 24));
        return fr ? `dans ${d} jour${d > 1 ? 's' : ''}` : `in ${d} day${d > 1 ? 's' : ''}`;
    }
    return fr ? `dans ${hours} heure${hours > 1 ? 's' : ''}` : `in ${hours} hour${hours > 1 ? 's' : ''}`;
}

const learnUrl = (lang) => `${siteBase()}${lang === 'fr' ? '/fr/apprendre/' : '/learn/'}`;
const plansUrl = (lang) => require('./billing').subscriptionUrl(lang);
const tzOf = (u) => u.tz || u.timezone || null;

/** The email of a trial that has just started. t: its row; u: personOf. */
function trialStarted(t, u) {
    const lang = MAIL_LANG;
    const site = langOf(u);
    const fr = lang === 'fr';
    const free = examSeries.FREE_SERIES;
    const seriesLine = (n) => {
        if (!n) return fr ? `Les ${free} séries gratuites` : `The ${free} free series`;
        if (n >= examSeries.ALL_SERIES) return fr ? 'Toutes les séries' : 'Every series';
        return fr ? `${n} série${n > 1 ? 's' : ''}, en plus des ${free} gratuites` : `${n} series, on top of the ${free} free ones`;
    };
    const aiLine = (n) => {
        if (!n) return fr ? 'Non incluse dans l’essai' : 'Not included in the trial';
        return fr ? `${n} correction${n > 1 ? 's' : ''} par l’IA` : `${n} AI correction${n > 1 ? 's' : ''}`;
    };
    const lines = [
        { label: fr ? 'Cours' : 'Courses', value: fr ? 'Tous les cours en autonomie, de A1 à C2' : 'Every self-paced course, from A1 to C2', strong: true },
        { label: fr ? 'TCF Canada, compréhension écrite (CE)' : 'TCF Canada, reading (CE)', value: seriesLine(Number(t.ce_series)) },
        { label: fr ? 'TCF Canada, compréhension orale (CO)' : 'TCF Canada, listening (CO)', value: seriesLine(Number(t.co_series)) },
        { label: fr ? 'TCF Canada, expression écrite (EE)' : 'TCF Canada, writing (EE)', value: aiLine(Number(t.ee_credits)) },
        { label: fr ? 'TCF Canada, expression orale (EO)' : 'TCF Canada, speaking (EO)', value: aiLine(Number(t.eo_credits)) },
        { label: fr ? 'Jusqu’au' : 'Until', value: momentLabel(t.ends_at, lang, tzOf(u)) },
    ];
    return templates.trialStarted({
        lang, name: u.first_name, days: Number(t.days), untilLabel: offers.dateLabel(t.ends_at, lang, tzOf(u)), lines,
        reminds: u.reminds !== false, startUrl: learnUrl(site), plansUrl: plansUrl(site),
    });
}

/** The "ending soon" email of one person. */
function endingMail({ main, group }, u, { free = false, now = Date.now() } = {}) {
    const lang = MAIL_LANG;
    const fr = lang === 'fr';
    const until = momentLabel(main.at, lang, tzOf(u));
    const planLabel = main.tier ? planName(main.tier, lang) : null;
    const lines = [{
        label: main.what === 'trial' ? (fr ? 'Essai gratuit' : 'Free trial') : planLabel || (fr ? 'Séries offertes' : 'Offered series'),
        value: fr ? `jusqu’au ${until}` : `until ${until}`, strong: true,
    }];
    if (group.some((e) => e !== main && e.what === 'series')) {
        lines.push({ label: fr ? 'Séries offertes du TCF Canada' : 'Offered TCF Canada series', value: fr ? 'elles se ferment au même moment' : 'they close at the same time' });
    }
    const t = main.trial;
    if (t && (t.ee || t.eo)) {
        lines.push({
            label: fr ? 'Corrections par l’IA' : 'AI corrections',
            value: fr ? 'celles que vous n’avez pas utilisées se ferment avec l’essai, sauf si vous prenez une formule avec le Simulateur d’examen'
                : 'the ones you have not used close with the trial, unless you take a plan with the Exam Simulator',
        });
    }
    for (const k of main.keeps) {
        lines.push({
            label: fr ? 'Vous gardez' : 'You keep',
            value: `${k.tier === 'trial' ? (fr ? 'votre essai gratuit' : 'your free trial') : planName(k.tier, lang)}, ${k.until ? (fr ? `jusqu’au ${momentLabel(k.until, lang, tzOf(u))}` : `until ${momentLabel(k.until, lang, tzOf(u))}`) : (fr ? 'sans date de fin' : 'with no end date')}`,
        });
    }
    if (!main.keeps.length) {
        lines.push({
            label: fr ? 'Ensuite, gratuitement' : 'Then, for free',
            value: free
                ? (fr ? 'tous les cours, et les séries gratuites du TCF Canada' : 'every course, and the free TCF Canada series')
                : (fr ? 'le premier module de chaque parcours, et les séries gratuites du TCF Canada' : 'the first module of every path, and the free TCF Canada series'),
        });
    }
    lines.push({ label: fr ? 'Votre progression' : 'Your progress', value: fr ? 'elle reste enregistrée, avec vos résultats' : 'it stays saved, with your results' });
    return templates.endingSoon({
        lang, name: u.first_name, what: main.what, inLabel: inLabel(main.at, lang, now), untilLabel: until, planLabel,
        lines: lines.map((l) => ({ ...l, value: l.value.charAt(0).toUpperCase() + l.value.slice(1) })), plansUrl: plansUrl(langOf(u)),
    });
}

/** The person an email is for; reminds: whether the end of a trial will be announced. */
async function personOf(db, userId) {
    const prefs = await hasColumn(db, 'learn_reminder_prefs', 'tz');
    const u = await db.get(
        `SELECT u.id, u.first_name, u.last_name, u.email, u.role, u.is_active, u.preferred_lang, u.timezone${prefs ? ', r.tz' : ''}
           FROM users u ${prefs ? 'LEFT JOIN learn_reminder_prefs r ON r.user_id = u.id' : ''} WHERE u.id = $1`, [userId]);
    return u ? { ...u, reminds: (await getConfig(db)).trial.on } : null;
}

// ── The pass ────────────────────────────────────────────────────────────────

/** The people for whom something ends within `days` days, by id. */
async function candidates(db, days) {
    const soon = `ends_at > now() AND ends_at <= now() + make_interval(days => $1::int)`;
    const parts = [`SELECT user_id FROM learn_licenses WHERE user_id IS NOT NULL AND revoked_at IS NULL AND ${soon}`];
    if (await hasTable(db, 'learn_exam_series_grants')) parts.push(`SELECT user_id FROM learn_exam_series_grants WHERE revoked_at IS NULL AND ${soon}`);
    if (await trials.ready(db)) parts.push(`SELECT user_id FROM learn_trials WHERE user_id IS NOT NULL AND revoked_at IS NULL AND ${soon}`);
    const blocked = await hasTable(db, 'email_suppressions')
        ? "AND NOT EXISTS (SELECT 1 FROM email_suppressions s WHERE s.email = lower(u.email) AND s.reason <> 'unsubscribed')" : '';
    const rows = await db.all(
        `SELECT DISTINCT u.id FROM (${parts.join(' UNION ')}) x JOIN users u ON u.id = x.user_id
          WHERE u.is_active = true AND u.role IN ('learner', 'student') AND u.email LIKE '%@%' ${blocked} ORDER BY u.id`, [days]);
    return rows.map((r) => r.id);
}

/** Everything one person holds that has an end, read again just before their email is decided. */
async function holdings(db, u) {
    const paid = await hasTable(db, 'learn_subscriptions') && await hasColumn(db, 'learn_offers', 'plan_tier');
    const [licenses, subs, series, trial] = await Promise.all([
        db.all(
            `SELECT tier, source, starts_at, ends_at FROM learn_licenses
              WHERE revoked_at IS NULL AND (ends_at IS NULL OR ends_at > now())
                AND (user_id = $1 OR ($2::int IS NOT NULL AND organization_id = $2::int))`, [u.id, u.organization_id ?? null]),
        // An answer that fails stops here: a plan that renews must never be announced as ending.
        !paid ? [] : db.all(
            `SELECT DISTINCT COALESCE(o.plan_tier, 'premium') AS tier FROM learn_subscriptions s LEFT JOIN learn_offers o ON o.id = s.offer_id
              WHERE s.user_id = $1 AND s.status = 'active' AND (s.next_payment_date IS NULL OR s.next_payment_date > now() - INTERVAL '1 day')`, [u.id]),
        (await hasTable(db, 'learn_exam_series_grants'))
            ? db.all('SELECT starts_at, ends_at FROM learn_exam_series_grants WHERE user_id = $1 AND revoked_at IS NULL AND ends_at > now()', [u.id]) : [],
        trials.trialOf(db, u.id),
    ]);
    return { licenses, renews: subs.map((s) => s.tier), series, trial };
}

/** Whether an end that is written down (n) waits for its next try no longer, in SQL. */
const RETRY = `n.sent_at IS NULL AND n.tries < ${MAX_TRIES} AND n.claimed_at < now() - make_interval(secs => (ARRAY[${WAITS.map((h) => h * 3600).join(', ')}])[n.tries])`;

/** The ends of this person that need no email now: announced, given up, or waiting for the next try. */
async function handled(db, userId) {
    const rows = await db.all(`SELECT n.end_key FROM learn_plan_notices n WHERE n.user_id = $1 AND n.ends_at > now() AND NOT (${RETRY})`, [userId]);
    return new Set(rows.map((r) => r.end_key));
}

/** Takes the right to announce this end, once: false when it was announced, or is being. */
const claim = async (db, userId, e) => !!(await db.get(
    `INSERT INTO learn_plan_notices AS n (user_id, end_key, kind, ends_at) VALUES ($1, $2, $3, $4)
     ON CONFLICT (user_id, end_key) DO UPDATE SET tries = n.tries + 1, claimed_at = now() WHERE ${RETRY}
     RETURNING id`, [userId, keyOf(e.at), e.kind, new Date(e.at).toISOString()]));

/** One pass over everybody. Returns how many emails left. */
async function runOnce(db, { limit = MAX_PER_PASS } = {}) {
    if (!(await ready(db)) || !(await access.ready(db))) return 0;
    const config = await getConfig(db);
    const on = KINDS.filter((k) => config[k].on);
    if (!on.length) return 0;
    const free = await require('./learnMode').isFreeForAll(db).catch(() => false);
    const orgs = await hasColumn(db, 'users', 'organization_id');
    let sent = 0;
    for (const id of await candidates(db, Math.max(...on.map((k) => config[k].days)))) {
        if (sent >= limit) break;
        try {
            const u = await personOf(db, id);
            if (!u?.is_active) continue;
            if (orgs) u.organization_id = (await db.get('SELECT organization_id FROM users WHERE id = $1', [id]))?.organization_id ?? null;
            const done = await handled(db, id);
            const due = dueNow(endsOf({ ...(await holdings(db, u)), free }).filter((e) => !done.has(keyOf(e.at))), config);
            if (!due || !(await claim(db, id, due.main))) continue;
            const { main, group } = due;
            if (!(await deliver(u.email, endingMail(due, u, { free }), `ending soon (${main.kind})`))) continue;
            // Every end the email spoke of is now announced.
            for (const [e, at] of group.flatMap((x) => [x.at, x.also].filter(Number.isFinite).map((t) => [x, t]))) {
                await db.run(
                    `INSERT INTO learn_plan_notices (user_id, end_key, kind, ends_at, sent_at) VALUES ($1, $2, $3, $4, now())
                     ON CONFLICT (user_id, end_key) DO UPDATE SET sent_at = COALESCE(learn_plan_notices.sent_at, now())`,
                    [id, keyOf(at), e.kind, new Date(at).toISOString()]);
            }
            await access.logAccess(db, { userId: id, action: 'ending_notice', detail: { kind: main.kind, what: main.what, tier: main.tier, ends_at: new Date(main.at).toISOString() } });
            sent += 1;
            await pause(GAP_MS);
        } catch (err) {
            console.error(`[plan-notices] account ${id}:`, err.message);
        }
    }
    return sent;
}

module.exports = {
    KINDS, MAX_DAYS, SETTING, ready, getConfig, saveConfig, stats, runOnce, deliver, personOf, trialStarted, endingMail,
    // for the tests
    endsOf, dueNow, momentLabel, inLabel,
};
