// The exam series: whole papers in the format of the TCF, the TEF, the DELF… The papers stay on
// the server (backend/routes/learnSeries.js): the site knows their list, receives a paper without
// its answers, and gets the marks and the corrections back.
import type { ExamTask } from '../drills/types';
import type { SkillId } from '../types';
import type { Level } from '../../types';

/** A text of a series: Hindi and Punjabi are written with it. */
export interface SeriesText { en: string; fr: string; hi?: string; pa?: string }
export type SeriesExam = 'tcf-canada' | 'tcf' | 'tcf-irn' | 'tef-canada' | 'tef-full' | 'tef' | 'delf' | 'dalf' | 'brevet' | 'level';

/** A line of catalog.json (scripts/exams/build.mjs). */
export interface SeriesMeta {
  id: string;
  skill: SkillId;
  exam: SeriesExam;
  /** Its number among the series of the same exam. */
  n: number;
  /** One level only (DELF, dictations, « one level » series). */
  level?: Level;
  theme: SeriesText;
  questions?: number;
  /** Dictations: the words of the text. */
  words?: number;
  seconds: number;
  tier: 'free' | 'premium';
}

export type DocLook = 'email' | 'sms' | 'letter' | 'notice' | 'ad' | 'leaflet' | 'ticket' | 'menu' | 'form' | 'article' | 'post' | 'review' | 'instructions' | 'plain' | 'timetable';
export interface Chart { type: 'line' | 'bars'; unit?: string; labels: string[]; values: number[] }
export type PaperDoc =
  | { kind: 'text'; look: DocLook; title?: string; meta?: string[]; text: string; source?: string }
  | { kind: 'table'; look?: DocLook; title?: string; head: string[]; rows: string[][]; note?: string; source?: string }
  | { kind: 'set'; docs: { title: string; text?: string; chart?: Chart }[] };

export interface PaperQuestion { no: number; task?: ExamTask; fr?: string; q?: string; options?: string[]; /** Choices that are only heard: how many. */ size?: number }
export interface PaperItem {
  level: Level;
  layout?: 'match';
  choices?: string[];
  doc?: PaperDoc;
  // Listening
  sound?: string;
  plays?: number;
  before?: number;
  after?: number;
  /** Seconds between two listenings, when the exam gives more than usual. */
  gap?: number;
  picture?: string;
  heard?: boolean;
  qs: PaperQuestion[];
}
export interface PaperPart { title: SeriesText; say: string; sound?: string; points?: number; items: PaperItem[] }
export interface QuestionPaper { id: string; skill: SkillId; exam: SeriesExam; level: Level | null; seconds: number; questions: number; parts: PaperPart[] }
export interface DictationPaper { id: string; skill: 'dictation'; exam: SeriesExam; level: Level | null; seconds: number; title: string; given: string[]; words: number; sound: { full: string; groups: string[] } }
export type Paper = QuestionPaper | DictationPaper;

export interface Transcript { effect: string; scene: string; lines: { v: string; t: string }[] }
/** A question corrected by the server. */
export interface Correction { no: number; level: Level; pick: number | null; answer: number; ok: boolean; why: string; point?: string; fix?: string; options?: string[] }
export type Score =
  | { kind: 'tcf'; points: number; max: number; cefr: string | null; nclc?: string | number | null }
  | { kind: 'delf'; points: number; max: number; least: number }
  | { kind: 'count' | 'dictation'; points: number; max: number };
export interface Marked {
  got: number;
  of: number;
  score?: Score;
  levels: { level: Level; got: number; of: number }[];
  questions: Correction[];
  /** What was heard, by the first question of each recording. */
  heard: Record<string, Transcript>;
}
export type TokenStatus = 'ok' | 'accent' | 'wrong' | 'missing' | 'extra';
export interface MarkedText {
  got: number;
  of: number;
  score: Score;
  marks: { words: number; right: number; accents: number; wrong: number; missing: number; extra: number; mark: number };
  tokens: { status: TokenStatus; expected?: string; typed?: string }[];
  text: string;
  traps: { word: string; why: string }[];
}
export type Picks = Record<number, number>;
