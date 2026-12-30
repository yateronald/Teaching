import type { Pair } from '../inside/types';

interface Topic {
  id: string;
  n: number;
  title: Pair;
  /** How one speaks to the reader (task 1), or who will read it (task 2). */
  tag: Pair;
  /** The instructions; the last sentence is the number of words. */
  prompt: Pair[];
  plan: Pair[];
  phrases: Pair[];
  /** By paragraph, then by sentence. **bold**: a phrase that can be used again. */
  model: Pair[][];
  words: number;
  similar: Pair[];
}
export interface Message extends Topic {
  index: { title: Pair; kind: Pair; to: Pair; register: Pair };
  /** The subject line of an e-mail. It is not in the word count. */
  object?: Pair;
}
export interface Story extends Topic {
  index: { support: Pair; tell: Pair };
  heading: Pair;
  headingWords: number;
}
export interface Debate {
  id: string;
  n: number;
  title: Pair;
  question: Pair;
  docs: { text: Pair[]; who: Pair }[];
  heading: Pair;
  part1: Pair[];
  part2: Pair[];
  words: [number, number];
}
export interface Theme extends Debate {
  index: { theme: Pair; question: Pair };
  ideas: { head: Pair; rows: Pair[] }[];
  vocab: Pair[];
  similar: Pair[];
}
export interface WordList { id: string; title: Pair; rows: [string, string, string][] }
export interface Template {
  id: string;
  name: Pair;
  /** When to use it. */
  use: string;
  parts: { label?: Pair; text: string }[];
  boxes: { name: Pair; fill: string }[];
  /** The filled text, in English. */
  en: string;
}
