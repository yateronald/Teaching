/**
 * The pages of the interactive books, and who may open them.
 *
 * Reading needs an account (routes/learnContent.js). The first chapters of a book are free
 * for every account; how many is a setting of each book (Online courses → Books, kept in
 * learn_settings). The others go with the courses: Standard, Premium, a company plan, the
 * free trial, or every account while the courses are free. The website's own files have no chapter at all: the build leaves
 * them out (frontend/scripts/books/pack.mjs), and they are only sent from here.
 */
const fs = require('fs');
const path = require('path');
const learnMode = require('./learnMode');

const PACK = path.resolve(process.env.LEARN_PRIVATE_DIR || path.join(__dirname, '..', '..', 'frontend', 'learn-private'), 'books');
const BOOK_ID = /^[a-z0-9][a-z0-9-]{1,33}$/;
const KEY = 'books_free_chapters';
/** Before the name of a book: a key has 40 letters at most. */
const OWN = 'book:';
const DEFAULT_FREE = 1;
/** Every chapter, also the ones the book may receive later. */
const MAX_FREE = 99;

const isCount = n => Number.isInteger(n) && n >= 0 && n <= MAX_FREE;

// Each file is kept in memory and read again when the build replaced it.
const cache = new Map();
function read(name) {
    const file = path.join(PACK, `${name}.json`);
    let stat;
    try { stat = fs.statSync(file); } catch { return null; }
    const hit = cache.get(name);
    if (hit && hit.mtime === stat.mtimeMs) return hit.data;
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    cache.set(name, { mtime: stat.mtimeMs, data });
    return data;
}

/** The book as the build wrote it, or null. Never sent as it is: see `forReader`. */
const load = id => (typeof id === 'string' && BOOK_ID.test(id) && id !== 'index' ? read(id) : null);
/** [{ id, title, exercises, chapters: [{ id, mark, name }] }] */
const list = () => read('index') || [];

/**
 * The settings: how many chapters are free, in the books that have no setting of
 * their own (`usual`), and in the others (`own`, by book). One row each in
 * learn_settings, so that two administrators never undo each other's change.
 */
async function getSettings(db) {
    let rows;
    try {
        rows = await db.all(
            `SELECT s.key, s.value, s.updated_at, u.first_name || ' ' || u.last_name AS by
               FROM learn_settings s LEFT JOIN users u ON u.id = s.updated_by
              WHERE s.key = $1 OR s.key LIKE $2`, [KEY, `${OWN}%`]);
    } catch (err) {
        if (err.code !== '42P01') throw err; // anything but « the table does not exist yet »: the caller must know
        rows = [];
    }
    const settings = { usual: DEFAULT_FREE, own: new Map(), saved: new Map() };
    for (const { key, value, updated_at, by } of rows) {
        const n = /^\d{1,2}$/.test(value) ? Number(value) : NaN;
        if (!isCount(n)) continue; // not something this page wrote: the usual setting applies
        if (key === KEY) settings.usual = n; else settings.own.set(key.slice(OWN.length), n);
        settings.saved.set(key, { updated_at, updated_by: by || null });
    }
    return settings;
}
const freeOf = (settings, id) => settings.own.get(id) ?? settings.usual;

const check = free => { if (!isCount(free)) throw new Error(`free must be a whole number from 0 to ${MAX_FREE}`); };
async function save(db, key, free, actorId) {
    check(free);
    await learnMode.ensureTable(db);
    await db.run(
        `INSERT INTO learn_settings (key, value, updated_by) VALUES ($1, $2, $3)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
        [key, String(free), actorId]);
}
const setUsual = (db, free, actorId) => save(db, KEY, free, actorId);

/** One book: its own number, or `null` to follow the usual setting again. */
async function setOwn(db, id, free, actorId) {
    if (!load(id)) throw new Error('no such book');
    if (free !== null) return save(db, OWN + id, free, actorId);
    await learnMode.ensureTable(db);
    await db.run('DELETE FROM learn_settings WHERE key = $1', [OWN + id]);
}

/** For the website: { usual, books: { id: number } }, the same for everybody. */
async function publicFree(db) {
    const settings = await getSettings(db);
    return { usual: settings.usual, books: Object.fromEntries(list().map(b => [b.id, freeOf(settings, b.id)])) };
}

/** For the administration: the usual setting, and every book with the one that applies to it. */
async function info(db) {
    const [settings, mode] = await Promise.all([getSettings(db), learnMode.getMode(db, { fresh: true })]);
    const by = key => settings.saved.get(key) || { updated_at: null, updated_by: null };
    return {
        mode,
        max: MAX_FREE,
        usual: { free: settings.usual, ...by(KEY) },
        books: list().map(b => ({ ...b, own: settings.own.get(b.id) ?? null, free: freeOf(settings, b.id), ...by(OWN + b.id) })),
    };
}

/**
 * What one reader receives: the chapters open to them, and of the others only what
 * may be said without opening them (picture, titles, numbers).
 * `all`: their access opens the whole book.
 */
function forReader(book, { free, all }) {
    const open = (_, i) => all || i < free;
    return {
        id: book.id,
        free,
        chapters: book.chapters.filter(open).map(({ id, sheets, data }) => ({ id, sheets, ...(data ? { data } : {}) })),
        closed: book.chapters.filter((c, i) => !open(c, i)).map(c => c.closed),
    };
}

module.exports = { DEFAULT_FREE, MAX_FREE, isCount, load, list, getSettings, freeOf, setUsual, setOwn, publicFree, info, forReader };
