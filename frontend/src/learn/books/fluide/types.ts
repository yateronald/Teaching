// What the pages of « Parler sans hésiter » are made of. The pages themselves are in
// ./pages, and only the server sends them.
import type { Voice } from '../../types';

/** In French, and in English. In `fr`, « / » separates the groups said in one breath. `say`: the recordings, when they are not the same text (« | » between two); `v`: whose voice. */
export interface Said { fr: string; en: string; say?: string; v?: Voice }
/** `tag`: what stands in the margin: a register, a name, a country. */
export interface Row extends Said { tag?: string }
export interface RowsData { rows: Row[] }

/** The page that faces the picture of a chapter: the key in one sentence. */
export interface KeyData { head: string; fr: string; en: string; text: string[]; todo: string }

export interface PosterData { fr: string; en: string }

/* ── The tools ────────────────────────────────────────────────────────────── */

/** `ask`: the subjects, drawn at random. `help`: what to say when one is stuck. */
export interface ClockData { times: number[]; ask: Said[]; help: Said[]; /** The same subject every time. */ same?: true }
export interface SelfData { head: string; rows: { fr: string; en: string }[]; from: string; to: string }
/** Three sentences the reader writes, with a start and an example. */
export interface MineData { head: string; how: string; lines: { ask: string; start: string; eg: string }[] }

export interface EarRound extends Said { ask?: string; options: string[]; ok: number; why: string }
/** A sentence in blocks, in the right order; `more`: blocks that do not belong to it. */
export interface ChainRound { blocks: string[]; more?: string[]; en: string; say?: string; v?: Voice }
/** Words, and the hesitations in [brackets]: `cut` those that break a group. */
export interface EuhData { parts: { t: string; pause?: 'in' | 'end'; why?: string }[][] }
export interface CardRound { word: string; en: string; no: string[]; help: string[]; model: string; modelEn: string; pic?: string }
/** `gaps`: what happens between two words, from the first one: L, E, 0 (nothing). `sound`: how it is said. */
export interface BridgeRound extends Said { gaps: string; sound: string; why: string }
/** The written sentence in pieces; the ones that change when one speaks have what they become, and why. */
export interface TurnRound { parts: (string | [string, string, string])[]; en: string; say?: string; v?: Voice; tag: string }
export interface BallRound { they: Said; options: { fr: string; en: string; ok?: true; then: string }[] }
export interface ScaleData { ends: [string, string]; rounds: (Said & { at: number; why: string })[] }
export interface RepairRound { they: string; en: string; need: string; options: string[]; ok: number; why: string }
export interface ShadowRound extends Said { secs: number }
/** A text to say aloud, breath by breath. */
export interface AloudData { head: string; how: string; lines: Said[] }
export interface FourData { head: string; times: number[]; ask: Said[]; plan: Said[] }

export interface Games {
  clock: ClockData;
  four: ClockData;
  ear: { rounds: EarRound[] };
  chain: { rounds: ChainRound[] };
  euh: EuhData;
  cards: { rounds: CardRound[]; secs: number };
  bridge: { rounds: BridgeRound[] };
  turn: { rounds: TurnRound[] };
  ball: { rounds: BallRound[]; who: string };
  scale: ScaleData;
  repair: { rounds: RepairRound[] };
  shadow: { rounds: ShadowRound[] };
}
export type GameName = keyof Games;

/** A day of the programme. `to`: a page of the book. */
export interface Day { n: number; name: string; en: string; /** How long, what. */ todo: [string, string][]; to?: [string, string][] }
export interface MonthData { head: string; days: Day[] }

/** What comes with a chapter, besides its pages: its voices. */
export interface ChapterData { keys: string[]; sealed: string[] }
