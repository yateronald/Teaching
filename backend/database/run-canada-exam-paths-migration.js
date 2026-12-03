const fs = require('node:fs/promises');
const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const Database = require('./init-postgres');

async function migrate() {
    const db = new Database();
    try {
        await db.initialize();
        const file = path.join(__dirname, 'migrations', '043_separate_canada_exam_paths.sql');
        await db.run(await fs.readFile(file, 'utf8'));
        console.log('TCF Canada and TEF Canada assessment goals are ready.');
    } finally {
        await db.close();
    }
}

migrate().catch(error => {
    console.error('Migration 043 failed:', error.message);
    process.exitCode = 1;
});
