// What the pages of « Poser un lapin » give to its drawn pieces.
import type { Pair } from '../inside/types';

/** One expression, on its page. Its number is also the one of its drawing. */
export interface Expr {
  n: number;
  fr: string;
  /** What goes with it: « à quelqu’un ». */
  plus?: string;
  /** Word for word. */
  lit: string;
  en: string;
  /** Two examples, or a little dialogue: its lines start with « — ». */
  ex: Pair[];
  /** How it is said. */
  how: string;
  /** Where it is said, when it is not everywhere: « Québec ». */
  where?: string;
  near?: string;
  /** Something more: its name, and the text. */
  more?: [string, string];
  /** The recording, when it is not the same text. */
  say?: string;
}
/** A line of the index. */
export interface Short { n: number; fr: string; en: string }

/** The games. The right answer is always written first: the page mixes them. */
export interface Games {
  /** A drawing, an expression, and what it could mean. */
  guess: { rounds: { n: number; fr: string; options: string[]; say?: string }[] };
  /** What is asked is somewhere in the opening picture. */
  find: { plate: string; rounds: { spot: string; ask: string; fr: string; say?: string }[]; names: Record<string, string> };
  /** A drawing without its colours, and its meaning: which expression is it? */
  name: { rounds: { n: number; en: string; options: string[] }[] };
  /** The drawings are turned over: where was this one? */
  memory: { cards: number[]; rounds: { n: number; fr: string; en: string; say?: string }[] };
  /** A story in pictures, and its captions. */
  strip: { story?: string; rounds: { n: number; fr: string; en: string }[]; extra: string[] };
  /** The thing that is missing from the drawing. */
  swap: { rounds: { scene: string; fr: string; en: string; options: { pic: string; fr: string }[]; why: string; say?: string }[] };
  /** A drawing without its colour. */
  paint: { rounds: { n: number; fr: string; en: string; options: string[]; say?: string }[] };
  /** Three reels to set. */
  machine: { rounds: { n: number; en: string; reels: [string[], string[], string[]]; say?: string }[] };
}
export type GameName = keyof Games;

/** A line of the indexes: `word`, the one under which it is looked for. */
export interface CentLine { n: number; fr: string; word: string }

/** What comes with the pages of a chapter: its recordings, and its ten expressions in a line each. */
export interface ChapterData { keys: string[]; sealed: string[]; list: Short[] }
