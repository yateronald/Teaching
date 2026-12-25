// When did a page really change? Used for <lastmod> in the sitemap
// (scripts/prerender.mjs). Google reads that date only when it is reliably
// true, and the date of the build is not: every page then claims to be new
// after every deployment.
//
// The date comes from git, in one pass over the history: the day of the last
// commit that touched each source file. A file changed but not committed counts
// as changed today. Without git, or with a cut history (a shallow clone knows
// the last commits only, so every older file would look new), there is no
// date at all and the sitemap leaves <lastmod> out: no date is better than a
// wrong one.
//
//   const dates = await lastChangeDates(root);          // root = the frontend folder
//   if (!dates.ok) console.warn(dates.reason);
//   dates.dateFor(['src/learn/content/courses/x.ts']);  // '2026-12-17', or null
//   pageDate('lesson', [...]);                          // the same, never before the day these pages were rewritten
//   bornOn('src/learn/seoText.ts');                     // the day a file joined the project
//   dates.missing();                                    // paths asked for that git does not know (a typo?)
import { execFile } from 'node:child_process';
import path from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);

/**
 * The titles, the descriptions and the text these pages show to everyone were
 * rewritten together (December 2026) although their source files did not change:
 * none of them is older than that day, the day src/learn/seoText.ts joined the
 * project. If ALL the pages of a kind are rewritten again one day, name here a
 * file that was born with that work.
 */
const REWRITTEN_WITH = 'src/learn/seoText.ts';
const REWRITTEN = new Set(['course', 'category', 'level', 'list', 'lesson', 'item']);

/** The folders whose files can change a public page (relative to the frontend folder). */
const FOLDERS = ['src', 'locales'];

const day = ms => new Date(ms).toISOString().slice(0, 10);

/** The later of two dates (YYYY-MM-DD). One of them unknown: unknown, never a guess. */
export function laterOf(a, b) {
  if (!a || !b) return null;
  return a > b ? a : b;
}

/** The answers of the last lastChangeDates() call, for the functions below. */
let current = null;

/** The latest change of these source files, or null when it is not known. */
export function dateFor(paths) {
  return current ? current.dateFor(paths) : null;
}

/** The day this file was first committed (today when it is not yet), or null when it is not known. */
export function bornOn(file) {
  return current ? current.bornOn(file) : null;
}

/** dateFor(), or the day this kind of page was rewritten, whichever is later. */
export function pageDate(kind, paths) {
  const date = dateFor(paths);
  return REWRITTEN.has(kind) ? laterOf(date, bornOn(REWRITTEN_WITH)) : date;
}

function unknown(reason) {
  return { ok: false, reason, files: 0, dateFor: () => null, bornOn: () => null, missing: () => [], entries: () => [] };
}

export async function lastChangeDates(root, folders = FOLDERS) {
  current = await read(root, folders);
  return current;
}

async function read(root, folders) {
  const git = async (...args) => (await run('git', ['-c', 'core.quotePath=off', ...args], { cwd: root, maxBuffer: 1 << 30, windowsHide: true })).stdout;
  let top;
  try {
    top = (await git('rev-parse', '--show-toplevel')).trim();
    if ((await git('rev-parse', '--is-shallow-repository')).trim() !== 'false') return unknown('the git history is cut (shallow clone)');
  } catch (err) {
    return unknown(`git gives no answer here (${String(err.stderr || err.message).trim().split('\n')[0]})`);
  }

  // Paths as git writes them: from the top of the repository, with "/".
  const inRepo = file => path.relative(top, path.resolve(root, file)).split(path.sep).join('/');
  const dates = new Map();
  const births = new Map();
  try {
    // Newest commit first: the first date seen for a file is its last change.
    // \x01 starts a commit, \0 ends each name; the day is the same as the build's (UTC).
    const log = await git('log', '--no-renames', '--name-only', '--format=%x01%ct', '-z', '--', ...folders);
    for (const commit of log.split('\x01').slice(1)) {
      const [seconds, ...names] = commit.split('\0');
      const date = day(Number(seconds) * 1000);
      for (const name of names) {
        const file = name.replace(/^\n/, '');   // git puts a line break before the first name
        if (file && !dates.has(file)) dates.set(file, date);
        if (file) births.set(file, date);   // the last one seen is the oldest
      }
    }
    // Changed or new files that are not in a commit yet.
    const today = day(Date.now());
    const status = (await git('status', '--porcelain', '-z', '--no-renames', '--untracked-files=all', '--', ...folders)).split('\0');
    for (const line of status) if (line) dates.set(line.slice(3), today);
  } catch (err) {
    return unknown(`the git history could not be read (${String(err.stderr || err.message).trim().split('\n')[0]})`);
  }
  if (!dates.size) return unknown('git knows no file in these folders');

  const missing = new Set();
  return {
    ok: true,
    reason: '',
    files: dates.size,
    bornOn: file => births.get(inRepo(file)) ?? dates.get(inRepo(file)) ?? null,
    dateFor(paths) {
      let latest = null;
      for (const p of [paths].flat()) {
        const date = dates.get(inRepo(p));
        if (!date) { missing.add(p); continue; }
        if (!latest || date > latest) latest = date;
      }
      return latest;
    },
    missing: () => [...missing],
    /** Every file and its date, path from the top of the repository. */
    entries: () => [...dates],
  };
}
