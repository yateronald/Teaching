// Lists every English text of the public site that is read in Hindi and Punjabi:
//   node scripts/locale/extract.mjs            what is translated, what is missing
//   import { extract } from './extract.mjs'    the list itself (translate.mjs)
//
// Groups (one file each in locales/<lang>/):
//   interface        the words of the screens (found in the code, scan.mjs)
//   catalog          what lists show without opening anything: courses, paths, texts, games…
//   courses/<id>     the lessons of a course
//   practice/<kind>  reading texts, dialogues, ear training, listening, dictations, missions
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseAst, transformWithEsbuild } from 'vite';
import { COVERED, CONTENT } from '../vite-locale.mjs';
import { canadaExamQuestions } from '../canada-exam-questions.mjs';
import { scan } from './scan.mjs';
import { unitKey } from './keys.mjs';
import { walk } from './walk.mjs';
import { LANGS, modulesIn, openSite, readStore, root } from './load.mjs';
import { loose, readSource, sourceIds } from '../exams/lib.mjs';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
/** Found in the code, but not words: keys, ids, codes. */
const NOT_WORDS = new Set(['fr', 'en', 'true', 'none', 'round', 's', 'zes', 'd', 'h', 'min', 'EN', 'XP', 'WhatsApp', 'Google', 'Premium']);
const isCode = (s) => NOT_WORDS.has(s) || /^[/#.]/.test(s) || /^[a-z0-9]+([-_][a-z0-9]+)+$/.test(s) || /^[a-z]{2}-[A-Z]{2}$/.test(s) || /^(https?:|mailto:)/.test(s)
  || !/\p{L}{2,}/u.test(s.replace(/\{\d+\}/g, ''));

export async function extract() {
  const units = new Map(); // key → unit
  const add = (group, priority, where) => (en, fr) => {
    const key = unitKey(en, fr);
    if (!units.has(key)) units.set(key, { key, en, fr, group, priority, where, order: units.size });
  };

  // ── The words of the screens ──
  const files = [];
  const list = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach(e => (e.isDirectory() ? list(path.join(d, e.name)) : files.push(path.join(d, e.name).replace(/\\/g, '/'))));
  list(path.join(root, 'src'));
  for (const file of files.sort()) {
    if (!COVERED.test(file) || CONTENT.test(file)) continue;
    const { code } = await transformWithEsbuild(fs.readFileSync(file, 'utf8'), file, { jsx: 'automatic', target: 'esnext', sourcemap: false });
    for (const t of scan(parseAst(code), code).texts) {
      if (isCode(t.text)) continue;
      const key = unitKey(t.text);
      if (!units.has(key)) units.set(key, { key, en: t.text, group: 'interface', priority: 0, where: path.posix.basename(file), values: t.values.length ? t.values : undefined, order: units.size });
    }
  }

  const vite = await openSite();
  try {
    const load = (p) => vite.ssrLoadModule(`/src/learn/${p}.ts`);
    const { COURSES } = await load('catalog');

    // ── What lists show ──
    const cat = add('catalog', 1, 'catalog');
    for (const p of ['catalog', 'categories', 'levels', 'libraryCatalog', 'verbCatalog', 'situationTopics', 'content/placement', 'games/meta', 'studyPath/types', 'studyPath/copy', 'practice/meta', 'practice/dialogues/meta', 'practice/ear/meta', 'practice/drills/meta']) {
      const mod = await load(p).catch(err => { console.warn(`  ⚠ ${p}: ${err.message.split('\n')[0]}`); return {}; });
      for (const v of Object.values(mod)) if (typeof v !== 'function') walk(v, cat, { same: true });
    }
    // The numbered headings are assembled at runtime. Supplemental questions
    // are private and never appear in the individual course source files.
    const { canadaExamModules } = await load('studyPath/canadaExamTracks');
    for (const level of LEVELS) {
      for (const { id, title, theme } of canadaExamModules('tcf', level)) {
        walk([title, theme], cat);
        walk(canadaExamQuestions[id], add('quiz/tcf', 9, id));
      }
    }
    const { MISSIONS } = await load('practice/missions');
    const { LISTENING } = await load('practice/listening/catalog');
    const { DICTATIONS } = await load('practice/dictation/catalog');
    walk(MISSIONS.map(m => [m.title, m.summary, m.brief, m.recipient]), cat, { same: true });
    walk(LISTENING.map(e => [e.format, e.summary]), cat, { same: true });
    walk(DICTATIONS.map(d => [d.subtitle, d.theme, d.focus]), cat, { same: true });
    // The exam series: their themes are in the lists, their headings and explanations stay on the server.
    const series = sourceIds().map(id => JSON.parse(loose(JSON.stringify(readSource(id)))));
    walk(series.map(s => s.theme), cat);
    walk(series.map(({ theme, ...paper }) => paper), add('practice/exams', 9, 'exams'));
    const { DAILY_WORDS, GENDER_NOUNS, PAIR_DECKS } = await load('games/words');
    const { EPISODES } = await load('games/story');
    walk(DAILY_WORDS, cat);
    walk(EPISODES, cat);
    GENDER_NOUNS.forEach(([noun, , en]) => cat(en, noun));
    PAIR_DECKS.forEach(d => { walk(d.name, cat); d.words.forEach(([fr, en]) => cat(en, fr)); });

    // ── Lessons: the open ones first, then level by level ──
    let access = { visitor: { courses: [] }, free: { courses: [] } };
    try { access = JSON.parse(fs.readFileSync(path.join(root, 'learn-private', 'access.json'), 'utf8')); } catch { /* learn-pack has not run */ }
    const open = new Set(access.visitor.courses);
    const free = new Set(access.free.courses);
    const metas = new Map(COURSES.map(c => [c.id, c]));
    const rank = (id) => {
      if (open.has(id)) return 2;
      if (free.has(id)) return 3;
      const m = metas.get(id);
      if (!m) return 40;
      return 10 + LEVELS.indexOf(m.levels[0]) * 2 + (m.popular ? 0 : 1);
    };
    const ids = modulesIn('src/learn/content/courses').filter(id => metas.has(id)).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
    for (const id of ids) {
      const mod = await load(`content/courses/${id}`);
      const put = add(`courses/${id}`, rank(id), id);
      walk(mod.about, put);
      walk(mod.default, put);
    }
    const examples = JSON.parse(fs.readFileSync(path.join(root, 'src/learn/content/example-translations.json'), 'utf8'));
    for (const [fr, en] of Object.entries(examples)) add('catalog', 1, 'examples')(en, fr);

    // ── Practice ──
    const practice = async (kind, priority, values) => { for (const v of values) walk(v, add(`practice/${kind}`, priority, kind)); };
    const all = async (dir) => Promise.all(modulesIn(`src/learn/${dir}`).map(async id => (await load(`${dir}/${id}`)).default));
    await practice('texts', 9, await all('practice/texts'));
    await practice('dialogues', 9, (await all('practice/dialogues/content')).flatMap(Object.values));
    await practice('ear', 9, await all('practice/ear/courses'));
    await practice('drills', 9, await all('practice/drills/content'));
    const { c1Listening } = await load('practice/listening/c1');
    const { c2Listening } = await load('practice/listening/c2');
    await practice('listening', 9, [LISTENING, c1Listening, c2Listening]);
    await practice('dictations', 9, [DICTATIONS]);
    await practice('missions', 9, [MISSIONS]);
    // La Tour: its questions, explanations and floors.
    await practice('games', 9, [(await load('games/tower')).FLOORS]);
  } finally {
    await vite.close();
  }
  return [...units.values()].sort((a, b) => a.priority - b.priority || a.order - b.order);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const units = await extract();
  const chars = (l) => l.reduce((n, u) => n + u.en.length, 0);
  console.log(`${units.length} texts, ${chars(units).toLocaleString('en')} characters`);
  const groups = new Map();
  for (const u of units) { const g = u.group.split('/')[0]; groups.set(g, [...(groups.get(g) ?? []), u]); }
  for (const [g, l] of groups) console.log(`  ${g.padEnd(10)} ${String(l.length).padStart(7)} texts ${chars(l).toLocaleString('en').padStart(11)} characters`);
  for (const lang of LANGS) {
    const store = readStore(lang);
    const missing = units.filter(u => !store.has(u.key));
    console.log(`${lang}: ${units.length - missing.length} translated, ${missing.length} missing (${chars(missing).toLocaleString('en')} characters)`);
  }
  if (process.argv[2]) { fs.writeFileSync(process.argv[2], JSON.stringify(units)); console.log(`→ ${process.argv[2]}`); }
}
