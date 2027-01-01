// What a book is made of. A chapter is a list of sheets; a sheet is a list of
// blocks that fills one page of the open book on a computer. On a phone the
// same blocks are measured and shared over as many smaller pages as they need
// (inside/pages.ts), so a chapter is written once for every screen.
//
// Light markup inside the texts:
//   *French words*          French inside an English sentence
//   **verb**                the word to look at (takes the ink of the chapter)
//   {ouvre|ouvrir|to open}  a verb the reader can touch, in the stories
//   ~French words~          a mistake, crossed out
import type { ComponentType } from 'react';

/**
 * The inks. For the tenses: before, now, after, and a fourth for what is only
 * imagined. For the TCF: one for each task, and one for the reference pages. k1 to
 * k6: the bright ones of the children's book. m1 to m4: the seasons of the year in Montréal.
 * v1 to v6: the travel book. x1 to x6: the expressions. f1 to f6: the book on speaking.
 * g1 to g6: the code of grammar. n1 to n6: the synonyms. c1 to c6: the opposites. h1 to h6: the homonyms.
 * e1 to e6: listening and reading for the TCF. q1 to q6: the false friends. w1 to w6: the thousand words. j1 to j6: the office. o1 to o6: the kitchen.
 */
export type Ink = 'past' | 'now' | 'next' | 'if' | 't1' | 't2' | 't3' | 'ref' | 'k1' | 'k2' | 'k3' | 'k4' | 'k5' | 'k6' | 'm1' | 'm2' | 'm3' | 'm4'
  | 'v1' | 'v2' | 'v3' | 'v4' | 'v5' | 'v6' | 'x1' | 'x2' | 'x3' | 'x4' | 'x5' | 'x6' | 'f1' | 'f2' | 'f3' | 'f4' | 'f5' | 'f6'
  | 'g1' | 'g2' | 'g3' | 'g4' | 'g5' | 'g6'
  | 'n1' | 'n2' | 'n3' | 'n4' | 'n5' | 'n6'
  | 'c1' | 'c2' | 'c3' | 'c4' | 'c5' | 'c6'
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  | 'e1' | 'e2' | 'e3' | 'e4' | 'e5' | 'e6'
  | 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'q6'
  | 'w1' | 'w2' | 'w3' | 'w4' | 'w5' | 'w6'
  | 'j1' | 'j2' | 'j3' | 'j4' | 'j5' | 'j6'
  | 'o1' | 'o2' | 'o3' | 'o4' | 'o5' | 'o6';

export interface Chapter {
  id: string;
  /** What stands in front of it in the contents: IV, 4. */
  mark: string;
  name: string;
  ink: Ink;
  /** The name is in English. */
  en?: true;
}

export interface Option { text: string; why: string; ok?: true }
/** French, and the same in English. */
export type Pair = [string, string];

interface ExerciseBase {
  id: string;
  title: string;
  /** What to do, in one line. */
  how: string;
}
export type Exercise = ExerciseBase & (
  /** One sentence, several answers. `fr`: the answers are in French. */
  | { kind: 'choose'; items: { q: string; options: Option[]; fr?: boolean }[] }
  /** Write the verb in the gap (___). The first answer is the one shown. */
  | { kind: 'type'; items: { q: string; verb: string; answers: string[]; why: string }[] }
  /** Cross out the wrong form: [right|wrong|why], the right one always written first. */
  | { kind: 'cross'; story?: boolean; items: string[] }
  /** Words to put back in order. */
  | { kind: 'order'; items: { words: string[]; en: string; why: string }[] }
  /** `start`: what to say when the reader begins on the right. `wide`: sentences, not words. */
  | { kind: 'match'; start: string; pairs: { left: string; right: string; why: string }[]; en?: true; wide?: true }
  /** A letter with mistakes: [wrong=>right|why]; (word|why) is right, but tempting. */
  | { kind: 'spot'; text: string[]; mistakes: number; miss: string }
  /** A card, and the tray it goes to; the card turns over. */
  | { kind: 'sort'; trays: [string, string]; cards: { front: string; back: string; tray: 0 | 1; why: string }[]; fr?: true; en?: true }
  /** Set the hand on yesterday, today or tomorrow. */
  | { kind: 'dial'; items: { q: string; at: 0 | 1 | 2; why: string }[] }
  /** A text with gaps, and its phrases to put back: `text` has [phrase] where one is missing. */
  | { kind: 'fill'; items: { text: string[]; en: string[]; extra?: string[] }[] }
  /** The lines of a message, in the right order; `why` says what each line does there. */
  | { kind: 'steps'; lines: { text: string; why: string }[] }
  /** One card at a time, and the answers under it. `same`: the same answers for every card. */
  | { kind: 'pick'; cards: { front: string; hint?: string; options: string[]; ok: number; why: string }[]; same?: true; enFront?: true; enOptions?: true }
  /** A game that takes the whole page, drawn by the book itself (its view `game`). The answers are 'right', or 'help' for what was not found at once. */
  | { kind: 'play'; game: string; total: number; data: unknown }
);

/** A cell of a table: a text in English, or French with its English under it. */
export type Cell = string | Pair;

export type Block =
  | { k: 'head'; text: string; kicker?: string }
  | { k: 'sub'; text: string; note?: string }
  | { k: 'p'; text: string; drop?: true; note?: string }
  /** French on the left, English under it. `long`: may be cut between two lines. */
  | { k: 'lines'; rows: Pair[]; ink?: Ink; note?: string; label?: string; long?: true; /** Short things: this many side by side. */ side?: 2 | 3 }
  | { k: 'note'; text: string; sign?: true }
  /** A page of the story: French first, the English when it is asked for. */
  | { k: 'story'; text: string[] }
  | { k: 'english'; text: string }
  /** French to read, sentence by sentence: a sentence that is touched is given in English at the foot of the page. */
  /** `veil`: hidden until the reader asks to see it (the key under which that is kept). `foot`: its number of words. */
  | { k: 'text'; look: 'prompt' | 'doc' | 'model' | /** One line for each, with its number, counted `from`. */ 'list'; paras: Pair[][]; label?: string; who?: Pair; veil?: string; foot?: string; from?: number }
  /** Two tenses side by side. */
  | { k: 'versus'; heads: [string, string]; inks: [Ink, Ink]; rows: { a: Pair; b: Pair }[] }
  /** In a cell, start|ending|rest: the ending is what one looks at. */
  | { k: 'table'; cols: string[]; rows: string[][]; ink: Ink }
  /** A table with sentences in it. It can be cut between two rows. `cover`: the reader can hide the English. */
  | { k: 'grid'; cols: string[]; widths: string; rows: Cell[][]; /** The ink of the bold words, row by row. */ inks?: Ink[]; cover?: true; /** The English on the same line as the French. */ inline?: true }
  | { k: 'keep'; items: string[] }
  /** Short points, one under the other. `mark`: a cross for the mistakes, a number for the steps. */
  | { k: 'points'; mark: 'cross' | 'number' | 'dash'; items: { t: string; d?: string; fr?: Pair[] }[] }
  | { k: 'done'; chapter: string }
  /** The page of a chapter that the reader may not open yet (Closed.tsx). */
  | { k: 'closed'; chapter: string }
  /** `parts`: it can go on to the next page, and is asked for part by part. */
  /** `data`: its words, which come with the page. What is drawn is in the files that everyone downloads. */
  | { k: 'view'; id: string; arg?: string; parts?: number; data?: unknown }
  | { k: 'ex'; ex: Exercise };

export interface Sheet {
  id: string;
  /** The chapter it belongs to (the running title, the ink). */
  chapter?: string;
  /** A picture or a table that takes the whole page, whatever the screen. */
  full?: true;
  /** Made for one page: printed a little smaller, when it is a little too long, rather than cut in two. */
  one?: true;
  /** An opening page: always on the left when two pages are shown. */
  opens?: true;
  plate?: { line: string; en: string };
  blocks: Block[];
}

/** What a page gives to a drawn or interactive piece. */
export interface Given { arg: string; part?: number; data?: unknown }

/** A chapter that the reader's access does not open: all that the server says of it. */
export interface Closed {
  id: string;
  /** Its opening page, the one with the picture. */
  first: Sheet;
  /** The names of its sheets, in order. */
  sheets: string[];
  /** The titles of its pages. */
  heads: string[];
  /** Its exercises, for the figures. `total`: the number of answers. */
  ex: { id: string; sheet: string; total: number }[];
}
/** The pages of a book, as the server sends them to this reader. */
export interface BookPages {
  /** `data`: what the pieces of the chapter need besides its pages. */
  chapters: { id: string; sheets: Sheet[]; data?: unknown }[];
  closed: Closed[];
}

/** One book: its pages, and the pieces that only this book has. */
export interface Book {
  id: string;
  /** The running title of the pages that are in no chapter. */
  title: string;
  titleEn?: true;
  chapters: Chapter[];
  sheets: Sheet[];
  /** The chapters that are not open to this reader, in order. */
  closed: Closed[];
  /** Pages where one does not « stop »: closing the book there leaves the ribbon where it was. */
  passing: ReadonlySet<string>;
  views: Record<string, ComponentType<Given>>;
  Plate: ComponentType<{ chapter: Chapter; line: string; en: string }>;
  /** What the page `sheet` is about, when the title of its exercise does not say it. */
  about?: (sheet: string) => string | undefined;
  /** The texts the reader has written, for a book that has pages to write on. */
  texts?: (notes: Record<string, string>) => { key: string; sheet: string; title: string; words: number }[];
  /** The end of a chapter: its exercises, and what is won when they are done. */
  Done: ComponentType<{ chapter: string }>;
}

/**
 * The part of a book that is in the website's files: what stands before the first
 * chapter, the last page, and the drawings. The chapters are never in it: they are
 * in the `pages` folder of the book, and only the server sends them (assemble.ts).
 */
export interface Shell extends Omit<Book, 'sheets' | 'closed'> {
  front: Sheet[];
  back: Sheet[];
  /** Is given the `data` of the chapters that are open, by the name of the chapter. */
  take?: (data: Record<string, unknown>) => void;
}
