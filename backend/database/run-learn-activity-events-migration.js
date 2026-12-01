const fs = require('node:fs/promises');
const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const Database = require('./init-postgres');

const EXPECTED_TABLES = [
    'learn_activity_events',
    'learn_user_progress',
    'learn_module_mastery',
    'learn_module_assessment_attempts',
    'learn_path_assessment_attempts',
    'learn_path_certificates',
    'learn_settings',
];

async function migrate() {
    const db = new Database();
    try {
        await db.initialize();
        await db.run(await fs.readFile(path.join(__dirname, 'migrations', '040_learn_activity_events.sql'), 'utf8'));
        console.log('Applied migration: 040_learn_activity_events.sql');

        const tblRows = await db.all(
            `SELECT table_name
               FROM information_schema.tables
              WHERE table_schema = 'public'
                AND table_name = ANY($1::text[])
              ORDER BY table_name`,
            [EXPECTED_TABLES],
        );
        const present = new Set(tblRows.map(r => r.table_name));
        const missing = EXPECTED_TABLES.filter(t => !present.has(t));
        if (missing.length > 0) {
            throw new Error(`Missing expected learn tables after migration: ${missing.join(', ')}`);
        }

        const idxRow = await db.get(
            `SELECT indexname
               FROM pg_indexes
              WHERE schemaname = 'public'
                AND tablename = 'learn_activity_events'
                AND indexname = 'learn_activity_events_user_time'`,
        );
        if (!idxRow) {
            throw new Error('Missing index learn_activity_events_user_time on learn_activity_events');
        }

        console.log(`Verified tables (${present.size}/7): ${[...present].join(', ')}`);
        console.log(`Verified index: ${idxRow.indexname}`);
    } finally {
        await db.close();
    }
}

migrate().catch(error => {
    console.error('Migration 040 failed:', error.message);
    process.exitCode = 1;
});
