require('dotenv').config();
const fs = require('fs');
const path = require('path');
const PostgreSQLDatabase = require('./init-postgres');

// Applies migration 057 (the welcome voucher emails and the unfinished-payment email).
// Needs 056 (welcome voucher). Safe to run multiple times. It adds one empty table and changes
// nothing else: no email is sent until an administrator turns one of the three switches on
// (Special offers → Welcome voucher).
//
// The whole file runs in one transaction, and gives up after 5 seconds if a table is busy
// instead of making the site wait behind it: in that case nothing has changed, and it can
// simply be run again.
async function run() {
    const db = new PostgreSQLDatabase();
    let open = false;
    try {
        await db.initialize();

        const there = await db.get(
            "SELECT 1 AS ok FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'learn_welcome_vouchers'");
        if (!there) throw new Error('Run the welcome voucher migration first (backend/database/run-welcome-voucher-migration.js).');
        const before = await db.get(
            'SELECT (SELECT count(*) FROM learn_welcome_vouchers)::int AS vouchers, (SELECT count(*) FROM learn_payments)::int AS payments');

        const sql = fs.readFileSync(path.join(__dirname, 'migrations', '057_offer_emails.sql'), 'utf8');
        await db.run('BEGIN');
        open = true;
        await db.run("SET LOCAL lock_timeout = '5s'");
        await db.run(sql);

        const columns = await db.all(
            `SELECT column_name FROM information_schema.columns
              WHERE table_schema = 'public' AND table_name = 'learn_offer_emails'
                AND column_name IN ('user_id', 'kind', 'ref_id', 'tries', 'claimed_at', 'sent_at')`);
        if (columns.length < 6) throw new Error(`Expected 6 columns on learn_offer_emails, found ${columns.length}.`);
        const after = await db.get(
            `SELECT (SELECT count(*) FROM learn_welcome_vouchers)::int AS vouchers, (SELECT count(*) FROM learn_payments)::int AS payments,
                    (SELECT count(*) FROM learn_offer_emails)::int AS emails`);
        if (after.vouchers !== before.vouchers || after.payments !== before.payments) {
            throw new Error('The number of welcome vouchers or of payments changed during the update.');
        }

        await db.run('COMMIT');
        open = false;

        console.log(`  Verified the table learn_offer_emails (${after.emails} line${after.emails === 1 ? '' : 's'}); welcome vouchers (${after.vouchers}) and payments (${after.payments}) unchanged.`);
        console.log('\nMigration 057 complete: the three emails can be turned on in Special offers → Welcome voucher (they are off until then).');
    } catch (err) {
        if (open) await db.run('ROLLBACK').catch(() => {});
        console.error('Migration failed, nothing was changed:', err.message);
        process.exit(1);
    } finally {
        if (db && typeof db.close === 'function') await db.close();
    }
}

run();
