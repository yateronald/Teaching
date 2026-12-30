/**
 * What a learner does in the interactive books (migration 060): cleaning what
 * the browser sends, and putting two devices together.
 *
 * Everything the reader leaves is a list of keys, each with the time of its last
 * change (`t`, in ms): the latest one wins, whatever the order in which the
 * devices send them. The browser does the same (frontend/src/learn/books/store.ts).
 * Nothing is earned from it: these figures are the learner's own.
 */

const BOOK_ID = /^[a-z0-9][a-z0-9-]{1,59}$/;
const DEVICE = /^[a-z0-9]{4,16}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const KEY = /^(?:name|ribbon|[ans]:[A-Za-z0-9][A-Za-z0-9:._-]{0,99})$/;
const ITEM = /^[A-Za-z0-9][A-Za-z0-9._-]{0,39}$/;

const MAX_KEYS = 3000;
const MAX_NOTE = 8000;
/** What one learner can keep in one book. */
const MAX_BYTES = 600 * 1024;
const MAX_BOOKS = 80;

/** Text PostgreSQL accepts in JSON: no null character, no half of a surrogate pair. */
const text = (v, max) => (typeof v === 'string'
    // eslint-disable-next-line no-control-regex
    ? v.slice(0, max).replace(/\u0000/g, '').replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '\uFFFD')
    : '');
const int = (v, max) => (Number.isFinite(Number(v)) ? Math.min(max, Math.max(0, Math.round(Number(v)))) : 0);
const isObject = v => !!v && typeof v === 'object' && !Array.isArray(v);

/** The value of a key, cleaned. `undefined`: not something this key can hold. */
function cleanValue(key, v) {
    if (key.startsWith('s:')) return 1;
    if (v === null) return null;
    if (key === 'name') return text(v, 40);
    if (key === 'ribbon') {
        if (!isObject(v) || typeof v.sheet !== 'string' || !ITEM.test(v.sheet)) return undefined;
        return { sheet: v.sheet, part: int(v.part, 999), ...(v.label ? { label: text(v.label, 120) } : {}) };
    }
    if (key.startsWith('n:')) return typeof v === 'string' ? text(v, MAX_NOTE) : undefined;
    if (!isObject(v)) return undefined;
    const answers = {};
    for (const [item, given] of Object.entries(v).slice(0, 200)) {
        if (ITEM.test(item) && typeof given === 'string') answers[item] = text(given, 200);
    }
    return answers;
}

function cleanEntries(raw, now = Date.now()) {
    const out = {};
    if (!isObject(raw)) return out;
    for (const [key, e] of Object.entries(raw).slice(0, MAX_KEYS)) {
        if (!KEY.test(key) || !isObject(e)) continue;
        const t = Number(e.t);
        if (!Number.isFinite(t) || t <= 0) continue;
        const v = cleanValue(key, e.v);
        // A clock that is ahead does not win for ever.
        if (v !== undefined) out[key] = { t: Math.min(Math.round(t), now), v };
    }
    return out;
}

/** `kept` with what is later in `sent`; `newer`: what `sent` did not know. */
function mergeEntries(kept, sent) {
    const entries = { ...(isObject(kept) ? kept : {}) };
    const newer = {};
    for (const [key, e] of Object.entries(sent)) {
        const old = entries[key];
        if (!old || e.t > old.t) entries[key] = e;
        else if (old.t > e.t) newer[key] = old;
    }
    return { entries, newer };
}

/** The figures of the « Book progress » page, as the open book counts them. */
function cleanSummary(raw, now = Date.now()) {
    if (!isObject(raw)) return null;
    const list = (v, max, map) => (Array.isArray(v) ? v.slice(0, max).filter(isObject).map(map) : []);
    const id = v => (typeof v === 'string' && ITEM.test(v) ? v : '');
    const chapters = list(raw.chapters, 80, c => ({
        id: id(c.id), mark: text(c.mark, 8), name: text(c.name, 120), ...(c.en ? { en: true } : {}), ink: /^[a-z0-9]{1,8}$/.test(c.ink) ? c.ink : 'ref',
        pages: /^[01]{0,400}$/.test(c.pages) ? c.pages : '', done: int(c.done, 999), total: int(c.total, 999),
    })).filter(c => c.id);
    const pos = isObject(raw.pos) && id(raw.pos.chapter) ? { chapter: raw.pos.chapter, page: int(raw.pos.page, 999) } : null;
    return {
        done: int(raw.done, 9999), total: int(raw.total, 9999), at: int(raw.at, now),
        won: Array.isArray(raw.won) ? raw.won.slice(0, 40).map(Boolean) : [],
        ...(pos ? { pos } : {}),
        chapters,
        finished: list(raw.finished, 1000, f => ({ id: id(f.id), chapter: id(f.chapter), title: text(f.title, 160), ...(f.about ? { about: text(f.about, 160) } : {}), t: int(f.t, now), right: int(f.right, 999), of: int(f.of, 999) })).filter(f => f.id && f.t),
        texts: list(raw.texts, 300, w => ({ id: text(w.id, 60), sheet: id(w.sheet), chapter: id(w.chapter), title: text(w.title, 160), t: int(w.t, now), words: int(w.words, 99999) })).filter(w => w.id && w.t),
    };
}

/** The figures kept in columns. */
function figures(s) {
    const pages = s.chapters.map(c => c.pages).join('');
    const read = pages.split('1').length - 1;
    return { done: s.done, total: s.total, read, pages: pages.length, texts: s.texts.length, complete: s.total > 0 ? s.done >= s.total : pages.length > 0 && read === pages.length };
}

/** Seconds by day, on one device. */
function cleanTime(raw, now = Date.now()) {
    if (!isObject(raw) || typeof raw.device !== 'string' || !DEVICE.test(raw.device) || !isObject(raw.days)) return null;
    // A day ahead of ours: the learner's own midnight.
    const last = new Date(now + 86400000).toISOString().slice(0, 10);
    const first = new Date(now - 60 * 86400000).toISOString().slice(0, 10);
    const days = Object.entries(raw.days)
        .filter(([day, s]) => DAY.test(day) && !Number.isNaN(Date.parse(day)) && new Date(day).toISOString().slice(0, 10) === day && day >= first && day <= last && int(s, 86400) > 0)
        .slice(0, 62).map(([day, s]) => ({ day, seconds: int(s, 86400) }));
    return days.length ? { device: raw.device, days } : null;
}

let seen = false;
/** Whether migration 060 has been run. Until then the books keep everything in the browser. */
async function hasTables(db) {
    if (!seen) {
        const row = await db.get("SELECT to_regclass('public.learn_book_progress') IS NOT NULL AND to_regclass('public.learn_book_days') IS NOT NULL AS there");
        seen = row?.there === true;
    }
    return seen;
}

class BookError extends Error {
    constructor(status, code, message) { super(message); this.status = status; this.code = code; }
}

/** Every book the learner has opened, without its answers or its texts. */
async function overview(db, userId) {
    const books = await db.all(
        `SELECT book_id, summary, entries->'ribbon'->'v' AS ribbon, started_at, opened_at, finished_at
           FROM learn_book_progress WHERE user_id = $1 ORDER BY opened_at DESC`, [userId]);
    const days = await db.all(
        `SELECT book_id, to_char(day, 'YYYY-MM-DD') AS day, LEAST(86400, SUM(seconds))::int AS seconds
           FROM learn_book_days WHERE user_id = $1 GROUP BY book_id, day ORDER BY day`, [userId]);
    return {
        books: books.map(b => ({
            id: b.book_id, summary: b.summary, ribbon: b.ribbon || null,
            startedAt: b.started_at, openedAt: b.opened_at, finishedAt: b.finished_at,
            days: Object.fromEntries(days.filter(d => d.book_id === b.book_id).map(d => [d.day, d.seconds])),
        })),
    };
}

async function read(db, userId, bookId) {
    const row = await db.get("SELECT entries, summary->'at' AS at FROM learn_book_progress WHERE user_id = $1 AND book_id = $2", [userId, bookId]);
    return { entries: row?.entries || {}, at: Number(row?.at) || 0 };
}

/** Adds what the browser sends. Answers what it does not have yet. */
async function save(db, userId, bookId, body) {
    const sent = cleanEntries(body?.entries);
    const summary = cleanSummary(body?.summary);
    const time = cleanTime(body?.time);
    return db.withTransaction(async tx => {
        const { n } = await tx.get('SELECT count(*)::int AS n FROM learn_book_progress WHERE user_id = $1 AND book_id <> $2', [userId, bookId]);
        if (n >= MAX_BOOKS) throw new BookError(409, 'TOO_MANY_BOOKS', 'Too many books.');
        await tx.run('INSERT INTO learn_book_progress (user_id, book_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [userId, bookId]);
        // Two devices that save at the same moment: one after the other.
        const row = await tx.get('SELECT entries, summary FROM learn_book_progress WHERE user_id = $1 AND book_id = $2 FOR UPDATE', [userId, bookId]);
        const { entries, newer } = mergeEntries(row.entries, sent);
        const json = JSON.stringify(entries);
        if (Object.keys(entries).length > MAX_KEYS || Buffer.byteLength(json) > MAX_BYTES) throw new BookError(413, 'TOO_LARGE', 'This book holds too much text.');
        // The figures come from the device where the book was used last.
        const s = summary && summary.at >= (Number(row.summary?.at) || 0) ? summary : null;
        const f = s ? figures(s) : null;
        await tx.run(
            `UPDATE learn_book_progress SET entries = $3::jsonb, updated_at = now(),
                    summary = COALESCE($4::jsonb, summary),
                    exercises_done = COALESCE($5::int, exercises_done), exercises_total = COALESCE($6::int, exercises_total),
                    pages_read = COALESCE($7::int, pages_read), pages_total = COALESCE($8::int, pages_total),
                    texts_written = COALESCE($9::int, texts_written),
                    opened_at = COALESCE(to_timestamp($11::bigint / 1000.0), opened_at),
                    finished_at = CASE WHEN $10::boolean THEN COALESCE(finished_at, now()) ELSE finished_at END
              WHERE user_id = $1 AND book_id = $2`,
            [userId, bookId, json, s ? JSON.stringify(s) : null, f?.done ?? null, f?.total ?? null, f?.read ?? null, f?.pages ?? null, f?.texts ?? null, !!f?.complete, s?.at || null]);
        for (const d of time?.days ?? []) {
            await tx.run(
                `INSERT INTO learn_book_days (user_id, book_id, day, device, seconds) VALUES ($1, $2, $3::date, $4, $5)
                 ON CONFLICT (user_id, book_id, day, device) DO UPDATE SET seconds = GREATEST(learn_book_days.seconds, EXCLUDED.seconds), updated_at = now()`,
                [userId, bookId, d.day, time.device, d.seconds]);
        }
        return { ok: true, newer };
    });
}

/** The learner starts everything again (« Reset my progress »). */
async function clear(db, userId) {
    if (!(await hasTables(db))) return;
    await db.run('DELETE FROM learn_book_progress WHERE user_id = $1', [userId]);
    await db.run('DELETE FROM learn_book_days WHERE user_id = $1', [userId]);
}

module.exports = { BOOK_ID, BookError, hasTables, overview, read, save, clear, cleanEntries, mergeEntries, cleanSummary, cleanTime, figures };
