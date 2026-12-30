/**
 * The courses' mode, chosen by an administrator (Online courses page):
 *
 *   free     lessons, exercises and games are open to everyone. Path certificates
 *            require a signed-in learner. Online payment is closed.
 *   premium  the access levels apply: visitor / free account / Premium.
 *
 * Until an administrator chooses, the courses are free for everyone.
 * Read on every protected request (kept 15 seconds in memory, and updated at
 * once when the administrator changes it in this process).
 */
const MODES = ['free', 'premium'];
const DEFAULT_MODE = 'free';
const TTL = 1000;
let cache = { mode: null, at: 0 };
let examSalesCache = { enabled: null, at: 0 };

async function ensureTable(db) {
    await db.run(`CREATE TABLE IF NOT EXISTS learn_settings (
        key VARCHAR(40) PRIMARY KEY,
        value VARCHAR(200) NOT NULL,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL
    )`);
}

/** 'free' or 'premium'. Pass { fresh: true } to bypass the 1s cache. */
async function getMode(db, { fresh = false } = {}) {
    if (!fresh && cache.mode && Date.now() - cache.at < TTL) return cache.mode;
    let mode = DEFAULT_MODE;
    try {
        const row = await db.get("SELECT value FROM learn_settings WHERE key = 'mode'");
        if (row && MODES.includes(row.value)) mode = row.value;
    } catch {
        // The table does not exist yet: nobody chose, the courses are free.
    }
    cache = { mode, at: Date.now() };
    return mode;
}

/** Independent toggle: whether self-serve Exam Simulator Only passes are open for online purchase. */
async function getExamSalesEnabled(db, { fresh = false } = {}) {
    if (!fresh && examSalesCache.enabled !== null && Date.now() - examSalesCache.at < TTL) {
        return examSalesCache.enabled;
    }
    let enabled = false;
    try {
        const row = await db.get("SELECT value FROM learn_settings WHERE key = 'exam_sales_enabled'");
        if (row) enabled = row.value === 'true';
    } catch {
        // The table does not exist yet: default closed until enabled in Admin.
    }
    examSalesCache = { enabled, at: Date.now() };
    return enabled;
}

const isFreeForAll = async (db, opts) => (await getMode(db, opts)) === 'free';

/** The level the content checks use: everything when the courses are free for everyone. */
async function contentLevel(db, access, opts) {
    return (await isFreeForAll(db, opts)) ? 'premium' : access.level;
}

async function setMode(db, mode, actorId) {
    if (!MODES.includes(mode)) throw new Error('mode must be free or premium');
    await ensureTable(db);
    await db.run(
        `INSERT INTO learn_settings (key, value, updated_by) VALUES ('mode', $1, $2)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
        [mode, actorId]);
    cache = { mode, at: Date.now() };
    const examSalesEnabled = await getExamSalesEnabled(db, { fresh: true });
    require('./learnEvents').broadcastMode(mode, new Date().toISOString(), examSalesEnabled);
    return mode;
}

async function setExamSalesEnabled(db, enabled, actorId) {
    const clean = enabled === true;
    await ensureTable(db);
    await db.run(
        `INSERT INTO learn_settings (key, value, updated_by) VALUES ('exam_sales_enabled', $1, $2)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
        [clean ? 'true' : 'false', actorId]);
    examSalesCache = { enabled: clean, at: Date.now() };
    const mode = await getMode(db, { fresh: true });
    require('./learnEvents').broadcastMode(mode, new Date().toISOString(), clean);
    return clean;
}

/** When and by whom the course mode and Exam Simulator store toggle were last changed. */
async function modeInfo(db) {
    const [mode, examSalesEnabled] = await Promise.all([
        getMode(db),
        getExamSalesEnabled(db),
    ]);
    try {
        const rows = await db.all(
            `SELECT s.key, s.updated_at, u.first_name || ' ' || u.last_name AS by
               FROM learn_settings s LEFT JOIN users u ON u.id = s.updated_by
              WHERE s.key IN ('mode', 'exam_sales_enabled')`);
        const byKey = new Map(rows.map(r => [r.key, r]));
        const mRow = byKey.get('mode');
        const eRow = byKey.get('exam_sales_enabled');
        return {
            mode,
            updated_at: mRow?.updated_at || null,
            updated_by: mRow?.by || null,
            exam_sales_enabled: examSalesEnabled,
            exam_sales_updated_at: eRow?.updated_at || null,
            exam_sales_updated_by: eRow?.by || null,
        };
    } catch {
        return {
            mode,
            updated_at: null,
            updated_by: null,
            exam_sales_enabled: examSalesEnabled,
            exam_sales_updated_at: null,
            exam_sales_updated_by: null,
        };
    }
}

module.exports = {
    MODES, DEFAULT_MODE, ensureTable, getMode, isFreeForAll, contentLevel, setMode,
    getExamSalesEnabled, setExamSalesEnabled, modeInfo,
};
