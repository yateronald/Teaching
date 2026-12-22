// What the practice player and its exercises say to each other.
import type { Lang, T } from '../../types';
import type { DrillKind, Exercise } from './types';

/** A mistake, as the results page tells it again. */
export interface Miss {
  /** The question or the sentence, in French (**bold** allowed). */
  q: string;
  /** Empty: no answer in time. Not set: nothing to show. */
  yours?: string;
  answer: string;
  why?: T;
}

export interface Outcome {
  got: number;
  of: number;
  misses: Miss[];
  /** Shown under the verdict: the right answer, why, or a remark on the accents. */
  answer?: string;
  explain?: string;
  warning?: string;
}

export interface ActivityHandle {
  /** null while there is nothing to check yet. */
  check(): Outcome | null;
  /** Exercises made of several rounds: goes to the next one; false when there is none left. */
  next?(): boolean;
}

export interface ActivityProps<S> {
  step: S;
  lang: Lang;
  seed: string;
  /** True once corrected. */
  locked: boolean;
  onReady(ready: boolean): void;
  /** Exercises that correct themselves as you go say when they are over. */
  onDone(outcome: Outcome): void;
}

/** These correct themselves as you go: no Check button. */
export const SELF_CORRECTED = new Set<DrillKind>(['hunt', 'flash', 'match']);

/** How many times an exercise is corrected before it is over. */
export function roundsOf(s: Exercise): number {
  switch (s.kind) {
    case 'place': case 'odd': case 'rewrite': return s.rounds.length;
    case 'talk': return pointsOf(s);
    default: return 1;
  }
}

/** How many answers an exercise asks for: its share of the score. */
export function pointsOf(s: Exercise): number {
  switch (s.kind) {
    case 'cloze': return s.gaps.length;
    case 'hunt': return s.errors.length;
    case 'place': case 'odd': case 'rewrite': return s.rounds.length;
    case 'rank': case 'flash': case 'categorize': return s.items.length;
    case 'table': return s.rows.flat().filter(cell => typeof cell !== 'string').length;
    case 'talk': return s.turns.filter(t => 'say' in t).length;
    case 'match': return s.pairs.length;
    default: return 1;
  }
}
