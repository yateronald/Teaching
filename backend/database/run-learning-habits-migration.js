// Applies migration 041 (learning habits: reminder emails, invitations, AI
// partner usage). The backend also applies it by itself on first use.
const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const Database = require('./init-postgres');
const { ensureHabitTables } = require('../services/learnHabitsSchema');

const EXPECTED = ['learn_reminder_prefs', 'learn_reminder_log', 'learn_referral_codes', 'learn_referrals', 'learn_ai_chat_usage', 'learn_settings'];

async function migrate() {
    const db = new Database();
    try {
        await db.initialize();
        await ensureHabitTables(db);
        const rows = await db.all(
            `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name = ANY($1::text[])`,
            [EXPECTED]);
        const present = new Set(rows.map(r => r.table_name));
        const missing = EXPECTED.filter(t => !present.has(t));
        if (missing.length) throw new Error(`Missing tables after migration: ${missing.join(', ')}`);
        console.log(`Applied migration 041_learning_habits.sql (${present.size}/${EXPECTED.length} tables present).`);
    } finally {
        await db.close();
    }
}

migrate().catch(error => {
    console.error('Migration 041 failed:', error.message);
    process.exitCode = 1;
});
