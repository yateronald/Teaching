// Build-time checks of a practice (ssr.ts prints them): the content must match its
// entry in meta.ts, and no exercise may be impossible or have two right answers.
import { LEVELS, tx } from '../../types';
import { errorParts } from './sentences';
import type { Drill, DrillMeta, DrillStep } from './types';
import { drillLevels } from './meta';

const twice = (words: string[]) => words.find((w, i) => words.indexOf(w) !== i);

function checkStep(s: DrillStep, say: (m: string) => void) {
  const options = (words: string[], where: string, min = 2) => {
    if (words.length < min) say(`${where}: needs at least ${min} choices`);
    const d = twice(words);
    if (d) say(`${where}: « ${d} » appears twice`);
  };
  switch (s.kind) {
    case 'cloze': {
      const n = s.text.split('___').length - 1;
      if (n !== s.gaps.length) say(`${n} gaps in the text, ${s.gaps.length} answers`);
      s.gaps.forEach((g, i) => {
        if (s.bank) { if (s.bank.includes(g.a)) say(`gap ${i + 1}: « ${g.a} » is also an extra word`); return; }
        options(g.o ?? [], `gap ${i + 1}`);
        if (!g.o?.includes(g.a)) say(`gap ${i + 1}: « ${g.a} » is not among its choices`);
      });
      if (s.bank) { const d = twice(s.gaps.map(g => g.a)); if (d) say(`word bank: « ${d} » is the answer of two gaps`); }
      break;
    }
    case 'hunt': {
      const wrong = [...s.text.matchAll(/\[\[(.*?)\]\]/g)].map(m => m[1]);
      if (wrong.length !== s.errors.length) say(`${wrong.length} mistakes in the text, ${s.errors.length} corrections`);
      s.errors.forEach((e, i) => { options(e.o, `mistake ${i + 1}`); if (e.o[0] === wrong[i]) say(`mistake ${i + 1}: « ${wrong[i]} » is its own correction`); });
      break;
    }
    case 'place':
      s.rounds.forEach((r, i) => {
        r.tiles.forEach(t => { if (t.at < 0 || t.at > r.words.length) say(`sentence ${i + 1}: no place ${t.at}`); });
        const line: string[] = [];
        for (let k = 0; k <= r.words.length; k++) { line.push(...r.tiles.filter(t => t.at === k).map(t => t.w)); if (k < r.words.length) line.push(r.words[k]); }
        const flat = (x: string) => x.replace(/[\s.,!?;:]/g, '').toLowerCase();
        if (flat(line.join('')) !== flat(r.full)) say(`sentence ${i + 1}: « ${line.join(' ')} » is not « ${r.full} »`);
      });
      break;
    case 'rank': options(s.items.map(x => x.fr), 'ranking', 3); break;
    case 'flash':
      options(s.items.map(x => x.fr), 'quick round', 5);
      s.items.forEach(x => { if (!s.choices[x.a]) say(`« ${x.fr} »: no choice ${x.a}`); });
      break;
    case 'odd': s.rounds.forEach((r, i) => options(r.words, `round ${i + 1}`, 4)); break;
    case 'rewrite': s.rounds.forEach((r, i) => { if (!r.answers.length) say(`sentence ${i + 1}: no answer`); }); break;
    case 'table': s.rows.forEach((r, i) => { if (r.length !== s.cols.length) say(`row ${i + 1}: ${r.length} cells for ${s.cols.length} columns`); }); break;
    case 'talk': s.turns.forEach((t, i) => { if ('say' in t) options(t.say, `reply ${i + 1}`, 3); }); break;
    case 'mcq': options(s.options.map(o => (typeof o === 'string' ? o : o.fr)), 'choices', 3); if (s.answer !== 0) say('the right answer comes first'); break;
    case 'match': options(s.pairs.map(p => p[0]), 'pairs', 4); options(s.pairs.map(p => (typeof p[1] === 'string' ? p[1] : p[1].fr)), 'meanings', 4); break;
    case 'categorize': options(s.items.map(x => x.text), 'items', 4); s.items.forEach(x => { if (!s.buckets[x.bucket]) say(`« ${x.text} »: no group ${x.bucket}`); }); break;
    default: break;
  }
}

/** Room for one short thing to remember: more does not fit under an exercise on a phone. */
const LEARN_MAX = 175;

export function checkDrill(meta: DrillMeta, d: Drill): string[] {
  const out: string[] = [];
  const at = (where: string) => (m: string) => { out.push(`practice ${meta.id}, ${where}: ${m}`); };
  if (d.id !== meta.id) at('id')(`its file says ${d.id}`);
  if (d.steps.length !== meta.exercises) at('meta.ts')(`${d.steps.length} exercises, the list says ${meta.exercises}`);
  if (d.exam.questions.length !== meta.questions) at('meta.ts')(`${d.exam.questions.length} questions, the list says ${meta.questions}`);
  if (d.exam.model !== meta.exam) at('meta.ts')(`exam ${d.exam.model}, the list says ${meta.exam}`);
  d.steps.forEach((s, i) => {
    const say = at(`exercise ${i + 1} (${s.kind})`);
    checkStep(s, say);
    if (!s.learn) say('nothing to remember (learn)');
    else for (const x of [tx(s.learn, 'en'), tx(s.learn, 'fr')]) if (x.replace(/\*\*/g, '').length > LEARN_MAX) say(`« ${x} » is too long to remember`);
  });
  const levels = drillLevels(meta);
  let last = 0;
  d.exam.questions.forEach((q, i) => {
    const say = at(`question ${i + 1}`);
    if (meta.format === 'exam') {
      if (!levels.includes(q.level)) say(`level ${q.level} is outside the series`);
      // The TEF series has two sections: each one starts again from the easiest.
      if (meta.exam === 'tcf' && LEVELS.indexOf(q.level) < last) say('the questions must go from easy to difficult');
      last = LEVELS.indexOf(q.level);
    }
    if (q.task === 'error') {
      if (errorParts(q.fr).filter(p => p.k >= 0).length !== 4) say('needs four parts [[…]]');
      if (q.answer === undefined || !q.fix) say('needs the part with the mistake and its correction');
      return;
    }
    if (q.options?.length !== 4) say('needs four choices');
    const d2 = twice(q.options ?? []);
    if (d2) say(`« ${d2} » appears twice`);
    if (q.task === 'gap' && q.fr.split('___').length !== 2) say('needs one gap');
    if (q.task === 'same' && !/\*\*.+\*\*/.test(q.fr)) say('needs the words to replace in bold');
  });
  return out;
}
