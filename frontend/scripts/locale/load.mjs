// Opens the content of the site (courses, practice, games, catalogues) outside
// the browser: one Vite server, no build.
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import { root } from './store.mjs';

export { LANGS, STORE, readGroup, readStore, root, writeGroup } from './store.mjs';

export const openSite = () => createServer({
  root, configFile: false, optimizeDeps: { noDiscovery: true }, logLevel: 'error',
  // No file watcher: watching the whole folder (thousands of media files, in OneDrive)
  // held up module loading past Vite's 60 s limit, and the scripts only read once.
  server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom',
});

export const modulesIn = (dir) => fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3));
