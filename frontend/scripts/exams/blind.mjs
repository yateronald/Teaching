// A paper as a second reader takes it: no answers, no explanations. What is heard is written out.
//   node scripts/exams/blind.mjs <id …> --out <folder>        writes <id>.txt
//   node scripts/exams/blind.mjs <id …> --out <folder> --mark  compares <id>.answers.json ({"1":"B",…}) with the right answers
import fs from 'node:fs';
import path from 'node:path';
import { paperOf, promptsOf, readSource } from './lib.mjs';

const args = process.argv.slice(2);
const out = args[args.indexOf('--out') + 1];
const mark = args.includes('--mark');
const ids = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--out');
const L = 'ABCDEFGH';
fs.mkdirSync(out, { recursive: true });
for (const id of ids) {
  const p = paperOf(readSource(id));
  if (p.skill === 'dictation') { if (!mark) fs.writeFileSync(path.join(out, `${id}.txt`), `${id} (${p.level})\n\n${p.title}\n${p.text}\n\nPièges annoncés :\n${p.traps.map(t => `- ${t.word} : ${t.why.fr}`).join('\n')}\n`); continue; }
  const items = p.parts.flatMap(part => part.items.map(item => ({ part, item })));
  if (mark) {
    const given = JSON.parse(fs.readFileSync(path.join(out, `${id}.answers.json`), 'utf8'));
    // The reader's letters are those of their text file: the order may have changed since.
    const text = fs.readFileSync(path.join(out, `${id}.txt`), 'utf8');
    const read = q => {
      const block = new RegExp(`\\nQ${q.no}\\. .*\\n((?:   [A-H]\\. .*\\n)*)`).exec(text)?.[1];
      return block ? new RegExp(`   ${given[q.no]}\\. (.*)`).exec(block)?.[1] : given[q.no];
    };
    const diff = items.flatMap(x => x.item.qs).filter(q => read(q) !== (q.options ? q.options[q.answer] : L[q.answer]));
    console.log(`${id}: ${items.flatMap(x => x.item.qs).length - diff.length} same, ${diff.length} different`);
    diff.forEach(q => console.log(`  Q${q.no} reader « ${read(q)} » / paper « ${q.options?.[q.answer] ?? L[q.answer]} » | ${q.q ?? q.fr ?? ''} | ${(q.options ?? []).map((o, i) => `${L[i]}. ${o}`).join(' / ')}`));
    continue;
  }
  let said = null;
  const pictures = promptsOf(readSource(id));
  const lines = [`${id} — ${p.exam}${p.level ? ` ${p.level}` : ''}, ${p.questions} questions`];
  for (const { part, item } of items) {
    if (said !== part) { said = part; lines.push('', `##### ${part.title.fr} — ${part.say}`); }
    lines.push('', `----- niveau ${item.level}`);
    const d = item.doc;
    if (d?.kind === 'audio') {
      if (item.picture) lines.push(`[IMAGE] ${pictures[item.picture]}`);
      d.lines.forEach(l => lines.push(`${l.v} : ${l.t}`));
    } else if (d?.kind === 'set') d.docs.forEach(x => lines.push(`* ${x.title} : ${x.text ?? JSON.stringify(x.chart)}`));
    else if (d?.kind === 'table') lines.push(d.title ?? '', d.head.join(' | '), ...d.rows.map(r => r.join(' | ')), d.note ?? '');
    else if (d) lines.push(...(d.meta ?? []), d.title ?? '', d.text, d.source ?? '');
    if (item.choices) lines.push(d?.kind === 'audio' ? 'SITUATIONS' : 'PERSONNES', ...item.choices.map((c, i) => `${L[i]}. ${c}`));
    for (const q of item.qs) {
      lines.push(`Q${q.no}. ${q.task ? `[${{ error: 'trouver la partie fautive', same: 'équivalent des mots en gras', situation: 'bonne formulation', gap: 'compléter' }[q.task]}] ${q.fr}` : q.q ?? '(associer / choisir)'}`);
      q.options?.forEach((o, i) => lines.push(`   ${L[i]}. ${o}`));
    }
  }
  fs.writeFileSync(path.join(out, `${id}.txt`), `${lines.join('\n')}\n`);
}
