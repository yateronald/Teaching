// What the pages of « Bonjour, Montréal ! » are made of. The pages themselves are in
// ./pages, and only the server sends them.
import type { Voice } from '../../types';
import type { Cut } from '../inside/voice';
import type { Who } from './art/people';

/** Something in French, and in English. `say`: the recordings, when they are not the same text (« | » between two); `v`: whose voice. */
export interface Said { fr: string; en: string; say?: string; v?: Voice }
export interface Word extends Said { pic: string }
export interface Line { who: Who; fr: string; en: string; say?: string }

/** `head`: what the closed page says of it, for a reader who has no Premium. */
export interface WordsData { head: string; fr: string; en: string; words: Word[] }
export interface SceneData { head: string; fr: string; en: string; back: string; cast: Who[]; lines: Line[] }
/** Examples to hear. The bold words are the ones to look at. */
export interface PhrasesData { rows: Said[] }
/** Small tiles to touch and hear: numbers, days. */
export interface TilesData { cols: number; tiles: (Said & { big: string })[] }

/** An answer that starts with # is a picture. */
export interface EarRound extends Said { options: string[]; ok: number }
export interface Games {
  ear: { rounds: EarRound[] };
  form: { rounds: { label: string; en: string; value: string; why: string }[] };
  dress: { rounds: (Word & { need: string; needEn: string })[] };
  /** `amount`: in cents. */
  till: { rounds: (Said & { amount: number })[] };
  /** `to`: the picture of the place, found once one is there. */
  map: { rounds: (Said & { to: string; place: string })[] };
  clock: { rounds: (Said & { h: number; m: number })[] };
  tree: { rounds: (Said & { to: string; name: string })[] };
  room: { rounds: (Word & { to: string })[] };
  /** `options`: a picture and a quantity. */
  basket: { rounds: (Said & { options: [string, string][]; ok: number })[] };
  kitchen: { rounds: Word[]; more: string[] };
  body: { rounds: (Said & { who: Who; to: string })[] };
  album: { story: [string, string][]; rounds: Word[] };
  dinner: { rounds: (Said & { options: Said[]; ok: number })[] };
}
export type GameName = keyof Games;

/** What comes with a chapter, besides its pages: its voices, and its line of Rose’s letter. */
export interface ChapterData { keys: string[]; sealed: string[]; cuts: Record<string, Cut>; letter: { fr: string; en: string } }
