// The exam series of Practice (frontend/exams/<id>.json, guide: docs/exam-series-guide.md):
// what each format asks for, the checks, and the paper the server uses.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { unitKey } from '../locale/keys.mjs';
import { LANGS, readGroup, readStore } from '../locale/store.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const SOURCES = path.join(ROOT, 'exams');
export const CATALOG = path.join(ROOT, 'src', 'learn', 'practice', 'exams', 'catalog.json');
export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const SKILLS = ['reading', 'listening', 'dictation', 'grammar', 'vocabulary'];
const VOICES = ['f1', 'f2', 'f3', 'f4', 'm1', 'm2', 'm3', 'm4'];
const EFFECTS = ['none', 'phone', 'station', 'radio'];
const LOOKS = ['email', 'sms', 'letter', 'notice', 'ad', 'leaflet', 'ticket', 'menu', 'form', 'article', 'post', 'review', 'instructions', 'plain', 'timetable'];

/** Words of a document, by level. A warning only, a little outside is fine. */
const HEARD = { A1: [6, 30], A2: [15, 65], B1: [55, 120], B2: [85, 155], C1: [115, 190], C2: [140, 225] };
const READ = { A1: [10, 60], A2: [30, 130], B1: [75, 220], B2: [120, 290], C1: [165, 370], C2: [170, 390] };

const SIX = { A1: 3, A2: 3, B1: 3, B2: 3, C1: 3, C2: 3 };
/** The formats, as read in the official papers (docs/exam-series-guide.md). */
export const FORMATS = {
  'listening:tcf-canada': { questions: 39, seconds: 2100, options: 4, plays: 1, climbs: true, levels: { A1: 4, A2: 6, B1: 9, B2: 10, C1: 6, C2: 4 } },
  'listening:tcf': { questions: 29, seconds: 1620, options: 4, plays: 1, climbs: true, levels: { A1: 4, A2: 5, B1: 6, B2: 6, C1: 5, C2: 3 } },
  'listening:tcf-irn': { questions: 25, seconds: 1200, options: 4, plays: 1, climbs: true, levels: { A1: 6, A2: 8, B1: 7, B2: 4 } },
  // Conversations with drawings, announcements, voicemails, two street interviews, chronicles, interviews, a report, various documents.
  'listening:tef-canada': { questions: 40, seconds: 2400, options: 4, plays: 1, parts: [4, 5, 5, 3, 3, 2, 6, 2, 10], words: [[35, 70], [35, 80], [40, 90], [40, 85], [40, 85], [100, 170], [220, 320], [160, 240], [90, 170]] },
  'listening:delf-A1': { seconds: 900, options: 3, plays: 2, parts: [4, 4, 4, 5], points: [4, 5, 6, 10], words: [[35, 70], [30, 70], [45, 85], [110, 200]] },
  'listening:delf-A2': { seconds: 1200, options: 3, plays: 2, parts: [6, 6, 6, 4], points: [6, 6, 6, 7], words: [[18, 55], [40, 90], [80, 135], [130, 240]] },
  'listening:delf-B2': { seconds: 1500, options: 3, plays: [2, 2, 1], parts: [7, 7, 6], points: [9, 9, 7], words: [[430, 570], [430, 570], [130, 210]] },
  'listening:dalf-C1': { seconds: 1800, options: 3, plays: [2, 1], parts: [10, 7], points: [18, 7], words: [[850, 1080], [200, 300]] },
  'listening:dalf-C2': { seconds: 2100, options: 4, plays: 2, parts: [12], points: [25], words: [[1850, 2400]] },
  'listening:delf-B1': { seconds: 1200, options: 3, plays: 2, parts: [6, 7, 7], points: [7, 9, 9], words: [[290, 360], [320, 390], [280, 350]] },
  'reading:tef-canada': { questions: 40, seconds: 3600, options: 4, parts: [7, 10, 5, 10, 8] },
  'reading:tcf-canada': { questions: 39, seconds: 3600, options: 4, climbs: true, levels: { A1: 4, A2: 6, B1: 9, B2: 10, C1: 6, C2: 4 } },
  'reading:tcf': { questions: 29, seconds: 2700, options: 4, climbs: true, levels: { A1: 4, A2: 5, B1: 6, B2: 6, C1: 5, C2: 3 } },
  'reading:tcf-irn': { questions: 25, seconds: 2100, options: 4, climbs: true, levels: { A1: 6, A2: 8, B1: 7, B2: 4 } },
  'reading:delf-A1': { seconds: 1800, options: 3, parts: [5, 5, 5, 5], points: [6, 6, 6, 7], words: [[30, 80], [35, 100], [60, 160], [65, 130]] },
  'reading:delf-A2': { seconds: 1800, options: 3, parts: [6, 6, 6, 5], points: [6, 6, 6, 7] },
  'reading:delf-B1': { seconds: 2700, options: 3, parts: [16, 7, 7], points: [8, 8, 9], words: [[55, 105], [260, 380], [320, 450]] },
  'reading:delf-B2': { seconds: 3600, options: 3, parts: [7, 7, 6], points: [9, 9, 7], words: [[420, 600], [420, 600], [270, 430]] },
  'reading:dalf-C1': { seconds: 3000, options: 3, parts: [12], points: [25], words: [[1100, 1600]] },
  'grammar:tcf': { questions: 18, seconds: 900, options: 4, climbs: true, levels: SIX, tasks: { error: 5, same: 4, situation: 4 } },
  'vocabulary:tcf': { questions: 18, seconds: 900, options: 4, climbs: true, levels: SIX, tasks: { error: 4, same: 5, situation: 4 } },
  'grammar:level': { questions: 20, seconds: 900, options: 4, tasks: { error: 5, same: 5, situation: 5, gap: 5 } },
  'vocabulary:level': { questions: 20, seconds: 900, options: 4, tasks: { error: 5, same: 5, situation: 5, gap: 5 } },
  'grammar:tef': { questions: 20, seconds: 900, options: 4, parts: [14, 6], tasks: { gap: 14 } },
  'vocabulary:tef': { questions: 20, seconds: 900, options: 4, parts: [14, 6], tasks: { gap: 14 } },
  'vocabulary:tef-full': { questions: 40, seconds: 1800, options: 4, parts: [14, 6, 14, 6], tasks: { gap: 28 } },
  'dictation:brevet': { words: [[105, 125]] },
  'dictation:level-A1': { words: [[25, 35]] }, 'dictation:level-A2': { words: [[50, 70]] }, 'dictation:level-B1': { words: [[80, 100]] },
  'dictation:level-B2': { words: [[100, 120]] }, 'dictation:level-C1': { words: [[120, 145]] }, 'dictation:level-C2': { words: [[130, 155]] },
};
export const formatOf = s => FORMATS[`${s.skill}:${s.exam}-${s.level}`] ?? FORMATS[`${s.skill}:${s.exam}`];

export const readSource = id => JSON.parse(fs.readFileSync(path.join(SOURCES, `${id}.json`), 'utf8'));
export const sourceIds = () => (fs.existsSync(SOURCES) ? fs.readdirSync(SOURCES).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)).sort() : []);

const count = t => String(t || '').replace(/[|*]/g, ' ').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
/** The four parts of an « error » question. */
export const errorParts = fr => [...String(fr).matchAll(/\[\[(.*?)\]\]/g)].map(m => m[1]);
/**
 * The lines of a recording. Several little dialogues in one recording (`dialogues`): each one is announced,
 * and followed by the time to answer.
 */
export const linesOf = d => (d.dialogues ? d.dialogues.flatMap((lines, i) => [{ v: 'ex', t: `Dialogue ${i + 1}.`, wait: 0.8 }, ...lines.map((l, k) => (k === lines.length - 1 && i < d.dialogues.length - 1 ? { ...l, wait: 10 } : l))]) : d.lines);
/** The words of a document to read. */
const wordsRead = d => count(d.kind === 'set' ? d.docs.map(x => x.text ?? '').join(' ') : d.kind === 'table' ? d.rows.flat().join(' ') : `${d.title ?? ''} ${d.text}`);
export const questionsOf = s => (s.parts ?? []).flatMap(p => p.items.flatMap(it => it.qs.map(q => ({ part: p, item: it, q }))));

// ── Checks ──

export function checkSeries(s, file = s.id) {
  const problems = [], notes = [];
  const bad = (where, m) => problems.push(`${where}: ${m}`);
  const note = (where, m) => notes.push(`${where}: ${m}`);
  if (s.id !== file) bad('id', `the file is named ${file}`);
  if (!SKILLS.includes(s.skill)) bad('skill', `unknown « ${s.skill} »`);
  const form = formatOf(s);
  if (!form) { bad('format', `no format for ${s.skill}:${s.exam}${s.level ? `-${s.level}` : ''}`); return { problems, notes }; }
  const both = (x, where) => { for (const l of ['en', 'fr']) if (!x?.[l]?.trim()) bad(where, `no text in ${l}`); };
  both(s.theme, 'theme');
  if (!s.cover) bad('cover', 'no picture prompt');
  const straight = [];
  const walk = (x, at) => {
    if (typeof x === 'string') { if (/[a-zà-ÿ]'[a-zà-ÿ]/i.test(x) && !/\.en$|cover|picture/.test(at)) straight.push(at); } else if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) walk(v, `${at}.${k}`);
  };
  walk(s, '');
  if (straight.length) bad('typography', `straight apostrophe ' instead of ’ in ${straight.slice(0, 4).join(', ')}${straight.length > 4 ? ` and ${straight.length - 4} more` : ''}`);

  if (s.skill === 'dictation') {
    const n = count(s.text);
    const [lo, hi] = form.words[0];
    if (n < lo || n > hi) bad('text', `${n} words, wanted ${lo} to ${hi}`);
    const groups = s.text.split('|').map(g => g.trim());
    groups.forEach(g => { if (count(g) > 10) bad('text', `« ${g} » is too long to be dictated in one go`); if (count(g) < 1) bad('text', 'an empty group'); });
    for (const g of groups) if (/[.,;:!?…]\s+[^\s»]/.test(g)) bad('text', `« ${g} »: stop with | after the punctuation`);
    if (!(s.traps?.length >= 5)) bad('traps', 'at least 5');
    const plain = s.text.replace(/\s*\|\s*/g, ' ');
    s.traps?.forEach(t => { if (!plain.includes(t.word)) bad('traps', `« ${t.word} » is not in the text`); both(t.why, `trap ${t.word}`); });
    s.given?.forEach(g => { if (!plain.includes(g)) bad('given', `« ${g} » is not in the text`); });
    if (!s.seconds) bad('seconds', 'missing');
    return { problems, notes };
  }

  const all = questionsOf(s);
  if (form.questions && all.length !== form.questions) bad('questions', `${all.length}, wanted ${form.questions}`);
  if (form.seconds !== s.seconds) bad('seconds', `${s.seconds}, wanted ${form.seconds}`);
  form.parts?.forEach((n, i) => { const got = s.parts[i]?.items.reduce((k, it) => k + it.qs.length, 0); if (got !== n) bad(`part ${i + 1}`, `${got} questions, wanted ${n}`); });
  if (form.parts && s.parts.length !== form.parts.length) bad('parts', `${s.parts.length}, wanted ${form.parts.length}`);
  form.points?.forEach((n, i) => {
    const got = s.parts[i]?.items.flatMap(it => it.qs).reduce((k, q) => k + (q.points || 0), 0);
    if (Math.abs(got - n) > 0.01 || s.parts[i]?.points !== n) bad(`part ${i + 1}`, `${got} points, wanted ${n}`);
  });
  if (form.levels) for (const [lv, n] of Object.entries(form.levels)) { const got = all.filter(x => x.item.level === lv).length; if (got !== n) bad('levels', `${got} questions ${lv}, wanted ${n}`); }
  if (form.tasks) for (const [t, n] of Object.entries(form.tasks)) { const got = all.filter(x => x.q.task === t).length; if (got < n) bad('tasks', `${got} « ${t} », wanted at least ${n}`); }
  let last = 0, longest = 0, measured = 0;
  const seen = new Map(), topics = new Map();
  s.parts.forEach((p, pi) => {
    if (!p.say?.trim()) bad(`part ${pi + 1}`, 'no instruction (say)');
    both(p.title, `part ${pi + 1} title`);
    p.items.forEach((it, ii) => {
      const at = `part ${pi + 1}, item ${ii + 1}`;
      if (!LEVELS.includes(it.level)) bad(at, `level ${it.level}`);
      if (s.level && it.level !== s.level) bad(at, `level ${it.level} in a series of level ${s.level}`);
      if (form.climbs && LEVELS.indexOf(it.level) < last) bad(at, 'easier than the one before'); last = Math.max(last, LEVELS.indexOf(it.level));
      if (it.topic) topics.set(it.topic, (topics.get(it.topic) || 0) + 1);
      const d = it.doc;
      if (s.skill === 'listening') {
        if (d?.kind !== 'audio') bad(at, 'a listening item needs doc.kind audio');
        else {
          if (!EFFECTS.includes(d.effect)) bad(at, `effect « ${d.effect} »`);
          const lines = linesOf(d), plays = Array.isArray(form.plays) ? form.plays[pi] : form.plays;
          if (d.dialogues && (it.layout !== 'match' || d.dialogues.length !== it.qs.length)) bad(at, 'dialogues go with layout "match", one question each');
          (d.dialogues?.flat() ?? lines).forEach(l => { if (!VOICES.includes(l.v)) bad(at, `voice « ${l.v} »`); if (!l.t?.trim()) bad(at, 'an empty line'); if (/[()[\]]|\d/.test(l.t)) bad(at, `« ${l.t.slice(0, 60)} »: write numbers in words, no brackets`); });
          if (!d.picture && !lines.length) bad(at, 'nothing to hear');
          if (lines.length) both(d.scene, `${at} scene`);
          const n = lines.reduce((k, l) => k + count(l.t), 0) + (it.heard ? it.qs[0].options.reduce((k, o) => k + count(o), 0) : 0);
          const range = form.words?.[pi] ?? (it.heard ? [15, 75] : HEARD[it.level]);
          if (n < range[0] || n > range[1]) (form.words ? bad : note)(at, `${n} words heard at ${it.level}, usually ${range.join(' to ')}`);
          if (it.plays !== plays) bad(at, `plays ${it.plays}, wanted ${plays}`);
          if (!(it.before >= 2) || !(it.after >= 6)) bad(at, 'before / after missing or too short');
        }
      } else if (s.skill === 'reading') {
        const docs = d?.kind === 'set' ? d.docs : d ? [d] : [];
        if (!docs.length && !it.qs[0].q?.includes('____')) bad(at, 'no document');
        if (d?.kind === 'text' && !LOOKS.includes(d.look)) bad(at, `look « ${d.look} »`);
        docs.forEach(x => {
          if (x.chart) { if (!['line', 'bars'].includes(x.chart.type) || x.chart.labels?.length !== x.chart.values?.length || x.chart.values.length < 3) bad(at, 'a chart needs type, and as many labels as values'); }
          else if (d.kind === 'table') { if (!x.rows?.length || x.rows.some(r => r.length !== x.head.length)) bad(at, 'the table rows do not fit its head'); }
          else if (!x.text?.trim()) bad(at, 'a document without text');
        });
        if (d && !(d.kind === 'set' && d.docs.some(x => x.chart))) {
          const n = wordsRead(d), range = form.words?.[pi] ?? (form.levels ? READ[it.level] : null);
          if (range && (n < range[0] || n > range[1])) (form.words && pi !== 2 ? bad : note)(at, `${n} words to read, usually ${range.join(' to ')}`);
        }
      }
      if (d?.kind === 'text') it.qs.forEach(q => { const g = /^\((\d+)\)$/.exec(q.q ?? '')?.[0]; if (g && !d.text.includes(`____ ${g}`)) bad(at, `no « ____ ${g} » in the text`); });
      it.qs.forEach((q, qi) => {
        const w = `${at}, question ${qi + 1}`;
        both(q.why, `${w} why`);
        if (/\b(option|choice|answer|réponse|choix) [ABCD]\b|\b[ABCD]\b (is|est) (right|wrong|bonne|fausse)/i.test(`${q.why?.en} ${q.why?.fr}`)) bad(w, 'why names a letter: the order changes on screen');
        if (it.layout === 'match') { if (!it.choices?.[q.answer]) bad(w, `no person ${q.answer}`); return; }
        if (q.task === 'error') {
          if (errorParts(q.fr).length !== 4) bad(w, 'needs four parts [[…]]');
          if (!(q.answer >= 0 && q.answer < 4) || !q.fix) bad(w, 'needs answer (0 to 3) and fix');
          both(q.point, `${w} point`);
        } else {
          const o = q.options ?? [];
          // Vrai / Faux, Oui / Non; one of the six drawings of a panel.
          const size = q.fixed && (o.length === 2 || (o.length === 6 && d?.picture)) ? o.length : form.options;
          if (o.length !== size) bad(w, `${o.length} choices, wanted ${size}`);
          if (new Set(o.map(x => x.trim().toLowerCase())).size !== o.length) bad(w, 'the same choice twice');
          if (q.fixed ? !(q.answer >= 0 && q.answer < o.length) : (q.answer ?? 0) !== 0) bad(w, 'answer: the right choice comes first, or fixed + answer');
          if (!q.fixed && o.length > 2) { measured++; const len = o.map(x => x.length); if (len[0] === Math.max(...len) && len[0] > len.slice(1).sort((a, b) => b - a)[0]) longest++; if (Math.max(...len) > 2.4 * Math.min(...len) + 14) note(w, 'choices of very different lengths'); }
          if (q.task) {
            both(q.point, `${w} point`);
            if (q.task === 'gap' && q.fr.split('___').length !== 2) bad(w, 'needs one ___');
            if (q.task === 'same' && !/\*\*.+\*\*/.test(q.fr)) bad(w, 'needs the words to replace in **bold**');
          } else if (!q.q?.trim()) bad(w, 'no question');
          else if (s.skill === 'grammar' || s.skill === 'vocabulary') both(q.point, `${w} point`);
        }
        const key = (q.fr ?? q.q ?? '').toLowerCase() + (q.options?.join('|') ?? '');
        // « La personne interrogée… » comes back for each recording: only the document changes.
        if (seen.has(key) && !(q.fixed && d)) bad(w, `the same as ${seen.get(key)}`); seen.set(key, w);
      });
    });
  });
  if (measured >= 8 && longest / measured > 0.4) bad('choices', `the right answer is the longest one ${longest} times out of ${measured}: it gives it away`);
  const errors = all.filter(x => x.q.task === 'error').map(x => x.q.answer);
  if (errors.length >= 4 && Math.max(...[0, 1, 2, 3].map(k => errors.filter(e => e === k).length)) > Math.ceil(errors.length / 2)) bad('error', `the mistake is too often in the same place (${errors.join(', ')})`);
  return { problems, notes, topics: Object.fromEntries(topics) };
}

// ── The paper: choices mixed, typography, sound names ──

const sha = s => createHash('sha256').update(s).digest('hex');
/** Always the same order for a given question: the recordings read the choices in that order. */
function mixed(n, seed) {
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { const j = parseInt(sha(`${seed}#${i}`).slice(0, 8), 16) % (i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  return order;
}
/** No line may begin with « ? » or « : »: a fixed space goes before them, and inside « ». */
export const typo = t => t.replace(/ ([?!:;»%€$])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
  // « 16 h 30 », « 12 km », « 1 200 »: a number stays with its unit.
  .replace(/(\d) (?=(?:h|min|s|km|m|cm|kg|g|ans?|euros?|dollars?)(?![\p{L}\d]))/gu, '$1\u00a0').replace(/(\d\u00a0h) (?=\d\d(?!\d))/g, '$1\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0');
const deep = x => (typeof x === 'string' ? typo(x) : Array.isArray(x) ? x.map(deep) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, deep(v)])) : x);

export const soundKey = (id, no, what) => `x-${sha(`${id}|${no}|${JSON.stringify(what)}`).slice(0, 24)}`;

/** The groups of a dictation, with the punctuation said by the reader. */
const SAID = { '.': 'point', ',': 'virgule', ';': 'point-virgule', ':': 'deux points', '?': 'point d’interrogation', '!': 'point d’exclamation', '…': 'points de suspension' };
export function dictationGroups(text) {
  const groups = text.split('|').map(g => g.trim()).filter(Boolean);
  return groups.map((g, i) => {
    let words = g, before = '', after = '';
    if (/^«/.test(words)) { before = 'Ouvrez les guillemets : '; words = words.replace(/^«\s*/, ''); }
    if (/^[–—]/.test(words)) { before = 'À la ligne, tiret : '; words = words.replace(/^[–—]\s*/, ''); }
    let end = /([.,;:?!…]?)\s*(»?)\s*([.,;]?)$/.exec(words);
    words = words.slice(0, end.index).trim();
    const said = [end[1] && SAID[end[1]], end[2] && 'fermez les guillemets', end[3] && SAID[end[3]]].filter(Boolean);
    if (i === groups.length - 1) said[said.length - 1] = said.at(-1) === 'point' ? 'point final' : said.at(-1);
    after = said.length ? `, ${said.join(', ')}.` : '';
    return { written: g, said: `${before}${words}${after}` };
  });
}

/**
 * The paper kept on the server (learn-private/exams/<id>.json): the questions numbered, the choices in
 * their final order with the place of the right one, and the name of each recording.
 */
export function paperOf(source) {
  const s = deep(source);
  const head = { id: s.id, skill: s.skill, exam: s.exam, n: s.n, level: s.level ?? null, theme: s.theme, seconds: s.seconds };
  if (s.skill === 'dictation') {
    const text = s.text.replace(/\s*\|\s*/g, ' ').replace(/\u00a0/g, ' ').trim();
    const groups = dictationGroups(source.text);
    return { ...head, title: s.title, text: typo(text), given: s.given ?? [], traps: s.traps, groups: groups.length, words: count(text), sound: { full: soundKey(s.id, 0, text), groups: groups.map((g, i) => soundKey(s.id, i + 1, g)) } };
  }
  let no = 0;
  const placed = {};
  let panel;
  const parts = s.parts.map(p => ({
    title: p.title, say: p.say, ...(s.skill === 'listening' ? { sound: soundKey(s.id, 'say', p.say) } : {}), ...(p.points ? { points: p.points } : {}),
    items: p.items.map(it => {
      const qs = it.qs.map(q => {
        no++;
        const base = { no, ...(q.task ? { task: q.task, fr: q.fr, point: q.point } : q.q ? { q: q.q, ...(q.point ? { point: q.point } : {}) } : {}), why: q.why, points: q.points ?? 1 };
        if (it.layout === 'match') return { ...base, answer: q.answer };
        if (q.task === 'error') return { ...base, options: errorParts(q.fr), answer: q.answer, fix: q.fix };
        if (q.fixed) return { ...base, options: q.options, answer: q.answer };
        // The right answers are shared out evenly: twice each letter in every eight questions.
        const size = q.options.length, i = placed[size] ?? 0;
        placed[size] = i + 1;
        const place = mixed(2 * size, `${s.id}|places|${size}|${Math.floor(i / (2 * size))}`)[i % (2 * size)] % size;
        const order = mixed(size, `${s.id}|${no}`).filter(k => k);
        order.splice(place, 0, 0);
        return { ...base, options: order.map(k => q.options[k]), answer: order.indexOf(0) };
      });
      const doc = it.doc && { ...it.doc };
      if (doc?.dialogues) { doc.lines = linesOf(doc); delete doc.dialogues; }
      const item = { level: it.level, ...(it.layout ? { layout: it.layout, choices: it.choices } : {}), ...(it.heard ? { heard: true } : {}), ...(doc ? { doc } : {}), qs };
      if (doc?.kind === 'audio') {
        Object.assign(item, { plays: it.plays, before: it.before, after: it.after, ...(it.gap ? { gap: it.gap } : {}) });
        item.sound = soundKey(s.id, qs[0].no, [doc.effect, doc.lines, it.heard ? qs[0].options : 0, qs.length === 1 ? qs[0].q : 0]);
        // « = »: the picture of the question before, seen again.
        if (doc.picture) { if (doc.picture !== '=') panel = `exam-${s.id}-q${qs[0].no}`; item.picture = panel; delete doc.picture; }
      }
      return item;
    }),
  }));
  return { ...head, questions: no, points: parts.flatMap(p => p.items.flatMap(i => i.qs)).reduce((n, q) => n + q.points, 0), parts };
}

/** The series open with a free account: two in each skill. All the others are part of Premium. */
const OPEN = new Set(['reading-tef-canada-1', 'reading-delf-a2-1', 'listening-tcf-canada-1', 'listening-delf-b1-1', 'dictation-brevet-1', 'dictation-a2-1',
  'grammar-tcf-1', 'grammar-c1-1', 'vocabulary-tcf-1', 'vocabulary-b2-1']);

/** The line of the list (src/learn/practice/exams/catalog.json): nothing of the paper itself. */
export function catalogLine(s) {
  const paper = paperOf(s);
  return { id: s.id, skill: s.skill, exam: s.exam, n: s.n, ...(s.level ? { level: s.level } : {}), theme: s.theme, ...(paper.words ? { words: paper.words } : { questions: paper.questions }), seconds: s.seconds, tier: OPEN.has(s.id) ? 'free' : 'premium' };
}

/** The dictionaries know a text without its fixed spaces, wherever they come from. */
export const loose = t => t.replace(/\u00a0/g, ' ');
let dictionaries;
/** The paper with its explanations in Hindi and Punjabi too (locales/<hi|pa>/practice/exams.json). */
export function translated(paper) {
  // A heading that the site already uses elsewhere is in the group of that page: every group is looked at.
  const stores = (dictionaries ??= LANGS.map(lang => [lang, { ...Object.fromEntries(readStore(lang)), ...readGroup(lang, 'practice/exams') }]));
  const visit = x => {
    if (Array.isArray(x)) return x.map(visit);
    if (!x || typeof x !== 'object') return x;
    if (typeof x.en === 'string' && typeof x.fr === 'string') return { ...x, ...Object.fromEntries(stores.map(([lang, s]) => [lang, s[unitKey(loose(x.en), loose(x.fr))]]).filter(([, t]) => t).map(([lang, t]) => [lang, typo(t)])) };
    return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'theme' ? v : visit(v)]));
  };
  return visit(paper);
}

/** Every recording of a paper, by its name. */
export const soundsOf = paper => (paper.sound ? [paper.sound.full, ...paper.sound.groups] : paper.parts.flatMap(p => [p.sound, ...p.items.map(i => i.sound)].filter(Boolean)));
export const picturesOf = paper => [...new Set([`exam-${paper.id}`, ...(paper.parts ?? []).flatMap(p => p.items.map(i => i.picture).filter(Boolean))])];
export const soundFile = key => path.join(ROOT, 'public', 'learn', 'audio', 'exams', `${key}.dat`);
/** What to draw for a series as it is written: its cover, in the look of the other practice covers, and the scenes of its picture questions. */
const FAMILY = 'The headline stands on a large plain navy panel, clear of every object, and it is the only writing of the picture. Same family of images: flat overhead or gently isometric studio view, thick matte 3D paper, ceramic and painted-wood shapes with soft shadows, deep navy base with cobalt, coral, saffron yellow and cream blocks, full bleed with no frame or border around the picture. Every letter of the headline sits whole on one plain dark navy area, never crossing another object, another colour or an edge.';
export function promptsOf(source) {
  const paper = paperOf(source);
  const scenes = (source.parts ?? []).flatMap(p => p.items.map(i => i.doc?.picture).filter(x => x && x !== '='));
  const [cover, ...shown] = picturesOf(paper);
  return Object.fromEntries([[cover, `GRAPHIC: ${source.cover} ${FAMILY} The scene and the headline fill the whole wide picture from edge to edge: never a poster, card, sheet or frame shown inside the picture.`], ...shown.map((key, i) => [key, scenes[i]])]);
}

/** The recordings and pictures a series still waits for. */
export function missingMedia(source) {
  const paper = paperOf(source);
  return [
    ...soundsOf(paper).filter(k => !fs.existsSync(soundFile(k))),
    ...picturesOf(paper).filter(k => !fs.existsSync(path.join(ROOT, 'public', 'learn', 'img', `${k}.webp`))),
  ];
}
