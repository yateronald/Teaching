// What the pages of « Le jour et la nuit » are made of. The words themselves are in ./pages, and
// only the server sends them.
import type { Voice } from '../../types';

/** Something in French, and in English. `v`: whose voice; `say`: what it reads, when it is not the same text. */
export interface Said { fr: string; en: string; v?: Voice; say?: string }
/** Two opposites: one recording for both, a voice for each. */
export interface Twin { a: Said; b: Said; /** They are printed, but nothing is to be heard. */ mute?: true }
/** `head`: what the closed page says of it, for a reader who has no Premium. */
interface Titled { head: string; fr: string; en: string }

export interface NightData { head: string; can: string[] }
/** `fa`, `fb`: the feminine, when it is not the same; `n`: what is worth knowing. */
export interface WordPair extends Twin { fa?: string; fb?: string; n: string }
export interface WordsData { head: string; fr: [string, string]; side: 0 | 1; list: WordPair[] }
export interface DuoData extends Titled { items: (Twin & { pic: string })[] }
export interface DuetData { rows: Twin[]; heads?: [string, string] }
export interface NoteData extends Titled { who: 'aurore' | 'samir'; pic: string; lines: Said[]; sign: string; ask: string }
export interface PosterData { head: string; /** A drawing for each half. */ pic?: string; top: Said; low: Said; big: [string, string]; more: [string, string] }

/** A debate to write: `ideas` and `model` are for the two sides (and the end). */
export interface DebateData extends Titled { list: { q: string; en: string; ideas: [string, string]; model: [string, string, string] }[] }

/** The big index. `c`: the chapter that teaches the pair. */
export interface IndexPair extends Twin { c?: number }
export interface IndexData { head: string; of: number; letters: [string, string]; side: 0 | 1; list: IndexPair[] }
/** Day, night, their English, the chapter (0: none). */
export type IndexRow = [string, string, string, string, number];
/** `letters`: where each of them begins. */
export interface FindData extends Titled { letters: Record<string, string>; list: IndexRow[] }

/** What comes with a chapter, besides its pages: its voices. */
export interface ChapterData { keys: string[]; sealed: string[] }
