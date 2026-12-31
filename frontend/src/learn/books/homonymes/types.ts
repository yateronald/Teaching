// What the pages of « Un ver dans un verre » are made of. The words are in ./pages, and only the
// server sends them.
import type { Voice } from '../../types';

/** Something in French to hear, and in English: it always has a listen button. */
export interface Said { fr: string; en: string; v: Voice }
export type Tone = 'g' | 'r' | 'b' | 'y' | 'v' | 'k' | 't';

/** One card of a family. */
export interface Member {
  /** The spelling, as on the card. */
  w: string;
  /** What stands before it: « le », « une »; or the person of a verb. */
  art?: string;
  /** Its picture; without one, the word itself is drawn large. */
  pic?: string;
  /** Its own sound, when the family has two. */
  ipa?: string;
  /** Masculine noun, verb… */
  g: string;
  en: string;
  ex: Said;
  /** A second line: another example. */
  more?: Said;
}
export interface FamilyData {
  head: string; id: string;
  /** « Ver »: La famille Ver. */
  name: string;
  /** How it sounds, in the signs of the dictionaries. */
  ipa: string;
  sign: string; tone: Tone;
  look: 'rows' | 'duel' | 'felt' | 'words';
  members: Member[];
  /** What settles the doubt. */
  trick: string; note?: string;
  intro?: string;
}
/** « Say avait »: a sentence, and the same one with the word of the test. */
export interface TestData { head: string; fr: string; en: string; tone: Tone; rows: { /** The two spellings, and which one it is. */ pick: [string, string]; ok: 0 | 1; before: string; after: string; /** The word of the test, in its place. */ tried: string; /** The whole sentence, when more than one word changes. */ alt?: string; works: boolean; why: string; /** The right sentence, and its English. */ said: Omit<Said, 'v'> }[]; word: string }
export type Who = 'odette' | 'bruno' | 'nadia' | 'sami';
export interface SceneData { head: string; fr: string; en: string; art: string; lines: (Said & { who: Who })[]; end?: string }

/** What comes with a chapter, besides its pages: its voices, the names of what is in its picture, and its cards. */
export interface ChapterData {
  keys: string[]; sealed: string[];
  /** The voice of the line under the picture. */
  v: Voice;
  seek: (Said & { spot: string })[];
  cards: CardLine[];
}
/** A card, as the album shows it. */
export interface CardLine { w: string; art?: string; pic?: string; en: string; sign: string; tone: Tone; fam: string; name: string; ipa: string }
