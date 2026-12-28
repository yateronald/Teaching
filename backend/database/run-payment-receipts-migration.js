require('dotenv').config();
const fs = require('fs');
const path = require('path');
const PostgreSQLDatabase = require('./init-postgres');

// Applies migration 058 (our own receipt for payments taken by Polar). Needs 031 (payments).
// Safe to run multiple times. It adds three empty columns to learn_payments: no payment, plan
// or invoice number changes.
//
// The whole file runs in one transaction, and gives up after 5 seconds if the table is busy
// instead of making the site wait behind it: in that case nothing has changed, and it can
// simply be run again.
async function run() {
    const db = new PostgreSQLDatabase();
    let open = false;
    try {
        await db.initialize();

        const there = await db.get(
            "SELECT 1 AS ok FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'learn_payments'");
        if (!there) throw new Error('Run the payments migration first (backend/database/migrations/031_payments.sql).');
        const count = "SELECT count(*)::int AS n, count(*) FILTER (WHERE status = 'success')::int AS paid, count(invoice_number)::int AS numbered FROM learn_payments";
        const before = await db.get(count);

        const sql = fs.readFileSync(path.join(__dirname, 'migrations', '058_payment_receipts.sql'), 'utf8');
        await db.run('BEGIN');
        open = true;
        await db.run("SET LOCAL lock_timeout = '5s'");
        await db.run(sql);

        const columns = await db.all(
            `SELECT column_name FROM information_schema.columns
              WHERE table_schema = 'public' AND table_name = 'learn_payments'
                AND column_name IN ('tax_amount', 'total_amount', 'provider_invoice_number')`);
        if (columns.length < 3) throw new Error(`Expected 3 new columns on learn_payments, found ${columns.length}.`);
        const after = await db.get(count);
        if (after.n !== before.n || after.paid !== before.paid || after.numbered !== before.numbered) {
            throw new Error(`The payments changed (${before.n}/${before.paid}/${before.numbered} before, ${after.n}/${after.paid}/${after.numbered} after).`);
        }

        await db.run('COMMIT');
        open = false;

        console.log(`  Verified tax_amount, total_amount and provider_invoice_number on learn_payments (${after.n} payment${after.n === 1 ? '' : 's'}, unchanged).`);
        console.log('\nMigration 058 complete: the tax and total of each Polar payment are now kept for our receipt.');
    } catch (err) {
        if (open) await db.run('ROLLBACK').catch(() => {});
        console.error('Migration failed, nothing was changed:', err.message);
        process.exit(1);
    } finally {
        if (db && typeof db.close === 'function') await db.close();
    }
}

run();
