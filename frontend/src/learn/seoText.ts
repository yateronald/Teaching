// What a search result says about the pages of the courses: the title (about 60
// characters are shown) and the description (about 155). Both are built from the
// texts of the page itself, so two pages never say the same thing, and "free"
// comes from the access tier of the page alone (access/), never from the reader's
// account: the finished page and the live one read the same.
// The practice pages have theirs in practice/itemSeo.ts.
import { courseTier, lessonTier } from './access';
import { COURSES, courseAbout, coursesOf } from './catalog';
import { categoryById } from './categories';
import type { LibraryCollection } from './libraryCatalog';
import { LEVEL_COPY } from './levels';
import { minutesText } from './minutes';
import { LEVELS, b, tx, type CategoryId, type CategoryMeta, type CourseMeta, type Lang, type Lesson, type Level, type T } from './types';

export interface SeoText { title: string; description: string }

const BRAND = 'Learn French with Natives';
export const TITLE_MAX = 60;
/** A little longer is still read whole on most screens: used when the alternative says less. */
const TITLE_LIMIT = 65;
export const DESCRIPTION_MAX = 155;
/** Under this, a description leaves room for more of the page. */
const DESCRIPTION_GOOD = 110;

/** Length as a reader sees it: in Hindi and Punjabi the vowel signs sit on their letter. */
export const textLength = (s: string): number => [...s.replace(/(?=[\u0900-\u0A7F])\p{M}/gu, '')].length;
const clean = (s: string) => s.replace(/\s+/g, ' ').trim();

/** The first title that fits, the richest one first; if none fits, the shortest. */
export function fitTitle(candidates: string[], max = TITLE_MAX): string {
  const list = candidates.map(clean).filter(Boolean);
  return list.find(c => textLength(c) <= max) ?? list.reduce((a, c) => (textLength(c) < textLength(a) ? c : a), list[0] ?? '');
}

/** A title that says what the page is ("… : French Lesson"), unless its own name leaves no room for it. */
export function titleOf(full: string[], bare: string[]): string {
  const best = fitTitle(full);
  if (textLength(best) <= TITLE_MAX) return best;
  const longer = full.map(clean).find(c => textLength(c) <= TITLE_LIMIT);
  return longer ?? fitTitle(bare);
}

/** Hindi and Punjabi have no capital letters, and end a sentence with the danda. */
const INDIC = /[\u0900-\u0A7F]/;
const closed = (s: string) => (/[.!?…।][»”")]*$/.test(s) ? s : `${s}${INDIC.test(s) ? '।' : '.'}`);

/** Inside a bracket or a quotation, a full stop does not end the sentence around it. */
const isOpen = (s: string) => [['(', ')'], ['«', '»'], ['“', '”']].some(([a, z]) => s.split(a).length > s.split(z).length);

/** "One. Two." → ["One.", "Two."]: a sentence ends before a capital letter (or after the danda in Hindi and Punjabi). */
export function sentences(text: string): string[] {
  const out: string[] = [];
  const end = /[.!?…][»”")]*\s+(?=[\p{Lu}«“"])|।\s+|[!?…][»”")]*\s+(?=[\u0900-\u0A7F])/gu;
  let from = 0;
  for (let m = end.exec(text); m; m = end.exec(text)) {
    const to = m.index + m[0].length;
    if (isOpen(text.slice(from, to))) continue;
    out.push(text.slice(from, to).trim());
    from = to;
  }
  out.push(text.slice(from).trim());
  return out.filter(Boolean).map(closed);
}

/** Cut after a whole word, with an ellipsis. */
function cut(text: string, max: number): string {
  let out = '';
  for (const word of clean(text).split(' ')) {
    const next = out ? `${out} ${word}` : word;
    if (textLength(next) + 1 > max) break;
    out = next;
  }
  // Not "… the vowels (u /…": a bracket cut in the middle goes, when enough is left without it.
  if (isOpen(out)) {
    const at = Math.max(out.lastIndexOf('('), out.lastIndexOf('«'), out.lastIndexOf('“'));
    if (at > out.length * 0.4) out = out.slice(0, at).trimEnd();
  }
  return `${out.replace(/(\s+[«“(–—&:;·-])*[\s,;:.·–—-]*$/u, '')}…`;
}

/**
 * A description of whole sentences.
 * @param lead what the page says first (one or more sentences)
 * @param more other true sentences, added while there is room
 * @param close how it ends (kind of page, level, length): the first version that leaves room for the lead
 */
export function fitDescription(lead: string, more: string[] = [], close: string[] = [], max = DESCRIPTION_MAX): string {
  const [first = '', ...rest] = sentences(clean(lead));
  const roomWith = (end: string) => max - (end ? textLength(end) + 1 : 0);
  const end = [...close, ''].find(c => textLength(first) <= roomWith(c)) ?? close.at(-1) ?? '';
  const room = roomWith(end);
  // Nothing reads well after an ellipsis: what is cut goes last.
  if (textLength(first) > room) return clean(`${end} ${cut(first, room)}`);
  let body = first;
  let left = '';
  const add = (s: string) => {
    if (body.includes(s.replace(/[.!?…।]$/, ''))) return true;
    // "Theme: …" says nothing once cut.
    if (textLength(body) + 1 + textLength(s) > room) { if (!/^(?:\p{Lu}[^.:]{2,16}|[\u0900-\u0A7F][^.:।]{2,20})\s?: /u.test(s)) left ||= s; return false; }
    body = `${body} ${s}`;
    return true;
  };
  // The lead keeps its order: a sentence too long stops it.
  if (rest.every(add)) more.flatMap(m => sentences(clean(m))).forEach(add);
  const free = room - textLength(body) - 1;
  const whole = clean(`${body} ${end}`);
  // Still short: the beginning of what did not fit goes last.
  return left && textLength(whole) < DESCRIPTION_GOOD && free >= 40 ? `${whole} ${cut(left, free)}` : whole;
}

// ── Words shared by the titles ─────────────────────────────────────────────

/** "Name: French Lesson", or "Name? | French Lesson" when a colon would read badly. */
export function named(name: string, kind: string, lang: Lang): string {
  if (/:\s|[?!…]$/.test(name)) return `${name} | ${kind.charAt(0).toUpperCase()}${kind.slice(1)}`;
  return lang === 'fr' ? `${name} : ${kind}` : `${name}: ${kind}`;
}

/** What each path teaches, as a searcher would type it. The others are courses of French. */
const SUBJECT: Partial<Record<CategoryId, T>> = {
  grammar: b('French Grammar', 'de grammaire française'),
  conjugation: b('French Conjugation', 'de conjugaison'),
  verbs: b('French Verb', 'de conjugaison'),
  spelling: b('French Spelling', 'd’orthographe'),
  listening: b('French Listening', 'de compréhension orale'),
  reading: b('French Reading', 'de compréhension écrite'),
  pronunciation: b('French Pronunciation', 'de prononciation'),
  conversation: b('French Conversation', 'de conversation'),
  expressions: b('French Expressions', 'd’expressions françaises'),
  business: b('Business French', 'de français professionnel'),
  tcf: b('TCF Canada', 'TCF Canada'),
  'tef-quebec': b('TEF Prep', 'de préparation au TEF'),
  'delf-dalf': b('DELF & DALF Prep', 'de préparation au DELF et au DALF'),
};
/** The word "French" in a name, whatever the language it is read in. */
const FRENCH = /\bFrench\b|फ़्रेंच|ਫ਼ਰੈਂਚ/;
const saysFrench = (name: string, lang: Lang) => (lang === 'fr' ? /français/i.test(name) : FRENCH.test(name.normalize('NFC')));
/** "Free French Lesson" → "Free Lesson"; "Business French Course" stays. */
const withoutFrench = (kind: string) => kind.normalize('NFC').replace(/^((?:Free|मुफ़्त|ਮੁਫ਼ਤ) )?(?:French|फ़्रेंच|ਫ਼ਰੈਂਚ) /, '$1');
const EXAM = /\b(TCF|TEF|TEFAQ|DELF|DALF)\b/;
const EXAM_COURSE: Partial<Record<CategoryId, T>> = {
  tcf: b('TCF Canada course', 'Cours TCF Canada'),
  'tef-quebec': b('TEF course', 'Cours de préparation au TEF'),
  'delf-dalf': b('DELF and DALF course', 'Cours DELF et DALF'),
};

/** Kinds of page, the most precise first: "French Grammar Lesson", then "French Lesson". */
function kinds(what: 'lesson' | 'course', category: CategoryId, name: string, free: boolean, lang: Lang): string[] {
  const fr = lang === 'fr';
  const s = EXAM.test(name) ? '' : tx(SUBJECT[category], lang);
  const list = what === 'lesson'
    ? [s && (fr ? (free ? `leçon ${s} gratuite` : `leçon ${s}`) : (free ? `Free ${s} Lesson` : `${s} Lesson`)),
      // Shorter, and it still tells a grammar lesson from the same subject in another path.
      fr && !free && category === 'grammar' && 'leçon de grammaire',
      fr ? (free ? 'leçon de français gratuite' : 'leçon de français') : (free ? 'Free French Lesson' : 'French Lesson'),
      free && (fr ? 'leçon gratuite' : 'Free Lesson')]
    : [s && (fr ? (free ? `cours ${s} gratuit` : `cours ${s}`) : (free ? `Free ${s} Course` : `${s} Course`)),
      fr ? (free ? 'cours de français gratuit' : 'cours de français') : (free ? 'Free French Course' : 'French Course')];
  // "Numbers in French: Lesson" says it once.
  const said = saysFrench(name, lang);
  return list.filter((k): k is string => !!k).map(k => (!said ? k : fr ? k.replace(/ de français(?! prof)/, '') : withoutFrench(k)));
}

/** "A2 → B1" → "A2–B1". */
export const levelRange = (level: string): string => level.replace(/\s*→\s*/, '–');
/** Adds "(B2)", unless the name already says it. */
const withLevel = (title: string, name: string, level: string) => (level.split('–').every(l => name.includes(l)) ? title : `${title} (${level})`);

/** A verb course is called "pouvoir · can or to be able to" in lists. */
function courseName(c: CourseMeta, lang: Lang): string {
  const [verb, meaning] = tx(c.title, lang).split(' · ');
  return c.category === 'verbs' && meaning ? `${verb.charAt(0).toUpperCase()}${verb.slice(1)} (${meaning})` : tx(c.title, lang);
}

/** Free as a whole: every lesson opens without Premium (a levelled course opens level by level). */
export const isFreeCourse = (c: CourseMeta): boolean =>
  courseTier(c.id) !== 'premium' && (!c.ladder || c.levels.every(level => lessonTier(c.id, { level }) !== 'premium'));

// ── Courses and lessons ────────────────────────────────────────────────────

/** A few courses have the same name in two paths: their titles must say which path. */
const SHARED_NAMES: Record<Lang, Set<string>> = { en: new Set(), fr: new Set() };
for (const lang of ['en', 'fr'] as const) {
  const seen = new Set<string>();
  for (const c of COURSES) {
    const name = typeof c.title === 'string' ? c.title : c.title[lang];
    if (seen.has(name)) SHARED_NAMES[lang].add(name);
    seen.add(name);
  }
}

export function courseSeo(c: CourseMeta, lang: Lang): SeoText {
  const fr = lang === 'fr';
  const name = courseName(c, lang);
  const level = levelRange(c.level);
  const free = isFreeCourse(c);
  const [rich, plain = rich] = kinds('course', c.category, name, free, lang);
  const shared = SHARED_NAMES[lang].has(typeof c.title === 'string' ? c.title : c.title[lang]);
  const hours = Math.round(c.minutes / 60);
  const time = c.minutes < 90 ? minutesText(c.minutes, lang) : fr ? `${hours} h` : `${hours} hours`;
  const n = c.lessonCount;
  const what = tx(EXAM_COURSE[c.category] ?? b('French course', 'Cours de français'), lang);
  const about = courseAbout(c);
  // Everyday situations: the path says what the course is about.
  const place = SUBJECT[c.category] || c.category === 'beginner' ? '' : tx(categoryById(c.category)?.name, lang);
  return {
    title: titleOf([
      `${withLevel(named(name, rich, lang), name, level)} | ${BRAND}`,
      withLevel(named(name, rich, lang), name, level),
      ...(shared ? [named(name, rich, lang)] : []),
      withLevel(named(name, plain, lang), name, level),
      named(name, plain, lang),
    ], [withLevel(name, name, level), name]),
    description: fitDescription(tx(c.subtitle, lang), [sentences(tx(about.description, lang))[0] ?? '', ...about.outcomes.map(o => tx(o, lang)), place && (fr ? `Thème : ${place}` : `Topic: ${place}`)].filter(Boolean), !free ? [
      fr ? `${what}, niveau ${level} : ${n} leçons, ${time}.` : `${what}, level ${level}: ${n} lessons, ${time}.`,
      fr ? `${what}, niveau ${level}.` : `${what}, level ${level}.`,
    ] : courseTier(c.id) === 'visitor' ? [
      fr ? `Cours de français gratuit et sans compte, niveau ${level} : ${n} leçons, ${time}.` : `Free French course, no account needed, level ${level}: ${n} lessons, ${time}.`,
      fr ? 'Gratuit, sans compte.' : 'Free, no account needed.',
    ] : [
      fr ? `${what} gratuit avec un compte, niveau ${level} : ${n} leçons, ${time}.` : `${what}, free with an account, level ${level}: ${n} lessons, ${time}.`,
      fr ? `${what} gratuit avec un compte.` : `${what}, free with an account.`,
      fr ? 'Gratuit avec un compte.' : 'Free with an account.',
    ]),
  };
}

/** Courses whose lessons all have the same names from one course to the next: the course comes first. */
const SAME_LESSONS = /^(scene-|tcf-lab-|verb-(?!groups))|-mock/;

export function lessonSeo(c: CourseMeta, lesson: Lesson, lessons: Pick<Lesson, 'id'>[], lang: Lang): SeoText {
  const fr = lang === 'fr';
  const tier = lessonTier(c.id, lesson);
  const free = tier !== 'premium';
  // In a levelled course: "A1 · Everyday announcements".
  const own = tx(lesson.title, lang).replace(/^[ABC][12] · /, '');
  const course = courseName(c, lang);
  const level = levelRange(lesson.level ?? c.level);
  const same = SAME_LESSONS.test(c.id);
  const name = same ? named(course.replace(/ \(.*\)$/, ''), own, lang) : own;
  const list = kinds('lesson', c.category, name, free, lang);
  const say = (kind: string) => withLevel(same ? `${name} | ${kind.charAt(0).toUpperCase()}${kind.slice(1)}` : named(name, kind, lang), name, level);
  const n = lessons.findIndex(l => l.id === lesson.id) + 1;
  const total = lessons.length;
  const time = minutesText(lesson.minutes, lang);
  return {
    title: titleOf([
      ...(same ? [] : list.map(kind => `${say(kind)} | ${course}`)),
      ...list.map(say),
      ...(same ? [] : [named(name, list.at(free ? -2 : -1)!, lang)]),
    ], [withLevel(name, name, level), name]),
    description: fitDescription(tx(lesson.summary, lang), lesson.objectives.map(o => tx(o, lang)), tier === 'premium' ? [
      fr ? `Leçon ${n} sur ${total} du cours « ${course} » (${level}), ${time}.` : `Lesson ${n} of ${total} in the French course “${course}” (${level}), ${time}.`,
      fr ? `Leçon ${n} sur ${total} du cours « ${course} ».` : `Lesson ${n} of ${total} in “${course}”.`,
      fr ? `Leçon de français ${n} sur ${total}, niveau ${level}, ${time}.` : `French lesson ${n} of ${total}, level ${level}, ${time}.`,
    ] : tier === 'visitor' ? [
      fr ? `Leçon ${n} sur ${total} du cours « ${course} » (${level}), gratuite et sans compte.` : `Lesson ${n} of ${total} in the French course “${course}” (${level}), free, no account needed.`,
      fr ? `Leçon de français gratuite et sans compte, niveau ${level}.` : `Free French lesson, no account needed, level ${level}.`,
    ] : [
      fr ? `Leçon ${n} sur ${total} du cours « ${course} » (${level}), gratuite avec un compte.` : `Lesson ${n} of ${total} in the French course “${course}” (${level}), free with an account.`,
      fr ? `Leçon ${n} du cours « ${course} », gratuite avec un compte.` : `Lesson ${n} in “${course}”, free with an account.`,
      fr ? `Leçon gratuite du cours « ${course} ».` : `Free lesson in “${course}”.`,
      fr ? `Leçon de français gratuite avec un compte, niveau ${level}.` : `French lesson, free with an account, level ${level}.`,
      fr ? 'Gratuit avec un compte.' : 'Free with an account.',
    ]),
  };
}

// ── Lists of courses ───────────────────────────────────────────────────────

const span = (courses: CourseMeta[]): [Level, Level] => {
  const list = LEVELS.filter(l => courses.some(c => c.levels.includes(l)));
  return [list[0] ?? 'A1', list.at(-1) ?? 'C2'];
};

/** "116 online French courses, A1 to C2, including 8 free with an account.", then without the free ones. */
function countOf(courses: CourseMeta[], lang: Lang): string[] {
  const fr = lang === 'fr';
  const [from, to] = span(courses);
  const n = courses.length;
  const open = courses.filter(isFreeCourse);
  const k = open.length;
  const all = fr ? `${n} cours de français en ligne, du ${from} au ${to}.` : `${n} online French courses, ${from} to ${to}.`;
  if (!k) return [all];
  const visitor = open.every(c => courseTier(c.id) === 'visitor');
  return [
    visitor
      ? (fr ? `${n} cours de français en ligne, du ${from} au ${to}, dont ${k} à ouvrir sans compte.` : `${n} online French courses, ${from} to ${to}, including ${k} free with no account.`)
      : (fr ? `${n} cours de français en ligne, du ${from} au ${to}, dont ${k} à suivre avec un compte gratuit.` : `${n} online French courses, ${from} to ${to}, including ${k} free with an account.`),
    all,
  ];
}

/** One line per path for search results; the others use the line of their card. */
const LEAD: Partial<Record<CategoryId, T>> = {
  beginner: b('Learn French from zero: greetings, numbers, family, shopping, cafés and transport.', 'Partez de zéro : saluer, vous présenter, compter, faire vos courses, prendre le bus.'),
  grammar: b('Clear rules, examples read aloud and exercises, from articles to the subjunctive.', 'Des règles claires, des exemples à écouter et des exercices, des articles au subjonctif.'),
  conjugation: b('One course per tense, from the présent to the literary tenses: endings, irregular verbs and agreement.', 'Un cours par temps, du présent aux temps littéraires : terminaisons, verbes irréguliers et accords.'),
  verbs: b('The three verb groups, then 20 essential verbs, one at a time: être, avoir, aller, faire and more.', 'Les trois groupes, puis 20 verbes essentiels, un par un : être, avoir, aller, faire et les autres.'),
  spelling: b('French accents, homophones and agreement rules, with reliable tests and dictations.', 'Accents, homophones et règles d’accord, avec des tests fiables et des dictées.'),
  listening: b('Understand spoken French: messages, announcements, radio reports, with transcripts.', 'Comprendre le français parlé : messages, annonces et radio, avec transcriptions.'),
  reading: b('Read signs, letters, emails, news articles and extracts of great French short stories.', 'Lire des panneaux, des lettres, des courriels, la presse et de grandes nouvelles françaises.'),
  pronunciation: b('The sounds of French: u and ou, nasal vowels, the French R, silent letters and liaisons.', 'Les sons du français : u et ou, voyelles nasales, R, lettres muettes, liaisons et intonation.'),
  conversation: b('Small talk, opinions, debates and Québec French, in dialogues where you pick your reply.', 'Faire connaissance, donner son avis, débattre : des dialogues où vous choisissez votre réponse.'),
  expressions: b('Everyday idioms, colloquial French and proverbs, with clear explanations and dialogues.', 'Expressions imagées, français familier et proverbes, avec des explications claires et des dialogues.'),
  tcf: b('Prepare for the TCF Canada: listening, reading, writing, speaking and grammar.', 'Préparez le TCF Canada : écoute, lecture, expression écrite et orale, grammaire.'),
  'tef-quebec': b('Prepare for the TEF Canada, the TEFAQ and the TEF IRN: the four skills and grammar.', 'Préparez le TEF Canada, le TEFAQ et le TEF IRN : quatre compétences et grammaire.'),
  'delf-dalf': b('Prepare for the DELF, A1 to B2, and the DALF, C1 and C2, paper by paper.', 'Préparez le DELF, du A1 au B2, et le DALF, C1 et C2, épreuve par épreuve.'),
  france: b('French for life in France: TCF IRN, civic exam, residence cards and naturalisation interview.', 'Le français pour vivre en France : TCF IRN, examen civique, titres de séjour et naturalisation.'),
  canada: b('French for work and citizenship in Canada: public service tests, OQLF exam and citizenship test.', 'Fonction publique, examen de l’OQLF, citoyenneté : le français qu’il vous faut au Canada et au Québec.'),
  'france-work': b('Campus France, lectures, DFP diplomas and first jobs: the French to study and work in France.', 'Campus France, cours magistraux, diplômes DFP, premier emploi : le français pour étudier et travailler en France.'),
  schools: b('Prepare for the GCSE, DELF Prim and Junior, WASSCE, AP French and fide, step by step.', 'Préparez le GCSE, le DELF Prim et Junior, le WASSCE, l’AP French et le fide, étape par étape.'),
  business: b('French for work: professional emails, phone calls, meetings, negotiations and job interviews.', 'Le français du travail : e-mails, appels, réunions, négociations et entretiens d’embauche.'),
};

export function categorySeo(cat: CategoryMeta, lang: Lang): SeoText {
  const name = tx(cat.name, lang);
  const courses = coursesOf(cat.id);
  const [from, to] = span(courses);
  const list = saysFrench(name, lang)
    ? [lang === 'fr' ? `cours en ligne, du ${from} au ${to}` : `Online Courses, ${from} to ${to}`]
    : [lang === 'fr' ? `cours de français en ligne, du ${from} au ${to}` : `Online French Courses, ${from} to ${to}`,
      lang === 'fr' ? `cours de français, ${from} à ${to}` : `French Courses, ${from} to ${to}`];
  return {
    title: titleOf([...list.map(k => `${named(name, k, lang)} | ${BRAND}`), ...list.map(k => named(name, k, lang))], [name]),
    description: fitDescription(tx(LEAD[cat.id] ?? cat.tagline, lang), [tx(cat.description, lang)], countOf(courses, lang)),
  };
}

/** A level page, of the whole site or of one path. `items`: the names of what it lists, `n`: how many. */
export function levelSeo(level: Level, levelName: string, cat: CategoryMeta | undefined, items: string[], n: number, lang: Lang): SeoText {
  const fr = lang === 'fr';
  if (!cat) {
    const title = fr ? `Cours de français ${level} en ligne (${levelName})` : `${level} French Courses Online (${levelName})`;
    return {
      title: fitTitle([`${title} | ${BRAND}`, title]),
      description: fitDescription(tx(LEVEL_COPY[level].focus, lang), [], [
        fr ? `${n} cours et leçons de français de niveau ${level}.` : `${n} French courses and lessons at level ${level}.`,
      ]),
    };
  }
  const name = tx(cat.name, lang);
  const place = fr ? `${name}, niveau ${level}` : `${name}, Level ${level}`;
  const list = saysFrench(name, lang)
    ? [fr ? 'cours et leçons en ligne' : 'Online Courses and Lessons', fr ? 'cours en ligne' : 'Online Courses']
    : [fr ? 'cours de français en ligne' : 'French Courses Online', fr ? 'cours de français' : 'French Courses'];
  // As many names as the line holds.
  const names = items.map(i => (fr ? `« ${i} »` : `“${i}”`));
  const count = fr ? `${name}, niveau ${level} : ${n} cours et leçons de français` : `${name}, level ${level}: ${n} French courses and lessons`;
  const lines = [3, 2, 1].filter(k => n > k).map(k => (fr ? `${count}, dont ${names.slice(0, k).join(', ')}.` : `${count}, including ${names.slice(0, k).join(', ')}.`));
  const line = [...lines, closed(count)].find(l => textLength(l) <= DESCRIPTION_MAX) ?? count;
  return { title: titleOf(list.map(k => named(place, k, lang)), [place]), description: fitDescription(line, [tx(cat.tagline, lang)]) };
}

/** The card of the TCF path only speaks of its five levelled courses. */
const TCF_LEAD = b('Every TCF Canada course in one place, for each paper of the exam and each level.', 'Tous les cours TCF Canada au même endroit, pour chaque épreuve et chaque niveau.');

export function collectionSeo(col: LibraryCollection, lang: Lang): SeoText {
  const fr = lang === 'fr';
  const name = tx(col.name, lang);
  const n = col.courses.length;
  const route = col.kind === 'path';
  const said = saysFrench(name, lang);
  const own = route ? (fr ? `Parcours ${name}` : `${name} Study Path`) : name;
  const list = [
    said ? (fr ? `${n} cours classés par niveau` : `${n} Courses Sorted by Level`) : (fr ? `${n} cours de français par niveau` : `${n} French Courses by Level`),
    said ? (fr ? `${n} cours` : `${n} Courses`) : (fr ? `${n} cours de français` : `${n} French Courses`),
  ];
  return {
    title: titleOf(list.map(k => named(own, k, lang)), [own]),
    description: fitDescription(tx(col.id === 'tcf' ? TCF_LEAD : col.tagline, lang), [tx(col.description, lang)], countOf(col.courses, lang)),
  };
}
