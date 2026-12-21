// "Recommended for you" on the learner home: courses chosen from what the learner does.
//
// Every course gets a score from six signals, then the best ones are picked with variety:
//   continue    a course started and not finished (the more recent, the stronger)
//   interest    how much the learner studied its category lately (fades over ~2 weeks)
//   goal        how close its category is to the chosen path (TCF, TEF, diploma, fluency…)
//   strengthen  its category has recent scores under 70 %
//   level       it matches the learner's level (too far above or below is left out)
//   discovery   a small push for a category never tried, and for popular courses
// A course from the same category as an earlier pick loses points, so the row mixes
// topics. A tiny daily variation lets equal courses take turns from one day to the next.
import { COURSES } from '../catalog';
import type { Progress } from '../progress';
import type { StudyGoalId } from '../studyPath/types';
import { LEVELS, type CategoryId, type CourseMeta, type Level } from '../types';

export type Reason =
  | { kind: 'continue'; done: number; total: number }
  | { kind: 'interest'; category: CategoryId }
  | { kind: 'goal' }
  | { kind: 'strengthen'; category: CategoryId }
  | { kind: 'level'; level: Level }
  | { kind: 'discover' };

export interface Recommendation { course: CourseMeta; reason: Reason; score: number }

const DAY = 864e5;
const HALF_LIFE_DAYS = 14;
const fade = (at: number, now: number) => Math.pow(0.5, Math.max(0, now - at) / DAY / HALF_LIFE_DAYS);
const courseOf = (lessonId: string) => lessonId.replace(/-\d+$/, '');
let index: Map<string, CourseMeta> | null = null;
const courseFor = (lessonId: string) => (index ??= new Map(COURSES.map(c => [c.id, c]))).get(courseOf(lessonId));

interface CourseStats { done: number; last: number; scores: number[] }
function courseStats(p: Progress): Map<string, CourseStats> {
  const out = new Map<string, CourseStats>();
  for (const [id, rec] of Object.entries(p.lessons)) {
    const key = courseOf(id);
    const s = out.get(key) ?? { done: 0, last: 0, scores: [] };
    s.done++; s.last = Math.max(s.last, rec.at); s.scores.push(rec.best);
    out.set(key, s);
  }
  return out;
}

/** The categories the learner studied lately, strongest first (lessons, fading with time). */
export function categoryInterest(p: Progress, now = Date.now()): { category: CategoryId; weight: number }[] {
  const byCat = new Map<CategoryId, number>();
  for (const [id, rec] of Object.entries(p.lessons)) {
    const course = courseFor(id);
    if (course) byCat.set(course.category, (byCat.get(course.category) ?? 0) + fade(rec.at, now));
  }
  // Practice counts too, a little less than a lesson.
  for (const r of p.recent ?? []) {
    const cat: CategoryId | null = r.kind === 'text' ? 'reading' : null;
    if (cat) byCat.set(cat, (byCat.get(cat) ?? 0) + 0.6 * fade(r.at, now));
  }
  return [...byCat].map(([category, weight]) => ({ category, weight })).filter(x => x.weight > 0.05).sort((a, b) => b.weight - a.weight);
}

/** How much each category serves each path. */
const GOAL_FIT: Record<StudyGoalId, Partial<Record<CategoryId, number>>> = {
  complete: { beginner: .5, grammar: .6, conjugation: .6, verbs: .5, conversation: .3 },
  fluency: { conversation: 1, expressions: .9, listening: .7, pronunciation: .7, reading: .4 },
  tcf: { tcf: 1, listening: .4, reading: .4, grammar: .4, conjugation: .3 },
  tef: { 'tef-quebec': 1, listening: .4, conversation: .4, grammar: .3 },
  diploma: { 'delf-dalf': 1, grammar: .5, spelling: .5, reading: .3 },
  exams: { tcf: .8, 'tef-quebec': .8, 'delf-dalf': .8, grammar: .4 },
};

/** Days since 1970, as a seed that changes once a day. */
const daySeed = (now: number) => Math.floor(now / DAY);
function jitter(id: string, seed: number) {
  let h = seed;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return ((h >>> 0) % 1000) / 1000;
}

export function recommendCourses(p: Progress, opts: {
  level: Level; goal: StudyGoalId; exclude?: Iterable<string>; count?: number; now?: number;
  /** Courses the learner cannot open on their plan: kept, but lower. */
  locked?: (course: CourseMeta) => boolean;
}): Recommendation[] {
  const now = opts.now ?? Date.now();
  const exclude = new Set(opts.exclude ?? []);
  const stats = courseStats(p);
  const interest = categoryInterest(p, now);
  const top = interest[0]?.weight || 1;
  const interestOf = new Map(interest.map(x => [x.category, x.weight / top]));
  // Weak categories: recent scores (last 60 days) averaging under 70 %, from 2 lessons.
  const recentScores = new Map<CategoryId, number[]>();
  for (const [id, rec] of Object.entries(p.lessons)) {
    if (now - rec.at > 60 * DAY) continue;
    const course = courseFor(id);
    if (course) recentScores.set(course.category, [...(recentScores.get(course.category) ?? []), rec.best]);
  }
  const weak = new Map<CategoryId, number>();
  for (const [cat, scores] of recentScores) {
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    if (scores.length >= 2 && avg < 0.7) weak.set(cat, 0.7 - avg);
  }
  const lv = LEVELS.indexOf(opts.level);
  const fit = GOAL_FIT[opts.goal] ?? {};
  const seed = daySeed(now);

  const scored: Recommendation[] = [];
  for (const course of COURSES) {
    if (exclude.has(course.id)) continue;
    const s = stats.get(course.id);
    const total = course.lessonCount || 1;
    if (s && s.done >= total) continue; // finished
    const levels = course.levels.map(l => LEVELS.indexOf(l)).filter(i => i >= 0);
    const gap = levels.length ? Math.min(...levels.map(i => Math.abs(i - lv))) : 0;
    const started = !!s && s.done > 0;
    if (!started && (gap >= 2 || (levels.length && Math.min(...levels) > lv + 1))) continue; // too far from the level
    const parts = {
      continue: started ? 3 + 1.5 * fade(s!.last, now) + (s!.done / total) : 0,
      interest: 2.2 * (interestOf.get(course.category) ?? 0),
      goal: 1.6 * (fit[course.category] ?? 0),
      strengthen: weak.has(course.category) ? 1.2 + 2 * weak.get(course.category)! : 0,
      // Beginners first see the beginner courses (first words, everyday situations).
      level: (gap === 0 ? 1 : 0.35) + (lv <= 1 && course.category === 'beginner' ? 0.6 : 0),
      discover: (interestOf.has(course.category) ? 0 : 0.25) + (course.popular ? 0.3 : 0),
    };
    let score = Object.values(parts).reduce((a, b) => a + b, 0) + 0.25 * jitter(course.id, seed);
    if (opts.locked?.(course)) score -= 1.5;
    let main = (Object.entries(parts) as [keyof typeof parts, number][]).sort((a, b) => b[1] - a[1])[0][0];
    // A weak category says so rather than "because you study it": it is the more useful reason.
    if (main === 'interest' && parts.strengthen > 0) main = 'strengthen';
    const reason: Reason =
      main === 'continue' ? { kind: 'continue', done: s!.done, total }
      : main === 'interest' ? { kind: 'interest', category: course.category }
      : main === 'goal' ? { kind: 'goal' }
      : main === 'strengthen' ? { kind: 'strengthen', category: course.category }
      : main === 'level' ? { kind: 'level', level: opts.level }
      : { kind: 'discover' };
    scored.push({ course, reason, score });
  }

  // Best first, with variety: each pick costs the other courses of its category, at most
  // two "continue" tiles in all (the home's plan already offers the last lesson), and one
  // per category.
  const picks: Recommendation[] = [];
  const used = new Map<CategoryId, number>();
  const pool = [...scored];
  const continued = () => picks.filter(x => x.reason.kind === 'continue');
  while (picks.length < (opts.count ?? 3) && pool.length) {
    let best = 0;
    const value = (r: Recommendation) => {
      let v = r.score - 2.2 * (used.get(r.course.category) ?? 0);
      if (r.reason.kind === 'continue' && (continued().length >= 2 || continued().some(x => x.course.category === r.course.category))) v -= 6;
      return v;
    };
    for (let i = 1; i < pool.length; i++) if (value(pool[i]) > value(pool[best])) best = i;
    const [pick] = pool.splice(best, 1);
    picks.push(pick);
    used.set(pick.course.category, (used.get(pick.course.category) ?? 0) + 1);
  }
  return picks;
}
