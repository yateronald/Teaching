#!/usr/bin/env node
// Reads every page of the sitemap in dist/ the way a search engine receives it
// (the HTML file, no JavaScript) and prints what matters for the search results:
// how much text the pages really have, titles and descriptions, canonical and
// language tags, pictures without a description, links that lead nowhere.
// It reads only: nothing is changed and nothing is sent.
//
// Usage, after a build:
//   node scripts/seo-report.mjs [--dist=<folder>] [--top=<n>] [--strict]
//
//   --dist=<folder>  another build than dist/
//   --top=<n>        how many examples in each list (default 10)
//   --strict         exit code 1 when a page has no title, no canonical address or no
//                    file (without it the exit code is always 0)
//
// The words counted are those of the page itself (<main>), without the menu
// and the footer. Text a visitor opens with a click counts too, as it does for
// Google. The second table counts only what belongs to the page: not the lock
// card, the sign-in reminder and the lists of courses, the same on thousands of
// pages. That is the one to look at to find a page with too little of its own.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.learnfrenchwithnatives.com';

/** Blocks shared by many pages: the lock card, the reminder to sign in, Premium, the lesson's side column, lists of other pages. */
const SHARED = /\b(?:ax-gate|ax-track-rem|ax-gate-widget|ax-pw-card|lx-side|lx-lesson-nav|lx-tcta|cp-related|lv-resource-grid|ax-more-links)\b/;
/** `html` without the elements whose class is one of the shared blocks. */
function ownPart(html) {
  html = html.replace(/<h2\b[^>]*ax-others-title[\s\S]*?<\/ol>/g, ' ');   // the other lessons of the course
  let out = '', from = 0;
  const open = /<([a-z][\w-]*)\b[^>]*?\sclass="([^"]*)"[^>]*>/gi;
  for (let m = open.exec(html); m; m = open.exec(html)) {
    if (!SHARED.test(m[2])) continue;
    const same = new RegExp(`<(/?)${m[1]}\\b[^>]*?(/?)>`, 'gi');
    same.lastIndex = m.index;
    let depth = 0, end = html.length;
    for (let t = same.exec(html); t; t = same.exec(html)) {
      depth += t[1] ? -1 : t[2] ? 0 : 1;
      if (!depth) { end = same.lastIndex; break; }
    }
    out += html.slice(from, m.index);
    from = open.lastIndex = end;
  }
  return out + html.slice(from);
}

// ── Reading one page ─────────────────────────────────────────────────────

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = s => s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi, (all, hex, dec, name) =>
  (hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(Number(dec)) : NAMED[name.toLowerCase()] ?? all));
const attr = (tag, name) => {
  const m = new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`, 'i').exec(tag);
  return m ? decode(m[1] ?? m[2]).trim() : null;
};
const clean = s => decode(s).replace(/\s+/g, ' ').trim();
/** What is in the file but not on the page. */
const withoutHidden = s => s.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ');
/** Tags that can sit inside a word: they do not separate two words. */
const INSIDE_WORD = /<\/?(?:b|i|em|strong|mark|u|sup|sub|small|abbr)\b[^>]*>/gi;

function readPage(html) {
  const cut = html.indexOf('</head>');
  const head = html.slice(0, cut).replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, '');
  const body = withoutHidden(html.slice(cut + 7));

  const metas = head.match(/<meta\b[^>]*>/gi) ?? [];
  const links = head.match(/<link\b[^>]*>/gi) ?? [];
  const meta = name => { const t = metas.find(m => attr(m, 'name') === name); return t ? attr(t, 'content') ?? '' : ''; };
  const rel = name => links.filter(l => attr(l, 'rel') === name);

  // The last <main>: the first one belongs to the waiting screen of index.html.
  const from = body.lastIndexOf('<main');
  const main = from < 0 ? '' : body.slice(from, (body.indexOf('</main>', from) + 1 || body.length + 1) - 1);
  const count = part => {
    const text = decode(part.replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ').replace(INSIDE_WORD, '').replace(/<[^>]+>/g, ' '));
    let n = 0;
    for (const w of text.split(/\s+/)) if (/[\p{L}\p{N}]/u.test(w)) n++;
    return n;
  };

  const targets = new Set();
  for (const a of body.match(/<a\b[^>]*>/gi) ?? []) {
    const href = attr(a, 'href');
    if (href) targets.add(href);
  }
  return {
    words: count(main),
    own: count(ownPart(main)),
    title: clean(/<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(head)?.[1] ?? ''),
    description: clean(meta('description')),
    robots: meta('robots'),
    canonical: rel('canonical').map(l => attr(l, 'href'))[0] ?? '',
    hreflang: rel('alternate').map(l => attr(l, 'hreflang')).filter(Boolean),
    h1: (main.match(/<h1\b/gi) ?? []).length,
    noAlt: (body.match(/<img\b[^>]*>/gi) ?? []).filter(t => !/\salt(=|\s|\/?>)/i.test(t)).length,
    targets,
  };
}

// ── A worker reads its share of the pages ────────────────────────────────

function work() {
  const { dist, site } = workerData;
  parentPort.on('message', pages => {
    const out = [];
    const links = new Map();   // address → [number of pages, one of them]
    for (const page of pages) {
      let html;
      try { html = fs.readFileSync(path.join(dist, page.file), 'utf8'); } catch { out.push({ path: page.path, noFile: true }); continue; }
      const { targets, ...facts } = readPage(html);
      const seen = new Set();
      for (const href of targets) {
        const inside = href.startsWith(`${site}/`) ? href.slice(site.length) : href;
        if (!inside.startsWith('/') || inside.startsWith('//')) continue;   // another site, a mail address, "#part"
        const to = inside.replace(/[?#].*$/, '');
        if (seen.has(to)) continue;
        seen.add(to);
        const known = links.get(to);
        if (known) known[0]++; else links.set(to, [1, page.path]);
      }
      out.push({ path: page.path, ...facts });
    }
    parentPort.postMessage({ out, links: [...links] });
  });
}

// ── What kind of page is it? ─────────────────────────────────────────────

const LANGUAGE = { en: 'English', fr: 'French', hi: 'Hindi', pa: 'Punjabi' };
const langOf = p => /^\/(fr|hi|pa)(?=\/)/.exec(p)?.[1] ?? 'en';

/** The kind comes from the English address, which the sitemap gives for every page. */
function kindOf(en) {
  const s = en.split('/').filter(Boolean);
  if (!s.length) return 'home page';
  if (s[0] !== 'learn') return 'site page (exams, classes, offers…)';
  if (s.length === 1) return 'hub (/learn/)';
  if (s[1] === 'library') return s.length === 2 ? 'library: all collections' : 'library: collection';
  if (s[1] === 'level') return 'level';
  if (s[1] === 'games') return s.length === 2 ? 'games: list' : 'game';
  if (s[1] === 'practice') {
    if (s.length === 2) return 'practice: home';
    if (s.length === 3) return 'practice: list of a skill';
    if (s[3] === 'ear-training' && s.length > 4) return 'practice item: ear training';
    if (s[3] === 'dialogues' && s.length > 4) return 'practice item: dialogue';
    return `practice item: ${s[2]}`;
  }
  if (s.length === 2) return s[1] === 'french-level-test' ? 'level test' : 'category';
  if (s.length === 3) return /^level-[abc][12]$/.test(s[2]) ? 'level' : 'course';
  return 'lesson';
}

/**
 * The addresses drawn by the app without a file of their own (sign in, account…):
 * nginx answers them with index.html. index.html holds the list; reading it
 * there keeps one list only.
 */
function appRoutes() {
  try {
    const m = /isKnownSpa = \/(.+)\/i\.test\(path\)/.exec(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'));
    if (m) return new RegExp(m[1], 'i');
  } catch { /* said below */ }
  console.warn('⚠ The list of the app\'s own addresses was not found in index.html: sign-in and account links appear as links without a page.');
  return /^$/;
}

// ── The report ───────────────────────────────────────────────────────────

const median = list => { const s = [...list].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; };
const length = s => [...s].length;
const cell = (v, w) => String(v).padStart(w);

async function readAll(dist, pages) {
  const size = Math.max(1, Math.min(os.availableParallelism?.() ?? os.cpus().length, 8, pages.length));
  const results = [];
  const links = new Map();
  let next = 0;
  await Promise.all(Array.from({ length: size }, () => new Promise((resolve, reject) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { dist, site: SITE } });
    const give = () => {
      if (next >= pages.length) { worker.terminate(); resolve(); return; }
      worker.postMessage(pages.slice(next, next += 60));
    };
    worker.on('error', reject);
    worker.on('message', msg => {
      results.push(...msg.out);
      for (const [to, [n, from]] of msg.links) {
        const known = links.get(to);
        if (known) known[0] += n; else links.set(to, [n, from]);
      }
      give();
    });
    give();
  })));
  return { results, links };
}

async function main() {
  const started = Date.now();
  let dist = path.join(ROOT, 'dist'), top = 10, strict = false;
  for (const arg of process.argv.slice(2)) {
    if (arg === '--strict') strict = true;
    else if (arg.startsWith('--dist=')) dist = path.resolve(arg.slice('--dist='.length));
    else if (/^--top=\d+$/.test(arg)) top = Number(arg.slice('--top='.length));
    else throw new Error(`unknown option ${arg}`);
  }

  const pages = [];
  for (const [, entry] of fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = decode(/<loc>([^<]*)<\/loc>/.exec(entry)?.[1] ?? '').trim().replace(SITE, '') || '/';
    const en = /hreflang="en"[^>]*href="([^"]*)"/.exec(entry)?.[1].replace(SITE, '') || loc.replace(/^\/(hi|pa)(?=\/)/, '');
    const lang = langOf(loc);
    const kind = langOf(en) === 'fr' ? 'page in French only' : kindOf(en);
    pages.push({ path: loc, lang, kind: lang === 'hi' || lang === 'pa' ? `${LANGUAGE[lang]} (/${lang}/): ${kind}` : kind, file: path.join(...decodeURI(loc).split('/').filter(Boolean), 'index.html') });
  }
  if (!pages.length) throw new Error(`no page in ${path.join(dist, 'sitemap.xml')}`);
  const { results, links } = await readAll(dist, pages);
  const about = new Map(pages.map(p => [p.path, p]));
  const order = new Map(pages.map((p, i) => [p.path, i]));
  const all = results.map(r => ({ ...about.get(r.path), ...r })).sort((a, b) => order.get(a.path) - order.get(b.path));
  const read = all.filter(p => !p.noFile);

  const list = (label, found, show = p => p.path) => {
    console.log(`${found.length ? '✗' : '✓'} ${label}: ${found.length}`);
    found.slice(0, top).forEach(p => console.log(`      ${show(p)}`));
    if (found.length > top) console.log(`      … and ${found.length - top} more`);
  };

  // 1. Number of pages
  console.log(`\nPAGES  ${all.length} in the sitemap of ${dist}`);
  for (const lang of Object.keys(LANGUAGE)) {
    const n = all.filter(p => p.lang === lang).length;
    if (n) console.log(`  ${LANGUAGE[lang].padEnd(9)}${cell(n, 6)}`);
  }
  list('pages without a file in this build', all.filter(p => p.noFile));

  // 2. Words
  const kinds = new Map();
  for (const p of read) kinds.set(p.kind, [...(kinds.get(p.kind) ?? []), p]);
  const wide = Math.max(...[...kinds.keys()].map(length), 12) + 2;
  const row = (what, name, group) => {
    const n = group.map(p => p[what]);
    const under = max => n.filter(x => x < max).length;
    console.log(`  ${name.padEnd(wide)}${[group.length, median(n), n.reduce((a, b) => Math.min(a, b), Infinity), under(100), under(150), under(200)].map(v => cell(v, 8)).join('')}`);
  };
  for (const [what, title] of [['words', 'WORDS of the page, and pages with little text'], ['own', 'OWN WORDS, without the blocks repeated on many pages']]) {
    console.log(`\n${title}`);
    console.log(`  ${'kind of page'.padEnd(wide)}${['pages', 'median', 'fewest', '< 100', '< 150', '< 200'].map(h => cell(h, 8)).join('')}`);
    for (const [kind, group] of kinds) row(what, kind, group);
    row(what, 'ALL PAGES', read);
  }

  // 3. Titles and descriptions
  console.log('\nTITLES AND DESCRIPTIONS');
  const longTitle = max => read.filter(p => length(p.title) > max);
  console.log(`  titles over 60 characters: ${longTitle(60).length} · over 70: ${longTitle(70).length} (Google cuts them in the results)`);
  console.log(`  descriptions over 160 characters: ${read.filter(p => length(p.description) > 160).length}`);
  const longest = [...read].sort((a, b) => length(b.title) - length(a.title)).slice(0, 3);
  longest.forEach(p => console.log(`      longest: ${length(p.title)}  ${p.title}`));
  for (const what of ['title', 'description']) {
    for (const lang of Object.keys(LANGUAGE)) {
      const same = new Map();
      for (const p of read) if (p.lang === lang && p[what]) same.set(p[what], [...(same.get(p[what]) ?? []), p]);
      if (!same.size) continue;
      const twice = [...same].filter(([, g]) => g.length > 1).sort((a, b) => b[1].length - a[1].length);
      console.log(`${twice.length ? '✗' : '✓'} ${LANGUAGE[lang]}: ${twice.length} ${what}${twice.length === 1 ? '' : 's'} used by several pages (${twice.reduce((n, [, g]) => n + g.length, 0)} pages)`);
      twice.slice(0, Math.min(top, 5)).forEach(([text, g]) => console.log(`      ${g.length} × ${text.slice(0, 110)}${text.length > 110 ? '…' : ''}\n          ${g[0].path}`));
    }
  }

  // 4. Tags every page needs
  console.log('\nTAGS');
  const noTitle = read.filter(p => !p.title);
  const noCanonical = read.filter(p => !p.canonical);
  list('pages without a title', noTitle);
  list('pages without a description', read.filter(p => !p.description));
  list('pages without a canonical address', noCanonical);
  list('pages whose canonical address is another page', read.filter(p => p.canonical && p.canonical !== `${SITE}${p.path}`), p => `${p.path} → ${p.canonical}`);
  list('pages without hreflang', read.filter(p => !p.hreflang.length));
  list('pages without <h1>', read.filter(p => !p.h1));
  list('pages with several <h1>', read.filter(p => p.h1 > 1));
  list('pages in the sitemap that ask not to be indexed', read.filter(p => /noindex/i.test(p.robots)));
  const noAlt = read.filter(p => p.noAlt).sort((a, b) => b.noAlt - a.noAlt);
  list('pages with pictures that have no alt attribute', noAlt, p => `${p.noAlt} on ${p.path}`);

  // 5. Links
  const app = appRoutes();
  const dead = [], slash = [];
  let viaApp = 0;
  for (const [to, [n, from]] of links) {
    let plain;
    try { plain = decodeURI(to); } catch { plain = to; }
    const target = path.join(dist, ...plain.split('/').filter(Boolean));
    const stat = fs.statSync(target, { throwIfNoEntry: false });
    if (stat?.isFile() || (stat?.isDirectory() && fs.existsSync(path.join(target, 'index.html')))) {
      if (stat.isDirectory() && !to.endsWith('/')) slash.push({ to, n, from });
      continue;
    }
    if (app.test(plain.replace(/^\/(hi|pa)(?=\/|$)/, '') || '/')) { viaApp++; continue; }
    dead.push({ to, n, from });
  }
  const often = (a, b) => b.n - a.n;
  console.log(`\nLINKS  ${links.size} different addresses inside the site (${viaApp} are drawn by the app without a file: sign in, account…)`);
  list('addresses with no page behind them', dead.sort(often), l => `${l.to}  linked from ${l.n} page${l.n === 1 ? '' : 's'}, for example ${l.from}`);
  list('addresses without the final "/" (one redirect more)', slash.sort(often), l => `${l.to}  linked from ${l.n} page${l.n === 1 ? '' : 's'}, for example ${l.from}`);

  console.log(`\nRead ${read.length} pages in ${((Date.now() - started) / 1000).toFixed(1)}s`);
  const failed = noTitle.length + noCanonical.length + all.filter(p => p.noFile).length;
  if (strict && failed) {
    console.error('✗ --strict: a page has no title, no canonical address or no file.');
    process.exitCode = 1;
  }
}

if (isMainThread) {
  main().catch(err => {
    console.error(`✗ ${err && err.message ? err.message : err}`);
    // Information only: a report that cannot be made stops nothing, unless asked to.
    if (process.argv.includes('--strict')) process.exitCode = 1;
  });
} else work();
