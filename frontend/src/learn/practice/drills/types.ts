// Grammar and vocabulary practice (/learn/practice/grammar/, /learn/practice/vocabulary/).
//
// A practice is: the point in short, a training made of varied exercises that are
// corrected at once and each end with one thing to remember, then a short round of
// exam questions (TCF or TEF) against the clock. An exam series has only the round. The plan of all of them:
// docs/practice-grammar-vocabulary-plan.md.
//
// The French being taught is the same on both sides; instructions and explanations
// come in English and French, like in the lessons.
import type { CategorizeStep, Doc, Gloss, Level, MatchStep, McqStep, OrderStep, T } from '../../types';
import type { DrillIntro } from '../intro';

export type DrillSkill = 'grammar' | 'vocabulary';
/** workshop: many exercises on one point · story: one story from start to end · hunt: mistakes in a real letter · exam: exam questions only. */
export type DrillFormat = 'workshop' | 'story' | 'hunt' | 'exam';
export type ExamModel = 'tcf' | 'tef';

/** What the library shows. Public: never put an answer here. */
export interface DrillMeta {
  /** Also its address and the name of its content file (content/<id>.ts). */
  id: string;
  skill: DrillSkill;
  format: DrillFormat;
  level: Level;
  /** An exam series goes through several levels: "A1–C2". */
  span?: [Level, Level];
  title: string;
  /** The grammar point or the word theme. */
  point: T;
  summary: T;
  /** Picture key (public/learn/img). */
  image: string;
  minutes: number;
  /** Number of exercises, and of exam questions: checked against the content at build time (ssr.ts). */
  exercises: number;
  questions: number;
  exam: ExamModel;
  /** Open without an account, or with a free account. The others come with a plan. */
  open?: 'visitor' | 'free';
}

// ── Exercises ──

/** A document with gaps. Each ___ of `text` is a gap: its options, or one shared bank of words. */
export interface ClozeStep {
  kind: 'cloze';
  prompt: T;
  look?: Doc['look'];
  title?: T;
  text: string;
  gaps: { a: string; o?: string[]; why: T }[];
  /** One bank of words for the whole document, instead of options per gap: the answers, and these words that fit nowhere. */
  bank?: string[];
}

/** A text with mistakes to find: [[wrong words]] in `text`, in the order of `errors`. */
export interface HuntStep {
  kind: 'hunt';
  prompt: T;
  look?: Doc['look'];
  title?: T;
  text: string;
  /** The correction, then two or three other forms (the first one is right). */
  errors: { o: string[]; why: T }[];
}

/** Put each tile in its place in the sentence. */
export interface PlaceStep {
  kind: 'place';
  prompt: T;
  rounds: {
    /** The sentence before the change, with the words to replace in **bold**. */
    from?: string;
    words: string[];
    /** The tile, and how many words stand before its place. */
    tiles: { w: string; at: number }[];
    /** The full sentence, with its punctuation. */
    full: string;
    why: T;
  }[];
}

/** Put the items in order: from weak to strong, or from first to last. */
export interface RankStep {
  kind: 'rank';
  prompt: T;
  ends: [T, T];
  items: { fr: string; tr?: Gloss }[];
  why: T;
}

/** Quick round: one sentence at a time, two or three big answers, a few seconds each. */
export interface FlashStep {
  kind: 'flash';
  prompt: T;
  choices: T[];
  items: { fr: string; a: number; why?: T }[];
  seconds: number;
}

/** The word that does not belong. */
export interface OddStep {
  kind: 'odd';
  prompt: T;
  /** The odd word comes first: the words are shuffled on screen. */
  rounds: { words: string[]; why: T }[];
}

/** Write the sentence again. */
export interface RewriteStep {
  kind: 'rewrite';
  prompt: T;
  rounds: { from: string; start?: string; answers: string[]; why?: T }[];
}

/** A table to fill in: a cell is given (text) or to be written (accepted answers). */
export interface TableStep {
  kind: 'table';
  prompt: T;
  cols: T[];
  rows: (string | { a: string[] })[][];
  why?: T;
}

/** A conversation: the learner picks what to say at each turn. The right reply comes first. */
export interface TalkStep {
  kind: 'talk';
  prompt: T;
  scene: T;
  who: string;
  turns: ({ them: string } | { say: string[]; why: T })[];
}

export type Exercise =
  | ClozeStep | HuntStep | PlaceStep | RankStep | FlashStep | OddStep | RewriteStep | TableStep | TalkStep
  | McqStep | OrderStep | MatchStep | CategorizeStep;
/** `learn`: the one thing to keep from the exercise, useful on its own, shown when it is over and again with the results. */
export type DrillStep = Exercise & { learn: T };
export type DrillKind = DrillStep['kind'];

// ── Exam round ──

/**
 * gap: complete the sentence · same: replace the words in **bold** · situation: the right
 * wording for a situation · error: the part of the sentence that holds a mistake.
 */
export type ExamTask = 'gap' | 'same' | 'situation' | 'error';
export interface ExamQuestion {
  task: ExamTask;
  level: Level;
  /** The sentence (___ for the gap, **bold** for the words to replace, [[…]] for the four parts of an « error » question). */
  fr: string;
  /** Four choices, the right one first (shuffled on screen); for « error », the wrong part comes from `answer`. */
  options?: string[];
  /** « error » only: which of the four parts holds the mistake, and the corrected words. */
  answer?: number;
  fix?: string;
  why: T;
  /** What the question checks, for the list of points to review. */
  point: T;
}

export interface DrillExam {
  model: ExamModel;
  seconds: number;
  questions: ExamQuestion[];
}

/** The content of a practice (content/<id>.ts), downloaded when it is opened. */
export interface Drill {
  id: string;
  /** The point in short, readable at any time during the training. */
  memo: {
    title: T;
    body: T;
    table?: { head: T[]; rows: T[][] };
    examples: { fr: string; note: T }[];
  };
  steps: DrillStep[];
  exam: DrillExam;
  locked?: 'visitor' | 'free' | 'premium';
  /** With `locked`: what its public page says about it, in place of the exercise. */
  intro?: DrillIntro;
}
