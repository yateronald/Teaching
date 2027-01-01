// What the pages of « Sous le masque » are made of. The words themselves are in ./pages, and
// only the server sends them.
import type { Voice } from '../../types';
import type { Cast, Mood } from './art/heads';

/** Whoever speaks in a scene: M. Carpe waits for the last chapter. */
export type Speaker = Cast | 'carpe';
/** Something in French, and in English. `v`: whose voice; `say`: what it reads, when it is not the same text. */
export interface Said { fr: string; en: string; v?: Voice; say?: string }
/** `full`: it never means what it looks like. `half`: it does, now and then. `twin`: a true friend. */
export type Kind = 'full' | 'half' | 'twin';
/** One word: `fr` with its article, the English word that one believes one sees, and what it says. */
export interface Word {
  id: string; fr: string; v: Voice; like: string; kind: Kind; means: string; ex: Said;
  /** The other half: the English word, and how French says it. */
  other: { en: string; fr: string; ex?: Said };
  /** What is worth knowing. */
  n: string;
  /** For a half mask of the gallery: what it says when it is a friend. */
  twin?: { means: string; ex: Said };
  /** The two halves are the two banks: `twin` is France, `means` and `ex` are Québec. */
  banks?: true;
}
/** `head`: what the closed page says of it, for a reader who has no Premium. */
interface Titled { head: string }
export interface NightData extends Titled { can: string[] }
export interface WordsData extends Titled { list: Word[] }
/** A letter: its lines, where [words|what she reads|what it says|her face] can be touched. */
export interface LetterData extends Titled { top: string; name: string; lines: string[]; ps: string; listen: Said; ask: string }
export interface SceneData extends Titled { fr: string; en: string; pic: string; lines: (Said & { who: Speaker; mood?: Mood })[] }
/** The English, the French, and the number of the word that is behind the curtain. */
export interface BackData extends Titled { fr: string; en: string; pic?: string; rows: [string, string][] }
/** A room of the house: five things or more to turn round, one by one, and what is said of each. `kind`: its picture (art/rooms). */
export interface RoomData extends Titled { fr?: string; en?: string; kind: string; /** The left half of the picture, or the right one. */ side: 0 | 1; ask: string; who: Cast; list: Word[] }
/** One word that takes a whole page, with its picture (art/posters). */
export interface PosterData extends Titled { big: string; word: Word; line?: Said }
/** The small words of a chapter, in a list. */
export interface ListData extends Titled { fr: string; en: string; list: Word[]; look?: string }
export interface ExampleData { rows: Said[] }

/** The game of the masks: the word in its sentence, and three meanings. */
export interface UnmaskRound { id: string; like: string; q: string; options: string[]; ok: number; why: string; say: Said }
/** A clue about the thief: what it says, then who can no longer be the thief. */
export interface ClueData { who: Cast; line: Said; options: string[]; ok: number; why: string; out: string; gone: string[]; ask: string; proof: string }

/** Somebody asks for something; `options`: « robe.b » (the thing itself) or « robe.a » (the English one), `names`: what each is. */
export interface TicketRound { who: string; q: Said; options: string[]; names: string[]; ok: number; why: string }

/** An order in English, and cloches with French names on them. `options`: as in the cloakroom; `names`: the French of each. */
export interface ClocheRound { who: string; want: string; options: string[]; names: string[]; ok: number; fr: Said; why: string }

/** Four portraits and their captions; the one at `ok` lies. `see`: what each shows, for whoever cannot see it; `fr`: the true caption. */
export interface PortraitRound { pics: string[]; see: string[]; says: string[]; ok: number; fr: string; why: string }

/** A letter in English, and the pigeonhole it belongs to. */
export interface LetterRound { en: string; ok: number; why: string }

/** Four sentences whose verbs have moved; `start[i]`: whose verb the sentence i has at the beginning. */
export interface SwapRound { start: number[]; items: { fr: string; verb: string; why: string }[] }

/** A word made in France, and its picture. */
export interface MemoryPair { id: string; fr: string; why: string }
/** The face of a medallion that a sentence speaks of: `a` the friend, `b` the mask. */
export interface SideRound { id: string; k: 'a' | 'b'; fr: string; why: string }
/** A sentence that somebody says in France, in Québec, or anywhere. */
export interface FerryRound { k: 'fr' | 'qc' | 'both'; fr: string; en: string; why: string }
/** One stroke of midnight: something in English, and two ways to say it in French. */
export interface StrokeRound { en: string; options: [string, string]; ok: number; why: string }
/** The last look at the eight guests: what is known, and who can go. The last round names the thief. */
export interface VerdictRound { line: Said; out: string; why: string }
/** Twenty masks, [the French, what the mask says]; `lies`: what the three liars really say, by their place. */
export interface LiarWall { cards: [string, string][]; lies: Record<number, string> }
/** One word in two languages: its letters and a few too many, the sentence in English, the French that is on the picture. */
export interface TileRound { word: string; extra: string; en: string; fr: string; why: string }

/** What comes with a chapter, besides its pages: its voices. */
export interface ChapterData { keys: string[]; sealed: string[] }

/* ── The guest book ── */
/** A false friend in the index. `too`: when it is a friend; `en`, `back`: the English word and how French says it; `c`, `at`: its chapter and its page. */
export interface GuestRow { fr: string; v: Voice; k: Kind; means: string; too?: string; banks?: true; en: string; back: string; c: number; at: string }
export interface GuestsData extends Titled { letters: [string, string]; n: number; list: GuestRow[] }
export interface TurnedData extends Titled { letters: [string, string]; n: number; list: [string, string][] }
export interface FindData extends Titled { letters: Record<string, string>; list: GuestRow[] }
export interface DrawData extends Titled { list: [string, string, string, string, Voice][] }
export interface GoldData extends Titled { rows: [string, Said][] }
