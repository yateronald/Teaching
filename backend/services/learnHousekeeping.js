/**
 * Daily tidy-up of the website accounts' tables: finished or expired sign-ups
 * and codes are forgotten after two days, protected-content history after 180
 * days, and the throw-away email list is read again (after its weekly refresh).
 */
const { ready } = require('./learnAccess');
const { reloadDomainLists } = require('./emailIdentity');
const { ensureStored } = require('./learnPathCertificates');

async function sweep(db) {
    if (!(await ready(db))) return;
    await db.run("DELETE FROM learn_pending_signups WHERE expires_at < now() - INTERVAL '2 days' OR used_at < now() - INTERVAL '2 days'");
    await db.run("DELETE FROM learn_codes WHERE expires_at < now() - INTERVAL '2 days'");
    await db.run("DELETE FROM learn_content_log WHERE created_at < now() - INTERVAL '180 days'");
    // Learning emails sent (date and type only): 12 months. AI partner reply counts: 90 days.
    const habits = await db.get("SELECT to_regclass('learn_reminder_log') AS log, to_regclass('learn_ai_chat_usage') AS ai");
    if (habits?.log) await db.run("DELETE FROM learn_reminder_log WHERE sent_at < now() - INTERVAL '365 days'");
    if (habits?.ai) await db.run("DELETE FROM learn_ai_chat_usage WHERE day < CURRENT_DATE - 90");
    reloadDomainLists();
}

function start(db) {
    const tick = () => sweep(db).catch(err => console.error('[learn] housekeeping failed:', err.message));
    tick();
    const timer = setInterval(tick, 24 * 60 * 60 * 1000);
    timer.unref?.();
    let archiving = false;
    const archive = async () => {
        if (archiving) return;
        archiving = true;
        try {
            const row = await db.get("SELECT to_regclass('learn_path_certificates') AS name");
            if (!row?.name) return;
            const pending = await db.all(`SELECT * FROM learn_path_certificates WHERE stored_at IS NULL
                AND (upload_until IS NULL OR upload_until < now()) ORDER BY issued_at LIMIT 8`);
            await Promise.all(pending.map(record => ensureStored(db, record)));
        } catch (err) {
            console.error('[learning certificates] recovery failed:', err.message);
        } finally {
            archiving = false;
        }
    };
    const certificateTimer = setInterval(archive, 2 * 60 * 1000);
    certificateTimer.unref?.();
    return timer;
}

module.exports = { start, sweep };
