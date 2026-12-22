require('dotenv').config();
const fs = require('fs');
const path = require('path');
const PostgreSQLDatabase = require('./init-postgres');

// Applies migration 053 (gifts that open reading and listening series). Needs 052. Safe to
// run multiple times.
//
// The whole file runs in one transaction, and gives up after 5 seconds if a table is busy
// instead of making the site wait behind it: in that case nothing has changed, and it can
// simply be run again.
const GIFT_COLUMNS = ['ce_series', 'co_series', 'plan_days'];

async function run() {
    const db = new PostgreSQLDatabase();
    let open = false;
    try {
        await db.initialize();

        const before = await db.get("SELECT 1 AS ok FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'learn_gift_grants'");
        if (!before) throw new Error('Run the special offers migration first (backend/database/run-special-offers-migration.js).');

        const sql = fs.readFileSync(path.join(__dirname, 'migrations', '053_gift_exam_series.sql'), 'utf8');
        await db.run('BEGIN');
        open = true;
        await db.run("SET LOCAL lock_timeout = '5s'");
        await db.run(sql);

        const cols = await db.all(
            `SELECT column_name FROM information_schema.columns
              WHERE table_schema = 'public' AND table_name = 'learn_gifts' AND column_name = ANY($1::text[])`, [GIFT_COLUMNS]);
        if (cols.length < GIFT_COLUMNS.length) {
            throw new Error(`Expected ${GIFT_COLUMNS.length} new columns on learn_gifts, found ${cols.length}.`);
        }
        const table = await db.get("SELECT 1 AS ok FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'learn_exam_series_grants'");
        if (!table) throw new Error('Expected table learn_exam_series_grants missing.');
        const index = await db.get("SELECT 1 AS ok FROM pg_indexes WHERE schemaname = 'public' AND indexname = 'idx_learn_exam_series_grants_user'");
        if (!index) throw new Error('Expected index idx_learn_exam_series_grants_user missing.');

        await db.run('COMMIT');
        open = false;

        console.log(`  Verified learn_gifts.(${GIFT_COLUMNS.join(', ')}).`);
        console.log('  Verified learn_exam_series_grants.');
        console.log('\nMigration 053 complete: gifts can open reading and listening series.');
    } catch (err) {
        if (open) await db.run('ROLLBACK').catch(() => {});
        console.error('Migration failed, nothing was changed:', err.message);
        process.exit(1);
    } finally {
        if (db && typeof db.close === 'function') await db.close();
    }
}

run();
