/**
 * The tables of migration 041 (learning habits). Applied once per process the
 * first time a habit feature needs them (the SQL only adds what is missing),
 * so a deployment works before anyone runs the migration by hand. The same
 * file is applied by database/run-learning-habits-migration.js.
 */
const fs = require('node:fs');
const path = require('node:path');

const FILE = path.join(__dirname, '..', 'database', 'migrations', '041_learning_habits.sql');
let ready = null;

function ensureHabitTables(db) {
    if (!ready) {
        ready = (async () => {
            await db.run(fs.readFileSync(FILE, 'utf8'));
        })().catch(err => {
            ready = null;
            throw err;
        });
    }
    return ready;
}

/** A learn_settings value ('on'/'off'…), or the fallback. */
async function setting(db, key, fallback) {
    try {
        const row = await db.get('SELECT value FROM learn_settings WHERE key = $1', [key]);
        return row?.value ?? fallback;
    } catch {
        return fallback;
    }
}

async function setSetting(db, key, value, actorId = null) {
    await ensureHabitTables(db);
    await db.run(
        `INSERT INTO learn_settings (key, value, updated_by) VALUES ($1, $2, $3)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
        [key, value, actorId]);
}

module.exports = { ensureHabitTables, setting, setSetting };
