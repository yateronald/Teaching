import { tx, type Lang, type Level, type T } from '../types';
import type { StudyGoalId } from '../studyPath/types';

export type BiText = { en: string; fr: string };

export const CERTIFICATES_API = '/learn/certificates';

export type ExamSectionId = 'grammar' | 'vocabulary' | 'listening' | 'reading' | 'writing' | 'speaking' | 'applied';

export interface ExamRecording {
  key: string;
  sealed: boolean;
}

export interface ExamSectionMeta {
  id: ExamSectionId;
  label: BiText;
  target: number;
}

export interface SectionBreakdownItem {
  id: ExamSectionId;
  label: BiText;
  correct: number;
  total: number;
  percent: number;
}

export interface PublicCertificate {
  id: string;
  recipient: string;
  pathTitle: string;
  level: Level;
  goal: StudyGoalId;
  issuedAt: string;
}

export interface AssessmentResult {
  correct: number;
  total: number;
  scorePercent?: number;
  passed: boolean;
  passPercent: number;
  sectionBreakdown?: SectionBreakdownItem[];
  submittedAt?: string;
}

export interface EarnedCertificate extends PublicCertificate, AssessmentResult {
  ready: boolean;
  modulesPassed?: number;
  modulesTotal?: number;
  modulePassPercent?: number;
}

export interface ExamQuestion {
  id: string;
  section?: ExamSectionId;
  passage?: string;
  passageTitle?: BiText | string;
  audio?: ExamRecording;
  prompt: BiText | string;
  options: (BiText | string)[];
}

export interface AssessmentAttempt {
  id: string;
  createdAt?: string;
  expiresAt: string;
  passPercent: number;
  moduleId?: string;
  moduleIndex?: number;
  questions: ExamQuestion[];
}

export interface ExamReviewItem {
  id: string;
  section: ExamSectionId;
  prompt: BiText | string;
  passage?: string;
  passageTitle?: BiText | string;
  chosenIndex: number;
  chosenOption: BiText | string;
  isCorrect: boolean;
  correctIndex?: number;
  correctOption?: BiText | string;
  explain?: BiText | string;
}

export interface ModuleMasteryEntry {
  id: string;
  index: number;
  title: BiText | string;
  theme?: string;
  stepCount: number;
  questionCount: number;
  timeLimitMinutes: number;
  passPercent: number;
  currentPassPercent: number;
  unlocked: boolean;
  passed: boolean;
  bestCorrect: number | null;
  bestPercent: number | null;
  attemptsCount: number;
  passedAt: string | null;
  hasActiveAttempt: boolean;
}

export interface PathModulesStatus {
  goal: StudyGoalId;
  level: Level;
  modulePassPercent: number;
  finalPassPercent: number;
  certificatesEnabled: boolean;
  passedCount: number;
  totalModules: number;
  allModulesPassed: boolean;
  effectiveLevel: 'visitor' | 'free' | 'premium';
  certificate: EarnedCertificate | null;
  modules: ModuleMasteryEntry[];
}

export interface ModuleSummaryRef {
  id: string;
  index: number;
  title: BiText | string;
}

export interface ModuleAssessmentStatus {
  goal: StudyGoalId;
  level: Level;
  module: ModuleMasteryEntry;
  requiredModule: ModuleSummaryRef | null;
  nextModule: ModuleSummaryRef | null;
  totalModules: number;
  passedModulesCount: number;
  allModulesPassed: boolean;
  certificatesEnabled: boolean;
  finalPassPercent: number;
  passPercent: number;
  questionCount: number;
  timeLimitMinutes: number;
  canStart: boolean;
  accessRequired: 'premium' | null;
  latest: AssessmentResult | null;
  activeAttempt: AssessmentAttempt | null;
}

export interface MissingModuleRef {
  id: string;
  index: number;
  title: BiText | string;
  bestPercent: number | null;
  unlocked: boolean;
}

export interface AssessmentStatus {
  certificatesEnabled: boolean;
  passPercent: number;
  modulePassPercent: number;
  questionCount: number;
  timeLimitMinutes: number;
  sections?: ExamSectionMeta[];
  canStart: boolean;
  allModulesPassed: boolean;
  passedModulesCount: number;
  totalModules: number;
  missingModules: MissingModuleRef[];
  certificate: EarnedCertificate | null;
  latest: AssessmentResult | null;
  activeAttempt: AssessmentAttempt | null;
}

export interface ModuleSubmitResponse {
  result: AssessmentResult;
  review: ExamReviewItem[];
  mastery: ModuleMasteryEntry | null;
  nextModuleUnlocked: ModuleSummaryRef | null;
  finalExamUnlocked: boolean;
  passedModulesCount: number;
  totalModules: number;
}

export interface FinalSubmitResponse {
  result: AssessmentResult;
  review: ExamReviewItem[];
  certificate: EarnedCertificate | null;
}

/** Resolve either bilingual `{ en, fr }` text or plain string cleanly. */
export function examText(val: T | BiText | undefined | null, lang: Lang): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return tx(val, lang);
}

export function certificateVerificationPath(id: string) {
  return `/verify/?id=${encodeURIComponent(id)}`;
}

export function certificateDate(value: string, locale: string) {
  return new Date(value).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
