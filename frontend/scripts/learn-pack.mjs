// Splits ALL courses and practice libraries into what the public website may
// contain (visitor tier + outlines) and what only the authenticated API may send
// (free account and Premium tiers).
//
//   node scripts/learn-pack.mjs          before `vite build` (npm run build does it)
//   node scripts/learn-pack.mjs --check  after the build: fails if any locked content leaked
//
// Access, computed from the study paths (studyPath/builder.ts):
//   visitor  (no account)  module 1 of the "Complete" A1 path
//   free     (an account)  module 1 of each study path
//   premium                every other lesson, practice exercise, dictation, and game
//
// Writes frontend/learn-private/ (never published by the web server):
//   courses/<id>.json            full lessons + tiers + audio + examples
//   practice/<kind>/<id>.json    full practice items (text, mission, dialogue, ear, doc, dictation, game)
//   public/...                   stripped public outlines + filtered audio-manifest/text-audio
//                                (a lesson: its summary points and words; a practice item: a short introduction)
//   exams/<id>.json              exam series of Practice (backend/routes/learnSeries.js)
//   books/<id>.json              the chapters of the interactive books (backend/services/learnBookPages.js)
//   course-videos.json           which video each course plays (backend/routes/learnVideo.js)
//   leak-samples.json            sentences of locked courses & practice items checked in dist/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { canadaExamQuestions } from './canada-exam-questions.mjs';
import { createLocalePacks } from './locale/pack.mjs';
import { packSeries } from './exams/pack.mjs';
import { packBooks } from './books/pack.mjs';

/** Points that give the answer of an exercise in other words (found by reading them all, 2026-12-25). */
const GIVEN_IN_OTHER_WORDS = {
  'l-voicemails-2': /vendredi midi/,
  'weather-seasons-3': /dix-huit degrés/,
  'tef26-co-03-3': /porte 64|tapis 6/,
  'tef26-ce-13-1': /15 février/,
  'tef26-co-11-2': /60 %|monthly pass|abonnements/,
  'r-short-articles-3': /200 000/,
};

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(root, 'learn-private');
const started = Date.now();

if (process.argv.includes('--check')) {
  checkOutlines(OUT);
  checkLeaks();
  process.exit(0);
}

// No file watcher: watching the whole folder (thousands of media files) held module
// loading past Vite's one-minute limit on this machine, and the script only reads once.
const vite = await createServer({ root, configFile: false, optimizeDeps: { noDiscovery: true }, logLevel: 'error', server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom' });
try {
  // The lessons first, a few at a time: ssr.ts imports every course at once, and on
  // a busy machine one of them could wait longer than the minute Vite allows.
  await vite.ssrLoadModule('/src/learn/types.ts');
  const allCourses = fs.readdirSync(path.join(root, 'src', 'learn', 'content', 'courses')).filter(f => f.endsWith('.ts'));
  for (let i = 0; i < allCourses.length; i += 12) {
    await Promise.all(allCourses.slice(i, i + 12).map(f => vite.ssrLoadModule(`/src/learn/content/courses/${f}`)));
  }
  await vite.ssrLoadModule('/src/learn/ssr.ts');
  const { buildStudyPlan } = await vite.ssrLoadModule('/src/learn/studyPath/builder.ts');
  const { STUDY_GOALS } = await vite.ssrLoadModule('/src/learn/studyPath/types.ts');
  const { COURSES } = await vite.ssrLoadModule('/src/learn/catalog.ts');
  const { lessonAudioKeys } = await vite.ssrLoadModule('/src/learn/mediaSources.ts');
  const { audioKey, normalizeForAudio, NO_AUDIO } = await vite.ssrLoadModule('/src/learn/audio.ts');
  const { courseVideoStreams } = await vite.ssrLoadModule('/src/learn/video/courseVideos.ts');
  const { PLACEMENT } = await vite.ssrLoadModule('/src/learn/content/placement.ts');
  const { GAMES } = await vite.ssrLoadModule('/src/learn/games/meta.ts');
  const { CAST, EPISODES, playerLines } = await vite.ssrLoadModule('/src/learn/games/story.ts');
  const { DAILY_WORDS, GENDER_NOUNS, PAIR_DECKS, numberCall, withArticle } = await vite.ssrLoadModule('/src/learn/games/words.ts');
  const { FLOORS: TOWER_FLOORS, towerAudio } = await vite.ssrLoadModule('/src/learn/games/tower.ts');
  const { MISSIONS, missionAudio, missionVoice } = await vite.ssrLoadModule('/src/learn/practice/missions.ts');
  const { LISTENING } = await vite.ssrLoadModule('/src/learn/practice/listening/catalog.ts');
  const { c1Listening } = await vite.ssrLoadModule('/src/learn/practice/listening/c1.ts');
  const { c2Listening } = await vite.ssrLoadModule('/src/learn/practice/listening/c2.ts');
  const { LISTENING_VOICES, passageAudio, questionAudio } = await vite.ssrLoadModule('/src/learn/practice/listening/types.ts');
  const { DICTATIONS } = await vite.ssrLoadModule('/src/learn/practice/dictation/catalog.ts');
  const { DICTATION_VOICES } = await vite.ssrLoadModule('/src/learn/practice/dictation/types.ts');
  const { countWords } = await vite.ssrLoadModule('/src/learn/practice/dictation/diff.ts');
  const { DRILLS } = await vite.ssrLoadModule('/src/learn/practice/drills/meta.ts');

  // ── 1. The access lists, from module 1 of each path ──
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const empty = () => ({ courses: new Set(), ladders: new Map(), items: new Set() });
  const visitor = empty();
  const free = empty();
  const addStep = (lists, step) => {
    const src = step.source;
    if (src.type === 'course') lists.courses.add(src.id);
    else if (src.type === 'ladder') {
      if (!lists.ladders.has(src.id)) lists.ladders.set(src.id, new Set());
      lists.ladders.get(src.id).add(src.level);
    } else if (src.id) lists.items.add(`${src.type}:${src.id}`);
  };
  for (const lang of ['en', 'fr']) {
    for (const goal of STUDY_GOALS) {
      for (const level of LEVELS) {
        const plan = buildStudyPlan(goal, level, lang);
        const first = plan.modules[0];
        if (!first) continue;
        first.steps.forEach(s => addStep(free, s));
        if (goal === 'complete' && level === 'A1') first.steps.forEach(s => addStep(visitor, s));
      }
    }
  }
  // Grammar and vocabulary practice: its own list says which ones open the collection.
  DRILLS.forEach(d => { if (d.open) (d.open === 'visitor' ? visitor : free).items.add(`drill:${d.id}`); });
  visitor.courses.forEach(c => free.courses.add(c));
  visitor.items.forEach(i => free.items.add(i));
  visitor.ladders.forEach((lv, c) => { if (!free.ladders.has(c)) free.ladders.set(c, new Set()); lv.forEach(l => free.ladders.get(c).add(l)); });

  const tierOf = (courseId, lesson) => {
    if (visitor.courses.has(courseId) || (lesson.level && visitor.ladders.get(courseId)?.has(lesson.level))) return 'visitor';
    if (free.courses.has(courseId) || (lesson.level && free.ladders.get(courseId)?.has(lesson.level))) return 'free';
    return 'premium';
  };
  const itemTierOf = (kind, id) => {
    const key = `${kind}:${id}`;
    if (visitor.items.has(key)) return 'visitor';
    if (free.items.has(key)) return 'free';
    return 'premium';
  };

  // ── 2. Shared helpers & output folders ──
  const manifestPath = path.join(root, 'src/learn/audio-manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const recorded = new Set(manifest.keys);
  const sealed = new Set(manifest.sealed || []);
  const examples = JSON.parse(fs.readFileSync(path.join(root, 'src/learn/content/example-translations.json'), 'utf8'));
  const textAudioAll = JSON.parse(fs.readFileSync(path.join(root, 'src/learn/practice/text-audio.json'), 'utf8'));

  const keyFor = (text, voice = 'f') => {
    const t = normalizeForAudio(text);
    if (!t || NO_AUDIO.has(t)) return null;
    const k = audioKey(t, voice);
    return recorded.has(k) ? k : null;
  };
  const collectKeys = (pairs) => {
    const s = new Set();
    for (const [text, voice] of pairs) {
      const k = keyFor(text, voice);
      if (k) s.add(k);
    }
    return [...s];
  };

  const courseFiles = fs.readdirSync(path.join(root, 'src/learn/content/courses')).filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3));
  const published = new Set(COURSES.map(c => c.id));
  const courseMetaMap = new Map(COURSES.map(c => [c.id, c]));
  const courseLessonsMap = new Map();
  const readingTextsMap = new Map();

  removeDir(`${OUT}.tmp`);
  const TMP = `${OUT}.tmp`;
  fs.mkdirSync(path.join(TMP, 'courses'), { recursive: true });
  for (const kind of ['text', 'mission', 'dialogue', 'ear', 'doc', 'dictation', 'drill', 'game']) {
    fs.mkdirSync(path.join(TMP, 'practice', kind), { recursive: true });
  }
  for (const dir of ['courses', 'practice/texts', 'practice/ear', 'practice/drills', 'practice/dialogues', 'practice/intros']) {
    fs.mkdirSync(path.join(TMP, 'public', dir), { recursive: true });
  }

  const lockedKeys = new Set();
  const openKeys = new Set();
  const alwaysPublicAudio = new Set();
  const publicExamples = {};
  const lockedTexts = [];
  const openTexts = [];
  const publishedTexts = [];
  const sampled = [];
  const counts = { visitor: 0, free: 0, premium: 0 };
  const practiceCounts = { visitor: 0, free: 0, premium: 0 };
  const noteCounts = { lessons: 0, points: 0, kept: 0, none: [] };
  // Hindi and Punjabi, behind the same wall as the lessons (locale/pack.mjs).
  const locales = createLocalePacks();

  // Everything of a locked item that could be looked for in the public files. Which
  // sentences are kept is decided at the end (section 7), once all that is public is known.
  const addSamples = (courseLabel, itemLabel, bodyObj, excludeObj = null, max = 6) => {
    const exclude = excludeObj ? JSON.stringify(excludeObj) : '';
    sampled.push({ course: courseLabel, lesson: itemLabel, max, texts: sampleTexts(bodyObj).filter(t => !exclude.includes(t)) });
  };

  // ── 3. Pack every course ──
  for (const id of courseFiles) {
    const mod = await vite.ssrLoadModule(`/src/learn/content/courses/${id}.ts`);
    const lessons = mod.default;
    courseLessonsMap.set(id, lessons);
    const ids = new Set();
    for (const l of lessons) {
      if (ids.has(l.id)) throw new Error(`course ${id}: two lessons share the id ${l.id}`);
      ids.add(l.id);
    }
    const tiers = Object.fromEntries(lessons.map(l => [l.id, tierOf(id, l)]));
    lessons.forEach(l => { if (published.has(id)) counts[tiers[l.id]]++; });
    const audio = {};
    for (const l of lessons) {
      const keys = lessonAudioKeys(l).filter(k => recorded.has(k));
      audio[l.id] = keys;
      keys.forEach(k => (tiers[l.id] === 'visitor' ? openKeys : lockedKeys).add(k));
      (tiers[l.id] === 'visitor' ? openTexts : lockedTexts).push(JSON.stringify(l.steps));
    }
    const allOpen = lessons.every(l => tiers[l.id] === 'visitor');
    publishedTexts.push(JSON.stringify(mod.about ?? null));
    const fullJson = JSON.stringify(lessons);
    const courseExamples = Object.fromEntries(Object.entries(examples).filter(([fr]) => fullJson.includes(JSON.stringify(fr).slice(1, -1))));
    if (allOpen) {
      Object.assign(publicExamples, courseExamples);
      locales.course(id, { about: mod.about, lessons, tiers });
      continue;
    }
    // The outline of a locked lesson: what it teaches, its summary and its words. Of an
    // exercise, only the kind; a summary point that gives one away stays with the lesson.
    const outline = lessons.map(l => {
      if (tiers[l.id] === 'visitor') return l;
      const points = openPoints(l, lessons);
      if (published.has(id)) {
        noteCounts.lessons++;
        noteCounts.points += points.length;
        noteCounts.kept += l.notes.points.length - points.length;
        if (!points.length) noteCounts.none.push(l.id);
      }
      return {
        id: l.id, slug: l.slug, title: l.title, summary: l.summary, objectives: l.objectives, minutes: l.minutes,
        ...(l.level ? { level: l.level } : {}),
        steps: l.steps.map(s => ({ kind: s.kind })),
        notes: { points, ...(l.notes.vocab?.length ? { vocab: l.notes.vocab } : {}) },
        locked: tiers[l.id],
      };
    });
    fs.writeFileSync(path.join(TMP, 'public', 'courses', `${id}.json`), JSON.stringify({ about: mod.about ?? null, lessons: outline }));
    locales.course(id, { outline, about: mod.about, lessons, tiers, examples: courseExamples });
    publishedTexts.push(JSON.stringify(outline));
    fs.writeFileSync(path.join(TMP, 'courses', `${id}.json`), JSON.stringify({
      id, about: mod.about ?? null, lessons, tiers, audio,
      sealed: [...new Set(Object.values(audio).flat())].filter(k => sealed.has(k)),
      examples: courseExamples,
    }));
    lessons.forEach((l, i) => {
      if (tiers[l.id] === 'visitor') return;
      const open = outline[i];
      addSamples(id, l.id, [l.steps, l.notes.points.filter(p => !open.notes.points.includes(p))], [l.title, l.summary, l.objectives, open.notes]);
    });
  }

  // ── 4. Pack ALL Practice Content (Texts, Missions, Dialogues, Ear, Listening, Dictations) ──
  // What the page of a locked item may say about it: the introduction the exercise itself
  // starts with (practiceIntro), never a sentence of the exercise. In Hindi and Punjabi too.
  const introOf = (kind, id, item) => {
    const cut = [];   // the texts shown without all their paragraphs: their translations lose the same ones
    const intro = practiceIntro(kind, item, cut);
    publishedTexts.push(JSON.stringify(intro));
    locales.intro(kind, id, intro, cut);
    return intro;
  };
  // Dictations and listening documents are listed in one file, read by every page of the
  // learning space: their introductions have a file of their own, read when one is opened.
  const intros = { dictation: {}, doc: {} };

  // 4a. Reading texts + text-audio.json
  const publicTextAudio = {};
  const textFiles = fs.readdirSync(path.join(root, 'src/learn/practice/texts')).filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3));
  for (const id of textFiles) {
    const text = (await vite.ssrLoadModule(`/src/learn/practice/texts/${id}.ts`)).default;
    readingTextsMap.set(id, text);
    const tier = itemTierOf('text', id);
    practiceCounts[tier]++;
    locales.practice('text', id, text, tier);
    const keys = collectKeys([...text.glossary.map(g => [g.fr, 'f']), ...text.focus.examples.map(e => [e.fr, 'f'])]);
    if (tier === 'visitor') {
      keys.forEach(k => openKeys.add(k));
      if (textAudioAll[id]) publicTextAudio[id] = textAudioAll[id];
      openTexts.push(JSON.stringify(text));
    } else {
      keys.forEach(k => lockedKeys.add(k));
      lockedTexts.push(JSON.stringify(text));
      fs.writeFileSync(path.join(TMP, 'public', 'practice', 'texts', `${id}.json`), JSON.stringify({ id, locked: tier, intro: introOf('text', id, text) }));
      fs.writeFileSync(path.join(TMP, 'practice', 'text', `${id}.json`), JSON.stringify({
        id, tier, data: text,
        audio: { keys, sealed: keys.filter(k => sealed.has(k)) },
        textAudio: textAudioAll[id] ?? null,
      }));
      addSamples('practice/text', id, [text.paras, text.questions, text.focus.body, text.focus.examples], { id }, 12);
    }
  }
  fs.writeFileSync(path.join(TMP, 'public', 'practice', 'text-audio.json'), JSON.stringify(publicTextAudio));

  // 4b. Ear courses
  const earFiles = fs.readdirSync(path.join(root, 'src/learn/practice/ear/courses')).filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3));
  for (const id of earFiles) {
    const course = (await vite.ssrLoadModule(`/src/learn/practice/ear/courses/${id}.ts`)).default;
    const tier = itemTierOf('ear', id);
    practiceCounts[tier]++;
    locales.practice('ear', id, course, tier);
    const pairs = [
      ...course.examples.flatMap(e => (e.natural ? [[e.say, e.voice], [e.natural, e.voice]] : [[e.say, e.voice]])),
      ...course.items.map(it => [it.say, it.voice]),
    ];
    const keys = collectKeys(pairs);
    if (tier === 'visitor') {
      keys.forEach(k => openKeys.add(k));
      openTexts.push(JSON.stringify(course));
    } else {
      keys.forEach(k => lockedKeys.add(k));
      lockedTexts.push(JSON.stringify(course));
      fs.writeFileSync(path.join(TMP, 'public', 'practice', 'ear', `${id}.json`), JSON.stringify({ id, locked: tier, intro: introOf('ear', id, course) }));
      fs.writeFileSync(path.join(TMP, 'practice', 'ear', `${id}.json`), JSON.stringify({
        id, tier, data: course,
        audio: { keys, sealed: keys.filter(k => sealed.has(k)) },
      }));
      addSamples('practice/ear', id, [course.items, course.rule, course.examples], { id }, 10);
    }
  }

  // 4b2. Grammar and vocabulary practice
  const drillMeta = new Map(DRILLS.map(d => [d.id, d]));
  const drillFiles = fs.readdirSync(path.join(root, 'src/learn/practice/drills/content')).filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3));
  for (const id of drillFiles) {
    if (!drillMeta.has(id)) throw new Error(`practice/drills/content/${id}.ts is not in practice/drills/meta.ts`);
    const drill = (await vite.ssrLoadModule(`/src/learn/practice/drills/content/${id}.ts`)).default;
    if (drill.id !== id) throw new Error(`practice/drills/content/${id}.ts says id ${drill.id}`);
    const tier = itemTierOf('drill', id);
    practiceCounts[tier]++;
    locales.practice('drill', id, drill, tier);
    if (tier === 'visitor') {
      openTexts.push(JSON.stringify(drill));
    } else {
      lockedTexts.push(JSON.stringify(drill));
      fs.writeFileSync(path.join(TMP, 'public', 'practice', 'drills', `${id}.json`), JSON.stringify({ id, locked: tier, intro: introOf('drill', id, drill) }));
      fs.writeFileSync(path.join(TMP, 'practice', 'drill', `${id}.json`), JSON.stringify({
        id, tier, data: drill,
        audio: { keys: [], sealed: [] },
      }));
      addSamples('practice/drill', id, [drill.steps, drill.exam, drill.memo.examples, drill.memo.table], { id }, 12);
    }
  }

  // 4b3. Exam series: the papers go to the server, the site only has their list
  const seriesCount = packSeries(TMP, addSamples);

  // 4b4. The books: every chapter goes to the server, which knows how many are free
  const books = await packBooks(vite, root, TMP, addSamples);
  books.voices.forEach(k => lockedKeys.add(k));

  // 4c. Dialogues (grouped per theme file)
  const dialogueThemes = fs.readdirSync(path.join(root, 'src/learn/practice/dialogues/content')).filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3));
  for (const theme of dialogueThemes) {
    const mod = (await vite.ssrLoadModule(`/src/learn/practice/dialogues/content/${theme}.ts`)).default;
    const pub = {};
    let anyLocked = false;
    for (const [id, dlg] of Object.entries(mod)) {
      const tier = itemTierOf('dialogue', id);
      practiceCounts[tier]++;
      locales.practice('dialogue', id, dlg, tier);
      const keys = collectKeys(dlg.lines.map(l => [l.fr, dlg.speakers[l.who].voice]));
      if (tier === 'visitor') {
        pub[id] = dlg;
        keys.forEach(k => openKeys.add(k));
        openTexts.push(JSON.stringify(dlg));
      } else {
        anyLocked = true;
        pub[id] = { id, locked: tier, intro: introOf('dialogue', id, dlg) };
        keys.forEach(k => lockedKeys.add(k));
        lockedTexts.push(JSON.stringify(dlg));
        fs.writeFileSync(path.join(TMP, 'practice', 'dialogue', `${id}.json`), JSON.stringify({
          id, tier, data: dlg,
          audio: { keys, sealed: keys.filter(k => sealed.has(k)) },
        }));
        addSamples('practice/dialogue', id, [dlg.lines, dlg.questions], { id }, 10);
      }
    }
    if (anyLocked) {
      fs.writeFileSync(path.join(TMP, 'public', 'practice', 'dialogues', `${theme}.json`), JSON.stringify(pub));
    }
  }

  // 4d. Reading Missions
  const pubMissions = [];
  for (const m of MISSIONS) {
    const tier = itemTierOf('mission', m.id);
    practiceCounts[tier]++;
    locales.practice('mission', m.id, m, tier);
    const keys = collectKeys(m.documents.map(d => [missionAudio(d), missionVoice(d)]));
    if (tier === 'visitor') {
      pubMissions.push(m);
      keys.forEach(k => openKeys.add(k));
      openTexts.push(JSON.stringify(m));
    } else {
      keys.forEach(k => lockedKeys.add(k));
      lockedTexts.push(JSON.stringify(m));
      pubMissions.push({
        id: m.id, level: m.level, minutes: m.minutes,
        title: m.title, summary: m.summary, brief: m.brief,
        recipient: m.recipient, documents: [], documentCount: m.documents.length,
        tip: { en: '', fr: '' }, locked: tier,
      });
      fs.writeFileSync(path.join(TMP, 'practice', 'mission', `${m.id}.json`), JSON.stringify({
        id: m.id, tier, data: m,
        audio: { keys, sealed: keys.filter(k => sealed.has(k)) },
      }));
      addSamples('practice/mission', m.id, [m.documents, m.tip], [m.title, m.summary, m.brief], 10);
    }
  }
  fs.writeFileSync(path.join(TMP, 'public', 'practice', 'missions.json'), JSON.stringify(pubMissions));
  publishedTexts.push(JSON.stringify(pubMissions));

  // 4e. Listening documents (catalog, c1, c2)
  const allDocs = new Map();
  for (const e of [...LISTENING.filter(x => !x.lazy), ...c1Listening, ...c2Listening]) {
    allDocs.set(e.id, e);
  }
  for (const e of allDocs.values()) {
    const tier = itemTierOf('doc', e.id);
    practiceCounts[tier]++;
    locales.practice('doc', e.id, e, tier);
    const pairs = [
      ...LISTENING_VOICES.map(v => [passageAudio(e), v]),
      ...e.segments.map(seg => [seg, e.voice]),
      ...e.questions.map(q => [questionAudio(q), e.voice]),
    ];
    const keys = collectKeys(pairs);
    if (tier === 'visitor') {
      keys.forEach(k => openKeys.add(k));
      openTexts.push(JSON.stringify(e));
    } else {
      keys.forEach(k => lockedKeys.add(k));
      lockedTexts.push(JSON.stringify(e));
      fs.writeFileSync(path.join(TMP, 'practice', 'doc', `${e.id}.json`), JSON.stringify({
        id: e.id, tier, data: e,
        audio: { keys, sealed: keys.filter(k => sealed.has(k)) },
      }));
      intros.doc[e.id] = introOf('doc', e.id, e);
      addSamples('practice/doc', e.id, [e.segments, e.questions, e.outline, e.expressions], [e.title, e.summary, e.format], 10);
    }
  }
  const stubDoc = (e, tier) => ({
    id: e.id, level: e.level, format: e.format, title: e.title, summary: e.summary,
    goal: { en: '', fr: '' }, strategy: { en: '', fr: '' },
    voice: e.voice, segments: [], questions: [],
    count: e.count ?? e.questions.length, lazy: true,
    ...(tier !== 'visitor' ? { locked: tier } : {}),
  });
  const pubCatalog = LISTENING.map(e => ((itemTierOf('doc', e.id) === 'visitor' && !e.lazy) ? e : stubDoc(e, itemTierOf('doc', e.id))));
  const pubC1 = c1Listening.map(e => (itemTierOf('doc', e.id) === 'visitor' ? e : stubDoc(e, itemTierOf('doc', e.id))));
  const pubC2 = c2Listening.map(e => (itemTierOf('doc', e.id) === 'visitor' ? e : stubDoc(e, itemTierOf('doc', e.id))));
  fs.writeFileSync(path.join(TMP, 'public', 'practice', 'listening-catalog.json'), JSON.stringify(pubCatalog));
  fs.writeFileSync(path.join(TMP, 'public', 'practice', 'listening-c1.json'), JSON.stringify(pubC1));
  fs.writeFileSync(path.join(TMP, 'public', 'practice', 'listening-c2.json'), JSON.stringify(pubC2));
  publishedTexts.push(JSON.stringify(pubCatalog));

  // 4f. Dictations
  const pubDictations = [];
  for (const d of DICTATIONS) {
    const tier = itemTierOf('dictation', d.id);
    practiceCounts[tier]++;
    locales.practice('dictation', d.id, d, tier);
    const pairs = DICTATION_VOICES.flatMap(v => [[d.text, v], ...d.rules.flatMap(r => r.examples.map(ex => [ex.fr, v]))]);
    const keys = collectKeys(pairs);
    if (tier === 'visitor') {
      pubDictations.push(d);
      keys.forEach(k => openKeys.add(k));
      openTexts.push(JSON.stringify(d));
    } else {
      keys.forEach(k => lockedKeys.add(k));
      lockedTexts.push(JSON.stringify(d));
      pubDictations.push({
        id: d.id, slug: d.slug, title: d.title, subtitle: d.subtitle, level: d.level,
        ...(d.method ? { method: d.method } : {}),
        theme: d.theme, focus: d.focus, image: d.image, minutes: d.minutes,
        wordCount: countWords(d.text),
        text: '', translation: '', blanks: [], traps: [], rules: [], locked: tier,
      });
      fs.writeFileSync(path.join(TMP, 'practice', 'dictation', `${d.id}.json`), JSON.stringify({
        id: d.id, tier, data: d,
        audio: { keys, sealed: keys.filter(k => sealed.has(k)) },
      }));
      intros.dictation[d.id] = introOf('dictation', d.id, d);
      addSamples('practice/dictation', d.id, [d.text, d.translation, d.rules, d.traps], [d.title, d.subtitle, d.theme, d.focus], 6);
    }
  }
  fs.writeFileSync(path.join(TMP, 'public', 'practice', 'dictations.json'), JSON.stringify(pubDictations));
  publishedTexts.push(JSON.stringify(pubDictations));
  fs.writeFileSync(path.join(TMP, 'public', 'practice', 'intros', 'dictation.json'), JSON.stringify(intros.dictation));
  fs.writeFileSync(path.join(TMP, 'public', 'practice', 'intros', 'listening.json'), JSON.stringify(intros.doc));

  // 4g. Games (server tier verification + game audio keys)
  const gamePairs = {
    story: EPISODES.flatMap(ep => [
      ...ep.beats.filter(bt => bt.k === 'say' || bt.k === 'listen').map(bt => [bt.fr, CAST[bt.who].voice]),
      ...playerLines(ep).flatMap(l => [[l, 'f'], [l, 'm']]),
    ]),
    gender: GENDER_NOUNS.map(([noun, g]) => [withArticle(noun, g), 'f']),
    numbers: Array.from({ length: 101 }, (_, n) => [numberCall(n), 'f']),
    pairs: PAIR_DECKS.flatMap(d => d.words.map(([fr]) => [fr, 'f'])),
    daily: DAILY_WORDS.map(w => [w.ex, 'f']),
    tower: towerAudio(),
  };
  for (const g of GAMES) {
    const tier = itemTierOf('game', g.id);
    const keys = collectKeys(gamePairs[g.id] || []);
    // La Tour's questions in Hindi and Punjabi come with the game, like a lesson.
    if (g.id === 'tower') locales.practice('game', g.id, TOWER_FLOORS, tier);
    if (tier === 'visitor') {
      keys.forEach(k => alwaysPublicAudio.add(k));
    } else {
      keys.forEach(k => lockedKeys.add(k));
      fs.writeFileSync(path.join(TMP, 'practice', 'game', `${g.id}.json`), JSON.stringify({
        id: g.id, tier, data: null,
        audio: { keys, sealed: [] },
      }));
    }
  }

  // ── 4h. Private Study-Path Module Manifest & Question Pools (server-only) ──
  const toBi = (v) => (typeof v === 'string' ? { en: v, fr: v } : (v && typeof v === 'object' ? { en: String(v.en ?? v.fr ?? ''), fr: String(v.fr ?? v.en ?? '') } : { en: '', fr: '' }));
  const cleanStr = (s) => String(s || '').replace(/\s+/g, ' ').trim();
  const sectionOfCategory = (cat) => {
    if (cat === 'grammar' || cat === 'conjugation' || cat === 'verbs' || cat === 'spelling') return 'grammar';
    if (cat === 'expressions' || cat === 'beginner' || cat === 'pronunciation') return 'vocabulary';
    if (cat === 'reading') return 'reading';
    return 'applied';
  };
  const AUDIO_PROMPT_RE = /écoutez|entendez|quelle phrase.*entend|what you hear|listen carefully|listen and|audio only/i;

  const collectModulePool = (steps, examSkill) => {
    const raw = [];
    const seen = new Set();
    const pushQ = (q) => {
      const pKey = cleanStr(q.prompt.fr || q.prompt.en).toLowerCase();
      if (!pKey || q.options.length < 3) return;
      if (q.answer < 0 || q.answer >= q.options.length) return;
      const sig = `${pKey}|${[...q.options].map(o => o.toLowerCase()).sort().join('|')}`;
      if (seen.has(sig)) return;
      seen.add(sig);
      raw.push(q);
    };

    for (const step of steps) {
      const src = step.source;
      if (src.type === 'course' || src.type === 'ladder') {
        const meta = courseMetaMap.get(src.id);
        const lessons = courseLessonsMap.get(src.id) || [];
        const list = src.type === 'ladder'
          ? lessons.filter(l => l.level === src.level)
          : examSkill ? lessons.slice(0, src.lessonCount) : lessons;
        for (const lesson of list) {
          for (const st of lesson.steps || []) {
            if (st.kind === 'mcq') {
              const key = examSkill && st.listen && st.audio ? keyFor(st.audio, st.voice) : null;
              const recording = key ? { key, sealed: sealed.has(key) } : null;
              if (st.listen && !recording) continue;
              const pBi = toBi(st.prompt);
              if (!recording && AUDIO_PROMPT_RE.test(`${pBi.en} ${pBi.fr}`) && !st.fr && !st.doc) continue;
              const options = (st.options || []).map(o => cleanStr(typeof o === 'string' ? o : (o.fr ?? o.en ?? '')));
              if (options.some(o => !o) || new Set(options).size !== options.length) continue;
              const passage = st.doc && !recording ? String(st.doc.text || '').trim() : undefined;
              const frLine = st.fr && !recording ? cleanStr(st.fr) : '';
              const prompt = {
                en: frLine ? `${cleanStr(pBi.en)}\n« ${frLine} »` : cleanStr(pBi.en),
                fr: frLine ? `${cleanStr(pBi.fr)}\n« ${frLine} »` : cleanStr(pBi.fr),
              };
              const explain = st.explain ? toBi(st.explain) : { en: '', fr: '' };
              pushQ({
                section: recording ? 'listening'
                  : examSkill === 'writing' || examSkill === 'speaking' ? examSkill
                  : st.doc || examSkill === 'reading' ? 'reading'
                  : examSkill === 'grammar' ? 'grammar' : sectionOfCategory(meta?.category),
                prompt,
                ...(recording ? { audio: recording } : {}),
                ...(passage ? { passage, ...(st.doc?.title ? { passageTitle: toBi(st.doc.title) } : {}) } : {}),
                options,
                answer: st.answer,
                explain,
              });
            } else if (st.kind === 'fill' && !st.strict) {
              const txt = cleanStr(st.text || '');
              const blanks = txt.split('___').length - 1;
              const choiceList = blanks === 1 && Array.isArray(st.choices?.[0]) ? st.choices[0].map(c => cleanStr(c)) : [];
              const canonical = cleanStr(st.answers?.[0]?.[0] || '');
              const ansIdx = choiceList.indexOf(canonical);
              if (blanks === 1 && choiceList.length >= 3 && ansIdx >= 0 && new Set(choiceList).size === choiceList.length) {
                const pBi = toBi(st.prompt);
                const explain = st.explain ? toBi(st.explain) : { en: '', fr: '' };
                pushQ({
                  section: examSkill === 'writing' || examSkill === 'speaking' ? examSkill : 'grammar',
                  prompt: {
                    en: `${cleanStr(pBi.en) || 'Complete the sentence.'}\n« ${txt} »`,
                    fr: `${cleanStr(pBi.fr) || 'Complétez la phrase.'}\n« ${txt} »`,
                  },
                  options: choiceList,
                  answer: ansIdx,
                  explain,
                });
              }
            }
          }
        }
      } else if (src.type === 'text') {
        const text = readingTextsMap.get(src.id);
        if (text && Array.isArray(text.questions)) {
          const fullPassage = (text.paras || [])
            .map(p => (p.s || []).map(pair => pair[0]).join(' '))
            .filter(Boolean)
            .join('\n\n')
            .slice(0, 1200)
            .trim();
          for (const q of text.questions) {
            const options = (q.options || []).map(o => cleanStr(o));
            if (options.some(o => !o) || new Set(options).size !== options.length) continue;
            pushQ({
              section: 'reading',
              prompt: q.qEn ? { en: cleanStr(q.qEn), fr: cleanStr(q.q) } : { en: cleanStr(q.q), fr: cleanStr(q.q) },
              passage: fullPassage,
              options,
              answer: q.answer,
              explain: q.explain ? toBi(q.explain) : { en: '', fr: '' },
            });
          }
        }
      }
    }
    return raw.slice(0, 30);
  };

  // Sample from every assigned course before taking a second question from it.
  const collectExamModulePool = (steps, skill) => {
    const pools = steps.map(step => collectModulePool([step], skill));
    return Array.from({ length: Math.max(0, ...pools.map(pool => pool.length)) }, (_, i) =>
      pools.flatMap(pool => pool[i] ? [pool[i]] : [])
    ).flat();
  };

  const pathModules = {};
  for (const goal of STUDY_GOALS) {
    for (const level of LEVELS) {
      const planEn = buildStudyPlan(goal, level, 'en');
      const planFr = buildStudyPlan(goal, level, 'fr');
      pathModules[`${goal}:${level}`] = planEn.modules.map((modEn, i) => {
        const modFr = planFr.modules[i] || modEn;
        return {
          id: modEn.id,
          index: modEn.index,
          title: { en: modEn.title, fr: modFr.title },
          theme: { en: modEn.theme, fr: modFr.theme },
          stepCount: modEn.steps.length,
          ...(modEn.examSkill ? { examSkill: modEn.examSkill } : {}),
          questionPool: modEn.examSkill
            ? [...collectExamModulePool(modEn.steps, modEn.examSkill), ...(canadaExamQuestions[modEn.id] ?? [])]
            : collectModulePool(modEn.steps),
        };
      });
      if (goal === 'tcf' || goal === 'tef') {
        const modules = pathModules[`${goal}:${level}`];
        const pool = modules.flatMap(module => module.questionPool);
        const uniquePrompts = questions => new Set(questions.map(q => q.prompt.fr.trim().toLowerCase())).size;
        for (const module of modules) {
          if (uniquePrompts(module.questionPool) < 5) throw new Error(`Insufficient questions for ${module.id}`);
        }
        for (const section of ['listening', 'reading', 'writing', 'speaking']) {
          if (uniquePrompts(pool.filter(q => q.section === section)) < 5) {
            throw new Error(`Insufficient ${section} questions for the ${goal} ${level} final`);
          }
        }
      }
    }
  }
  fs.writeFileSync(path.join(TMP, 'path-modules.json'), JSON.stringify({ generatedAt: new Date().toISOString(), paths: pathModules }));

  // ── 5. Recordings: keep ONLY open visitor + Hub/Placement demo recordings in public audio-manifest.json ──
  const hubDemoPhrases = [
    'un croissant', 'une croissant', 'des croissant',
    'Je voudrais un café, s’il vous plaît.',
    'Je suis allé à Paris.',
  ];
  for (const k of collectKeys([
    ...PLACEMENT.filter(q => q.audio).map(q => [q.audio, 'f']),
    ...hubDemoPhrases.map(p => [p, 'f']),
  ])) alwaysPublicAudio.add(k);

  const hidden = new Set([...lockedKeys].filter(k => !openKeys.has(k) && !alwaysPublicAudio.has(k)));
  const publicManifest = {
    ...manifest,
    keys: manifest.keys.filter(k => !hidden.has(k)),
    ...(manifest.sealed ? { sealed: manifest.sealed.filter(k => !hidden.has(k)) } : {}),
  };
  fs.writeFileSync(path.join(TMP, 'public', 'audio-manifest.json'), JSON.stringify(publicManifest));
  fs.writeFileSync(path.join(TMP, 'hidden-audio.json'), JSON.stringify({ keys: [...hidden] }));

  // Example translations used by no locked lesson stay public.
  const lockedJoined = lockedTexts.join('\n');
  for (const [fr, en] of Object.entries(examples)) {
    if (!lockedJoined.includes(JSON.stringify(fr).slice(1, -1))) publicExamples[fr] = en;
  }
  fs.writeFileSync(path.join(TMP, 'public', 'example-translations.json'), JSON.stringify(publicExamples));

  // ── 5b. The same content in Hindi and Punjabi ──
  const localeReport = locales.write(TMP, { quiz: pathModules, examples, publicExamples });

  // ── 6. The access lists (public: the website shows locks with them) ──
  const lists = (l) => ({
    courses: [...l.courses].sort(),
    ladders: Object.fromEntries([...l.ladders].map(([c, v]) => [c, [...v].sort()])),
    items: [...l.items].sort(),
  });
  const accessMap = { generated: true, visitor: lists(visitor), free: lists(free) };
  fs.writeFileSync(path.join(TMP, 'public', 'access.json'), JSON.stringify(accessMap));
  fs.writeFileSync(path.join(TMP, 'access.json'), JSON.stringify({ ...accessMap, generated_at: new Date().toISOString() }, null, 1));

  // ── 6b. Which video each course plays: the server checks it before it sends a video ──
  fs.writeFileSync(path.join(TMP, 'course-videos.json'), JSON.stringify(courseVideoStreams()));

  // ── 7. Leak samples: never a sentence that is also public somewhere ──
  const publicCorpus = [openTexts.join('\n'), publishedTexts.join('\n'), JSON.stringify(publicExamples), publicSourceText(visitor, root)].join('\n');
  // Also as a page shows it, without the marks of bold and highlighted words.
  const publicShown = publicCorpus.replace(/\*\*|__/g, '');
  const candidates = [...new Set(sampled.flatMap(s => s.texts))];
  const findCandidates = createTextFinder(candidates);
  const alsoPublic = new Set([publicCorpus, publicShown].flatMap(findCandidates).map(i => candidates[i]));
  // From the beginning to the end of each item, not only its first sentences.
  const finalSamples = sampled.flatMap(({ course, lesson, max, texts }) =>
    spread(texts.filter(t => !alsoPublic.has(t)), max).map(text => ({ course, lesson, text })));
  const without = sampled.length - new Set(finalSamples.map(s => `${s.course}/${s.lesson}`)).size;
  fs.writeFileSync(path.join(TMP, 'leak-samples.json'), JSON.stringify(finalSamples));

  // ── 8. The public files hold what is allowed, and nothing else ──
  checkOutlines(TMP);

  removeDir(`${OUT}.old`);
  if (fs.existsSync(OUT)) moveDir(OUT, `${OUT}.old`);
  moveDir(TMP, OUT);
  removeDir(`${OUT}.old`);

  console.log(`✓ Learn access: ${counts.visitor} lessons open to visitors, ${counts.free} with a free account, ${counts.premium} Premium`);
  console.log(`  Practice: ${practiceCounts.visitor} visitor, ${practiceCounts.free} free, ${practiceCounts.premium} Premium; ${seriesCount} exam series; ${books.books} books (${books.chapters} chapters); ${hidden.size} recordings kept off the public list; ${finalSamples.length} leak samples (${((Date.now() - started) / 1000).toFixed(1)}s)`);
  console.log(`  Summaries: ${noteCounts.points} points shown on ${noteCounts.lessons} locked lessons, ${noteCounts.kept} that give an exercise away kept with the lesson; ${noteCounts.none.length} lessons without a public point${without ? `; ${without} locked items without a sample` : ''}`);
  console.log(`  ${localeReport}`);
} finally {
  await vite.close();
}

function moveDir(from, to) {
  for (let i = 0; i < 6; i++) {
    try { fs.renameSync(from, to); return; } catch (err) {
      if (err.code !== 'EPERM' && err.code !== 'EBUSY' && err.code !== 'EACCES') throw err;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 400);
    }
  }
  fs.cpSync(from, to, { recursive: true });
  removeDir(from);
}

function removeDir(dir) {
  try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch (err) {
    console.warn(`  (could not remove ${path.basename(dir)} yet: ${err.code}; it is replaced on the next run)`);
  }
}

/** Every text inside a content. */
function textsIn(v) {
  const out = [];
  const visit = (x) => {
    if (typeof x === 'string') out.push(x);
    else if (Array.isArray(x)) x.forEach(visit);
    else if (x && typeof x === 'object') Object.values(x).forEach(visit);
  };
  visit(v);
  return out;
}

/** A text without its marks, quotes, capitals and final stop: two ways of writing the same sentence become equal. */
function plain(s) {
  return s.replace(/\*\*|__/g, '').replace(/[«»"“”‹›{}~‿↗↘]/g, '').replace(/'/g, '’').replace(/\s+/g, ' ').replace(/\s+(?=[?!:;.,])/g, '')
    .trim().toLowerCase().replace(/[.!?…\s]+$/, '');
}

/** Do these two texts have `n` characters in a row in common? */
function shareRun(a, b, n) {
  for (let i = 0; i + n <= a.length; i++) if (b.includes(a.slice(i, i + n))) return true;
  return false;
}

/** What the learner has to find, write or understand by ear in an exercise. */
function rightAnswers(s) {
  switch (s.kind) {
    case 'mcq': {
      const right = textsIn(s.options[s.answer]);
      return [...right, ...(s.fr ? right.map(o => s.fr.replace('___', () => o)) : []), ...(s.audio ? [s.audio] : [])];
    }
    case 'fill': { let i = 0; return [s.text.replace(/___/g, () => s.answers[i++]?.[0] ?? '')]; }
    case 'order': return [s.words.join(' '), ...(s.alt ?? []).map(w => (Array.isArray(w) ? w.join(' ') : w))];
    case 'dictation': case 'speak': return [s.text];
    case 'write': return s.model ? [s.model] : [];
    case 'dialogue': return s.lines.flatMap(l => textsIn('choose' in l ? l.choose.options[l.choose.answer] : l.fr));
    default: return [];
  }
}

/**
 * The summary points of a locked lesson that everybody may read. Most of them say the rule
 * again. A few lessons (the TCF labs above all) write their summary with the exercises
 * themselves: the text of the dictation, the right answer, the correction of a question.
 * Those points stay with the lesson. The exercises are those of the whole course: a lesson
 * may sum up what another one asks. A sentence the course also gives while it explains
 * the rule (its "concept" steps) is no secret of an exercise.
 */
function openPoints(lesson, lessons) {
  const steps = lessons.flatMap(l => l.steps);
  // The hour or the price to find in a document or a recording of this lesson: also given as an example, it is the answer.
  const heard = new Set(lesson.steps.filter(s => s.kind === 'mcq' && (s.doc || s.audio)).flatMap(s => textsIn(s.options[s.answer])).flatMap(hoursAndPrices));
  const named = GIVEN_IN_OTHER_WORDS[lesson.id];
  if (named && !lesson.notes.points.some(p => textsIn(p).some(t => named.test(t)))) console.warn(`⚠ ${lesson.id}: the summary changed, check GIVEN_IN_OTHER_WORDS`);
  const taught = steps.filter(s => s.kind === 'concept').flatMap(textsIn).map(plain).join('\n');
  const exercises = steps.filter(s => s.kind !== 'concept').map(s => {
    // Advice and titles are not what the learner is asked for.
    const { explain, modelNote, hint, tip, title, prompt, kind, ...content } = s;
    return {
      kind, answers: rightAnswers(s).map(plain).filter(a => a.length >= 12),
      // What is found in a document or a recording: even a few words of it are the answer.
      found: kind === 'mcq' && (s.doc || s.audio) && lesson.steps.includes(s) ? textsIn(s.options[s.answer]).map(plain).filter(a => a.length >= 10 && !taught.includes(a)) : [],
      corrections: textsIn(explain).map(plain).filter(e => e.length >= 12 && !taught.includes(e)),
      content: textsIn(content).map(plain),
    };
  });
  const givesAway = (text) => {
    const point = plain(text);
    const said = /^[^:]{1,45}:\s*(.+)$/.exec(point)?.[1] ?? point; // « Key detail: the answer »
    const known = taught.includes(point);
    return exercises.some(({ kind, answers, found, corrections, content }) =>
      found.some(a => point.includes(a)) ||
      answers.some(a => a === point || a === said || (a.length >= (kind === 'dictation' ? 20 : 40) && point.includes(a)))
      || (!known && corrections.some(e => e.includes(point) || (e.length >= 40 && point.includes(e))))
      || (!known && [...content, ...corrections].some(c => shareRun(point, c, 60))));
  };
  return lesson.notes.points.filter(p => !textsIn(p).some(t => givesAway(t) || named?.test(t) || hoursAndPrices(t).some(x => heard.has(x))));
}

/** « 19 h 45 », « 2,80 € », “€2.80”… written one way. Not the delays (24 h, 48 h). */
function hoursAndPrices(text) {
  const s = text.replace(/[\u00a0\u202f]/g, ' ');
  const amount = n => Number(n.replace(/ /g, '').replace(',', '.'));
  return [
    ...[...s.matchAll(/(?<!\d)(\d{1,2}) ?h(?: ?(\d{2}))?(?![a-zà-ÿ\d])/g)].filter(m => Number(m[1]) < 24).map(m => `${Number(m[1])}h${m[2] ?? '00'}`),
    ...[...s.matchAll(/(?<![\d.,])(\d+(?: \d{3})*(?:[.,]\d+)?) ?([€$])/g)].map(m => `${amount(m[1])}${m[2]}`),
    ...[...s.matchAll(/([€$]) ?(\d+(?:\.\d+)?)/g)].map(m => `${amount(m[2])}${m[1]}`),
  ];
}

/**
 * What the public page of a locked practice item says about it: ONLY these fields. A text
 * that repeats a whole sentence of the exercise, or a long part of what stays closed, is left out.
 */
function practiceIntro(kind, x, cut = []) {
  const closed = {
    text: [x.paras, x.questions], dialogue: [x.lines, x.questions], ear: [x.items, x.examples, x.rule],
    dictation: [x.text, x.translation, x.traps, x.rules], doc: [x.segments, x.questions, x.outline, x.expressions], drill: [x.steps, x.exam],
  }[kind];
  // What is heard, read or answered; the notes beside it explain the rule, which may come back in the introduction.
  const exercise = textsIn(withoutKeys(closed, ['learn', 'explain', 'explanation', 'why', 'note', ...(kind === 'dictation' ? ['title', 'body'] : [])]));
  const sentences = exercise.flatMap(s => s.split(/(?<=[.!?…])\s+/)).filter(s => s.length >= 20 && /[.!?…]\s*»?$/.test(s.trim()) && s.trim().split(/\s+/).length >= 4).map(plain);
  // The corrections of a drill say its rule again, and the rule is what its page explains.
  const long = (kind === 'drill' ? exercise : textsIn(kind === 'dictation' ? withoutKeys(closed, ['title']) : closed)).map(plain).filter(s => s.length >= 60);
  const safe = (value) => (textsIn(value).map(plain).some(t => sentences.some(s => t.includes(s)) || long.some(s => shareRun(t, s, 60))) ? undefined : value);
  /** A longer text: only the paragraph that gives something away is left out. */
  const paragraphs = (value) => {
    if (safe(value)) return value;
    const [en, fr] = [value.en, value.fr].map(s => s.split('\n\n'));
    if (en.length !== fr.length) return undefined;
    const kept = en.map((_, i) => i).filter(i => safe([en[i], fr[i]]));
    if (!kept.length) return undefined;
    const shown = { en: kept.map(i => en[i]).join('\n\n'), fr: kept.map(i => fr[i]).join('\n\n') };
    cut.push({ whole: value, shown, kept, count: en.length });
    return shown;
  };
  switch (kind) {
    case 'text': return {
      warmup: safe(x.warmup), focus: safe(x.focus.title),
      words: x.glossary.slice(0, 6).map(g => ({ fr: g.fr, tr: g.tr })).filter(g => safe([g.fr, g.tr])),
      questions: x.questions.length,
    };
    case 'dialogue': return { setting: safe(x.setting), speakers: x.speakers.map(s => s.name), tip: safe(x.tip), lines: x.lines.length, questions: x.questions.length };
    case 'ear': return { goal: safe(x.goal), takeaway: safe(x.takeaway), items: x.items.length };
    case 'dictation': return { rules: x.rules.map(r => r.title).filter(safe) };
    case 'doc': return { goal: safe(x.goal), strategy: safe(x.strategy), questions: x.questions.length };
    case 'drill': return { title: safe(x.memo.title), body: paragraphs(x.memo.body) };
    default: throw new Error(`No public introduction for a ${kind}`);
  }
}

/** The same content without some of its properties, at every depth. */
function withoutKeys(v, keys) {
  if (Array.isArray(v)) return v.map(x => withoutKeys(x, keys));
  if (!v || typeof v !== 'object') return v;
  return Object.fromEntries(Object.entries(v).filter(([k]) => !keys.includes(k)).map(([k, x]) => [k, withoutKeys(x, keys)]));
}

/**
 * The sentences of a content that can be recognised in a file: 32 characters at least, 100
 * at most, without the signs a script writes in another way (quotes, line breaks, bold).
 */
function sampleTexts(content) {
  const found = new Set();
  for (const text of textsIn(content)) {
    for (const run of text.match(/[\p{L}\p{N} \u00a0\u202f,.;:!?()’«»…%€$/+=–—-]{32,}/gu) ?? []) {
      let from = 0;
      for (const stop of run.matchAll(/[.!?…]+\s+|$/g)) {
        const end = stop.index + stop[0].length;
        if (end - from < 32) continue; // too short alone: with the next sentence
        const t = run.slice(from, end).trim().slice(0, 100).trim();
        if (t.length >= 32) found.add(t);
        from = end;
      }
    }
  }
  return [...found];
}

/** A script or a JSON file may write « é » as \u00e9: its text as the browser reads it. */
function readEscapes(text) {
  if (!/\\[ux]/.test(text)) return text;
  return text.replace(/\\u([0-9a-f]{4})|\\x([0-9a-f]{2})/gi, (_, u, x) => String.fromCharCode(parseInt(u ?? x, 16)));
}

/** A script or a data file: as written, then with its quotation marks as they are read (\\" in a data text inside a script, vite-learn-access.mjs). */
function withoutBackslashes(source) {
  return source.includes('\\') ? `${source}\n${source.replace(/\\+(["'`\/])/g, '$1').replace(/\\+n/g, '\n')}` : source;
}

/** The words of a page: as written, then without its tags, so that a bold word or a link does not hide the sentence around it. */
function readPage(html) {
  const letters = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;|&#160;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  return `${letters(html)}\n${letters(html.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ''))}`;
}

/** At most `max` of these, taken all along the list. */
function spread(list, max) {
  return list.length <= max ? list : Array.from({ length: max }, (_, i) => list[Math.floor((i * list.length) / max)]);
}

/** The text of every source file the website publishes, excluding locked course and practice modules. */
function publicSourceText(visitorLists, rootDir) {
  const src = path.join(rootDir, 'src');
  const skip = new Set(['audio-manifest.json', 'example-translations.json', 'text-audio.json']);
  const parts = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) { walk(p); continue; }
      if (!/\.(ts|tsx|json)$/.test(e.name) || skip.has(e.name)) continue;
      const rel = path.relative(src, p).split(path.sep).join('/');
      const cm = /^learn\/content\/courses\/(.+)\.ts$/.exec(rel);
      if (cm && !visitorLists.courses.has(cm[1])) continue;
      const tm = /^learn\/practice\/texts\/(.+)\.ts$/.exec(rel);
      if (tm && !visitorLists.items.has(`text:${tm[1]}`)) continue;
      const em = /^learn\/practice\/ear\/courses\/(.+)\.ts$/.exec(rel);
      if (em && !visitorLists.items.has(`ear:${em[1]}`)) continue;
      const pm = /^learn\/practice\/drills\/content\/(.+)\.ts$/.exec(rel);
      if (pm && !visitorLists.items.has(`drill:${pm[1]}`)) continue;
      if (/^learn\/practice\/dialogues\/content\/.+\.ts$/.test(rel)) continue;
      if (/^learn\/practice\/(missions|missionSeries[^/]*)\.ts$/.test(rel)) continue;
      if (/^learn\/books\/[^/]+\/pages\//.test(rel)) continue;
      // The sentences of the verb courses, and the workings of the TCF labs and of the scenes: only locked courses use them.
      if (/^learn\/content\/(verbs\/.+|tcfLab|situation)\.ts$/.test(rel)) continue;
      if (/^learn\/practice\/dictation\/data.*\.ts$/.test(rel)) continue;
      if (/^learn\/practice\/listening\/(a1|a2|b1|b2|series2|c1|c2)\.ts$/.test(rel)) continue;
      parts.push(readEscapes(fs.readFileSync(p, 'utf8')));
    }
  };
  walk(src);
  return parts.join('\n');
}

/**
 * Which of these texts are in a file? Same answer as `file.includes(text)` for each text,
 * but the file is read once for all of them (75 million searches took 20 minutes).
 *
 * Each text is indexed by a hash of its first N characters, N = the shortest text. The hash of
 * every N characters of the file is computed on the way (add one character, remove one), and
 * where it is in the index the full text is compared. Equal characters always give the same
 * hash, so no text can be missed; the full comparison removes the false matches.
 * Returns the positions in `texts`, in order.
 */
function createTextFinder(texts) {
  const short = []; // too short for a useful index: searched one by one
  const indexed = [];
  texts.forEach((t, i) => (t.length < 8 ? short : indexed).push(i));
  const N = indexed.reduce((min, i) => Math.min(min, texts[i].length), Infinity);

  const BASE = 16777619;
  const byHash = new Map();
  const maybe = new Uint8Array(1 << 20); // quick "not in the index" answer from the top 20 bits
  for (const i of indexed) {
    let h = 0;
    for (let k = 0; k < N; k++) h = (Math.imul(h, BASE) + texts[i].charCodeAt(k)) | 0;
    if (byHash.has(h)) byHash.get(h).push(i); else byHash.set(h, [i]);
    maybe[h >>> 12] = 1;
  }
  let firstWeight = 1; // weight of the oldest character in the hash: BASE^(N-1)
  if (indexed.length) for (let k = 1; k < N; k++) firstWeight = Math.imul(firstWeight, BASE);

  return (file) => {
    const found = new Set(short.filter(i => file.includes(texts[i])));
    if (indexed.length && file.length >= N) {
      let h = 0;
      for (let k = 0; k < N - 1; k++) h = (Math.imul(h, BASE) + file.charCodeAt(k)) | 0;
      for (let start = 0, end = N - 1; end < file.length; start++, end++) {
        h = (Math.imul(h, BASE) + file.charCodeAt(end)) | 0;
        if (maybe[h >>> 12] && byHash.has(h)) {
          for (const i of byHash.get(h)) if (!found.has(i) && file.startsWith(texts[i], start)) found.add(i);
        }
        h = (h - Math.imul(file.charCodeAt(start), firstWeight)) | 0;
      }
    }
    return [...found].sort((a, b) => a - b);
  };
}

/**
 * What the website publishes for a locked lesson or practice item, field by field: anything
 * else in the public outlines, or a locked item that is not an outline at all, stops the build.
 * Unlike the search for sentences, this does not depend on what the content says.
 */
function checkOutlines(dir) {
  const problems = [];
  const pub = path.join(dir, 'public');
  const json = (rel) => JSON.parse(fs.readFileSync(path.join(pub, rel), 'utf8'));
  const names = (...rel) => fs.readdirSync(path.join(root, 'src/learn', ...rel)).filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3));
  const { visitor } = json('access.json');
  const say = (where, what) => problems.push(`${where}: ${what}`);
  const only = (where, o, keys) => {
    if (!o || typeof o !== 'object' || Array.isArray(o)) { say(where, 'is not an object'); return; }
    for (const k of Object.keys(o)) if (!keys.includes(k)) say(where, `has « ${k} »`);
  };
  const isText = (v) => typeof v === 'string' || (!!v && typeof v === 'object' && Object.keys(v).every(k => (k === 'en' || k === 'fr') && typeof v[k] === 'string'));
  const text = (where, v) => { if (v !== undefined && !isText(v)) say(where, 'is not a text'); };
  const count = (where, v) => { if (v !== undefined && !Number.isInteger(v)) say(where, 'is not a number'); };
  const list = (where, v, each) => { if (!Array.isArray(v)) say(where, 'is not a list'); else v.forEach((x, i) => each(`${where}[${i}]`, x)); };
  /** A field a stub keeps so the pages can read it, but with nothing in it. */
  const nothing = (where, v) => { if (textsIn(v).some(Boolean) || (Array.isArray(v) && v.length)) say(where, 'is not empty'); };
  const tierSaid = (where, x) => { if (x.locked !== 'free' && x.locked !== 'premium') say(where, 'does not say it is locked'); };

  // Lessons: a course that is not open to everybody must have its outline, or the build would publish the course itself.
  for (const id of names('content/courses')) {
    if (visitor.courses.includes(id)) continue;
    const file = `courses/${id}.json`;
    if (!fs.existsSync(path.join(pub, file))) { say(file, 'is missing'); continue; }
    const course = json(file);
    only(file, course, ['about', 'lessons']);
    if (course.about) only(`${file} about`, course.about, ['description', 'outcomes']);
    for (const l of course.lessons) {
      const at = `${file} ${l.id}`;
      if (l.level && visitor.ladders[id]?.includes(l.level)) continue;
      tierSaid(at, l);
      only(at, l, ['id', 'slug', 'title', 'summary', 'objectives', 'minutes', 'level', 'steps', 'notes', 'locked']);
      [l.title, l.summary, l.slug].forEach(v => text(at, v));
      count(at, l.minutes);
      list(`${at} objectives`, l.objectives, text);
      list(`${at} steps`, l.steps, (w, s) => { only(w, s, ['kind']); if (typeof s?.kind !== 'string') say(w, 'has no kind'); });
      only(`${at} notes`, l.notes, ['points', 'vocab']);
      list(`${at} points`, l.notes?.points, text);
      if (l.notes?.vocab) list(`${at} words`, l.notes.vocab, (w, row) => { if (!Array.isArray(row) || row.length !== 2 || !row.every(isText)) say(w, 'is not a word and its meaning'); });
    }
  }

  // Practice items: the introduction of each kind, and what lists show.
  const INTRO = {
    text: (at, x) => { only(at, x, ['warmup', 'focus', 'words', 'questions']); text(at, x.warmup); text(at, x.focus); count(at, x.questions); list(at, x.words, (w, g) => { only(w, g, ['fr', 'tr']); text(w, g.fr); text(w, g.tr); }); if (x.words?.length > 6) say(at, 'has more than six words'); },
    dialogue: (at, x) => { only(at, x, ['setting', 'speakers', 'tip', 'lines', 'questions']); text(at, x.setting); text(at, x.tip); count(at, x.lines); count(at, x.questions); list(at, x.speakers, (w, n) => { if (typeof n !== 'string') say(w, 'is not a name'); }); },
    ear: (at, x) => { only(at, x, ['goal', 'takeaway', 'items']); text(at, x.goal); text(at, x.takeaway); count(at, x.items); },
    drill: (at, x) => { only(at, x, ['title', 'body']); text(at, x.title); text(at, x.body); },
    dictation: (at, x) => { only(at, x, ['rules']); list(at, x.rules, text); },
    doc: (at, x) => { only(at, x, ['goal', 'strategy', 'questions']); text(at, x.goal); text(at, x.strategy); count(at, x.questions); },
  };
  const open = (kind, id) => visitor.items.includes(`${kind}:${id}`);
  const stub = (at, kind, id, x) => {
    if (open(kind, id)) return;
    if (!x) { say(at, 'is missing'); return; }
    only(at, x, ['id', 'locked', 'intro']);
    tierSaid(at, x);
    INTRO[kind](`${at} intro`, x.intro ?? {});
  };
  const read = (file) => (fs.existsSync(path.join(pub, file)) ? json(file) : undefined);
  for (const [kind, sources, folder] of [['text', 'practice/texts', 'texts'], ['ear', 'practice/ear/courses', 'ear'], ['drill', 'practice/drills/content', 'drills']]) {
    for (const id of names(sources)) { const file = `practice/${folder}/${id}.json`; stub(file, kind, id, read(file)); }
  }
  for (const theme of names('practice/dialogues/content')) {
    const file = `practice/dialogues/${theme}.json`;
    const items = read(file);
    if (!items) { say(file, 'is missing'); continue; }
    for (const [id, x] of Object.entries(items)) stub(`${file} ${id}`, 'dialogue', id, x);
  }
  const listed = (file, kind, keys, empty) => {
    for (const x of json(file)) {
      if (open(kind, x.id)) continue;
      const at = `${file} ${x.id}`;
      tierSaid(at, x);
      only(at, x, [...keys, ...empty, 'locked']);
      empty.forEach(k => nothing(`${at} ${k}`, x[k]));
    }
  };
  listed('practice/missions.json', 'mission', ['id', 'level', 'minutes', 'title', 'summary', 'brief', 'recipient', 'documentCount'], ['documents', 'tip']);
  listed('practice/dictations.json', 'dictation', ['id', 'slug', 'title', 'subtitle', 'level', 'method', 'theme', 'focus', 'image', 'minutes', 'wordCount'], ['text', 'translation', 'blanks', 'traps', 'rules']);
  for (const file of ['listening-catalog', 'listening-c1', 'listening-c2']) {
    listed(`practice/${file}.json`, 'doc', ['id', 'level', 'format', 'title', 'summary', 'voice', 'count', 'lazy'], ['goal', 'strategy', 'segments', 'questions']);
  }
  for (const [file, kind] of [['dictation', 'dictation'], ['listening', 'doc']]) {
    for (const [id, x] of Object.entries(json(`practice/intros/${file}.json`))) INTRO[kind](`practice/intros/${file}.json ${id}`, x);
  }

  if (problems.length) {
    console.error(`✗ The public outlines hold more than they may (${problems.length} problem(s) in ${path.relative(root, pub)}):`);
    problems.slice(0, 40).forEach(p => console.error(`   ${p}`));
    process.exit(1);
  }
}

/** After the build: no sentence of a locked lesson or practice item may be in the published files. */
function checkLeaks() {
  const dist = path.join(root, 'dist');
  const samplesFile = path.join(OUT, 'leak-samples.json');
  if (!fs.existsSync(samplesFile)) {
    console.error('✗ learn-private/leak-samples.json is missing: run node scripts/learn-pack.mjs before the build.');
    process.exit(1);
  }
  const samples = JSON.parse(fs.readFileSync(samplesFile, 'utf8'));
  const findSamples = createTextFinder(samples.map(s => s.text));
  const leaks = new Map();
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) { if (!['audio', 'img', 'texts'].includes(e.name)) walk(p); continue; }
      if (!/\.(html|js|mjs|json|txt|xml|css)$/.test(e.name)) continue;
      const source = readEscapes(fs.readFileSync(p, 'utf8'));
      const text = p.endsWith('.html') ? readPage(source) : withoutBackslashes(source);
      for (const i of findSamples(text)) leaks.set(`${samples[i].course}/${samples[i].lesson}`, path.relative(dist, p));
    }
  };
  if (fs.existsSync(path.join(dist, 'learn-private'))) {
    console.error('✗ dist/learn-private exists: the private pack must never be published.');
    process.exit(1);
  }
  walk(dist);
  if (leaks.size) {
    console.error(`✗ ${leaks.size} locked item(s) found in the public files:`);
    [...leaks].slice(0, 20).forEach(([l, f]) => console.error(`   ${l}  in  ${f}`));
    process.exit(1);
  }
  console.log(`✓ No locked lesson or practice content in the public files (${samples.length} samples checked).`);
}
