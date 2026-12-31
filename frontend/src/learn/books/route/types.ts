// What the pages of « Le code de la grammaire » are made of. The words themselves are in
// ./pages, and only the server sends them.
import type { Voice } from '../../types';
import type { Pair } from '../inside/types';
import type { Kind } from './art/signs';
import type { Mood, Who } from './art/people';

/** French, its English, and the voice that says it: with a voice, there is a button. `read`: what the voice reads, when it is not what is written. */
export interface Said { fr: string; en: string; v?: Voice; read?: string }
export interface Line extends Said { who: Who; mood?: Mood }

/** A rule on its sign. `t`: the rule, in English; `d`: what more there is to know. */
export interface Rule { k: Kind; pic?: string; word?: string; t: string; d?: string; ex?: Said[] }
/** Two or three ways: what is written on each, when one takes it, and its examples. */
export interface Way { to: string; t: string; ex: Said[]; d?: string }
export interface ForkData { trunk: string; ways: Way[] }
/** A wrong turn, and the right one. */
export interface Skid { bad: string; good: Said; why?: string }
/** A sentence seen from above: its words on the road. `|`: between two places; `**`: the word to look at; `~`: a place that is empty now. */
export interface LaneRow extends Said { road: string }
/** Places painted on the ground, each with its words. */
export interface ParkData { bays: { head: string; en?: string; items: Pair[] }[]; cols?: number }
export interface BriefData { head: string; time: string; text: string; skids: Skid[]; stops: [string, string, string][] }
export interface SceneData { head: string; art: string; fr: string; en: string; lines: Line[] }
/** What one hears at the counter, and what one writes. */
export interface CafeData { head: string; fr: string; en: string; rows: { say: Said; full: string; reg: string; d?: string }[]; note: string }

/** Ten questions of the exam. `ok`: the place of the right answer; `no`, `to`: its article, and the page of it. */
export interface PaperData { floor: number; fr: string; en: string; asides: string[]; rounds: { no: string; to: string; q: string; en: string; opts: string[]; ok: number; why: string }[] }
/** An article in one line: its number, its page, its sign, its title and the rule. */
export type CodeRow = [no: string, to: string, k: Kind, title: string, rule: string];
export interface CodeData { first: boolean; chapters: { id: string; rows: CodeRow[] }[] }
export interface ResultData { papers: { id: string; name: string; /** The chapter of each question. */ of: string[] }[] }

/** What the server sends with a chapter: its recordings. */
export interface ChapterData { keys: string[]; sealed: string[] }
