// Lightweight unified search index across ALL free learning items:
// 75 Courses, 186 Dictations, 50 Dialogues, 70 Ear Labs, 50 Audio Docs,
// 41 Audio Texts, 10 Reading Missions, 5 Daily Games, and 1 Placement Test.
import { courseTier, itemTier, type Tier } from '../access';
import { CATEGORIES } from '../categories';
import { COURSES, coursePath } from '../catalog';
import { GAMES, gamePath } from '../games/meta';
import { placementPath } from '../paths';
import { TEXTS, textPath } from '../practice/meta';
import { MISSIONS, missionCoverKey, missionPath } from '../practice/missions';
import { DIALOGUES, dialogueCoverKey, dialoguePath } from '../practice/dialogues/meta';
import { EAR, earPath } from '../practice/ear/meta';
import { LISTENING, exercisePath, listeningCoverKey } from '../practice/listening/catalog';
import { DICTATIONS, dictationCoursePath } from '../practice/dictation/catalog';
import { DRILLS, drillLevels, drillPath, levelText } from '../practice/drills/meta';
import { locale, sourceOf } from '../../locale/core';
import { tx, type Lang, type Level } from '../types';

export type SearchKind = 'course' | 'dictation' | 'listening' | 'reading' | 'drill' | 'game';

export interface SearchEntry {
  id: string;
  kind: SearchKind;
  sublabel: string;
  title: string;
  subtitle: string;
  levelLabel: string;
  levels: Level[];
  to: string;
  haystack: string;
  image?: string;
}

export const OPEN_SEARCH_EVENT = 'lfwn-open-academy-search';
export const FOCUS_HERO_SEARCH_EVENT = 'lfwn-focus-hero-search';

/** Open Academy Search (focuses inline hero search on the hub page, or modal on subpages). */
export function openAcademySearch() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(OPEN_SEARCH_EVENT));
  }
}

/** Focus and scroll smoothly to the on-page Hero Search bar on the hub page. */
export function focusHeroSearch() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(FOCUS_HERO_SEARCH_EVENT));
  }
}

export const levelBand = (lv?: Level) =>
  lv === 'A1' || lv === 'A2' ? 'is-a' : lv === 'B1' || lv === 'B2' ? 'is-b' : 'is-c';

export function modalKindOfSearch(kind: SearchKind): 'course' | 'game' | 'practice' {
  if (kind === 'course') return 'course';
  if (kind === 'game') return 'game';
  return 'practice';
}

export function searchEntryTier(id: string): Tier {
  if (id === 'placement-test') return 'visitor';
  if (id.startsWith('course-')) return courseTier(id.slice(7));
  if (id.startsWith('dictation-')) return itemTier(`dictation:${id.slice(10)}`);
  if (id.startsWith('dialogue-')) return itemTier(`dialogue:${id.slice(9)}`);
  if (id.startsWith('ear-')) return itemTier(`ear:${id.slice(4)}`);
  if (id.startsWith('doc-')) return itemTier(`doc:${id.slice(4)}`);
  if (id.startsWith('text-')) return itemTier(`text:${id.slice(5)}`);
  if (id.startsWith('drill-')) return itemTier(`drill:${id.slice(6)}`);
  if (id.startsWith('mission-')) return itemTier(`mission:${id.slice(8)}`);
  if (id.startsWith('game-')) return itemTier(`game:${id.slice(5)}`);
  return 'visitor';
}

export const foldSearch = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, "'");

/** Filter and rank academy search entries by title/sublabel relevance. */
export function filterSearchEntries(
  index: SearchEntry[],
  query: string,
  kind: SearchKind | 'all',
  lvl: Level | 'all',
): SearchEntry[] {
  const cleanQuery = foldSearch(query.trim());
  const words = cleanQuery.split(/\s+/).filter(Boolean);
  const matched = index.filter(item => {
    if (kind !== 'all' && item.kind !== kind) return false;
    if (lvl !== 'all' && !item.levels.includes(lvl)) return false;
    if (!words.length) return true;
    return words.every(w => item.haystack.includes(w));
  });
  if (!cleanQuery) return matched;

  const scoreOf = (item: SearchEntry): number => {
    const title = foldSearch(item.title);
    if (title === cleanQuery || title.startsWith(cleanQuery)) return 0;
    if (words.every(w => title.includes(w))) return 1;
    const sublabel = foldSearch(item.sublabel);
    if (words.every(w => sublabel.includes(w))) return 2;
    return 3;
  };

  return matched
    .map((item, idx) => ({ item, idx, score: scoreOf(item) }))
    .sort((a, b) => a.score - b.score || a.idx - b.idx)
    .map(x => x.item);
}

const cache: Partial<Record<Lang, SearchEntry[]>> = {};

export function getSearchIndex(lang: Lang): SearchEntry[] {
  if (cache[lang]) return cache[lang]!;
  const fr = lang === 'fr';
  const catNames = new Map(CATEGORIES.map(c => [c.id, tx(c.name, lang)]));
  const out: SearchEntry[] = [];

  // 1. Placement test
  out.push({
    id: 'placement-test',
    kind: 'course',
    sublabel: fr ? 'Test de niveau · 10 min' : 'Level test · 10 min',
    title: fr ? 'Test de niveau CECR adaptatif (A1–C1)' : 'Adaptive CEFR French Level Test (A1–C1)',
    subtitle: fr
      ? 'Évaluez votre compréhension orale, écrite et grammaire pour démarrer au bon niveau.'
      : 'Check listening, reading and grammar in 10 minutes to unlock your exact starting level.',
    levelLabel: 'A1–C1',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1'],
    to: placementPath(lang),
    haystack: foldSearch('test niveau placement level cefr cecr a1 a2 b1 b2 c1 clb nclc'),
    image: 'placement',
  });

  // 2. 75 Courses
  for (const c of COURSES) {
    const title = tx(c.title, lang);
    const subtitle = tx(c.subtitle, lang);
    const cat = catNames.get(c.category) ?? '';
    out.push({
      id: `course-${c.id}`,
      kind: 'course',
      sublabel: cat,
      title,
      subtitle,
      levelLabel: c.level,
      levels: c.levels,
      to: coursePath(c, lang),
      haystack: foldSearch(`${title} ${subtitle} ${cat} ${c.level} ${c.id}`),
      image: c.image,
    });
  }

  // 3. 186 Dictations
  for (const d of DICTATIONS) {
    const subtitle = tx(d.subtitle, lang);
    const theme = tx(d.theme, lang);
    const method = d.method ?? 'story';
    out.push({
      id: `dictation-${d.id}`,
      kind: 'dictation',
      sublabel: fr ? `Dictée · ${theme}` : `Dictation · ${theme}`,
      title: d.title,
      subtitle,
      levelLabel: d.level,
      levels: [d.level],
      to: dictationCoursePath(d, lang),
      haystack: foldSearch(`${d.title} ${subtitle} ${theme} dictee dictation ${method} ${d.level} ${d.focus.map(f => tx(f, lang)).join(' ')}`),
      image: d.image,
    });
  }

  // 4. 50 Dialogues
  for (const d of DIALOGUES) {
    const subtitle = tx(d.summary, lang);
    out.push({
      id: `dialogue-${d.id}`,
      kind: 'listening',
      sublabel: fr ? 'Dialogue · 2 voix' : 'Dialogue · 2 voices',
      title: d.title,
      subtitle,
      levelLabel: d.level,
      levels: [d.level],
      to: dialoguePath(d, lang),
      haystack: foldSearch(`${d.title} ${subtitle} dialogue ecoute listening ${d.theme} ${d.level}`),
      image: dialogueCoverKey(d),
    });
  }

  // 5. 70 Ear Training Labs
  for (const e of EAR) {
    const subtitle = tx(e.summary, lang);
    const tag = tx(e.tag, lang);
    out.push({
      id: `ear-${e.id}`,
      kind: 'listening',
      sublabel: fr ? `Oreille · ${tag}` : `Ear lab · ${tag}`,
      title: e.title,
      subtitle,
      levelLabel: e.level,
      levels: [e.level],
      to: earPath(e, lang),
      haystack: foldSearch(`${e.title} ${subtitle} ${tag} ${e.sample} oreille ear listening ${e.level}`),
    });
  }

  // 6. 50 Listening Documents
  for (const l of LISTENING) {
    const subtitle = tx(l.summary, lang);
    const format = tx(l.format, lang);
    out.push({
      id: `doc-${l.id}`,
      kind: 'listening',
      sublabel: format,
      title: l.title,
      subtitle,
      levelLabel: l.level,
      levels: [l.level],
      to: exercisePath(l, lang),
      haystack: foldSearch(`${l.title} ${subtitle} ${format} audio ecoute listening ${l.level}`),
      image: listeningCoverKey(l),
    });
  }

  // 7. 41 Reading Texts
  for (const t of TEXTS) {
    const subtitle = tx(t.subtitle, lang);
    out.push({
      id: `text-${t.id}`,
      kind: 'reading',
      sublabel: fr ? 'Texte audio' : 'Audio text',
      title: t.title,
      subtitle,
      levelLabel: t.level,
      levels: [t.level],
      to: textPath(t, lang),
      haystack: foldSearch(`${t.title} ${subtitle} lecture reading texte text ${t.level}`),
      image: t.image,
    });
  }

  // 8. 10 Reading Missions
  for (const m of MISSIONS) {
    const title = tx(m.title, lang);
    const subtitle = tx(m.summary, lang);
    out.push({
      id: `mission-${m.id}`,
      kind: 'reading',
      sublabel: fr ? 'Mission guidée' : 'Reading mission',
      title,
      subtitle,
      levelLabel: m.level,
      levels: [m.level],
      to: missionPath(m, lang),
      haystack: foldSearch(`${title} ${subtitle} mission lecture reading ${m.level}`),
      image: missionCoverKey(m),
    });
  }

  // Grammar and vocabulary practice
  for (const d of DRILLS) {
    const point = tx(d.point, lang);
    const summary = tx(d.summary, lang);
    const area = d.skill === 'grammar' ? 'grammaire grammar' : 'vocabulaire vocabulary lexique mots words';
    out.push({
      id: `drill-${d.id}`,
      kind: 'drill',
      sublabel: d.skill === 'grammar' ? (fr ? 'Grammaire' : 'Grammar') : (fr ? 'Vocabulaire' : 'Vocabulary'),
      title: d.title,
      subtitle: point,
      levelLabel: levelText(d),
      levels: drillLevels(d),
      to: drillPath(d, lang),
      haystack: foldSearch(`${d.title} ${point} ${summary} ${area} exercice exercise ${d.exam} ${levelText(d)}`),
      image: d.image,
    });
  }

  // 9. 5 Daily Games
  for (const g of GAMES) {
    const title = tx(g.title, lang);
    const subtitle = tx(g.tagline, lang);
    out.push({
      id: `game-${g.id}`,
      kind: 'game',
      sublabel: fr ? 'Jeu · 3 min' : 'Game · 3 min',
      title,
      subtitle,
      levelLabel: g.level,
      levels: ['A1', 'A2', 'B1', 'B2'],
      to: gamePath(g, lang),
      haystack: foldSearch(`${title} ${subtitle} jeu game ${g.id}`),
      image: g.id === 'story' ? 'story-airport' : 'games-hero',
    });
  }

  // Hindi and Punjabi readers also find things by their English name.
  if (!fr && locale() !== 'en') {
    for (const x of out) x.haystack += ` ${foldSearch(`${sourceOf(x.title)} ${sourceOf(x.subtitle)} ${sourceOf(x.sublabel)}`)}`;
  }
  cache[lang] = out;
  return out;
}
