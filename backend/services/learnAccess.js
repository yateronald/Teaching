/**
 * Who may use what on the website's courses.
 *
 *   visitor  no account: the first module of the A1 path only
 *   free     an account: the first module of every path
 *   premium  everything
 *
 * Learners (public sign-up) always have the website, at least free, and so do
 * the school's own students (they choose between their two platforms when
 * they sign in). Exam candidates, company learners and company managers only
 * when an administrator enabled it: on their account (users.learn_access) or
 * for their whole company (organizations.learn_access). Teachers and
 * administrators have everything (staff).
 *
 * Premium is never a setting: it is an active license on the person or on
 * their company (learn_licenses), granted by an administrator today and by the
 * payment provider later. Every check reads the database, so a change takes
 * effect on the next request.
 *
 * The plan has two halves, and is worked out from them on every request:
 *
 *   the courses  a Standard license, or Premium
 *   the exam     an Exam Simulator license, or Premium
 *
 * Premium bought as such is one license: both halves, one end date. Standard
 * and Exam Simulator bought separately are two licenses: together they ARE
 * Premium for as long as both run, and when one of them ends the plan is the
 * one that is left. Nothing is stored for that, so it cannot get out of step.
 *
 * A new account may start with a free trial (learnTrials.js). It is not a license: while it
 * runs the plan reads 'trial', every course is open, and so are the parts of the exam practice
 * the administrator chose. A plan bought meanwhile takes over the name; the trial stays beside it.
 */
const { hasTable } = require('./schemaFeatures');

// learnTrials.js reads this file: it is read when needed, not at the top.
const trials = () => require('./learnTrials');

const LEVELS = ['visitor', 'free', 'premium'];
const PLAN_TIERS = ['standard', 'exam', 'premium'];
const COURSE_TIERS = ['standard', 'premium'];
const EXAM_TIERS = ['exam', 'premium'];
const rank = (level) => LEVELS.indexOf(level);
/** True when `level` reaches `needed` (visitor < free < premium). */
const reaches = (level, needed) => rank(level) >= rank(needed);

const STAFF = new Set(['admin', 'teacher']);
const PORTAL = new Set(['student', 'candidate', 'org_admin']);

/** The ready flag: migration 030 applied. */
const ready = (db) => hasTable(db, 'learn_licenses');

const ACTIVE = `revoked_at IS NULL AND starts_at <= now() AND (ends_at IS NULL OR ends_at > now())`;

/** The license that gives this person course access right now (Premium before Standard, personal before company), or null. */
async function activePremium(db, user) {
    const row = await db.get(
        `SELECT id, user_id, organization_id, tier, source, starts_at, ends_at
           FROM learn_licenses
          WHERE ${ACTIVE}
            AND tier = ANY($3::text[])
            AND (user_id = $1 OR ($2::int IS NOT NULL AND organization_id = $2::int))
          ORDER BY (tier = 'premium') DESC, (user_id IS NOT NULL) DESC, ends_at DESC NULLS FIRST
          LIMIT 1`,
        [user.id, user.organization_id ?? null, COURSE_TIERS]);
    return row || null;
}

/** Personal active license that unlocks the Exam Simulator portal ('exam' or 'premium'), or null. */
async function activeExamLicense(db, user) {
    if (!user?.id || !(await ready(db))) return null;
    const row = await db.get(
        `SELECT id, user_id, tier, source, starts_at, ends_at
           FROM learn_licenses
          WHERE ${ACTIVE}
            AND user_id = $1
            AND organization_id IS NULL
            AND tier = ANY($2::text[])
          ORDER BY (tier = 'premium') DESC, ends_at DESC NULLS FIRST
          LIMIT 1`,
        [user.id, EXAM_TIERS]);
    if (!row) return null;
    let until = row.ends_at ?? null;
    if (until) {
        const run = await db.get(
            `SELECT CASE WHEN bool_or(ends_at IS NULL) THEN NULL ELSE max(ends_at) END AS until
               FROM learn_licenses
              WHERE user_id = $1 AND organization_id IS NULL AND tier = ANY($3::text[])
                AND revoked_at IS NULL AND (ends_at IS NULL OR ends_at > now())
                AND ($2::text <> 'premium' OR tier = 'premium')`,
            [user.id, row.tier, EXAM_TIERS]);
        if (run) until = run.until;
    }
    return {
        id: row.id,
        tier: row.tier === 'exam' ? 'exam' : 'premium',
        source: row.source,
        starts_at: row.starts_at,
        until,
        via: 'account',
    };
}

/**
 * What opens the Exam Simulator for this person right now, or null:
 *   an exam plan   all of it (skills: null)
 *   a free trial   writing and/or speaking only (skills: ['ee', 'eo']), until its last moment.
 *                  For two hours after it (closing) the door stays open to finish a test
 *                  already begun: learnerAssignments then opens nothing new.
 */
async function examPass(db, user) {
    const license = await activeExamLicense(db, user);
    if (license) return { ...license, skills: null, closing: false };
    if (!user?.id) return null;
    const t = await trials().trialOf(db, user.id);
    if (!t || t.state === 'ended' || !t.skills.length) return null;
    return { id: null, tier: 'trial', source: 'trial', starts_at: t.starts_at, until: t.until, via: 'account', skills: t.skills, closing: t.state === 'closing' };
}

/** True when a user previously held an Exam Simulator or Premium license (expired/revoked). */
async function hadExpiredExamLicense(db, userId) {
    if (!userId || !(await ready(db))) return false;
    const row = await db.get(
        `SELECT 1 AS ok
           FROM learn_licenses
          WHERE user_id = $1 AND organization_id IS NULL AND tier = ANY($2::text[])
          LIMIT 1`,
        [userId, EXAM_TIERS]);
    return !!row;
}

/**
 * What may still be bought, per plan (`buy`):
 *
 *   new       nothing held: any plan
 *   add       the half that is missing: buying it makes Premium
 *   extend    a plan already held: buying it adds time to it
 *   included  already inside the license held
 *   covered   Premium, for the holder of one half: they would pay again for
 *             what they have, so they are offered the other half instead
 *   current   Premium, for the holder of both halves: nothing to buy
 *
 * Only the first three open a payment or a request (canBuy).
 */
const BUYABLE = new Set(['new', 'add', 'extend']);
const NOTHING_HELD = Object.freeze({ standard: 'new', exam: 'new', premium: 'new' });
const ALL_INCLUDED = Object.freeze({ standard: 'included', exam: 'included', premium: 'included' });
const endOf = (until) => (until ? new Date(until).getTime() : Infinity);

/**
 * The plan that the course license (`premium`: Standard or Premium, or null) and
 * the exam license (`exam`: Exam Simulator or Premium, or null) make together.
 *  - plan       'premium' | 'standard' | 'exam' | null
 *  - combined   Premium made of Standard + Exam Simulator bought separately
 *  - planUntil  when this plan ends (the first of the two dates when combined; null: no end)
 *  - after      the plan that is left when a combined Premium ends ('standard' | 'exam' | 'free')
 *  - buy        see above
 */
function planState(premium, exam) {
    // One personal Premium license opens the exam and the courses at once.
    if (exam?.tier === 'premium') {
        return { plan: 'premium', combined: false, planUntil: exam.until ?? null, after: null,
            buy: { standard: 'included', exam: 'included', premium: 'extend' } };
    }
    const courses = premium ? (premium.tier === 'standard' ? 'extend' : 'included') : null;
    if (premium && exam && premium.tier !== 'standard') {
        // Premium courses given by a company, and a personal Exam Simulator license beside them:
        // the plan was Premium already, and stays Premium when the exam license ends.
        return { plan: 'premium', combined: false, planUntil: premium.until ?? null, after: null,
            buy: { standard: 'included', exam: 'extend', premium: 'current' } };
    }
    if (premium && exam) {
        const c = endOf(premium.until);
        const e = endOf(exam.until);
        const never = c === Infinity && e === Infinity;
        return {
            plan: 'premium',
            combined: true,
            planUntil: never ? null : (c <= e ? premium.until : exam.until),
            after: never ? null : c === e ? 'free' : c < e ? 'exam' : 'standard',
            buy: { standard: courses, exam: 'extend', premium: 'current' },
        };
    }
    if (premium) {
        return { plan: premium.tier, combined: false, planUntil: premium.until ?? null, after: null,
            buy: { standard: courses, exam: 'add', premium: 'covered' } };
    }
    if (exam) {
        return { plan: 'exam', combined: false, planUntil: exam.until ?? null, after: null,
            buy: { standard: 'add', exam: 'extend', premium: 'covered' } };
    }
    return { plan: null, combined: false, planUntil: null, after: null, buy: NOTHING_HELD };
}

/** True when this access may pay for, or ask for, that plan ('standard' | 'exam' | 'premium'). */
const canBuy = (a, tier) => BUYABLE.has((a?.buy || NOTHING_HELD)[tier]);

/**
 * How many exam assignments an administrator gave this student (to them or to one of
 * their classes) are still open. 0 when it cannot be read: the website then keeps its
 * own Exam pages, which is never more than the person has.
 */
async function assignedExamCount(db, userId) {
    try {
        const row = await db.get(
            `SELECT count(*)::int AS n FROM tcf_exam_assignments a
              WHERE (a.student_id = $1 OR a.batch_id IN (SELECT batch_id FROM batch_students WHERE student_id = $1))
                AND (a.expires_at IS NULL OR a.expires_at > now())`, [userId]);
        return Number(row?.n) || 0;
    } catch {
        return 0;
    }
}

/**
 * What this account may do on the website & exam portal.
 * Course `level` ONLY becomes 'premium' for 'standard' or 'premium' licenses (never 'exam' alone).
 * `plan` is the plan the person holds in effect: Standard and Exam Simulator together are Premium.
 */
async function accessFor(db, user) {
    if (!user) return { website: false, level: 'visitor', plan: 'visitor', staff: false, premium: null, exam: null, buy: NOTHING_HELD, reason: 'visitor' };
    if (STAFF.has(user.role)) {
        return {
            website: true,
            level: 'premium',
            plan: 'premium',
            staff: true,
            premium: { until: null, via: 'staff', tier: 'premium' },
            exam: { until: null, via: 'staff', tier: 'premium' },
            buy: ALL_INCLUDED,
            reason: 'staff',
        };
    }
    if (!(await ready(db))) return { website: false, level: 'visitor', plan: 'visitor', staff: false, premium: null, exam: null, buy: NOTHING_HELD, reason: 'not_ready' };

    // A trial belongs to somebody who signed up on the website; it goes on if the school makes them a student.
    const mayTry = !user.organization_id && (user.role === 'learner' || user.role === 'student');
    const [license, examLicense, trial] = await Promise.all([
        activePremium(db, user),
        activeExamLicense(db, user),
        mayTry ? trials().trialOf(db, user.id) : null,
    ]);
    const onTrial = trial?.state === 'running';
    const tier = license ? (license.tier === 'standard' ? 'standard' : 'premium') : null;
    let until = license?.ends_at ?? null;
    if (license?.user_id && until) {
        // Paid course periods follow one another strictly within course tiers.
        const run = await db.get(
            `SELECT CASE WHEN bool_or(ends_at IS NULL) THEN NULL ELSE max(ends_at) END AS until
               FROM learn_licenses
              WHERE user_id = $1 AND tier = ANY($3::text[]) AND revoked_at IS NULL AND (ends_at IS NULL OR ends_at > now())
                AND ($2::text <> 'premium' OR tier = 'premium')`,
            [user.id, tier, COURSE_TIERS]);
        until = run ? run.until : until;
    }
    const premium = license ? { until, via: license.user_id ? 'account' : 'company', source: license.source, tier } : null;
    const exam = examLicense ? { until: examLicense.until || null, via: examLicense.via, source: examLicense.source, tier: examLicense.tier } : null;
    const state = planState(premium, exam);
    const effectivePlan = state.plan;
    const held = {
        combined: state.combined, planUntil: state.plan ? state.planUntil : onTrial ? trial.until : null, after: state.after, buy: state.buy, trial,
    };

    if (user.role === 'learner') {
        return {
            website: true,
            level: premium || onTrial ? 'premium' : 'free',
            plan: effectivePlan || (onTrial ? 'trial' : 'free'),
            staff: false,
            premium,
            exam,
            ...held,
            reason: effectivePlan || (onTrial ? 'trial' : 'learner'),
        };
    }
    if (PORTAL.has(user.role)) {
        let orgAccess = 'off';
        if (user.organization_id) {
            const org = await db.get('SELECT learn_access FROM organizations WHERE id = $1', [user.organization_id]);
            orgAccess = org?.learn_access || 'off';
        }
        // A student of the school has the courses as well, at the free level, without anyone enabling it.
        const schoolStudent = user.role === 'student' && !user.organization_id;
        const enabled = user.learn_access === 'free' || orgAccess === 'free' || schoolStudent;
        // Exams an administrator set up for this student: they are done in the student
        // portal's Exam Preparation, so the website's Exam pages send the student there.
        const assigned = user.role === 'student' ? { assigned_exams: await assignedExamCount(db, user.id) } : {};
        if (premium) return { website: true, level: 'premium', plan: effectivePlan, staff: false, premium, exam, ...held, ...assigned, reason: effectivePlan };
        if (onTrial) return { website: true, level: 'premium', plan: effectivePlan || 'trial', staff: false, premium: null, exam, ...held, ...assigned, reason: 'trial' };
        if (enabled) return { website: true, level: 'free', plan: exam ? 'exam' : 'free', staff: false, premium: null, exam, ...held, ...assigned, reason: user.learn_access === 'free' ? 'enabled' : orgAccess === 'free' ? 'company' : 'student' };
        return { website: false, level: 'visitor', plan: 'visitor', staff: false, premium: null, exam, ...held, reason: 'website_off' };
    }
    return { website: false, level: 'visitor', plan: 'visitor', staff: false, premium: null, exam: null, buy: NOTHING_HELD, reason: 'role' };
}

/** Records a change of access in the history (never fails the change itself). */
async function logAccess(db, { userId = null, organizationId = null, actorId = null, action, detail = null }) {
    try {
        await db.run(
            'INSERT INTO learn_access_log (user_id, organization_id, actor_id, action, detail) VALUES ($1, $2, $3, $4, $5)',
            [userId, organizationId, actorId, action, detail ? JSON.stringify(detail) : null]);
    } catch (err) {
        console.error('[learn-access] history not written:', err.message);
    }
}

/**
 * Grants a Standard, Exam Simulator, or Premium license. Ends any prior active admin grant
 * in the same tier group on the same holder first, so adding standalone Exam Simulator
 * access never revokes an existing Standard courses license.
 */
async function grantPremium(db, { userId = null, organizationId = null, tier = 'premium', endsAt = null, reason = null, source = 'admin', externalRef = null, actorId = null }) {
    const cleanTier = PLAN_TIERS.includes(tier) ? tier : 'premium';
    const holder = userId ? ['user_id', userId] : ['organization_id', organizationId];
    const targetTiers = cleanTier === 'exam' ? ['exam'] : COURSE_TIERS;
    const replaceSources = (source === 'admin' || source === 'admin_exam') ? ['admin', 'admin_exam'] : [source];
    const replaced = await db.all(
        `UPDATE learn_licenses SET revoked_at = now(), revoked_by = $2, revoke_reason = 'replaced'
          WHERE ${holder[0]} = $1
            AND source = ANY($3::text[])
            AND tier = ANY($4::text[])
            AND revoked_at IS NULL
          RETURNING id`,
        [holder[1], actorId, replaceSources, targetTiers]);
    if (replaced.length) {
        await require('./creditRenewalService').revokeSchedulesForLicenses(
            db,
            replaced.map(r => r.id),
            { reason: 'replaced', actorId },
        ).catch(() => []);
    }
    const row = await db.get(
        `INSERT INTO learn_licenses (user_id, organization_id, tier, source, ends_at, reason, external_ref, created_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id, tier, starts_at, ends_at`,
        [userId, organizationId, cleanTier, source, endsAt, reason, externalRef, actorId]);
    await logAccess(db, { userId, organizationId, actorId, action: 'premium_granted', detail: { license: row.id, tier: cleanTier, ends_at: endsAt, source, reason } });
    if (userId) {
        await db.run(
            "UPDATE learn_premium_requests SET status = 'done', handled_at = now(), handled_by = $2 WHERE user_id = $1 AND status = 'open'",
            [userId, actorId]);
    }
    return row;
}

/** Ends the holder's active grants matching optional source and tiers (all when omitted/null). Returns count ended. */
async function revokePremium(db, { userId = null, organizationId = null, source = 'admin', tiers = null, reason = null, actorId = null }) {
    const holder = userId ? ['user_id', userId] : ['organization_id', organizationId];
    const cleanTiers = Array.isArray(tiers) && tiers.length
        ? tiers.filter(t => PLAN_TIERS.includes(t))
        : null;
    const rows = await db.all(
        `UPDATE learn_licenses SET revoked_at = now(), revoked_by = $2, revoke_reason = $4
          WHERE ${holder[0]} = $1 AND revoked_at IS NULL
            AND ($3::text IS NULL OR source = $3::text)
            AND ($5::text[] IS NULL OR tier = ANY($5::text[]))
          RETURNING id`,
        [holder[1], actorId, source, reason, cleanTiers]);
    if (rows.length) {
        await require('./creditRenewalService').revokeSchedulesForLicenses(
            db,
            rows.map(r => r.id),
            { reason: reason || 'revoked', actorId },
        ).catch(() => []);
        if (userId) {
            const u = await db.get('SELECT id, role FROM users WHERE id = $1', [userId]).catch(() => null);
            if (u?.role === 'learner') {
                const stillExam = await examPass(db, { id: userId, organization_id: null }).catch(() => null);
                if (!stillExam) {
                    await require('./sessionService').endAllForUser(db, userId, reason || 'revoked', null, { portal: true }).catch(() => 0);
                }
            }
        }
        await logAccess(db, { userId, organizationId, actorId, action: 'premium_revoked', detail: { licenses: rows.map(r => r.id), source, tiers: cleanTiers, reason } });
    }
    return rows.length;
}

/** Public view of an access, for the website. */
const publicAccess = (a) => ({
    level: a.level,
    plan: a.plan || (a.level === 'premium' ? (a.premium?.tier || 'premium') : a.level),
    website: a.website,
    staff: !!a.staff,
    premium: a.premium ? { until: a.premium.until || null, via: a.premium.via, tier: a.premium.tier || 'premium' } : null,
    exam: a.exam ? { until: a.exam.until || null, via: a.exam.via, tier: a.exam.tier } : null,
    // Premium made of Standard + Exam Simulator bought separately: until the first of the two ends, then `after`.
    combined: !!a.combined,
    plan_until: a.planUntil || null,
    after: a.after || null,
    // What this person may still buy: see planState.
    buy: a.buy || NOTHING_HELD,
    // The free trial: running, or ended not long ago. Null for everybody else.
    trial: trials().publicTrial(a.trial),
    // A student with exams set up by an administrator: their Exam pages are the portal's Exam Preparation.
    ...(a.assigned_exams ? { exam_portal: '/app/my-exams' } : {}),
});

module.exports = {
    LEVELS, PLAN_TIERS, COURSE_TIERS, EXAM_TIERS, reaches, ready, accessFor, activePremium,
    activeExamLicense, examPass, hadExpiredExamLicense, grantPremium, revokePremium, logAccess, publicAccess, STAFF, PORTAL,
    planState, canBuy,
};
