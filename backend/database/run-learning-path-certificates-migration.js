const fs = require('node:fs/promises');
const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const Database = require('./init-postgres');

async function migrate() {
    const db = new Database();
    try {
        await db.initialize();
        for (const file of [
            '038_learning_path_certificates.sql',
            '039_learning_path_assessments_and_progress.sql',
            '040_learn_activity_events.sql',
        ]) {
            await db.run(await fs.readFile(path.join(__dirname, 'migrations', file), 'utf8'));
            console.log(`Applied migration: ${file}`);
        }
        console.log('Learning path certificate and module assessment tables are ready.');
    } finally {
        await db.close();
    }
}

migrate().catch(error => {
    console.error('Certificate migration failed:', error.message);
    process.exitCode = 1;
});
