// What a search result says about one exercise of the practice space, or one
// game: title, description and structured data. Built from the public catalogues
// only (never from the exercise itself), so the page of a locked exercise and
// the open one say exactly the same thing.
import { itemTier } from '../access';
import { gameById, gamePath, gamesPath, type GameId } from '../games/meta';
import { G } from '../games/copy';
import { minutesText } from '../minutes';
import { fitDescription, named, sentences, titleOf, type SeoText } from '../seoText';
import { LEVELS, b, tx, type Lang, type Level, type T } from '../types';
import { DIALOGUES, dialogueCoverKey, dialoguePath, themeOf } from './dialogues/meta';
import { DICTATIONS, dictationCoursePath, dictationPath } from './dictation/catalog';
import { drillById, drillLevels, drillPath, drillsPath, levelText } from './drills/meta';
import { earById, earPath } from './ear/meta';
import { LISTENING, exercisePath, listeningCoverKey, listeningPath } from './listening/catalog';
import { readingPath, skillById, textById, textMinutes, textPath } from './meta';
import { MISSIONS, missionCoverKey, missionPath } from './missions';
import { itemJsonLd, type PracticeItem } from './schema';

export interface ItemSeo extends SeoText { jsonLd: object; noindex?: boolean }

/** Kinds of page, the most precise first; `open` when the exercise is free. */
interface Kind { full: T; short: T; open: T }
const KINDS = {
  text: { full: b('French Reading with Audio', 'texte français avec audio'), short: b('French Reading', 'texte en français'), open: b('Free French Reading with Audio', 'texte français gratuit avec audio') },
  dialogue: { full: b('French Dialogue with Audio', 'dialogue français avec audio'), short: b('French Dialogue', 'dialogue en français'), open: b('Free French Dialogue with Audio', 'dialogue français gratuit avec audio') },
  listening: { full: b('French Listening Exercise', 'exercice d’écoute en français'), short: b('French Listening', 'écoute en français'), open: b('Free French Listening Exercise', 'exercice d’écoute gratuit en français') },
  dictation: { full: b('French Dictation with Audio', 'dictée de français avec audio'), short: b('French Dictation', 'dictée de français'), open: b('Free French Dictation with Audio', 'dictée de français gratuite') },
  grammar: { full: b('French Grammar Exercises', 'exercices de grammaire française'), short: b('French Grammar', 'grammaire française'), open: b('Free French Grammar Exercises', 'exercices de grammaire gratuits') },
  vocabulary: { full: b('French Vocabulary Exercises', 'exercices de vocabulaire français'), short: b('French Vocabulary', 'vocabulaire français'), open: b('Free French Vocabulary Exercises', 'exercices de vocabulaire gratuits') },
  tcf: { full: b('TCF Practice Questions', 'entraînement au TCF'), short: b('TCF Practice', 'entraînement TCF'), open: b('Free TCF Practice', 'entraînement gratuit au TCF') },
  tef: { full: b('TEF Practice Questions', 'entraînement au TEF'), short: b('TEF Practice', 'entraînement TEF'), open: b('Free TEF Practice', 'entraînement gratuit au TEF') },
  mission: { full: b('French Reading Exercise', 'exercice de lecture en français'), short: b('French Reading', 'lecture en français'), open: b('Free French Reading Exercise', 'exercice de lecture gratuit en français') },
  game: { full: b('French Learning Game', 'jeu pour apprendre le français'), short: b('French Game', 'jeu en français'), open: b('Free French Learning Game', 'jeu gratuit pour apprendre le français') },
} satisfies Record<string, Kind>;

/** One exercise, whatever its kind. */
interface Entry {
  kind: Kind;
  /** The name on the page, then other ways to say what it is about, the best for a title first. */
  title: string;
  subjects: string[];
  level: string;
  levels: Level[];
  lead: string;
  more: string[];
  /** Kind, level and length, in one sentence. */
  facts: string;
  path: string;
  resourceType: string;
  teaches?: string;
  minutes?: number;
  image?: string;
  list: PracticeItem['list'];
}

function entryOf(itemKey: string, lang: Lang): Entry | null {
  const fr = lang === 'fr';
  const at = itemKey.indexOf(':');
  const id = itemKey.slice(at + 1);
  const time = (n: number) => minutesText(n, lang);
  const skill = (s: Parameters<typeof skillById>[0], path: string) => ({ name: tx(skillById(s).name, lang), path });
  switch (itemKey.slice(0, at)) {
    case 'text': {
      const t = textById(id);
      if (!t) return null;
      const focus = tx(t.focus, lang);
      return {
        kind: KINDS.text, title: t.title, subjects: [t.title], level: t.level, levels: [t.level], lead: tx(t.subtitle, lang),
        more: [fr ? `Point de langue : ${focus}` : `Language point: ${focus}`],
        facts: fr ? `Texte français avec audio, niveau ${t.level} : ${t.words} mots, ${t.questions} questions.` : `French text with audio, level ${t.level}: ${t.words} words, ${t.questions} questions.`,
        path: textPath(t, lang), resourceType: 'Reading passage', teaches: focus, minutes: textMinutes(t), image: t.image, list: skill('reading', readingPath(lang)),
      };
    }
    case 'dialogue': {
      const d = DIALOGUES.find(x => x.id === id);
      if (!d) return null;
      const theme = tx(themeOf(d.theme).name, lang);
      return {
        kind: KINDS.dialogue, title: d.title, subjects: [d.title], level: d.level, levels: [d.level], lead: tx(d.summary, lang),
        more: [fr ? `Thème : ${theme}` : `Theme: ${theme}`],
        facts: fr ? `Dialogue en français avec audio et questions, niveau ${d.level}.` : `French dialogue with audio and questions, level ${d.level}.`,
        path: dialoguePath(d, lang), resourceType: 'Listening exercise', teaches: theme, image: dialogueCoverKey(d), list: skill('listening', listeningPath(lang)),
      };
    }
    case 'ear': {
      const e = earById(id);
      if (!e) return null;
      const point = tx(e.tag, lang);
      return {
        kind: KINDS.listening, title: e.title, subjects: [named(point, e.title, lang), point, e.title], level: e.level, levels: [e.level], lead: tx(e.summary, lang),
        more: [named(point, e.title, lang)],
        facts: fr ? `Entraînement à l’écoute du français, niveau ${e.level} : ${e.items} exercices, ${time(e.minutes)}.` : `French listening practice, level ${e.level}: ${e.items} exercises, ${time(e.minutes)}.`,
        path: earPath(e, lang), resourceType: 'Listening exercise', teaches: point, minutes: e.minutes, list: skill('listening', listeningPath(lang)),
      };
    }
    case 'doc': {
      const e = LISTENING.find(x => x.id === id);
      if (!e) return null;
      const title = tx(e.title, lang);
      const format = tx(e.format, lang);
      return {
        kind: KINDS.listening, title, subjects: [title], level: e.level, levels: [e.level], lead: tx(e.summary, lang),
        more: [fr ? `Document : ${format}` : `Recording: ${format}`],
        facts: fr ? `Exercice d’écoute en français, niveau ${e.level} : ${e.count} questions corrigées.` : `French listening exercise, level ${e.level}: ${e.count} questions with answers explained.`,
        path: exercisePath(e, lang), resourceType: 'Listening exercise', teaches: format, image: listeningCoverKey(e), list: skill('listening', listeningPath(lang)),
      };
    }
    case 'dictation': {
      const d = DICTATIONS.find(x => x.id === id);
      if (!d) return null;
      const focus = d.focus.map(x => tx(x, lang)).join(', ');
      return {
        kind: KINDS.dictation, title: d.title, subjects: [d.title], level: d.level, levels: [d.level], lead: tx(d.subtitle, lang),
        more: [fr ? `À travailler : ${focus}` : `To work on: ${focus}`],
        facts: fr ? `Dictée de français avec audio, niveau ${d.level}, ${time(d.minutes)}.` : `French dictation with audio, level ${d.level}, ${time(d.minutes)}.`,
        path: dictationCoursePath(d, lang), resourceType: 'Dictation', teaches: focus, minutes: d.minutes, image: d.image, list: skill('dictation', dictationPath(lang)),
      };
    }
    case 'drill': {
      const d = drillById(id);
      if (!d) return null;
      const point = tx(d.point, lang);
      const level = levelText(d);
      const exam = d.format === 'exam';
      // "The present: verbs in -er, faire…" → "The present"
      const head = point.split(/\s?:\s/)[0];
      const of = exam
        ? (d.exam === 'tcf'
          ? (fr ? `Entraînement au TCF, niveaux ${level} : ${d.questions} questions en ${time(d.minutes)}.` : `TCF practice, levels ${level}: ${d.questions} questions in ${time(d.minutes)}.`)
          : (fr ? `Entraînement au TEF, niveaux ${level} : ${d.questions} questions en ${time(d.minutes)}.` : `TEF practice, levels ${level}: ${d.questions} questions in ${time(d.minutes)}.`))
        : d.skill === 'grammar'
          ? (fr ? `Exercices de grammaire française, niveau ${level}, ${time(d.minutes)}.` : `French grammar exercises, level ${level}, ${time(d.minutes)}.`)
          : (fr ? `Exercices de vocabulaire français, niveau ${level}, ${time(d.minutes)}.` : `French vocabulary exercises, level ${level}, ${time(d.minutes)}.`);
      return {
        kind: exam ? KINDS[d.exam] : KINDS[d.skill], title: d.title, subjects: exam ? [d.title] : [point, head, d.title], level, levels: drillLevels(d), lead: tx(d.summary, lang),
        more: [point], facts: of,
        path: drillPath(d, lang), resourceType: exam ? 'Practice test' : 'Practice exercise', teaches: point, minutes: d.minutes, image: d.image, list: skill(d.skill, drillsPath(d.skill, lang)),
      };
    }
    case 'mission': {
      const m = MISSIONS.find(x => x.id === id);
      if (!m) return null;
      const title = tx(m.title, lang);
      return {
        kind: KINDS.mission, title, subjects: [title], level: m.level, levels: [m.level], lead: tx(m.summary, lang), more: [],
        facts: fr ? `Mission de lecture en français, niveau ${m.level}, ${time(m.minutes)}.` : `French reading mission, level ${m.level}, ${time(m.minutes)}.`,
        path: missionPath(m, lang), resourceType: 'Reading exercise', minutes: m.minutes, image: missionCoverKey(m), list: skill('reading', readingPath(lang)),
      };
    }
    case 'game': {
      const g = gameById(id as GameId);
      if (!g) return null;
      const title = tx(g.title, lang);
      const levels = LEVELS.slice(LEVELS.indexOf(g.level.slice(0, 2) as Level), LEVELS.indexOf(g.level.slice(-2) as Level) + 1);
      const level = levels.length > 1 ? `${levels[0]}–${levels.at(-1)}` : levels[0];
      return {
        kind: KINDS.game, title, subjects: [title], level, levels, lead: tx(g.tagline, lang), more: sentences(tx(g.description, lang)),
        facts: fr ? `Jeu pour apprendre le français, niveau ${level}.` : `French learning game, level ${level}.`,
        path: gamePath(g, lang), resourceType: 'Game', teaches: g.skills.map(s => tx(s, lang)).join(', '),
        image: g.id === 'story' ? 'story-airport' : 'games-hero', list: { name: G[lang].crumb, path: gamesPath(lang) },
      };
    }
  }
  return null;
}

/** `itemKey` as in access/: "text:<id>", "dialogue:<id>", "ear:<id>", "doc:<id>", "dictation:<id>", "drill:<id>", "mission:<id>", "game:<id>". */
export function itemSeo(itemKey: string, lang: Lang): ItemSeo | null {
  const e = entryOf(itemKey, lang);
  if (!e) return null;
  const fr = lang === 'fr';
  const tier = itemTier(itemKey);
  const list = (tier === 'premium' ? [e.kind.full, e.kind.short] : [e.kind.open, e.kind.short]).map(k => tx(k, lang));
  const access = tier === 'premium' ? '' : tier === 'visitor' ? (fr ? 'Gratuit, sans compte.' : 'Free, no account needed.') : (fr ? 'Gratuit avec un compte.' : 'Free with an account.');
  const description = fitDescription(e.lead, e.more, access ? [`${e.facts} ${access}`, access] : [e.facts]);
  return {
    title: titleOf(
      e.subjects.flatMap(s => list.map(k => `${named(s, k, lang)} (${e.level})`)),
      // A long name leaves room for the language only.
      [fr ? `${e.title} (français ${e.level})` : `${e.title} (${e.level} French)`],
    ),
    description,
    jsonLd: itemJsonLd({ itemKey, title: e.title, description, path: e.path, resourceType: e.resourceType, levels: e.levels, teaches: e.teaches, minutes: e.minutes, image: e.image, list: e.list }, lang),
    // A mission is a small exercise inside the reading library: its page stays out of the index.
    ...(itemKey.startsWith('mission:') ? { noindex: true } : {}),
  };
}
