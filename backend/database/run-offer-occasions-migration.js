require('dotenv').config();
const fs = require('fs');
const path = require('path');
const PostgreSQLDatabase = require('./init-postgres');

// Applies migration 055 (occasions of the special offers: New Year, Christmas…). Needs 052.
// Safe to run multiple times. It only adds four empty columns: the offers already made, and
// every offer sent without an occasion, keep the standard email.
//
// The whole file runs in one transaction, and gives up after 5 seconds if a table is busy
// instead of making the site wait behind it: in that case nothing has changed, and it can
// simply be run again.
const TABLES = ['learn_vouchers', 'learn_gifts'];
const COLUMNS = ['occasion', 'occasion_greeting'];

async function run() {
    const db = new PostgreSQLDatabase();
    let open = false;
    try {
        await db.initialize();

        const there = await db.all(
            "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name = ANY($1::text[])", [TABLES]);
        if (there.length < TABLES.length) {
            throw new Error('Run the special offers migration first (backend/database/run-special-offers-migration.js).');
        }

        const sql = fs.readFileSync(path.join(__dirname, 'migrations', '055_offer_occasions.sql'), 'utf8');
        await db.run('BEGIN');
        open = true;
        await db.run("SET LOCAL lock_timeout = '5s'");
        await db.run(sql);

        const columns = await db.all(
            `SELECT table_name, column_name FROM information_schema.columns
              WHERE table_schema = 'public' AND table_name = ANY($1::text[]) AND column_name = ANY($2::text[])`, [TABLES, COLUMNS]);
        if (columns.length < TABLES.length * COLUMNS.length) throw new Error(`Expected ${TABLES.length * COLUMNS.length} columns, found ${columns.length}.`);

        await db.run('COMMIT');
        open = false;

        console.log(`  Verified ${COLUMNS.join(' and ')} on ${TABLES.join(' and ')}.`);
        console.log('\nMigration 055 complete: vouchers and gifts can be sent for an occasion.');
    } catch (err) {
        if (open) await db.run('ROLLBACK').catch(() => {});
        console.error('Migration failed, nothing was changed:', err.message);
        process.exit(1);
    } finally {
        if (db && typeof db.close === 'function') await db.close();
    }
}

run();
