require('dotenv').config();
const fs = require('fs');
const path = require('path');
const PostgreSQLDatabase = require('./init-postgres');

// Applies migration 059 (a voucher for a group of learners). Needs 052 (special offers).
// Safe to run multiple times. It adds one empty column to learn_vouchers and one to
// learn_voucher_people: no voucher, person or payment changes.
//
// The whole file runs in one transaction, and gives up after 5 seconds if a table is busy
// instead of making the site wait behind it: in that case nothing has changed, and it can
// simply be run again.
//
// Run it from the backend folder (the settings file is read from there):
//   cd backend; node database/run-voucher-groups-migration.js
async function run() {
    const db = new PostgreSQLDatabase();
    let open = false;
    try {
        await db.initialize();

        const there = await db.get(
            `SELECT count(*)::int AS n FROM information_schema.tables
              WHERE table_schema = 'public' AND table_name IN ('learn_vouchers', 'learn_voucher_people')`);
        if (!there || there.n < 2) throw new Error('Run the special offers migration first (backend/database/run-special-offers-migration.js).');
        const count = `SELECT (SELECT count(*) FROM learn_vouchers)::int AS vouchers,
                              (SELECT count(*) FROM learn_voucher_people)::int AS people,
                              (SELECT count(*) FROM learn_voucher_uses)::int AS uses`;
        const before = await db.get(count);

        const sql = fs.readFileSync(path.join(__dirname, 'migrations', '059_voucher_groups.sql'), 'utf8');
        await db.run('BEGIN');
        open = true;
        await db.run("SET LOCAL lock_timeout = '5s'");
        await db.run(sql);

        const columns = await db.all(
            `SELECT table_name, column_name FROM information_schema.columns
              WHERE table_schema = 'public'
                AND ((table_name = 'learn_vouchers' AND column_name = 'group_rule')
                  OR (table_name = 'learn_voucher_people' AND column_name = 'by_group'))`);
        if (columns.length < 2) throw new Error(`Expected 2 new columns, found ${columns.length}.`);
        const after = await db.get(count);
        if (after.vouchers !== before.vouchers || after.people !== before.people || after.uses !== before.uses) {
            throw new Error(`The vouchers changed (${before.vouchers}/${before.people}/${before.uses} before, ${after.vouchers}/${after.people}/${after.uses} after).`);
        }
        const marked = await db.get('SELECT (SELECT count(*) FROM learn_vouchers WHERE group_rule IS NOT NULL)::int AS groups, (SELECT count(*) FROM learn_voucher_people WHERE by_group)::int AS by_group');

        await db.run('COMMIT');
        open = false;

        console.log(`  Verified learn_vouchers.group_rule and learn_voucher_people.by_group (${after.vouchers} voucher${after.vouchers === 1 ? '' : 's'}, ${after.people} chosen ${after.people === 1 ? 'person' : 'people'}, unchanged; ${marked.groups} group voucher${marked.groups === 1 ? '' : 's'}).`);
        console.log('\nMigration 059 complete: a voucher can now be given to a group of learners.');
    } catch (err) {
        if (open) await db.run('ROLLBACK').catch(() => {});
        console.error('Migration failed, nothing was changed:', err.message);
        process.exit(1);
    } finally {
        if (db && typeof db.close === 'function') await db.close();
    }
}

run();
