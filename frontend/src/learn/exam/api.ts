// Exam section of the learner's space: calls to /api/learn/exam (the website's
// own session, a cookie the page cannot read). The server decides everything
// that matters: which series are free, what is open, the clock and the grade.
// The tests themselves run in the exam room (see ./room).
import type { Attempt, Goal, Overview, SkillKey, SkillSummary } from '../../components/Candidate/candidateModel';
import { siteApi, type ApiError } from '../account/api';

export type { Attempt, Goal, SkillKey, SkillSummary };
/** The skills taken as multiple-choice series (reading, listening). */
export type TestSkill = 'ce' | 'co';
export const isTestSkill = (k: SkillKey): k is TestSkill => k === 'ce' || k === 'co';

export interface ExamPlan {
  tier: 'visitor' | 'free' | 'standard' | 'exam' | 'premium' | 'staff';
  /** An active Exam Simulator or Premium plan (or a team account). */
  exam: boolean;
  exam_tier: 'exam' | 'premium' | null;
  until: string | null;
  via: string | null;
  /** Had an exam plan before. */
  expired: boolean;
  /** Premium made of Standard + Exam Simulator bought separately. */
  combined?: boolean;
}

export interface Best { attempt_id?: number; score: number; max: number; cefr: string | null; nclc: number | null; at?: string }

export interface PracticeSkill {
  skill: SkillKey;
  /** Series (reading, listening) or subjects (writing, speaking) in the Exam Simulator. */
  total: number;
  open: boolean;
  /** Reading, listening: how many series a learner without a plan may practise, and how many times each. */
  free: { series: number; attempts_max: number } | null;
  attempts: number;
  best: SkillSummary['best'];
  estimate: SkillSummary['estimate'];
  last_at: string | null;
}

export interface Practice {
  plan: ExamPlan;
  skills: PracticeSkill[];
  credits: Credits | null;
  free_attempts: number;
  free_series: number;
}

/** AI corrections left (writing, speaking), for a learner with a plan. */
export interface Credits { ee: number; eo: number }

/* ── Browsing a skill: its series, or its years, months and subjects ── */

export type ItemAccess = 'open' | 'free' | 'premium';
export type ItemState = 'new' | 'running' | 'done' | 'soon';

/** A series (reading, listening) or a subject (writing, speaking): names and figures, never its content. */
export interface BrowseItem {
  id: number;
  name: string;
  number: number;
  questions: number | null;
  points: number | null;
  minutes: number | null;
  /** Writing: what the subject is about. */
  theme: string | null;
  /** open: the learner's plan opens it. free: no plan needed. premium: a plan is needed. */
  access: ItemAccess;
  state: ItemState;
  attempts: number;
  /** Free series only: how many times it can still be handed in. */
  attempts_left: number | null;
  best: Best | null;
  last_at: string | null;
}

export interface BrowseFolder {
  kind: 'year' | 'month';
  id: number;
  year: number;
  month?: number;
  name?: string | null;
  /** A year: how many months it has. */
  months?: number;
  /** How many subjects are inside. */
  items?: number;
}

export interface Browse {
  skill: SkillKey;
  plan: { exam: boolean };
  credits: Credits | null;
  free_attempts: number;
  free_series?: number;
  level: 'series' | 'year' | 'month' | 'subject';
  /** Where this level is: the year, then the month. */
  path: BrowseFolder[];
  folders: BrowseFolder[];
  items: BrowseItem[];
  /** The whole skill: how many items, how many the learner has practised. */
  totals: { items: number; practised: number };
}

export interface ExamOverview extends Overview { plan: ExamPlan }

export interface Results { total: number; counts: Record<SkillKey, number>; items: Attempt[]; limit: number; offset: number }

const base = '/learn/exam';

export const loadPractice = () => siteApi<Practice>(`${base}/practice`);
export const loadOverview = () => siteApi<ExamOverview>(`${base}/overview`);
export const loadResults = (skill: SkillKey | null, offset = 0, limit = 30) =>
  siteApi<Results>(`${base}/results?limit=${limit}&offset=${offset}${skill ? `&skill=${skill}` : ''}`);
export const saveGoal = (goal: Goal) => siteApi<Goal>(`${base}/goal`, { method: 'PUT', body: goal });
export const loadBrowse = (skill: SkillKey, at: { year?: number | null; month?: number | null } = {}) =>
  siteApi<Browse>(`${base}/browse?skill=${skill}${at.month ? `&month=${at.month}` : at.year ? `&year=${at.year}` : ''}`);

export const isApiError = (e: unknown): e is ApiError => !!e && typeof e === 'object' && 'code' in e;
