require('dotenv').config();
const fs = require('fs');
const path = require('path');
const PostgreSQLDatabase = require('./init-postgres');

// Applies migration 056 (welcome voucher of new accounts). Needs 052 (special offers).
// Safe to run multiple times. It adds two columns to learn_vouchers (every voucher that
// exists stays a voucher made by hand) and one empty table: nobody receives anything until
// an administrator turns the welcome voucher on.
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
            "SELECT 1 AS ok FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'learn_vouchers'");
        if (!there) throw new Error('Run the special offers migration first (backend/database/run-special-offers-migration.js).');
        const before = await db.get('SELECT count(*)::int AS n FROM learn_vouchers');

        const sql = fs.readFileSync(path.join(__dirname, 'migrations', '056_welcome_voucher.sql'), 'utf8');
        await db.run('BEGIN');
        open = true;
        await db.run("SET LOCAL lock_timeout = '5s'");
        await db.run(sql);

        const columns = await db.all(
            `SELECT column_name FROM information_schema.columns
              WHERE table_schema = 'public' AND table_name = 'learn_vouchers' AND column_name IN ('kind', 'plan_tiers')`);
        if (columns.length < 2) throw new Error(`Expected 2 new columns on learn_vouchers, found ${columns.length}.`);
        const table = await db.get(
            "SELECT 1 AS ok FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'learn_welcome_vouchers'");
        if (!table) throw new Error('The table learn_welcome_vouchers was not made.');
        const after = await db.get("SELECT count(*)::int AS n, count(*) FILTER (WHERE kind = 'code')::int AS codes FROM learn_vouchers");
        if (after.n !== before.n) throw new Error(`The number of vouchers changed (${before.n} before, ${after.n} after).`);

        await db.run('COMMIT');
        open = false;

        console.log(`  Verified kind and plan_tiers on learn_vouchers (${after.n} voucher${after.n === 1 ? '' : 's'}, unchanged), and the table learn_welcome_vouchers.`);
        console.log('\nMigration 056 complete: the welcome voucher can be set in Special offers (it is off until turned on).');
    } catch (err) {
        if (open) await db.run('ROLLBACK').catch(() => {});
        console.error('Migration failed, nothing was changed:', err.message);
        process.exit(1);
    } finally {
        if (db && typeof db.close === 'function') await db.close();
    }
}

run();
