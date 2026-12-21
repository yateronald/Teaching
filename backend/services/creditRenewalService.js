/**
 * Credit Renewal Service — atomic upfront ('exam') and monthly-drip ('premium')
 * AI correction credit provisioning & revocation.
 *
 * Uses single-statement PostgreSQL CTEs (compatible with single pg.Client wrapper
 * without explicit BEGIN/COMMIT) so concurrent requests, duplicate webhooks, or
 * background sweeps can never double-grant credits.
 */
const { hasTable } = require('./schemaFeatures');
const aiCredits = require('./aiCreditService');

const CYCLE_DAYS_DEFAULT = 30;
const SWEEP_INTERVAL_MS = 15 * 60 * 1000;
let sweepTimer = null;
let sweeping = false;

const ready = (db) => hasTable(db, 'learn_credit_schedules');

/**
 * Expires/completes any active credit schedules whose backing license is revoked or expired.
 */
async function expireStaleSchedules(db, userId = null) {
    if (!(await ready(db))) return 0;
    const whereUser = userId ? 'AND s.user_id = $1' : '';
    const params = userId ? [userId] : [];
    const rows = await db.all(
        `UPDATE learn_credit_schedules s
            SET status = CASE WHEN l.revoked_at IS NOT NULL THEN 'revoked' ELSE 'completed' END,
                next_grant_at = NULL,
                updated_at = now()
           FROM learn_licenses l
          WHERE l.id = s.license_id
            AND s.status = 'active'
            ${whereUser}
            AND (
                l.revoked_at IS NOT NULL
                OR (l.ends_at IS NOT NULL AND l.ends_at <= now())
                OR (s.expires_at IS NOT NULL AND s.expires_at <= now())
            )
          RETURNING s.id`,
        params
    );
    return rows.length;
}

/**
 * Atomically claims and grants the next single due cycle on one schedule.
 * Returns the claimed cycle details, or null if nothing was due or already claimed.
 */
async function claimNextCycle(db, scheduleId) {
    if (!(await ready(db))) return null;
    const row = await db.get(
        `WITH candidate AS (
            SELECT s.id, s.license_id, s.user_id, s.tier, s.grant_mode,
                   s.ee_per_cycle, s.eo_per_cycle, s.cycle_days, s.total_cycles,
                   s.cycles_granted, s.next_grant_at,
                   (s.cycles_granted + 1) AS next_cycle,
                   (s.cycles_granted + 1 >= s.total_cycles) AS will_complete
              FROM learn_credit_schedules s
              JOIN learn_licenses l ON l.id = s.license_id
             WHERE s.id = $1
               AND s.status = 'active'
               AND s.next_grant_at IS NOT NULL
               AND s.next_grant_at <= now()
               AND s.cycles_granted < s.total_cycles
               AND l.revoked_at IS NULL
               AND (l.ends_at IS NULL OR l.ends_at > now())
               AND (s.expires_at IS NULL OR s.expires_at > now())
        ), claimed AS (
            UPDATE learn_credit_schedules s
               SET cycles_granted = c.next_cycle,
                   last_granted_at = now(),
                   next_grant_at = CASE
                       WHEN c.will_complete THEN NULL
                       ELSE c.next_grant_at + make_interval(days => c.cycle_days)
                   END,
                   status = CASE WHEN c.will_complete THEN 'completed' ELSE 'active' END,
                   updated_at = now()
              FROM candidate c
             WHERE s.id = c.id
               AND s.status = 'active'
               AND s.cycles_granted = c.cycles_granted
           RETURNING s.id, s.license_id, s.user_id, s.tier, s.grant_mode,
                     s.ee_per_cycle, s.eo_per_cycle, c.next_cycle, s.total_cycles,
                     s.next_grant_at, s.status
        ), upsert_credits AS (
            INSERT INTO student_ai_credits (user_id, ee_credits, eo_credits)
            SELECT user_id, ee_per_cycle, eo_per_cycle
              FROM claimed
             WHERE ee_per_cycle > 0 OR eo_per_cycle > 0
            ON CONFLICT (user_id) DO UPDATE
               SET ee_credits = student_ai_credits.ee_credits + EXCLUDED.ee_credits,
                   eo_credits = student_ai_credits.eo_credits + EXCLUDED.eo_credits,
                   updated_at = CURRENT_TIMESTAMP
            RETURNING ee_credits, eo_credits
        ), log_ee AS (
            INSERT INTO ai_credit_transactions
              (user_id, credit_type, delta, reason, actor_id, related_entity_type, related_entity_id, notes)
            SELECT user_id, 'ee', ee_per_cycle,
                   CASE
                       WHEN tier = 'exam' THEN 'exam_plan_grant'
                       WHEN next_cycle = 1 THEN 'premium_monthly_grant'
                       ELSE 'premium_monthly_renewal'
                   END,
                   user_id, 'learn_credit_schedule', id,
                   CASE
                       WHEN tier = 'exam' THEN 'Exam Simulator plan EE credits'
                       ELSE 'Premium plan monthly EE credits (cycle ' || next_cycle || ' of ' || total_cycles || ')'
                   END
              FROM claimed
             WHERE ee_per_cycle > 0
            RETURNING id
        ), log_eo AS (
            INSERT INTO ai_credit_transactions
              (user_id, credit_type, delta, reason, actor_id, related_entity_type, related_entity_id, notes)
            SELECT user_id, 'eo', eo_per_cycle,
                   CASE
                       WHEN tier = 'exam' THEN 'exam_plan_grant'
                       WHEN next_cycle = 1 THEN 'premium_monthly_grant'
                       ELSE 'premium_monthly_renewal'
                   END,
                   user_id, 'learn_credit_schedule', id,
                   CASE
                       WHEN tier = 'exam' THEN 'Exam Simulator plan EO credits'
                       ELSE 'Premium plan monthly EO credits (cycle ' || next_cycle || ' of ' || total_cycles || ')'
                   END
              FROM claimed
             WHERE eo_per_cycle > 0
            RETURNING id
        )
        SELECT cl.id, cl.user_id, cl.license_id, cl.tier, cl.next_cycle, cl.total_cycles,
               cl.ee_per_cycle, cl.eo_per_cycle, cl.next_grant_at, cl.status
          FROM claimed cl`,
        [scheduleId]
    );
    return row || null;
}

/**
 * Syncs all due credit cycles for a single user (lazy catch-up on login, checkout, or credit check).
 */
async function syncUserCredits(db, userId) {
    if (!userId || !(await ready(db))) return [];
    await expireStaleSchedules(db, userId).catch(() => 0);
    const due = await db.all(
        `SELECT s.id, s.total_cycles, s.cycles_granted
           FROM learn_credit_schedules s
           JOIN learn_licenses l ON l.id = s.license_id
          WHERE s.user_id = $1
            AND s.status = 'active'
            AND s.next_grant_at IS NOT NULL
            AND s.next_grant_at <= now()
            AND s.cycles_granted < s.total_cycles
            AND l.revoked_at IS NULL
            AND (l.ends_at IS NULL OR l.ends_at > now())
            AND (s.expires_at IS NULL OR s.expires_at > now())
          ORDER BY s.next_grant_at ASC, s.id ASC`,
        [userId]
    );
    const claimed = [];
    for (const row of due) {
        const maxLoops = Math.max(1, Number(row.total_cycles) - Number(row.cycles_granted));
        for (let i = 0; i < maxLoops; i++) {
            const c = await claimNextCycle(db, row.id);
            if (!c) break;
            claimed.push(c);
            if (c.status !== 'active' || !c.next_grant_at || new Date(c.next_grant_at).getTime() > Date.now()) {
                break;
            }
        }
    }
    return claimed;
}

/**
 * Creates a credit schedule for a newly issued 'exam' (upfront) or 'premium' (monthly drip)
 * license and immediately syncs any due Cycle 1 credits.
 */
async function createScheduleForLicense(db, {
    licenseId,
    userId,
    tier,
    days = 30,
    startsAt = null,
    endsAt = null,
    eeCredits = 0,
    eoCredits = 0,
}) {
    if (!licenseId || !userId || !['exam', 'premium'].includes(tier)) return null;
    const ee = Math.max(0, Math.min(9999, Math.floor(Number(eeCredits) || 0)));
    const eo = Math.max(0, Math.min(9999, Math.floor(Number(eoCredits) || 0)));
    if (ee === 0 && eo === 0) return null;
    if (!(await ready(db))) return null;

    const cleanDays = Math.max(1, Math.min(3660, Math.round(Number(days) || 30)));
    const isExam = tier === 'exam';
    const grantMode = isExam ? 'upfront' : 'monthly_drip';
    const cycleDays = isExam ? cleanDays : CYCLE_DAYS_DEFAULT;
    const totalCycles = isExam ? 1 : Math.max(1, Math.min(120, Math.round(cleanDays / CYCLE_DAYS_DEFAULT)));

    // Use database clock for immediate Cycle 1 readiness unless license is stacked in the future.
    // $4 is written twice: both carry the same type, or PostgreSQL refuses the statement
    // ("inconsistent types deduced for parameter $4") and no credits are ever scheduled.
    const row = await db.get(
        `INSERT INTO learn_credit_schedules
            (license_id, user_id, tier, grant_mode, ee_per_cycle, eo_per_cycle, cycle_days,
             total_cycles, cycles_granted, starts_at, next_grant_at, expires_at, status)
         VALUES (
            $1, $2, $3, $4::varchar, $5, $6, $7, $8, 0,
            COALESCE($9::timestamptz, now()),
            CASE WHEN $4::varchar = 'upfront' THEN now() ELSE COALESCE($9::timestamptz, now()) END,
            $10::timestamptz,
            'active'
         )
         ON CONFLICT (license_id) DO NOTHING
         RETURNING *`,
        [licenseId, userId, tier, grantMode, ee, eo, cycleDays, totalCycles, startsAt, endsAt]
    );

    await syncUserCredits(db, userId);
    return row || null;
}

/**
 * Returns the learner's active credit schedule summary (most relevant active monthly renewal first).
 */
async function getUserCreditScheduleSummary(db, userId) {
    if (!userId || !(await ready(db))) return null;
    await syncUserCredits(db, userId).catch(() => []);
    const row = await db.get(
        `SELECT s.id, s.tier, s.grant_mode, s.ee_per_cycle, s.eo_per_cycle,
                s.cycle_days, s.total_cycles, s.cycles_granted,
                s.last_granted_at, s.next_grant_at, s.expires_at, s.status
           FROM learn_credit_schedules s
           JOIN learn_licenses l ON l.id = s.license_id
          WHERE s.user_id = $1
            AND s.status = 'active'
            AND l.revoked_at IS NULL
            AND (l.ends_at IS NULL OR l.ends_at > now())
          ORDER BY (s.grant_mode = 'monthly_drip') DESC, s.next_grant_at ASC NULLS LAST, s.id ASC
          LIMIT 1`,
        [userId]
    );
    if (!row) return null;
    const total = Number(row.total_cycles) || 1;
    const granted = Number(row.cycles_granted) || 0;
    return {
        tier: row.tier,
        grant_mode: row.grant_mode,
        monthly_ee: Number(row.ee_per_cycle) || 0,
        monthly_eo: Number(row.eo_per_cycle) || 0,
        cycles_granted: granted,
        total_cycles: total,
        cycles_remaining: Math.max(0, total - granted),
        last_granted_at: row.last_granted_at || null,
        next_renewal_at: row.next_grant_at || null,
        expires_at: row.expires_at || null,
    };
}

/**
 * Revokes schedules tied to revoked licenses and safely claws back granted unused credits
 * (never reducing below 0).
 */
async function revokeSchedulesForLicenses(db, licenseIds, { reason = 'license_revoked', actorId = null } = {}) {
    const ids = [...new Set((Array.isArray(licenseIds) ? licenseIds : [licenseIds]).map(Number).filter(Number.isInteger))];
    if (!ids.length || !(await ready(db))) return [];
    const revoked = await db.all(
        `UPDATE learn_credit_schedules
            SET status = 'revoked', next_grant_at = NULL, updated_at = now()
          WHERE license_id = ANY($1::int[]) AND status <> 'revoked'
          RETURNING id, user_id, license_id, ee_per_cycle, eo_per_cycle, cycles_granted`,
        [ids]
    );
    for (const s of revoked) {
        const cycles = Number(s.cycles_granted) || 0;
        if (cycles <= 0) continue;
        const totalEe = (Number(s.ee_per_cycle) || 0) * cycles;
        const totalEo = (Number(s.eo_per_cycle) || 0) * cycles;
        if (totalEe > 0) {
            await aiCredits.revokeCredits(db, s.user_id, 'ee', totalEe, {
                reason,
                actor_id: actorId,
                related_entity_type: 'learn_credit_schedule',
                related_entity_id: s.id,
                notes: 'License revoked or refunded',
            });
        }
        if (totalEo > 0) {
            await aiCredits.revokeCredits(db, s.user_id, 'eo', totalEo, {
                reason,
                actor_id: actorId,
                related_entity_type: 'learn_credit_schedule',
                related_entity_id: s.id,
                notes: 'License revoked or refunded',
            });
        }
    }
    return revoked;
}

/**
 * Background sweeper: expires stale schedules and drips any due monthly cycles.
 */
async function sweepDueSchedules(db, batchLimit = 50) {
    if (sweeping || !(await ready(db))) return { granted: 0, expired: 0 };
    sweeping = true;
    try {
        const expired = await expireStaleSchedules(db, null);
        const dueUsers = await db.all(
            `SELECT DISTINCT s.user_id
               FROM learn_credit_schedules s
               JOIN learn_licenses l ON l.id = s.license_id
              WHERE s.status = 'active'
                AND s.next_grant_at IS NOT NULL
                AND s.next_grant_at <= now()
                AND s.cycles_granted < s.total_cycles
                AND l.revoked_at IS NULL
                AND (l.ends_at IS NULL OR l.ends_at > now())
                AND (s.expires_at IS NULL OR s.expires_at > now())
              LIMIT $1`,
            [batchLimit]
        );
        let granted = 0;
        for (const row of dueUsers) {
            const claims = await syncUserCredits(db, row.user_id);
            granted += claims.length;
        }
        return { granted, expired };
    } finally {
        sweeping = false;
    }
}

function start(db) {
    stop();
    const tick = () => sweepDueSchedules(db).catch(err => console.error('[credit-renewal] sweep failed:', err.message));
    tick();
    sweepTimer = setInterval(tick, SWEEP_INTERVAL_MS);
    sweepTimer.unref?.();
    return sweepTimer;
}

function stop() {
    if (sweepTimer) {
        clearInterval(sweepTimer);
        sweepTimer = null;
    }
}

module.exports = {
    CYCLE_DAYS_DEFAULT,
    ready,
    expireStaleSchedules,
    claimNextCycle,
    syncUserCredits,
    createScheduleForLicense,
    getUserCreditScheduleSummary,
    revokeSchedulesForLicenses,
    sweepDueSchedules,
    start,
    stop,
};
