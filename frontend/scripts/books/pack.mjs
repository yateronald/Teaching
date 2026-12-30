// The chapters of the interactive books (src/learn/books/<book>/pages): the server
// sends the ones a reader may open (backend/services/learnBookPages.js), so they
// must never be in the public files.
//
// learn-pack.mjs calls `packBooks` with everything else. Alone, while a book is
// being written, it does the books only, in a few seconds:
//
//   node scripts/books/pack.mjs
//
// Writes, in learn-private/:
//   books/<id>.json   { id, title, chapters: [{ id, name, sheets, data?, closed }] }
//                     `closed`: what may be said of the chapter to a reader who cannot open it
//   books/index.json  [{ id, title, exercises, chapters: [{ id, mark, name }] }], for the administration
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const BOOKS = 'src/learn/books';

/** The pages every chapter ends with: their titles say nothing of what is in it. */
const LAST = /^(Keep this page|Before you turn the page|The end of the chapter)/;
/** What a chapter is about: its topics, or the titles of its pages. */
const headsOf = (sheets, data) => (Array.isArray(data) ? data.map(t => t.title[0])
  : sheets.flatMap(s => s.blocks.flatMap(b => (b.k === 'head' && !LAST.test(b.kicker ?? '') ? [b.text]
    // A book of games: their names, in the language of the reader.
    : b.k === 'ex' && b.ex.kind === 'play' ? [`${b.ex.title}: ${b.ex.how}`] : b.k === 'view' && b.data?.head ? [b.data.head] : []))));

/** Returns { books, chapters, voices }: `voices`, the recordings made for the books only (they go with their chapters, not in the public list). `addSamples(course, lesson, content, except, max)`: sentences looked for in the public files after the build. */
export async function packBooks(vite, root, out, addSamples = () => {}) {
  const dir = path.join(out, 'books');
  fs.mkdirSync(dir, { recursive: true });
  const { resultOf } = await vite.ssrLoadModule(`/${BOOKS}/inside/results.ts`);
  const { audioKey } = await vite.ssrLoadModule('/src/learn/audio.ts');
  const index = [], voices = [];
  const folders = fs.readdirSync(path.join(root, BOOKS), { withFileTypes: true })
    .filter(e => e.isDirectory() && fs.existsSync(path.join(root, BOOKS, e.name, 'pages', 'index.ts'))).map(e => e.name).sort();
  for (const folder of folders) {
    const { ID, TITLE, CHAPTERS, PAGES } = await vite.ssrLoadModule(`/${BOOKS}/${folder}/pages/index.ts`);
    if (!/^[a-z0-9][a-z0-9-]{1,33}$/.test(ID)) throw new Error(`book ${ID}: its name must be small letters, figures and hyphens, 34 at most (the server keeps its settings under it)`);
    if (PAGES.map(c => c.id).join() !== CHAPTERS.map(c => c.id).join()) throw new Error(`book ${ID}: the chapters and their pages are not the same list`);
    if (fs.existsSync(path.join(root, BOOKS, folder, 'pages', 'recorded.ts'))) {
      const { RECORDED } = await vite.ssrLoadModule(`/${BOOKS}/${folder}/pages/recorded.ts`);
      voices.push(...RECORDED.map(([text, voice]) => audioKey(text, voice)));
    }
    const names = new Set();
    const chapters = PAGES.map(({ id, sheets, data }, i) => {
      const first = sheets[0];
      if (first.id !== id || !first.plate) throw new Error(`book ${ID}: chapter ${id} must start with its picture, on a sheet called ${id}`);
      for (const s of sheets) {
        if (names.has(s.id)) throw new Error(`book ${ID}: two sheets are called ${s.id}`);
        if (s.chapter !== id) throw new Error(`book ${ID}: the sheet ${s.id} is not marked as chapter ${id}`);
        names.add(s.id);
      }
      const ex = sheets.flatMap(s => s.blocks.filter(b => b.k === 'ex').map(b => ({ id: b.ex.id, sheet: s.id, total: resultOf(b.ex, {}).total })));
      const closed = { id, first, sheets: sheets.map(s => s.id), ex, heads: headsOf(sheets, data) };
      addSamples(ID, id, { sheets, data }, closed, 10);
      return { id, name: CHAPTERS[i].name, sheets, ...(data ? { data } : {}), closed };
    });
    fs.writeFileSync(path.join(dir, `${ID}.json`), JSON.stringify({ id: ID, title: TITLE, chapters }));
    index.push({ id: ID, title: TITLE, exercises: chapters.reduce((n, c) => n + c.closed.ex.length, 0), chapters: CHAPTERS.map(({ id, mark, name }) => ({ id, mark, name })) });
  }
  fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(index));
  return { books: index.length, chapters: index.reduce((n, b) => n + b.chapters.length, 0), voices };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { createServer } = await import('vite');
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
  const out = path.join(root, 'learn-private');
  const vite = await createServer({ root, configFile: false, optimizeDeps: { noDiscovery: true }, logLevel: 'error', server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom' });
  try {
    const { books, chapters } = await packBooks(vite, root, out);
    console.log(`✓ Books: ${books}, ${chapters} chapters, in learn-private/books`);
  } finally {
    await vite.close();
  }
}
