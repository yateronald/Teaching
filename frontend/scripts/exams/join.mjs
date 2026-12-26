// A long paper is written in pieces, then joined: node scripts/exams/join.mjs <id …>
// .cache/exam-drafts/<id>/: 0.json holds the head of the paper (id, skill, exam, n, seconds, theme, cover…),
// 1.json, 2.json… each hold a list of parts, in order. A part with the same title as the one before goes on with it.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SOURCES } from './lib.mjs';

for (const id of process.argv.slice(2)) {
  const dir = path.join(ROOT, '.cache', 'exam-drafts', id);
  const files = fs.readdirSync(dir).filter(f => /^\d+\.json$/.test(f)).sort((a, b) => parseInt(a) - parseInt(b));
  const read = f => { try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { console.error(`✗ ${id}/${f}: ${e.message}`); process.exit(1); } };
  const [head, ...rest] = files.map(read);
  const parts = [];
  for (const p of rest.flat()) {
    const last = parts.at(-1);
    if (last && last.title.fr === p.title?.fr) last.items.push(...p.items); else parts.push({ ...p, items: [...p.items] });
  }
  fs.writeFileSync(path.join(SOURCES, `${id}.json`), `${JSON.stringify({ ...head, parts }, null, 1)}\n`);
  console.log(`✓ ${id}: ${parts.length} parts, ${parts.flatMap(p => p.items.flatMap(i => i.qs)).length} questions`);
}
