// The picture of the home's big card follows what the learner is studying: the course
// of the next step, else what they practised most lately, else a welcome. The pictures
// are painted by scripts/learn-hero-images.mjs (src/assets/learn/hero/<theme>.webp).
import { courseById } from '../catalog';
import type { Progress } from '../progress';
import type { StudyStep } from '../studyPath/types';
import type { CategoryId, CourseMeta } from '../types';
import { categoryInterest } from './recommend';

export type HeroTheme =
  | 'welcome' | 'travel' | 'everyday' | 'cafe' | 'health' | 'work' | 'grammar' | 'verbs' | 'spelling'
  | 'listening' | 'reading' | 'pronunciation' | 'conversation' | 'quebec' | 'exam' | 'games';

const FILES = import.meta.glob('../../assets/learn/hero/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const file = (name: string) => FILES[`../../assets/learn/hero/${name}.webp`];

/** The picture of a theme, large and small (phones); the travel one when a theme has none yet. */
export function heroArt(theme: HeroTheme): { large: string; small: string } | null {
  const pick = file(theme) ? theme : 'travel';
  const large = file(pick);
  return large ? { large, small: file(`${pick}-sm`) ?? large } : null;
}

// A course's topic wins over its category: a beginner course about the café is a café.
const BY_TOPIC: [RegExp, HeroTheme][] = [
  [/quebec|canada|tef-/, 'quebec'],
  [/travel|town|transport|weather|holiday|trip|hotel|airport/, 'travel'],
  [/food|cook|cafe|restaurant|market|shopping|meal/, 'cafe'],
  [/health|body|doctor|medical/, 'health'],
  [/job|work|email|interview|customer|business|office|meeting/, 'work'],
  [/idiom|expression|false-friends|spoken|small-talk|opinion/, 'conversation'],
];
const BY_CATEGORY: Record<CategoryId, HeroTheme> = {
  beginner: 'everyday', grammar: 'grammar', conjugation: 'verbs', verbs: 'verbs', spelling: 'spelling',
  listening: 'listening', reading: 'reading', pronunciation: 'pronunciation', conversation: 'conversation',
  expressions: 'conversation', tcf: 'exam', 'tef-quebec': 'quebec', 'delf-dalf': 'exam', france: 'exam', business: 'work',
  canada: 'quebec', 'france-work': 'work', schools: 'exam',
  sport: 'everyday', culture: 'reading', travel: 'travel', environment: 'everyday', food: 'cafe',
  technology: 'work', wellbeing: 'health', community: 'conversation', study: 'grammar',
};

export function themeForCourse(course: CourseMeta): HeroTheme {
  return BY_TOPIC.find(([re]) => re.test(course.id))?.[1] ?? BY_CATEGORY[course.category] ?? 'everyday';
}

export function themeForStep(step: StudyStep): HeroTheme {
  const s = step.source;
  if (s.type === 'course' || s.type === 'ladder') {
    const course = courseById(s.id);
    return course ? themeForCourse(course) : 'everyday';
  }
  if (s.type === 'dialogue' || s.type === 'ear' || s.type === 'doc') return 'listening';
  if (s.type === 'text' || s.type === 'mission') return 'reading';
  if (s.type === 'dictation') return 'spelling';
  if (s.type === 'game') return 'games';
  return 'exam';
}

/** What the learner practised most these last weeks, or the welcome picture for a newcomer. */
export function themeFromInterest(p: Progress): HeroTheme {
  const [top] = categoryInterest(p);
  return top ? BY_CATEGORY[top.category] ?? 'welcome' : 'welcome';
}

// The last picture shown, so a reload does not flash another one while the path loads.
const LAST = 'lfwn-hero-theme';
export const lastTheme = (): HeroTheme | null => {
  try { return (localStorage.getItem(LAST) as HeroTheme | null) || null; } catch { return null; }
};
export const rememberTheme = (theme: HeroTheme) => {
  try { localStorage.setItem(LAST, theme); } catch { /* private mode */ }
};
