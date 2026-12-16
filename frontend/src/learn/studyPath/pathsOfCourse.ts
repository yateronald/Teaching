// The study paths a course belongs to, the one that suits this learner first.
import type { CategoryId, CourseMeta, Lang, Level } from '../types';
import { buildStudyPlan } from './builder';
import { ACTIVE_STUDY_GOALS, type SavedStudyPath, type StudyGoalId, type StudyPlan } from './types';

export interface CoursePath {
  key: string;
  plan: StudyPlan;
  /** The module and the step where this course is; none when the path is only the closest one. */
  moduleId?: string;
  stepId?: string;
}

/** The path this learner chose. */
export const followsPath = (saved: SavedStudyPath, plan: StudyPlan) => saved.picked && saved.goal === plan.goal && saved.level === plan.level;

/** For the courses that are in no path. */
const CLOSEST: Partial<Record<CategoryId, StudyGoalId>> = {
  tcf: 'tcf', 'tef-quebec': 'tef', 'delf-dalf': 'diploma', listening: 'fluency', conversation: 'fluency', pronunciation: 'fluency',
};

export function pathsOfCourse(course: CourseMeta, saved: SavedStudyPath, lang: Lang): CoursePath[] {
  const make = (goal: StudyGoalId, level: Level): CoursePath => {
    const plan = buildStudyPlan(goal, level, lang);
    for (const mod of plan.modules) {
      const step = mod.steps.find(s => (s.source.type === 'course' || s.source.type === 'ladder') && s.source.id === course.id);
      if (step) return { key: `${goal}-${level}`, plan, moduleId: mod.id, stepId: step.id };
    }
    return { key: `${goal}-${level}`, plan };
  };

  // One level per goal: the learner's own when the course is taught there too.
  const levels = [...course.levels].sort((a, b) => Number(b === saved.level) - Number(a === saved.level));
  const found: CoursePath[] = [];
  for (const goal of ACTIVE_STUDY_GOALS) {
    for (const level of levels) {
      const path = make(goal, level);
      if (path.moduleId) { found.push(path); break; }
    }
  }
  if (!found.length) found.push(make(CLOSEST[course.category] ?? 'complete', levels[0]));
  const rank = (p: CoursePath) => (followsPath(saved, p.plan) ? 2 : 0) + (p.plan.goal === saved.goal ? 1 : 0);
  found.sort((a, b) => rank(b) - rank(a));
  // The learner's own path stays one click away.
  if (saved.picked && !found.some(p => followsPath(saved, p.plan))) found.push(make(saved.goal, saved.level));
  return found;
}
