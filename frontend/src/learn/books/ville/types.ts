import type { Voice } from '../../types';

/** What the server sends with a chapter: its recordings. */
export interface ChapterData { keys: string[]; sealed: string[] }
/** A line that is said: French, English, whose voice. `parts`: by two people, one after the other. */
export interface Said { fr: string; en: string; /** None: it is only printed. */ v?: Voice; parts?: [string, Voice][] }
/** m: straight blue plate; f: oval white plate; the other words have no plate. */
export type Kind = 'm' | 'f' | 'v' | 'a' | 'x';
/** One of the thousand words. `id` is also the name of the thing in the picture. */
export interface Word extends Said {
  id: string; k: Kind;
  /** Where it is drawn: the name of a scene. */
  at?: string;
  /** A phrase that puts it to use; with a voice for the verbs. */
  ph?: Said | [string, string];
  /** A short thing to know: the plural, how it is said, un or une. */
  tip?: string;
}
/** A page of a big picture. */
export interface SceneData { scene: string; half?: 'l' | 'r'; title: [string, string]; words: Word[]; hint: string; /** In colour from the start. */ lit?: string[]; night?: true }
/** A page of things and their plates. */
export interface WordsData { words: Word[] }
export interface TalkData { title: [string, string]; /** A strip of its own, or a piece of a big picture: x y w h, and what has its colour there. */ pic: string; box?: string; lit?: string[]; intro?: string; lines: (Said & { who: string })[]; note?: string }
/** A picture, a question, three answers (« + »: the right one). */
export interface PickData { pic: string; q: string; options: { text: string; why: string; ok?: true }[] }
/** A page of small figures: a verb, a preposition, a greeting under each. */
export interface ActsData { title?: [string, string]; look: 'over' | 'talk'; lit?: string[]; /** The first cell is the title. */ words: Word[]; talks?: { id: string; lines: Said[]; words: Word[] }[] }
/** A thing to touch in a big picture: a sentence, or the name of a word. */
export interface AskData { scene: string; half?: 'l' | 'r'; words: Word[]; asks: (string | (Said & { at: string }))[]; ear?: true; lit?: true; not?: string; night?: true; /** On a right page, the title is on the left all the same. */ left?: true }
/** A thing of a picture, with its word. */
export type Placed = Word & { at: string };
