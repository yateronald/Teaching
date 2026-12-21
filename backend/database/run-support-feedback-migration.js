require('dotenv').config();
const fs = require('fs');
const path = require('path');
const PostgreSQLDatabase = require('./init-postgres');

// Applies migration 047 (support tickets and feedback of the learning space:
// learn_support_tickets, learn_support_messages, learn_feedback, learn_feedback_prompts).
// Safe to run multiple times.
//
// The whole file runs in one transaction: it only creates new tables and their
// indexes, so nothing that exists is changed. It gives up after 5 seconds if the
// users table is busy (the new tables point to it); in that case nothing has
// changed, and it can simply be run again.
const TABLES = ['learn_support_tickets', 'learn_support_messages', 'learn_feedback', 'learn_feedback_prompts'];

async function run() {
    const db = new PostgreSQLDatabase();
    let open = false;
    try {
        await db.initialize();

        const sql = fs.readFileSync(path.join(__dirname, 'migrations', '047_support_and_feedback.sql'), 'utf8');
        await db.run('BEGIN');
        open = true;
        await db.run("SET LOCAL lock_timeout = '5s'");
        await db.run(sql);

        const found = await db.all(
            `SELECT table_name FROM information_schema.tables
              WHERE table_schema = 'public' AND table_name = ANY($1::text[])`, [TABLES]);
        const missing = TABLES.filter((t) => !found.some((f) => f.table_name === t));
        if (missing.length) throw new Error(`Expected tables missing: ${missing.join(', ')}.`);

        const checks = await db.all(
            `SELECT conname FROM pg_constraint
              WHERE conname IN ('learn_support_tickets_status_check', 'learn_support_messages_kind_check',
                                'learn_feedback_content_check', 'learn_feedback_rating_check')`);
        if (checks.length < 4) throw new Error(`Expected 4 named checks, found ${checks.length}.`);

        const first = await db.get(
            `SELECT seqstart::bigint AS start FROM pg_sequence
              WHERE seqrelid = pg_get_serial_sequence('learn_support_tickets', 'id')::regclass`);
        if (Number(first?.start) !== 10001) throw new Error(`Expected ticket numbers to start at 10001, found ${first?.start}.`);

        await db.run('COMMIT');
        open = false;

        const counts = await db.get(
            `SELECT (SELECT count(*)::int FROM learn_support_tickets) AS tickets,
                    (SELECT count(*)::int FROM learn_support_messages) AS messages,
                    (SELECT count(*)::int FROM learn_feedback) AS feedback`);
        console.log(`  Verified ${TABLES.join(', ')}.`);
        console.log(`  Now holding: ${counts.tickets} tickets, ${counts.messages} messages, ${counts.feedback} feedback entries.`);
        console.log('\nMigration 047 complete: Support and Feedback are ready.');
    } catch (err) {
        if (open) await db.run('ROLLBACK').catch(() => {});
        console.error('Migration failed, nothing was changed:', err.message);
        process.exit(1);
    } finally {
        if (db && typeof db.close === 'function') await db.close();
    }
}

run();
