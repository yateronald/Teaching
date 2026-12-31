// What the pages of « Toutes les nuances » are made of. The words themselves are in ./pages, and
// only the server sends them.
import type { Voice } from '../../types';
import type { Mood, Who } from './art/people';

/** Something in French to hear, and in English. `v`: whose voice: whatever has one has a listen button. `say`: what is said, when it is not what is written; `read`: how to read it aloud. */
export interface Said { fr: string; en: string; v: Voice; say?: string; read?: string }
/** The finish: f, matt (familier); c, satin (courant); s, gloss (soutenu). */
export type Finish = 'f' | 'c' | 's';
/** One shade: a word, how strong it is (`k`, 1 to 7), who says it, what makes it different, and a sentence that needs it. */
export interface Shade extends Said { w: string; e: string; k: number; r: Finish; d?: string; /** Its number on the colour chart, given by the chapter. */ n: number }
interface InChapter { c: number; head?: string }
/** The top of a scale: the grey word, and what the page is about. `even`: the shades are as strong as each other. */
export interface TopData extends InChapter { grey?: string; fr: string; en: string; even?: true }
export interface BandsData extends InChapter { shades: Shade[]; even?: true }
/** Grey on the left, in colour on the right. */
export interface PairsData extends InChapter { fr: string; en: string; rows: (Shade & { grey: string })[] }
export interface Line extends Said { who: Who; mood?: Mood }
export interface SceneData extends InChapter { fr: string; en: string; art: string; lines: Line[] }
/** Two words that are not the same: a picture, a rule and an example for each. */
export interface DuelData extends InChapter { fr: string; en: string; sides: [DuelSide, DuelSide]; note?: string }
export interface DuelSide extends Shade { art: string }
/** The same thing in three finishes. */
export interface ThreeData extends InChapter { fr: string; en: string; rows: (Said & { who: Who; tone: Finish; to: string })[]; note?: string }
/** A grey text to repaint: [grey|colour|why]. */
export interface RepaintData extends InChapter { fr: string; en: string; text: Said[]; who: Who }
export interface TipData extends InChapter { text: string; sign?: 'x' }
/** The flat postcard to write again, and one way to do it. */
export interface WriteData extends InChapter { fr: string; en: string; flat: string[]; flatEn: string; model: string[] }
export interface SaidData extends InChapter { rows: Said[] }

/** The games: the right answer is always written first, the page mixes them. */
export interface Games {
  /** The tinting machine: how strong, and which finish. */
  machine: { table: Record<string, { w: string; e: string }>; rounds: (Said & { who: Who; ask: string; ok: string; why: string })[]; strengths: [string, string][] };
  /** The glass: water or colour, until the sentence is right for this person. `steps`: from pure colour to water; `ok`: the right one. */
  verre: { rounds: (Said & { who: Who; ask: string; ok: number; why: string; steps: [string, string][] })[] };
  /** The street: each thing is painted by its word. In `options`, the right one comes first, here and in the other games. */
  rue: { rounds: (Said & { id: string; ask: string; options: [string, string][]; why: string })[] };
  /** Four faces of one person, the right one first. */
  quatre: { rounds: (Said & { who: Who; faces: Mood[]; why: string })[] };
  /** Words to put in order, from pale to deep: they are written in the right order. */
  degrade: { rounds: (Said & { ask: string; words: [string, string][]; why: string })[] };
  /** The prompter: a verb gives a line its voice. The third thing in an option: how loud it is, 1 to 5. */
  volume: { rounds: (Said & { who: Who; name: string; line: string; ask: string; options: [string, string, number][]; why: string })[] };
  /** Painting by numbers: every pot is the verb of one round. `ask`: the sentence with ___ where the verb is. */
  numeros: { name: string; nameEn: string; rounds: (Said & { ask: string; /** « Faire », as the grey sentence has it. */ grey: string; verb: string; verbEn: string; why: string })[] };
  /** Four birds on a branch, the intruder first. `hint`: what the three others share. */
  intrus: { rounds: (Said & { words: [string, string][]; hint: string; why: string })[] };
  /** A sentence for each person: French, English, finish; the right one first. */
  registre: { rounds: (Said & { who: Who; ask: string; options: [string, string, Finish][]; why: string })[] };
  /** The noun of a place. `text`: the sentence with ___ in it. */
  lieux: { rounds: (Said & { place: Place; ask: string; text: string; options: [string, string][]; why: string })[] };
  /** Two halves of a text, and the word between them. */
  planches: { rounds: (Said & { a: string; b: string; options: [string, string][]; why: string })[] };
  /** A postcard with no colours: each word paints a part of it. */
  repeindre: { rounds: (Said & { grey: string; options: [string, string][]; why: string })[] };
  /** The way to the boat, step by step. */
  trajet: { rounds: (Said & { ask: string; options: [string, string][]; why: string })[] };
}
export type Place = 'garage' | 'tribunal' | 'musee' | 'bar' | 'cuisine' | 'caisse';
export type GameName = keyof Games;

/** One line of the colour chart: number, word, English, strength, finish, and the page it is on. */
export type Chip = [number, string, string, number, Finish, string];
/** What the server sends with a chapter: its recordings, and its shades. */
export interface ChapterData { keys: string[]; sealed: string[]; chips: Chip[] }
