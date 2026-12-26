#!/usr/bin/env node
// Checks the exam series (frontend/exams): node scripts/exams/check.mjs [id …]
import { checkSeries, linesOf, questionsOf, readSource, sourceIds } from './lib.mjs';

const ids = process.argv.slice(2).length ? process.argv.slice(2) : sourceIds();
let bad = 0;
const all = new Map();
for (const id of ids) {
  let s;
  try { s = readSource(id); } catch (e) { console.log(`✗ ${id}: ${e.message}`); bad++; continue; }
  let r;
  try { r = checkSeries(s, id); } catch (e) { console.log(`✗ ${id}: the file does not follow the guide (${e.message})`); bad++; continue; }
  bad += r.problems.length;
  console.log(`${r.problems.length ? '✗' : '✓'} ${id}: ${r.problems.length} problem${r.problems.length === 1 ? '' : 's'}, ${r.notes.length} to look at`);
  r.problems.forEach(p => console.log(`   ✗ ${p}`));
  r.notes.forEach(p => console.log(`   · ${p}`));
}
// The same question in two series.
for (const id of sourceIds()) {
  let s; try { s = readSource(id); } catch { continue; }
  for (const { q } of questionsOf(s)) {
    const key = `${q.fr ?? q.q ?? ''}`.toLowerCase().replace(/[^\p{L} ]/gu, '').trim();
    if (!q.fr || key.length < 20) continue;
    if (all.has(key) && all.get(key) !== id) { console.log(`✗ « ${q.fr} » is in ${all.get(key)} and in ${id}`); bad++; }
    all.set(key, id);
  }
}
// The same passage in two series: eleven words in a row.
const RUN = 11, where = new Map(), told = new Set();
const textOf = d => (!d ? '' : d.kind === 'audio' ? (d.lines || d.dialogues ? linesOf(d).filter(l => l.v !== 'ex').map(l => l.t).join(' ') : '') : d.kind === 'set' ? d.docs.map(x => x.text ?? '').join(' ') : d.kind === 'table' ? '' : d.text);
const asked = new Set(ids);
for (const id of sourceIds()) {
  let s; try { s = readSource(id); } catch { continue; }
  const texts = s.skill === 'dictation' ? [s.text ?? ''] : (s.parts ?? []).flatMap(p => p.items.map(i => { try { return textOf(i.doc); } catch { return ''; } }));
  for (const t of texts) {
    const w = String(t ?? '').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    for (let i = 0; i + RUN <= w.length; i++) {
      const key = w.slice(i, i + RUN).join(' '), other = where.get(key);
      if (other && other !== id && !told.has(`${other}|${id}`) && (asked.has(id) || asked.has(other))) { told.add(`${other}|${id}`); console.log(`✗ « ${key}… » is in ${other} and in ${id}`); bad++; }
      if (!other) where.set(key, id);
    }
  }
}
console.log(bad ? `\n${bad} problem(s)` : '\n0 problem');
process.exit(bad ? 1 : 0);
