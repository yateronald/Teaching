require('dotenv').config();
const fs = require('fs');
const path = require('path');
const PostgreSQLDatabase = require('./init-postgres');

// Applies migration 054 (free trial of new accounts, "ending soon" emails). Needs 030 and 053.
// Safe to run multiple times. It only adds two empty tables: nobody receives a trial until an
// administrator turns it on.
//
// The whole file runs in one transaction, and gives up after 5 seconds if a table is busy
// instead of making the site wait behind it: in that case nothing has changed, and it can
// simply be run again.
const TABLES = ['learn_trials', 'learn_plan_notices'];
const INDEXES = ['idx_learn_trials_open', 'idx_learn_trials_ip', 'idx_learn_plan_notices_sent'];

async function run() {
    const db = new PostgreSQLDatabase();
    let open = false;
    try {
        await db.initialize();

        const needed = ['learn_licenses', 'learn_settings', 'learn_exam_series_grants'];
        const there = await db.all(
            "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name = ANY($1::text[])", [needed]);
        if (there.length < needed.length) {
            throw new Error('Run the earlier migrations first (the last one is backend/database/run-gift-series-migration.js).');
        }

        const sql = fs.readFileSync(path.join(__dirname, 'migrations', '054_free_trial_and_plan_notices.sql'), 'utf8');
        await db.run('BEGIN');
        open = true;
        await db.run("SET LOCAL lock_timeout = '5s'");
        await db.run(sql);

        const tables = await db.all(
            "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name = ANY($1::text[])", [TABLES]);
        if (tables.length < TABLES.length) throw new Error(`Expected tables ${TABLES.join(', ')}, found ${tables.length}.`);
        const indexes = await db.all("SELECT indexname FROM pg_indexes WHERE schemaname = 'public' AND indexname = ANY($1::text[])", [INDEXES]);
        if (indexes.length < INDEXES.length) throw new Error(`Expected indexes ${INDEXES.join(', ')}, found ${indexes.length}.`);

        await db.run('COMMIT');
        open = false;

        console.log(`  Verified ${TABLES.join(' and ')}.`);
        console.log('\nMigration 054 complete: the free trial can be set up in the administration.');
        console.log('The trial itself stays off until an administrator turns it on. The emails sent before a trial, an offered access or a plan ends start by themselves (1 day before); they are set on the same page.');
    } catch (err) {
        if (open) await db.run('ROLLBACK').catch(() => {});
        console.error('Migration failed, nothing was changed:', err.message);
        process.exit(1);
    } finally {
        if (db && typeof db.close === 'function') await db.close();
    }
}

run();
