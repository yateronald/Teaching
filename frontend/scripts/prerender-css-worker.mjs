// Worker for scripts/prerender.mjs: inlines each page's critical CSS
// (beasties) and writes the page. This is ~90 % of the pre-render time and
// every page is independent, so several workers share it.
import { createRequire } from 'node:module';
import { parentPort, workerData } from 'node:worker_threads';
import Beasties from 'beasties';
import fs from 'node:fs/promises';
import path from 'node:path';

// The CSS parser beasties itself uses.
const postcss = createRequire(import.meta.resolve('beasties'))('postcss');

// beasties reads « :where(.lp) :is(h1, h2) » as nothing and drops the rule: written out for it.
const WHERE_IS = /(:where\([^()]*\)\s+):is\(([^()]*)\)/;
const writtenOut = selector => {
  const m = new RegExp(`^${WHERE_IS.source}$`).exec(selector.trim());
  return m ? m[2].split(',').map(x => m[1] + x.trim()) : [selector];
};

/** beasties for whole pages: it reads the stylesheets with these rules written out. */
export function pageBeasties(options) {
  const beasties = new Beasties(options);
  const read = beasties.readFile.bind(beasties);
  const rule = new RegExp(`(?<=[{}]\\s*)${WHERE_IS.source}(?=\\s*\\{)`, 'g');
  beasties.readFile = async file => (await read(file)).replace(rule, selector => writtenOut(selector).join(','));
  return beasties;
}

/**
 * A stylesheet without what these pages cannot need before the whole file is
 * there: classes they do not have, printing, and the look of a thing pointed
 * at or focused. Smaller, and ten times faster to go through.
 */
function lighten(css, names) {
  const sheet = postcss.parse(css);
  sheet.walkAtRules('media', at => { if (at.params.trim() === 'print') at.remove(); });
  sheet.walkRules(rule => {
    if (rule.parent.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
    const written = rule.selectors.flatMap(writtenOut);
    const kept = written.filter(selector => {
      const plain = selector.replace(/:(?:not|is|where|has)\((?:[^()]|\([^()]*\))*\)/g, '');
      if (/:(?:hover|active|focus|focus-visible|focus-within)(?![\w-])/.test(plain)) return false;
      return Array.from(plain.matchAll(/[.#](-?[_a-zA-Z][\w-]*)/g), m => m[1]).every(name => names.has(name));
    });
    if (!kept.length) rule.remove();
    else if (kept.join() !== rule.selectors.join()) rule.selectors = kept;
  });
  return sheet.toString();
}

/** The models of a kind of learning page, in one document: comes back with the critical part of each stylesheet. */
export function processModels(options, html) {
  const names = new Set();
  for (const [, list] of html.matchAll(/\s(?:class|id)="([^"]*)"/g)) for (const name of list.split(/\s+/)) names.add(name);
  const beasties = new Beasties(options);
  const read = beasties.readFile.bind(beasties);
  beasties.readFile = async file => lighten(await read(file), names);
  return beasties.process(html);
}

if (parentPort) {
  const beasties = pageBeasties(workerData.options);

  parentPort.on('message', async ({ id, html, target }) => {
    const t = performance.now();
    try {
      // Without a file to write: the models of a kind, sent back.
      if (!target) {
        parentPort.postMessage({ id, ok: true, out: await processModels(workerData.options, html) });
        return;
      }
      const out = await beasties.process(html);
      await fs.mkdir(path.dirname(target), { recursive: true });
      await fs.writeFile(target, out);
      parentPort.postMessage({ id, ok: true, ms: performance.now() - t });
    } catch (err) {
      parentPort.postMessage({ id, ok: false, error: err && err.message ? err.message : String(err) });
    }
  });
}
