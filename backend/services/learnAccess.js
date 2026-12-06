/**
 * Who may use what on the website's courses.
 *
 *   visitor  no account: the first module of the A1 path only
 *   free     an account: the first module of every path
 *   premium  everything
 *
 * Learners (public sign-up) always have the website, at least free.
 * Students, company learners and company managers only when an administrator
 * enabled it: on their account (users.learn_access) or for their whole
 * company (organizations.learn_access). Teachers and administrators have
 * everything (staff).
 *
 * Premium is never a setting: it is an active license on the person or on
 * their company (learn_licenses), granted by an administrator today and by the
 * payment provider later. Every check reads the database, so a change takes
 * effect on the next request.
 */
const { hasTable } = require('./schemaFeatures');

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
 * What this account may do on the website & exam portal.
 * Course `level` ONLY becomes 'premium' for 'standard' or 'premium' licenses (never 'exam' alone).
 */
async function accessFor(db, user) {
    if (!user) return { website: false, level: 'visitor', plan: 'visitor', staff: false, premium: null, exam: null, reason: 'visitor' };
    if (STAFF.has(user.role)) {
        return {
            website: true,
            level: 'premium',
            plan: 'premium',
            staff: true,
            premium: { until: null, via: 'staff', tier: 'premium' },
            exam: { until: null, via: 'staff', tier: 'premium' },
            reason: 'staff',
        };
    }
    if (!(await ready(db))) return { website: false, level: 'visitor', plan: 'visitor', staff: false, premium: null, exam: null, reason: 'not_ready' };

    const [license, examLicense] = await Promise.all([
        activePremium(db, user),
        activeExamLicense(db, user),
    ]);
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
    const effectivePlan = premium ? premium.tier : (exam ? 'exam' : null);

    if (user.role === 'learner') {
        return {
            website: true,
            level: premium ? 'premium' : 'free',
            plan: effectivePlan || 'free',
            staff: false,
            premium,
            exam,
            reason: effectivePlan || 'learner',
        };
    }
    if (PORTAL.has(user.role)) {
        let orgAccess = 'off';
        if (user.organization_id) {
            const org = await db.get('SELECT learn_access FROM organizations WHERE id = $1', [user.organization_id]);
            orgAccess = org?.learn_access || 'off';
        }
        const enabled = user.learn_access === 'free' || orgAccess === 'free';
        if (premium) return { website: true, level: 'premium', plan: premium.tier, staff: false, premium, exam, reason: premium.tier };
        if (enabled) return { website: true, level: 'free', plan: exam ? 'exam' : 'free', staff: false, premium: null, exam, reason: user.learn_access === 'free' ? 'enabled' : 'company' };
        return { website: false, level: 'visitor', plan: 'visitor', staff: false, premium: null, exam, reason: 'website_off' };
    }
    return { website: false, level: 'visitor', plan: 'visitor', staff: false, premium: null, exam: null, reason: 'role' };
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
                const stillExam = await activeExamLicense(db, { id: userId, organization_id: null }).catch(() => null);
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
});

module.exports = {
    LEVELS, PLAN_TIERS, COURSE_TIERS, EXAM_TIERS, reaches, ready, accessFor, activePremium,
    activeExamLicense, hadExpiredExamLicense, grantPremium, revokePremium, logAccess, publicAccess, STAFF, PORTAL,
};
