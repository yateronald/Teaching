/**
 * The tables of migration 042 (points program). Applied once per process the
 * first time a points feature needs them, after the tables of migration 041
 * it builds on. The same file is applied by database/run-learning-points-migration.js.
 */
const fs = require('node:fs');
const path = require('node:path');
const { ensureHabitTables } = require('./learnHabitsSchema');

const FILE = path.join(__dirname, '..', 'database', 'migrations', '042_learning_points.sql');
let ready = null;

function ensurePointsTables(db) {
    if (!ready) {
        ready = (async () => {
            await ensureHabitTables(db);
            await db.run(fs.readFileSync(FILE, 'utf8'));
        })().catch(err => {
            ready = null;
            throw err;
        });
    }
    return ready;
}

module.exports = { ensurePointsTables };
