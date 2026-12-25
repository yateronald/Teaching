#!/usr/bin/env node
// Tells Bing and the other IndexNow search engines (Yandex, Seznam, Naver…)
// which pages are new or changed, right after a deployment. ChatGPT search also
// uses Bing's index. Google does not take part: it reads the sitemap.
//
// It compares the sitemap that is online with the one of the last successful
// sending (kept in a small file outside git) and sends only the addresses that
// are new or whose <lastmod> is different. Without --send nothing leaves the
// computer: it prints what would be sent.
//
// Usage, on the server, once the new website is online:
//   node scripts/indexnow.mjs --state=/home/deploy/apps/.indexnow-state.json --dist=/home/deploy/apps/lfwn-dist
//   node scripts/indexnow.mjs --state=… --dist=… --send
//
//   --state=<file>  what was sent last time (or the variable INDEXNOW_STATE); outside this project
//   --dist=<folder> the website that is online (default: dist/, the last build)
//   --send          really send
//   --list          print every address, not only the first ones
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = path.resolve(ROOT, '..');
const HOST = 'www.learnfrenchwithnatives.com';
const SITE = `https://${HOST}`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const BATCH = 10_000;   // the most one request may carry

/**
 * Never sent, even if one appeared in the sitemap by mistake: the signed-in
 * spaces, the sign-in and account pages, private links, assessments.
 */
const PRIVATE = [
  /^\/(app|login|force-change-password|dashboard|teacher-dashboard|student-dashboard|profile|batches|my-[a-z]+|student-[a-z]+|teacher-batches|quiz-management|resources|schedules|meeting|demo-availability|o|api|form|verify)(\/|$)/,
  /^\/learn\/(sign-in|sign-up|forgot-password|account|subscription|complete-account|my-[a-z]+|welcome|email-preferences|exam-dashboard|exam-practice|feedback|support|meetings|path-assessment|module-assessment)(\/|$)/,
  /^\/fr\/apprendre\/(connexion|inscription|mot-de-passe-oublie|compte|abonnement|finaliser-compte|ma-progression|mes-[a-z]+|bienvenue|preferences-email|tableau-de-bord-examen|entrainement-examen|avis|assistance|reunions|evaluation-du-parcours|evaluation-du-module)(\/|$)/,
  /\/(final-assessment|evaluation-finale|mission)(\/|$)/,
];
/** '/hi/learn/account/' is as private as '/learn/account/'. */
const isPrivate = pathname => {
  const plain = pathname.replace(/^\/(hi|pa)(?=\/|$)/, '') || '/';
  return PRIVATE.some(re => re.test(plain));
};

function parseArgs(argv) {
  const opts = { send: false, list: false, dist: path.join(ROOT, 'dist'), state: process.env.INDEXNOW_STATE || '' };
  for (const arg of argv) {
    if (arg === '--send') opts.send = true;
    else if (arg === '--list') opts.list = true;
    else if (arg.startsWith('--state=')) opts.state = arg.slice('--state='.length);
    else if (arg.startsWith('--dist=')) opts.dist = arg.slice('--dist='.length);
    else throw new Error(`unknown option ${arg}`);
  }
  opts.dist = path.resolve(opts.dist);
  if (opts.state) {
    opts.state = path.resolve(opts.state);
    // In the project, git would list it; in dist/, the next build would erase it.
    const inside = dir => !path.relative(dir, opts.state).startsWith('..') && !path.isAbsolute(path.relative(dir, opts.state));
    if (inside(REPO) || inside(opts.dist)) throw new Error('--state must be a file outside this project');
  }
  return opts;
}

/**
 * The key is not a secret: IndexNow asks for it at a public address of the site,
 * to prove that the sender may publish there. It lives in one place only, the
 * file public/<key>.txt, whose name and content are the key. To change it,
 * replace that file by another one (32 characters, 0-9 and a-f).
 */
async function readKey() {
  const names = (await fs.readdir(path.join(ROOT, 'public'))).filter(n => /^[0-9a-f]{32}\.txt$/.test(n));
  if (names.length !== 1) throw new Error(`expected one key file public/<32 characters>.txt, found ${names.length}`);
  const key = names[0].slice(0, -4);
  if ((await fs.readFile(path.join(ROOT, 'public', names[0]), 'utf8')).trim() !== key) throw new Error(`public/${names[0]} must contain its own name, without .txt`);
  return key;
}

const fromXml = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');

/** address → its <lastmod> ('' when the sitemap gives none) */
async function readSitemap(dist) {
  const xml = await fs.readFile(path.join(dist, 'sitemap.xml'), 'utf8');
  const pages = new Map();
  const refused = [];
  for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = fromXml(/<loc>\s*([^<]*?)\s*<\/loc>/.exec(entry)?.[1] ?? '');
    let url = null;
    try { url = new URL(loc); } catch { /* refused below */ }
    if (!url || url.origin !== SITE || isPrivate(url.pathname)) { refused.push(loc); continue; }
    pages.set(url.href, /<lastmod>\s*([^<]*?)\s*<\/lastmod>/.exec(entry)?.[1] ?? '');
  }
  return { pages, refused };
}

async function readState(file) {
  let raw;
  try { raw = await fs.readFile(file, 'utf8'); } catch (err) { if (err.code === 'ENOENT') return null; throw err; }
  const state = JSON.parse(raw);
  if (!state || typeof state.urls !== 'object') throw new Error(`${file} is not a file of this script`);
  return state;
}

/** Written beside, then renamed: an interruption never leaves half a file. */
async function writeState(file, urls) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(`${file}.tmp`, JSON.stringify({ sent: new Date().toISOString(), urls }));
  await fs.rename(`${file}.tmp`, file);
}

const MEANING = {
  400: 'the request is not in the expected format',
  403: 'the key is not accepted yet. The key file is online (checked just before), so on a first sending wait a few hours, then run the same command again',
  422: 'some addresses do not belong to the site, or the key does not match',
  429: 'too many requests: wait a few hours, then run the same command again',
};

async function post(key, urlList) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${key}.txt`, urlList }),
    signal: AbortSignal.timeout(60_000),
  });
  // 202: received, the key will be checked a little later.
  if (res.status === 200 || res.status === 202) return res.status;
  // Its own words say more than the number, e.g. that the site is still being verified.
  const said = (await res.text().catch(() => '')).replace(/\s+/g, ' ').trim().slice(0, 300);
  throw new Error(`IndexNow answered ${res.status}${MEANING[res.status] ? ` (${MEANING[res.status]})` : ''}${said ? `\n  Its message: ${said}` : ''}`);
}

/** The engines check the key at this address: without it, everything would be refused. */
async function checkKeyOnline(key) {
  const res = await fetch(`${SITE}/${key}.txt`, { redirect: 'error', signal: AbortSignal.timeout(20_000) }).catch(err => ({ ok: false, status: err.message }));
  if (!res.ok || (await res.text()).trim() !== key) throw new Error(`${SITE}/${key}.txt is not online yet (${res.status}): deploy the website first`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const key = await readKey();
  const { pages, refused } = await readSitemap(opts.dist);
  if (!pages.size) throw new Error(`no address in ${path.join(opts.dist, 'sitemap.xml')}`);
  const state = opts.state ? await readState(opts.state) : null;
  const before = state?.urls ?? {};

  const fresh = [], changed = [];
  for (const [url, lastmod] of pages) {
    if (!(url in before)) fresh.push(url);
    else if (lastmod && before[url] !== lastmod) changed.push(url);   // a build without dates changes nothing
  }
  const gone = Object.keys(before).filter(url => !pages.has(url));
  const urls = [...changed, ...fresh];
  const batches = Math.ceil(urls.length / BATCH);

  console.log(`Sitemap: ${pages.size} pages (${path.join(opts.dist, 'sitemap.xml')})`);
  console.log(state ? `Last sending: ${state.sent}` : opts.state ? 'Last sending: none yet, every page counts as new' : 'No --state file given: every page counts as new');
  console.log(`To send: ${urls.length} (${fresh.length} new, ${changed.length} changed) in ${batches} request${batches === 1 ? '' : 's'}`);
  if (gone.length) console.log(`No longer in the sitemap: ${gone.length} (not sent; Google and Bing notice by themselves)`);
  if (refused.length) {
    console.warn(`⚠ ${refused.length} address(es) of the sitemap are private or belong to another site, and are never sent:`);
    refused.slice(0, 10).forEach(u => console.warn(`    ${u}`));
  }
  const shown = opts.list ? urls : urls.slice(0, 15);
  shown.forEach(u => console.log(`    ${u}  ${pages.get(u)}`));
  if (urls.length > shown.length) console.log(`    … and ${urls.length - shown.length} more (--list shows them all)`);

  if (!urls.length) { console.log('✓ Nothing new to send.'); return; }
  if (!opts.send) { console.log('Nothing was sent. Add --send to send them.'); return; }
  if (!opts.state) throw new Error('--send needs --state=<file>, to know next time what is new');

  await checkKeyOnline(key);
  // Saved after each accepted request: if one fails, the next run sends the rest only.
  const sent = Object.fromEntries(Object.entries(before).filter(([url]) => pages.has(url)));
  for (let i = 0; i < urls.length; i += BATCH) {
    const batch = urls.slice(i, i + BATCH);
    const status = await post(key, batch);
    for (const url of batch) sent[url] = pages.get(url);
    await writeState(opts.state, sent);
    console.log(`✓ ${batch.length} addresses sent (answer ${status})`);
  }
}

main().catch(err => {
  console.error(`✗ ${err && err.message ? err.message : err}`);
  process.exitCode = 1;
});
