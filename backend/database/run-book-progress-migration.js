require('dotenv').config();
const fs = require('fs');
const path = require('path');
const PostgreSQLDatabase = require('./init-postgres');

// Applies migration 060 (the learners' progress in the books). Safe to run multiple times.
// It only adds two empty tables, learn_book_progress and learn_book_days: nothing that
// exists is changed. The whole file runs in one transaction, and gives up after 5 seconds
// if the users table is busy instead of making the site wait: nothing has changed then,
// and it can simply be run again.
//
// Run it from the backend folder (the settings file is read from there):
//   cd backend; node database/run-book-progress-migration.js
async function run() {
    const db = new PostgreSQLDatabase();
    let open = false;
    try {
        // Not initialize(): that one also runs the server's start-up jobs (calendar entries of the
        // meetings, and others). Here the connection alone, so that only the two tables are added.
        db.client = await db._connect();

        const sql = fs.readFileSync(path.join(__dirname, 'migrations', '060_book_progress.sql'), 'utf8');
        await db.run('BEGIN');
        open = true;
        await db.run("SET LOCAL lock_timeout = '5s'");
        await db.run(sql);

        const tables = await db.all(
            `SELECT table_name FROM information_schema.tables
              WHERE table_schema = 'public' AND table_name IN ('learn_book_progress', 'learn_book_days')`);
        if (tables.length < 2) throw new Error(`Expected 2 tables, found ${tables.length}.`);
        const rows = await db.get('SELECT (SELECT count(*) FROM learn_book_progress)::int AS books, (SELECT count(*) FROM learn_book_days)::int AS days');

        await db.run('COMMIT');
        open = false;

        console.log(`  Verified learn_book_progress (${rows.books} row${rows.books === 1 ? '' : 's'}) and learn_book_days (${rows.days} row${rows.days === 1 ? '' : 's'}).`);
        console.log('\nMigration 060 complete: the reading of each learner can now be saved.');
    } catch (err) {
        if (open) await db.run('ROLLBACK').catch(() => {});
        console.error('Migration failed, nothing was changed:', err.message);
        process.exit(1);
    } finally {
        if (db && typeof db.close === 'function') await db.close();
    }
}

run();
