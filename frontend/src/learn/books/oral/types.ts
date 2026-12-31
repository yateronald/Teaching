import type { Ink, Pair } from '../inside/types';
import type { WordList as List } from '../tcf/types';

/** Something the candidate asks, and what the examiner may answer. */
export interface Ask { ask: Pair; says: Pair }
export interface Scene {
  id: string;
  n: number;
  title: Pair;
  /** Who the examiner is. */
  who: Pair;
  reg: 'tu' | 'vous';
  prompt: Pair[];
  opening: Pair[];
  /** From general to precise. */
  asks: Ask[];
  /** With their verb in the subjunctive, in **bold**. */
  subj: Ask[];
  close: Pair[];
  similar: Pair[];
  /** The six questions of the matching exercise (from 1). */
  first: number[];
}
export interface Idea { side: '+' | '-' | '~'; idea: Pair; why: Pair[]; eg: Pair }
export interface Theme {
  id: string;
  n: number;
  title: Pair;
  /** `best`: the letter of the structure that suits the question. */
  asks: { ask: Pair; yes: Pair; no: Pair; best: string }[];
  /** The hook, the nuance, the conclusion. */
  skeleton: Pair[];
  vocab: Pair[];
  ideas: Idea[];
  /** What the examiner may ask at the end. */
  back: Pair[];
}
/** A short answer to one question of a theme, sentence by sentence. **bold**: the linking words. */
export interface Speech { ask: number; plan: string; lines: { fr: string; en: string; role: string }[] }
/** `part`: when a list is in two halves. */
export interface WordList extends List { part?: number }

/* ── What the drawn pieces are given with their page ──────────────────────── */
export interface Part { ink: Ink; name: Pair; what: Pair; time: string; prep: string; prove: Pair }
/** `secs`: its share of the line. `say`: an example, or the words that go with it. */
export interface Stage { name: Pair; time: string; secs: number; what: Pair; say: Pair }
export interface ChoiceRow { asks: Pair; id: string; name: Pair; sheet: string }
/** [what the link says, the sheet it opens] */
type Step = [string, string];
export interface Week { n: number; t2: Step[]; t3: Step[] }
export interface Angle { name: Pair; ask: Pair; say: Pair }
/** What comes with the page where a scene is played: ways to react, questions to keep in reserve, what to check at the end. */
export interface PlayWords { react: Pair[]; reserve: Pair[]; check: Pair[] }
export interface SpeakWords { stages: Stage[]; check: Pair[]; names: ChoiceRow[] }
/** `strange`: subjects that belong to none of the themes. */
export interface DrawWords { angles: Angle[]; strange: Pair[] }
