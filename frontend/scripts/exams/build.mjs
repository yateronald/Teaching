// The list of the exam series shown on the site (src/learn/practice/exams/catalog.json), from the
// papers in frontend/exams. A series is listed when its paper has no problem and its cover, its
// pictures and its recordings are there. Run it after adding or changing a series:
//   node scripts/exams/build.mjs [--draft]
// --draft also lists the series whose recordings or pictures are still missing (to try them here only).
import fs from 'node:fs';
import path from 'node:path';
import { CATALOG, ROOT, SKILLS, LEVELS, catalogLine, checkSeries, missingMedia, readSource, sourceIds } from './lib.mjs';

const draft = process.argv.includes('--draft');
const EXAMS = ['tcf-canada', 'tcf', 'tcf-irn', 'tef-canada', 'tef-full', 'tef', 'delf', 'dalf', 'brevet', 'level'];
const lines = [];
for (const id of sourceIds()) {
  let source;
  try { source = readSource(id); } catch (e) { console.log(`✗ ${id}: ${e.message}`); continue; }
  const { problems } = checkSeries(source, id);
  if (problems.length) { console.log(`✗ ${id}: ${problems.length} problem(s), see check.mjs`); continue; }
  const missing = missingMedia(source);
  if (missing.length) {
    console.log(`${draft ? '·' : '✗'} ${id}: ${missing.length} missing file(s), ${missing[0]}…`);
    if (!draft) continue;
  }
  lines.push(catalogLine(source));
}
const rank = (list, x) => { const i = list.indexOf(x); return i < 0 ? list.length : i; };
lines.sort((a, b) => rank(SKILLS, a.skill) - rank(SKILLS, b.skill) || rank(EXAMS, a.exam) - rank(EXAMS, b.exam) || rank(LEVELS, a.level) - rank(LEVELS, b.level) || a.n - b.n);
fs.mkdirSync(path.dirname(CATALOG), { recursive: true });
fs.writeFileSync(CATALOG, `[\n${lines.map(l => `  ${JSON.stringify(l)}`).join(',\n')}\n]\n`);
console.log(`✓ ${lines.length} series in ${path.relative(ROOT, CATALOG)}`);
