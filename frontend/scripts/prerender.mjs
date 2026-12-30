// Pre-renders the public pages after `vite build`:
//   dist/index.html              → English home   (https://www.learnfrenchwithnatives.com/)
//   dist/fr/index.html           → French home    (https://www.learnfrenchwithnatives.com/fr/)
//   dist/<topic>/index.html      → one page per exam or course, in both languages
//                                  (the list is PUBLIC_PAGES in src/components/Landing/sitePages.ts)
//   dist/404.html                → "page not found", sent by nginx with a 404 status
//                                  for unknown addresses (deploy/serve-real-404.sh)
//   dist/learn/…, dist/fr/apprendre/… → the indexable learn SEO pages: hub, paths,
//                                  courses, lessons, level test, practice (src/learn/ssr.ts)
//   dist/hi/…, dist/pa/…         → the main English pages in Hindi and in Punjabi (src/locale/addresses.ts)
//   dist/sitemap.xml             → every page with its other languages and the day it last changed (sitemap.mjs)
//
// Search engines, social networks and AI crawlers then receive the full page,
// its title, meta tags, hreflang and JSON-LD without running JavaScript.
// Each page is rendered through the app's own routes (SiteRoutes), so the
// browser hydrates it instead of drawing it again, and it carries its critical
// CSS inline (beasties) so no stylesheet request holds back the first paint.
// The learning space is a separate download with stylesheets of its own: its
// pages link them too, and carry the critical CSS of their kind (a course, a
// lesson, a library…), so that nothing moves when the rest arrives.
// A failure here never breaks a deployment: the SPA still works, only the
// pre-rendered HTML is skipped (and a warning is printed).
//
// For tests: PRERENDER_ONLY="/learn/games/,=/learn/" renders only the pages under
// these addresses (= for this page alone) and writes no sitemap; PRERENDER_DIST
// works on another build folder than dist/.
import { build } from 'vite';
import { existsSync, readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Worker } from 'node:worker_threads';
import iconUtils from '@ant-design/icons/lib/utils.js';
import { pageBeasties, processModels } from './prerender-css-worker.mjs';
import { sitemap } from './sitemap.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = process.env.PRERENDER_DIST ? path.resolve(process.env.PRERENDER_DIST) : path.join(root, 'dist');
/** PRERENDER_ONLY, with or without the first slash (a Windows shell may rewrite "/learn/"). */
const only = (process.env.PRERENDER_ONLY || '').split(',').map(x => x.trim()).filter(Boolean)
  .map(x => ({ alone: x.startsWith('='), path: `/${x.replace(/^=?\/*/, '')}` }));
const isWanted = urlPath => !only.length || only.some(o => (o.alone ? urlPath === o.path : urlPath.startsWith(o.path)));
const cache = path.join(root, 'node_modules', '.cache', only.length ? `prerender-test-${process.pid}` : 'prerender');
const SITE = 'https://www.learnfrenchwithnatives.com';
const BUNDLE_ONLY = '--bundle-only';

/** '/' → index.html, '/fr/preparation-tcf-canada/' → fr/preparation-tcf-canada/index.html */
const fileFor = urlPath => path.join(...urlPath.split('/').filter(Boolean), 'index.html');

/** React 19 emits hoisted head tags (title, meta, link) first; split them from the page body. */
function splitHead(html) {
  const tags = [];
  let rest = html;
  const HEAD_TAG = /^(<(?:link|meta)\b[^>]*\/?>|<title\b[^>]*>[\s\S]*?<\/title>)/;
  for (let m = rest.match(HEAD_TAG); m; m = rest.match(HEAD_TAG)) {
    // Marked so the client can drop them before React re-inserts its own copies.
    tags.push(m[1].replace(/^<(\w+)/, '<$1 data-prerender=""').replace(' hrefLang=', ' hreflang='));
    rest = rest.slice(m[1].length);
  }
  return { head: tags.join('\n    '), body: rest };
}

/**
 * The Hindi and Punjabi pages (/hi/…, /pa/…, src/locale/addresses.ts): the dictionaries
 * the browser downloads for them, and what their letters need in the head.
 */
const dictionaries = new Map();
const dictionary = (language, name) => {
  const key = `${language}/${name}`;
  if (!dictionaries.has(key)) {
    const file = path.join(dist, 'i18n', language, `${name}.json`);
    dictionaries.set(key, existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null);
  }
  return dictionaries.get(key);
};
/** Their stylesheet (src/locale/hi.css) comes by script: in the page itself, last, or the text would move when it arrives. */
async function lettersOf(language) {
  const sheets = (await fs.readdir(path.join(dist, 'assets'))).filter(f => new RegExp(`^${language}-[\\w-]+\\.css$`).test(f));
  if (sheets.length !== 1) throw new Error(`${sheets.length} ${language}-*.css in dist/assets (one expected)`);
  // The font itself is not asked in advance: most devices already have these letters.
  return `<style>${(await fs.readFile(path.join(dist, 'assets', sheets[0]), 'utf8')).trim()}</style>`;
}

const staging = path.join(dist, '.prerender-staging');
const secondsSince = t => ((Date.now() - t) / 1000).toFixed(1);

async function runLimited(items, concurrency, fn) {
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const item = items[idx++];
      await fn(item);
    }
  }
  const n = Math.min(concurrency, Math.max(1, items.length));
  await Promise.all(Array.from({ length: n }, () => worker()));
}

const MAIN_SCRIPT = /<script\b[^>]*\btype="module"[^>]*\bsrc="\/(assets\/[^"]+\.js)"/;
const STYLESHEET = /<link\b(?=[^>]*\brel=["']stylesheet["'])(?=[^>]*\bhref=["'](\/assets\/[^"']+\.css)["'])[^>]*>/gi;

/**
 * What a learning page needs besides the main bundle: the learning space is
 * downloaded on demand (src/learn/entry.tsx), so dist/index.html names neither
 * its stylesheets nor its scripts. They are read, in the order the browser
 * applies them, from the list Vite wrote in the main script for that download.
 */
async function learnAssets(template) {
  const none = { css: [], js: [] };
  const sheets = (await fs.readdir(path.join(dist, 'assets'))).filter(f => /^LearnApp-[\w-]+\.css$/.test(f));
  if (sheets.length !== 1) {
    console.warn(`  ⚠ learn: ${sheets.length} LearnApp stylesheets in dist/assets (one expected): the learning pages will move while they load`);
    return none;
  }
  const own = `assets/${sheets[0]}`;
  const main = MAIN_SCRIPT.exec(template)?.[1];
  const code = main ? await fs.readFile(path.join(dist, main), 'utf8') : '';
  const files = /__vite__mapDeps=[^[\]]*?(\["[^\]]*\])/.exec(code);
  const wanted = /import\("\.\/LearnApp-[\w-]+\.js"\)[^;]{0,200}?__vite__mapDeps\(\[([\d,]+)\]\)/.exec(code);
  const names = files && wanted ? JSON.parse(files[1]) : [];
  const list = names.length ? wanted[1].split(',').map(n => names[+n]) : [];
  if (!list.includes(own)) {
    console.warn('  ⚠ learn: the files of the learning space were not found in the main script: only its stylesheet is linked');
    return { css: [own], js: [] };
  }
  return { css: list.filter(f => f.endsWith('.css')), js: list.filter(f => f.endsWith('.js')) };
}

/**
 * dist/index.html before its pre-render. A full run replaces it by the home page:
 * a copy is kept in the cache for the test runs on the same build.
 */
const keptTemplate = path.join(root, 'node_modules', '.cache', 'prerender-template.html');
async function readTemplate() {
  const html = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
  if (html.includes('<!--app-html-->')) {
    if (!only.length && !process.env.PRERENDER_DIST) await fs.mkdir(path.dirname(keptTemplate), { recursive: true }).then(() => fs.writeFile(keptTemplate, html)).catch(() => {});
    return html;
  }
  const kept = only.length ? await fs.readFile(keptTemplate, 'utf8').catch(() => '') : '';
  const main = page => MAIN_SCRIPT.exec(page)?.[1];
  if (!kept || main(kept) !== main(html)) throw new Error('dist/index.html has no <!--app-html--> placeholder');
  return kept;
}

/** Few pages, with a stylesheet of their own: each one has its own critical CSS. */
const BOOKS = 'books';

/** The kind of a learning page, from its English address: the pages of a kind share their critical CSS. */
function kindOf(page) {
  const [first, second, third] = page.alternates.en.split('/').filter(Boolean).slice(1);
  if (!first) return 'hub';
  if (first === 'library') return second ? 'collection' : 'library';
  if (first === 'games') return second ? 'game' : 'games';
  if (first === 'french-level-test') return 'level test';
  if (first === 'books') return BOOKS;
  if (first === 'path-assessment' || first === 'module-assessment') return 'assessment';
  if (first === 'practice') {
    if (!second) return 'practice';
    const drills = second === 'grammar' || second === 'vocabulary';
    if (!third) return drills ? 'drill library' : `${second} library`;
    if (third === 'exams') return 'exam series';
    if (second === 'listening') return third === 'dialogues' ? 'dialogue' : third === 'ear-training' ? 'ear training' : 'listening';
    return drills ? 'drill' : second;
  }
  if (first === 'level' || /^level-[abc][12]$/.test(second ?? '')) return 'level';
  if (!second) return page.sitemap ? 'category' : 'own space';
  return third ? 'lesson' : 'course';
}

/**
 * What the stylesheets can tell apart in a page: its tags and, element by
 * element, the classes they know. A page whose marks are all found in the
 * pages the critical CSS was computed from is fully covered by it.
 */
function marksReader(css) {
  const known = new Set(Array.from(css.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g), m => m[1]));
  const seen = new Map();   // class attribute → its known classes
  return body => {
    const marks = new Set(Array.from(body.matchAll(/<([a-z][a-z0-9]*)/g), m => m[1]));
    for (const [, list] of body.matchAll(/\sclass="([^"]*)"/g)) {
      let mark = seen.get(list);
      if (mark === undefined) seen.set(list, mark = list.split(/\s+/).filter(x => known.has(x)).map(x => `.${x}`).join(''));
      if (mark) marks.add(mark);
    }
    return marks;
  };
}

/** Pages read to choose the models of a kind; the others are checked one by one when they are written. */
const SAMPLE = 48;

/** Learning pages of one kind: the pages that model it (every variant found), and its template once the CSS is known. */
class LearnKind {
  constructor(name) { this.name = name; this.pages = []; this.models = []; this.covered = new Set(); this.template = null; this.size = 0; }

  covers(marks) { return [...marks].every(m => this.covered.has(m)); }

  /** Keeps a page as a model when it shows something the others do not. */
  consider(body, marks) {
    if (this.covers(marks)) return;
    marks.forEach(m => this.covered.add(m));
    this.models.push(body);
  }
}

/**
 * The document the critical CSS of a kind is computed from: only the
 * stylesheets in its head, all the models in its body.
 */
const modelsHtml = (template, links, models) => template
  .slice(template.search(/<body\b/))
  .replace(/^/, () => `<!doctype html><html lang="en"><head>${links.join('')}</head>`)
  .replace('<!--app-html-->', () => models.join('\n'));

/** The style the icons write themselves once the scripts run. */
const ICON_STYLE = iconUtils.iconStyles.replace(/\{\{iconPrefix\}\}/g, 'anticon').replace(/\s+/g, ' ').trim();

/**
 * What must be there before the stylesheets, and is in none of them or is left
 * out by beasties: the style the icons write themselves once the scripts run,
 * the stand-ins of the fonts (learn.css), and the room of the scrollbar while
 * the page is still arriving, shorter than the screen (its footer comes last).
 */
const earlyStyle = css => `<style>${[
  ICON_STYLE,
  ...(css.match(/@font-face\s*\{[^{}]*Fallback[^{}]*\}/g) ?? []),
  ':root:has(.lp-header):not(:has(.lp-footer)){scrollbar-gutter:stable}',
].join('')}</style>`;

/**
 * Its head once processed: before each stylesheet, now loaded without
 * blocking, the part of it these pages use. In this order the cascade is the
 * final one from the first paint, whichever file arrives first.
 */
function criticalHead(processed, links) {
  const head = /<head\b[^>]*>([\s\S]*?)<\/head>/i.exec(processed)?.[1] ?? '';
  const complete = head.includes('<style>') && links.every(tag => {
    const href = /\bhref=["']([^"']+)["']/i.exec(tag)[1];
    return head.split(`href="${href}"`).length === 3;   // the link, and its <noscript> twin
  }) && head.split('media="print"').length === links.length + 1;
  return complete ? head.trim() : null;
}

/**
 * Inlining each page's critical CSS is ~90 % of the pre-render time and every
 * page is independent: worker threads share it (same options, same output as
 * one thread). PRERENDER_WORKERS sets their number; 0 = in this thread.
 */
function cssPool(options, jobCount) {
  const wanted = process.env.PRERENDER_WORKERS;
  const cores = typeof os.availableParallelism === 'function' ? os.availableParallelism() : os.cpus().length;
  const maxDefault = jobCount <= 40 ? Math.min(cores, 4, Math.max(1, Math.ceil(jobCount / 8))) : Math.min(cores, 8);
  const n = wanted !== undefined && wanted !== '' ? Math.max(0, Number(wanted) || 0) : maxDefault;

  if (n === 0) {
    const beasties = pageBeasties(options);
    return {
      size: 0,
      async process(html, target) {
        if (!target) return processModels(options, html);
        const t = performance.now();
        const out = await beasties.process(html);
        await fs.mkdir(path.dirname(target), { recursive: true });
        await fs.writeFile(target, out);
        return performance.now() - t;
      },
      close: async () => {},
    };
  }

  const workers = Array.from({ length: n }, () =>
    new Worker(new URL('./prerender-css-worker.mjs', import.meta.url), { workerData: { options } }));
  const idle = [...workers];
  const waiting = [];          // callers waiting for a free worker
  const pending = new Map();   // message id → { resolve, reject }
  let seq = 0;
  let broken = null;
  let closing = false;
  const fail = err => {
    if (broken) return;
    broken = err;
    for (const p of pending.values()) p.reject(err);
    pending.clear();
    for (const r of waiting.splice(0)) r(null);   // nobody waits forever on a dead pool
  };
  for (const w of workers) {
    w.on('message', ({ id, ok, ms, out, error }) => {
      const p = pending.get(id);
      pending.delete(id);
      const next = waiting.shift();
      if (next) next(w); else idle.push(w);
      if (!p) return;
      if (ok) p.resolve(out ?? ms); else p.reject(new Error(error));
    });
    w.on('error', fail);
    w.on('exit', code => { if (!closing && code !== 0) fail(new Error(`a pre-render worker stopped (code ${code})`)); });
  }
  const acquire = () => (idle.length ? Promise.resolve(idle.pop()) : new Promise(r => waiting.push(r)));
  return {
    size: n,
    /** Resolves once a worker has taken the page; `done` settles when it is written (without a target: with the page). */
    async submit(html, target) {
      if (broken) throw broken;
      const w = await acquire();
      if (broken || !w) throw broken ?? new Error('pre-render workers unavailable');
      const id = ++seq;
      const done = new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
      w.postMessage({ id, html, target });
      return { done };
    },
    close: () => { closing = true; return Promise.all(workers.map(w => w.terminate())); },
  };
}

/**
 * Large tools of the signed-in screens (video, live classes, PDF, charts, calendar): no public
 * page draws them. Left out of the bundle, they do not take their share of the memory.
 */
const NOT_DRAWN = ['hls.js', 'livekit-client', '@livekit/components-react', 'pdfjs-dist', 'recharts', '@mui/x-charts', '@fullcalendar/core', '@fullcalendar/react', '@fullcalendar/daygrid', '@fullcalendar/timegrid', '@fullcalendar/interaction'];

/** The code that draws the pages, bundled in `outDir`. */
const bundle = outDir => build({
  root,
  logLevel: 'error',
  configFile: path.join(root, 'vite.config.ts'),
  build: { ssr: 'src/entry-prerender.tsx', outDir, emptyOutDir: true, copyPublicDir: false },
  ssr: { noExternal: true, external: NOT_DRAWN },
});

/**
 * Bundled by a process of its own: the memory it takes is given back before the pages are
 * drawn. A process stopped by the system (no memory left) stops the deployment: without this
 * step, the website would go online without its 9,000 pages for search engines.
 */
async function bundleApart() {
  const [code, signal] = await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [...process.execArgv, fileURLToPath(import.meta.url), BUNDLE_ONLY, cache], { stdio: 'inherit' });
    child.on('error', reject);
    child.on('exit', (...how) => resolve(how));
  });
  if (code === 0) return;
  if (signal || code !== 1) {
    console.error(`✗ Pre-rendering: the bundle was stopped (${signal ?? `code ${code}`}), probably for lack of memory.`);
    process.exit(1);
  }
  throw new Error('the server bundle could not be built (its message is above)');
}

async function main() {
  // React draws with its fast version (the build used to say it, when it ran in this process).
  process.env.NODE_ENV ??= 'production';
  const started = Date.now();
  const template = await readTemplate();

  console.log('▸ Pre-rendering: building the server bundle…');
  await bundleApart();
  const { render, renderIn, renderNotFound, PUBLIC_PAGES, prepare, LEARN_PAGES, LOCALIZED_PAGES, PREFIXED, publicAddress, sourcesOf } = await import(pathToFileURL(path.join(cache, 'entry-prerender.js')).href);
  for (const w of prepare()) console.warn(`  ⚠ learn: ${w}`);
  // Pre-render learning pages and assessment URLs. Other account routes use SPA fallback.
  const inEnglishAndFrench = [...PUBLIC_PAGES, ...LEARN_PAGES().filter(p => p.prerender)];

  // The same page in Hindi and in Punjabi, where it has an address of its own.
  const byPath = new Map(inEnglishAndFrench.map(p => [p.path, p]));
  const languages = PREFIXED.filter(language => {
    if (dictionary(language, 'interface')) return true;
    console.warn(`  ⚠ ${language}: no dictionary in dist/i18n: its pages are not made`);
    return false;
  });
  const letters = Object.fromEntries(await Promise.all(languages.map(async language => [language, await lettersOf(language)])));
  const localized = [];
  for (const address of LOCALIZED_PAGES) {
    const page = byPath.get(address);
    if (!page || page.lang !== 'en') { console.warn(`  ⚠ ${address} (src/locale/addresses.ts) is not an English page of the site`); continue; }
    // Each version names all the others: the English and French pages too.
    const alternates = { ...page.alternates, ...Object.fromEntries(languages.map(language => [language, publicAddress(address, language)])) };
    for (const lang of ['en', 'fr']) if (byPath.has(alternates[lang])) byPath.get(alternates[lang]).languages = alternates;
    for (const language of languages) localized.push({ ...page, path: alternates[language], language, english: page, languages: alternates });
  }
  const draw = page => (page.language ? renderIn(page.language, page.english, dictionary) : render(page));

  const pages = [...inEnglishAndFrench, ...localized];
  const isLearning = page => /^\/(learn|fr\/apprendre)\//.test(page.alternates.en);
  const allLearn = pages.filter(isLearning);
  const learn = allLearn.filter(p => isWanted(p.path));
  console.log(`  server bundle ready in ${secondsSince(started)}s`);

  // data-page tells index.html which address a file was made for: served for
  // any other address (the signed-in app), its content is hidden. The 404 page
  // is made for every address that is not a page, hence '*'.
  const toHtml = (baseTemplate, { head, body }, page, name, beastiesAttr = '') => {
    if (!/<h1\b/.test(body)) throw new Error(`${name} rendered without its <h1>`);
    return (page.language ? baseTemplate.replace('</head>', () => `  ${letters[page.language]}\n  </head>`) : baseTemplate)
      .replace(/<html lang="[^"]*">/, `<html lang="${page.language ?? page.lang}" data-page="${page.path}"${beastiesAttr}>`)
      .replace(/<title>[^<]*<\/title>\s*/, '')
      .replace('<!--app-head-->', () => head)
      .replace('<!--app-html-->', () => body);
  };

  const beastiesOptions = {
    path: dist,
    publicPath: '/',
    preload: 'media',        // <link media="print" onload="this.media='all'"> + <noscript> fallback
    pruneSource: false,
    reduceInlineStyles: false, // keep the @font-face block of index.html as written
    fonts: false,              // fonts are preloaded by index.html already
    mergeStylesheets: false,   // each stylesheet's critical part stays just before its own link
    logLevel: 'warn',
  };

  // The learning pages: the same page with the stylesheets of the learning space,
  // and its scripts asked for at once instead of after the main bundle has run
  // (behind the pictures: the page reads without them).
  const sheet = [...template.matchAll(STYLESHEET)];
  const assets = sheet.length === 1 ? await learnAssets(template) : { css: [], js: [] };
  const links = sheet.length === 1 ? [sheet[0][0], ...assets.css.map(file => sheet[0][0].replace(sheet[0][1], `/${file}`))] : [];
  const scripts = assets.js.map(file => `<link rel="modulepreload" fetchpriority="low" crossorigin href="/${file}">`).join('\n    ');
  const templateWith = more => (links.length
    ? template.replace(sheet[0][0], () => [scripts, ...links, ...more].filter(Boolean).join('\n    '))
    : template);
  const learnTemplate = templateWith([]);
  // The books are a download of their own inside the learning space.
  const booksTemplate = learn.some(page => kindOf(page) === BOOKS)
    ? templateWith((await fs.readdir(path.join(dist, 'assets'))).filter(f => /^BooksPage-[\w-]+\.css$/.test(f)).map(f => sheet[0][0].replace(sheet[0][1], `/assets/${f}`)))
    : learnTemplate;

  const fullBeasties = process.env.PRERENDER_FULL_BEASTIES === '1' || !links.length;
  const kinds = new Map();
  let marksOf = () => new Set();
  let early = '';
  if (!fullBeasties) {
    const css = await Promise.all(links.map(tag => fs.readFile(path.join(dist, /\bhref=["']\/([^"']+)["']/i.exec(tag)[1]), 'utf8')));
    marksOf = marksReader(css.join('\n'));
    early = earlyStyle(css.join('\n'));
    // Every page of a kind counts, also when only some are rendered: a test gives the pages of a real build.
    for (const page of allLearn) {
      const name = kindOf(page);
      if (name === BOOKS) continue;
      if (!kinds.has(name)) kinds.set(name, new LearnKind(name));
      kinds.get(name).pages.push(page);
    }
    if (only.length) for (const [name, kind] of kinds) if (!kind.pages.some(p => isWanted(p.path))) kinds.delete(name);
  }

  const siteTemplate = sheet.length === 1 ? template.replace(sheet[0][0], () => `<style>${ICON_STYLE}</style>\n    ${sheet[0][0]}`) : template;
  const publicJobs = pages.filter(page => !isLearning(page) && isWanted(page.path)).map(page => ({
    path: page.path,
    file: fileFor(page.path),
    make: () => toHtml(siteTemplate, splitHead(draw(page)), page, page.path),
  }));
  if (!only.length) publicJobs.push({
    path: '404',
    file: '404.html',
    make: () => toHtml(siteTemplate, splitHead(renderNotFound()), { lang: 'en', path: '*' }, '404.html'),
  });
  const learnJobs = learn.map(page => ({ path: page.path, file: fileFor(page.path), page }));
  /** A learning page whose kind has no template: its own critical CSS, computed like a public page's. */
  const alone = job => ({ ...job, make: () => toHtml(kindOf(job.page) === BOOKS ? booksTemplate : learnTemplate, splitHead(draw(job.page)), job.page, job.path) });

  const allJobs = [...publicJobs, ...learnJobs];
  const total = allJobs.length;

  await fs.rm(staging, { recursive: true, force: true });
  const renderStart = Date.now();
  let lastReport = renderStart;
  let msRender = 0, msCss = 0, finished = 0, failure = null;
  const report = () => {
    if (finished !== total && finished % 500 !== 0 && Date.now() - lastReport <= 15000) return;
    lastReport = Date.now();
    const elapsed = (Date.now() - renderStart) / 1000;
    const left = finished ? Math.round((elapsed / finished) * (total - finished)) : 0;
    console.log(`  ${finished}/${total} pages · ${elapsed.toFixed(0)}s${finished < total ? ` · about ${left}s left` : ''}`);
  };

  const pool = cssPool(beastiesOptions, fullBeasties ? total : publicJobs.length + kinds.size);
  console.log(
    `▸ Pre-rendering ${total} pages (${publicJobs.length} public, ${learnJobs.length} learning pages of ${kinds.size} kinds, ` +
    `critical CSS via ${pool.size || 1} thread${pool.size > 1 ? 's' : ''})…`,
  );

  /** Whole pages: critical CSS computed for each of them. */
  const writeAlone = async jobs => {
    const inFlight = [];
    for (const job of jobs) {
      if (failure) throw failure;
      const t = performance.now();
      const raw = job.make();
      msRender += performance.now() - t;
      const target = path.join(staging, job.file);
      if (pool.size === 0) {
        msCss += await pool.process(raw, target);
        finished++; report();
        continue;
      }
      const { done } = await pool.submit(raw, target);
      inFlight.push(done.then(ms => { msCss += ms; finished++; report(); }, err => { failure ??= err; }));
    }
    await Promise.all(inFlight);
    if (failure) throw failure;
  };

  /** The template of each kind: the critical CSS of its models. */
  const makeTemplates = list => Promise.all(list.map(async kind => {
    const html = modelsHtml(template, links, kind.models);
    const processed = pool.size === 0 ? await pool.process(html) : await (await pool.submit(html)).done;
    const head = criticalHead(processed, links);
    kind.template = head && template.replace(sheet[0][0], () => [scripts, early, head].filter(Boolean).join('\n    '));
    kind.size = head ? Array.from(head.matchAll(/<style>([\s\S]*?)<\/style>/g), m => m[1].length).reduce((x, y) => x + y, 0) : 0;
    if (!head) console.warn(`  ⚠ learn: no critical CSS for the pages « ${kind.name} »: each is processed on its own`);
  }));

  /** Learning pages, with the template of their kind. Returns those showing something its models do not. */
  const writeLearn = async jobs => {
    const others = [];
    await runLimited(jobs, 64, async (job) => {
      const kind = kinds.get(kindOf(job.page));
      const t = performance.now();
      const parts = splitHead(draw(job.page));
      const marks = marksOf(parts.body);
      if (!kind.covers(marks)) { others.push(job); return; }
      const html = toHtml(kind.template, parts, job.page, job.path, ' data-beasties-container');
      msRender += performance.now() - t;
      const target = path.join(staging, job.file);
      await fs.mkdir(path.dirname(target), { recursive: true });
      await fs.writeFile(target, html);
      finished++; report();
    });
    return others;
  };

  try {
    const list = [...kinds.values()];
    const t = performance.now();
    const consider = (kind, page) => {
      const { body } = splitHead(draw(page));
      kind.consider(body, marksOf(body));
    };
    for (const kind of list) {
      const step = Math.max(1, kind.pages.length / SAMPLE);
      for (let i = 0; i < kind.pages.length; i += step) consider(kind, kind.pages[Math.floor(i)]);
    }
    msRender += performance.now() - t;
    const templates = makeTemplates(list);
    templates.catch(() => {});   // reported by the await below
    await writeAlone(fullBeasties ? [...publicJobs, ...learnJobs.map(alone)] : publicJobs);
    await templates;
    if (!fullBeasties) {
      const own = learnJobs.filter(job => !kinds.get(kindOf(job.page))?.template);
      let left = learnJobs.filter(job => kinds.get(kindOf(job.page))?.template);
      left = await writeLearn(left);
      // The few pages with something of their own became models too: their kind is computed again for them.
      if (left.length) {
        const again = [...new Set(left.map(job => kinds.get(kindOf(job.page))))];
        for (const job of left) consider(kinds.get(kindOf(job.page)), job.page);
        console.log(`  ${left.length} pages with something of their own (${again.map(k => k.name).join(', ')})`);
        await makeTemplates(again);
        own.push(...left.filter(job => !kinds.get(kindOf(job.page)).template));
        own.push(...await writeLearn(left.filter(job => kinds.get(kindOf(job.page)).template)));
      }
      await writeAlone(own.map(alone));
    }
  } finally {
    await pool.close();
  }

  // All pages rendered: move them into place.
  await runLimited(allJobs, 32, async (job) => {
    const target = path.join(dist, job.file);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.rename(path.join(staging, job.file), target);
  });

  await fs.rm(staging, { recursive: true, force: true });
  if (!only.length) {
    const listed = pages.filter(p => p.sitemap !== false);
    const map = await sitemap(listed.map(p => ({
      path: p.path,
      alternates: p.languages ?? p.alternates,
      sources: sourcesOf(p.english ?? p),
      localized: Boolean(p.language),
    })), { site: SITE, root });
    await fs.writeFile(path.join(dist, 'sitemap.xml'), map.text);
    console.log(`  sitemap.xml: ${listed.length} addresses, ${map.dated} with the day they last changed`);
    if (map.reason) console.warn(`  ⚠ sitemap: no dates (${map.reason})`);
    if (map.missing.length) console.warn(`  ⚠ sitemap: files unknown to git: ${map.missing.slice(0, 5).join(', ')}`);
  }
  await fs.rm(cache, { recursive: true, force: true });
  const listed = publicJobs.map(o => o.path).join(', ');
  const s = ms => (ms / 1000).toFixed(0);
  if (kinds.size) console.log(`  critical CSS: ${[...kinds.values()].map(k => `${k.name} ${(k.size / 1000).toFixed(0)} KB (${k.models.length} models)`).join(' · ')}`);
  console.log(`  rendering ${s(msRender)}s · inlining CSS + writing ${s(msCss)}s`);
  console.log(`✓ Pre-rendered ${total} pages (${listed}${listed ? ', and ' : ''}${learn.length} learn pages)${only.length ? '' : ' and sitemap.xml'} in ${secondsSince(started)}s`);
}

if (process.argv[2] === BUNDLE_ONLY) {
  await bundle(process.argv[3]).catch(err => { console.error(err); process.exit(1); });
} else await main().catch(async err => {
  // A half-finished run leaves nothing behind: the pages already in dist stay as they were.
  await fs.rm(staging, { recursive: true, force: true }).catch(() => {});
  console.warn(`⚠ Pre-rendering skipped: ${err && err.message ? err.message : err}`);
  console.warn('  The site still works; search engines will receive the client-rendered page.');
});
