// Applies migration 042 (points program: rules, wallets, ledger) after 041.
// The backend also applies it by itself on first use.
const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const Database = require('./init-postgres');
const { ensurePointsTables } = require('../services/learnPointsSchema');
const { current } = require('../services/learnPointsPolicy');

const EXPECTED = ['learn_points_policy', 'learn_points_wallets', 'learn_points_ledger'];

async function migrate() {
    const db = new Database();
    try {
        await db.initialize();
        await ensurePointsTables(db);
        const rows = await db.all(
            `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name = ANY($1::text[])`,
            [EXPECTED]);
        const present = new Set(rows.map(r => r.table_name));
        const missing = EXPECTED.filter(t => !present.has(t));
        if (missing.length) throw new Error(`Missing tables after migration: ${missing.join(', ')}`);
        const policy = await current(db, { fresh: true });
        console.log(`Applied migration 042_learning_points.sql (${present.size}/${EXPECTED.length} tables present, rules version ${policy.id}).`);
    } finally {
        await db.close();
    }
}

migrate().catch(error => {
    console.error('Migration 042 failed:', error.message);
    process.exitCode = 1;
});
