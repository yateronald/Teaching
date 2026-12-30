// Reads the answers of an exercise: what is done, what is right.
import type { Answers } from '../store';
import { exercisesIn } from './book';
import type { Book, Exercise } from './types';
import { bare, plain } from './typo';

export interface Result { done: number; right: number; total: number }

/** The gaps of a « cross one out » text: [right|wrong|why]. */
export const GAP = /(\[[^\]]+\])/;
export const gapParts = (s: string) => s.slice(1, -1).split('|') as [string, string, string];
/** The phrases missing in a piece of a « fill » text, in order. */
export const missing = (text: string[]) => text.join('\n').split(GAP).filter(p => p.startsWith('[')).map(p => p.slice(1, -1));
/** Where the gaps of piece `i` start, when all the gaps of the exercise are counted. */
export const firstGap = (ex: Extract<Exercise, { kind: 'fill' }>, i: number) => ex.items.slice(0, i).reduce((n, it) => n + missing(it.text).length, 0);
/** Which form is printed first: mixed, but the same at every reading. */
export const rightFirst = (key: string) => [...key].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7) % 2 === 0;
/** A mixed order that is the same at every reading, and never the right one. */
export function mixed(n: number, key: string): number[] {
  let s = [...key].reduce((h, c) => (h * 33 + c.charCodeAt(0)) >>> 0, 11) % 2147483646 + 1;
  const list = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [list[i], list[j]] = [list[j], list[i]]; }
  return n > 1 && list.every((x, i) => x === i) ? [...list.slice(1), list[0]] : list;
}

export type Typed = 'right' | 'accent' | 'wrong';
export function checkTyped(answers: string[], given: string): Typed {
  if (answers.some(a => plain(a) === plain(given))) return 'right';
  return answers.some(a => bare(a) === bare(given)) ? 'accent' : 'wrong';
}

export function resultOf(ex: Exercise, a: Answers): Result {
  const count = (total: number, isRight: (i: number) => boolean): Result => {
    let done = 0, right = 0;
    for (let i = 0; i < total; i++) if (a[i] !== undefined) { done++; if (isRight(i)) right++; }
    return { done, right, total };
  };
  switch (ex.kind) {
    case 'choose': return count(ex.items.length, i => !!ex.items[i].options[Number(a[i])]?.ok);
    case 'type': return count(ex.items.length, i => checkTyped(ex.items[i].answers, a[i]) === 'right');
    case 'cross': return count(ex.items.join('').split(GAP).filter(p => p.startsWith('[')).length, i => a[i] === 'right');
    case 'order': return count(ex.items.length, i => a[i] === 'right');
    case 'match': return count(ex.pairs.length, i => a[i] === 'right');
    case 'spot': return count(ex.mistakes, i => a[i] === 'right');
    case 'sort': return count(ex.cards.length, i => Number(a[i]) === ex.cards[i].tray);
    case 'dial': return count(ex.items.length, i => Number(a[i]) === ex.items[i].at);
    case 'fill': return count(firstGap(ex, ex.items.length), i => a[i] === 'right');
    case 'steps': return count(ex.lines.length, i => a[i] === 'right');
    case 'pick': return count(ex.cards.length, i => Number(a[i]) === ex.cards[i].ok);
    case 'play': return count(ex.total, i => a[i] === 'right');
  }
}

/** An exercise of a chapter that is not open: what was done in it before still counts. */
export const wasDone = (total: number, a: Answers = {}) => Array.from({ length: total }, (_, i) => a[i]).every(x => x !== undefined);

/** The state of a chapter, or of several: finished when all their exercises have been done. `list`: the exercises that are open. */
export function stateOf(book: Book, chapters: string[], answers: Record<string, Answers>) {
  const list = exercisesIn(book).filter(e => chapters.includes(e.chapter)).map(e => ({ ...e, result: resultOf(e.ex, answers[e.ex.id] ?? {}) }));
  const shut = book.closed.filter(c => chapters.includes(c.id)).flatMap(c => c.ex);
  const done = list.filter(e => e.result.done === e.result.total).length + shut.filter(e => wasDone(e.total, answers[e.id])).length;
  const total = list.length + shut.length;
  return { list, done, total, lit: total > 0 && done === total };
}
