// Opens the content of the site (courses, practice, games, catalogues) outside
// the browser: one Vite server, no build.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
/** The translations, kept with the code: locales/<hi|pa>/<group>.json. */
export const STORE = path.join(root, 'locales');
export const LANGS = ['hi', 'pa'];

export const openSite = () => createServer({
  root, configFile: false, optimizeDeps: { noDiscovery: true }, logLevel: 'error',
  // No file watcher: watching the whole folder (thousands of media files, in OneDrive)
  // held up module loading past Vite's 60 s limit, and the scripts only read once.
  server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom',
});

export const modulesIn = (dir) => fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3));

/** Every translation of a language: key → text. */
export function readStore(lang) {
  const all = new Map();
  const dir = path.join(STORE, lang);
  if (!fs.existsSync(dir)) return all;
  const visit = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.isDirectory()) visit(path.join(d, e.name));
      else if (e.name.endsWith('.json')) for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(path.join(d, e.name), 'utf8')))) all.set(k, v);
    }
  };
  visit(dir);
  return all;
}

export function readGroup(lang, group) {
  try { return JSON.parse(fs.readFileSync(path.join(STORE, lang, `${group}.json`), 'utf8')); } catch { return {}; }
}

/** One translation per line, in the order they are read: small differences stay small in git. */
export function writeGroup(lang, group, entries) {
  const file = path.join(STORE, lang, `${group}.json`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const lines = Object.entries(entries).map(([k, v]) => `${JSON.stringify(k)}:${JSON.stringify(v)}`);
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, `{\n${lines.join(',\n')}\n}\n`);
  // A synchronised folder (OneDrive) may hold the file for an instant.
  for (let t = 1; ; t++) {
    try { fs.renameSync(tmp, file); return; } catch (err) {
      if (t >= 12 || !['EPERM', 'EBUSY', 'EACCES'].includes(err.code)) throw err;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 150 * t);
    }
  }
}
