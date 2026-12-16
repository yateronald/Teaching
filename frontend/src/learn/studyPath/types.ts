// Core types for the Guided Study-Path Platform (Architecture #2).
import type { Level, T } from '../types';

export const ACTIVE_STUDY_GOALS = ['complete', 'tcf', 'tef', 'diploma', 'fluency'] as const;
// "exams" still resolves saved paths, assessment links and issued certificates.
export const STUDY_GOALS = [...ACTIVE_STUDY_GOALS, 'exams'] as const;
export type StudyGoalId = (typeof STUDY_GOALS)[number];
export type CanadaExamGoal = Extract<StudyGoalId, 'tcf' | 'tef'>;

export const isStudyGoal = (value: unknown): value is StudyGoalId =>
  STUDY_GOALS.some(goal => goal === value);

export const isCanadaExamGoal = (goal: StudyGoalId): goal is CanadaExamGoal => goal === 'tcf' || goal === 'tef';

export type ExamModuleSkill = 'listening' | 'reading' | 'writing' | 'speaking' | 'grammar' | 'tracks';

export type StudyStepKind = 'course' | 'listen' | 'read' | 'write' | 'game' | 'checkpoint';

export type StudyStepSource =
  | { type: 'course'; id: string; lessonCount: number }
  | { type: 'ladder'; id: string; level: Level }
  | { type: 'dialogue'; id: string }
  | { type: 'ear'; id: string }
  | { type: 'doc'; id: string }
  | { type: 'text'; id: string }
  | { type: 'mission'; id: string }
  | { type: 'dictation'; id: string }
  | { type: 'game'; id: string }
  | { type: 'placement' };

export interface StudyStep {
  id: string;
  kind: StudyStepKind;
  source: StudyStepSource;
  title: string;
  subtitle: string;
  badge: string;
  level: Level;
  minutes: number;
  to: string;
  autostart?: boolean;
}

export interface StudyModule {
  index: number;
  id: string;
  title: string;
  theme: string;
  examSkill?: ExamModuleSkill;
  steps: StudyStep[];
  minutes: number;
}

export interface StudyPlan {
  goal: StudyGoalId;
  level: Level;
  nextLevel?: Level;
  modules: StudyModule[];
  checkpoint: StudyStep;
  dailyGame: StudyStep;
  totalSteps: number;
  totalMinutes: number;
}

export interface SavedStudyPath {
  goal: StudyGoalId;
  level: Level;
  /** True once the learner explicitly chose a goal/level or finished the placement test. */
  picked: boolean;
  updatedAt: number;
}

export interface GoalMeta {
  id: StudyGoalId;
  badge: T;
  title: T;
  shortTitle: T;
  subtitle: T;
  image: string;
  /** A picture without words, to go behind a title. */
  photo: string;
}

export interface StepCompletion {
  done: boolean;
  started: boolean;
  /** Optional concise badge such as "1/3" or "18/20". */
  detail?: string;
}
