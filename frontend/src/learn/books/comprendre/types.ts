// What the pages of « TCF Canada, Compréhension » are made of. The words themselves are in
// ./pages, and only the server sends them.
import type { Voice } from '../../types';
import type { Place } from './art/cast';
import type { Pair } from '../inside/types';

/** French, its English, and the voice that says it. `read`: what the voice reads, when it is not what is written. */
export interface Said { fr: string; en: string; v?: Voice; read?: string }
/** One person, one breath of a recording. */
export interface Turn { v: Voice; fr: string; /** Who speaks: written before the line in the transcript. */ who?: string }

/** The eight families of wrong answers. */
export type Trap = 'echo' | 'intrus' | 'filet' | 'miette' | 'miroir' | 'voisin' | 'calendrier' | 'lune';
/** An answer: its text, and why it is right or which trap it is. */
export interface Choice { t: string; why: string; trap?: Trap }

/** A document to read, and what it looks like. In the text, « / » at the end of a line changes nothing: one string for each paragraph. */
export type Doc =
  | { look: 'pancarte'; head: string; text: string[]; foot?: string }
  | { look: 'courriel'; from: string; to: string; subject: string; text: string[]; sign?: string }
  | { look: 'lettre'; head: string; text: string[]; sign: string }
  | { look: 'annonce'; head: string; text: string[]; foot?: string }
  | { look: 'presse'; paper: string; head: string; lead?: string; text: string[] }
  | { look: 'page'; text: string[]; from?: string };

interface AskedBase {
  /** Its number, as on the day. */
  n: number;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  /** What it is, in French: « Un message ». */
  kind: string;
  ok: 0 | 1 | 2 | 3;
  /** The words of the document that give the answer. */
  proof?: string;
  /** Three or four words worth keeping. */
  words: Pair[];
}
/** A picture, and four sentences that are heard. */
export interface AskPicture extends AskedBase { ask: 'image'; art: string; opts: (Said & Choice)[] }
/** A line, and four replies that are heard. */
export interface AskReply extends AskedBase { ask: 'replique'; place: Place; line: Said; opts: (Said & Choice)[] }
/** A document that is heard, a question, four answers to read. */
export interface AskSound extends AskedBase { ask: 'son'; place: Place; turns: Turn[]; q: Said; opts: Choice[]; gist: string }
/** A document to read. */
export interface AskText extends AskedBase { ask: 'texte'; doc: Doc; q: Said; opts: Choice[]; gist: string }
export type Asked = AskPicture | AskReply | AskSound | AskText;
export interface PaperData { side: 'ear' | 'eye'; items: Asked[]; /** The documents are on the page before. */ split?: true; /** What to do with the result. */ after?: { t: string; label: string; to: string }; /** A whole paper: its minutes, and the page of its result. */ mock?: { minutes: number; to: string; begin: string } }

/** A stretch of the paper: its questions, what comes, what to do. */
export interface Stretch { from: number; to: number; level: string; fr: string; en: string; what: string; how: string; min?: number }
export interface ProfileData { side: 'ear' | 'eye'; title: string; lead: string; stretches: Stretch[]; note: string }

export interface NewsData { head: string; lead: string; items: { t: string; to: string }[] }
export interface BoundsData { title: string; lead: string; ear: [number, number][]; eye: [number, number][]; notes: string[] }
/** The journey: seven choices to make on the day. */
export interface JourneyData { rounds: { side: 'ear' | 'eye'; at: string; t: string; opts: string[]; ok: number; why: string }[] }
export interface RouteData { tests: { id: string; side: 'ear' | 'eye'; /** The chapters that each question stands for. */ to: string[][] }[] }
/** A question taken apart, with the pencil. */
export interface AnatomyData { title: string; lead: string; line: Said; q?: Said; opts: { t: string; note: string; trap?: Trap }[]; moves?: [string, string][]; /** What to remember, under it. */ foot?: string }
/** A picture to look at: the places one can touch, and what is there. */
export interface LookData { title: string; lead: string; art: string; spots: { /** Left, top, width, height, in hundredths of the picture. */ at: [number, number, number, number]; s: Said; /** Who, where, what… */ facts: [string, string][] }[]; hint: string }
/** Two things side by side, that differ by a few words. */
export interface ContrastData { title: string; lead: string; rows: { label: string; a: Said; b: Said; note?: string }[]; foot?: string }
/** Two sentences that sound alike: one of them is said. */
export interface PairsData { rounds: { s: Said; other: Pair; why: string }[] }
/** A message, cut into its pieces. */
export interface TapeData { title: string; lead: string; parts: { label: string; ask: string; s: Said }[]; foot: string }
/** A figure is said: one writes it. `mask`: « __ h __ », a dash for each figure. */
export interface FigureData { rounds: { s: Said; mask: string; figures: string; why: string }[] }
/** Where is it said? */
export interface WhereData { rounds: { s: Said; place: Place; opts: string[]; ok: number; why: string }[] }
/** A message, and what one writes down of it. */
export interface PadData { rounds: { title: string; place: Place; turns: Turn[]; gist: string; lines: { ask: string; opts: string[]; ok: number; why: string }[] }[] }
/** What two people think, line after line: from -2 to 2. */
export interface CurveData { title: string; lead: string; /** What is at the top, and at the bottom. */ poles: [string, string]; who: [string, string]; lines: { s: Said; at: number }[]; foot: string }
/** Small words that are heard everywhere, and what they do. */
export interface SmallData { title: string; lead: string; rows: { word: string; job: string; s: Said }[] }
/** One line at a time, and a few drawers that never change: yes, no, it depends. `art`: what is drawn. */
export interface VerdictData { art: string; labels: [string, string][]; rounds: { s: Said; at: number; why: string; /** The sentence to compare it with. */ see?: string; /** The answers of this line alone, instead of the usual ones. */ labels?: [string, string][] }[] }
/** A report, cut where it could be cut. */
export interface CutData { title: string; lead: string; parts: { label: string; ask: string; s: Said }[]; foot: string }
/** One fact: what comes before it, what comes after. */
export interface LinkData { title: string; lead: string; art: string; fact: Said; before: Said[]; after: Said[]; foot: string }
/** Words that go round a figure: how many people that makes, out of the ten that make a hundred. */
export interface CrowdData { title: string; lead: string; rows: { s: Said; note: string; n: number; of?: number }[] }
/** What is granted, the word that turns, what is really thought. The voice says the three together. */
export interface SeesawData { title: string; lead: string; rows: { s: Said; cut: [string, string, string] }[]; foot: string }
/** Four pictures, and what is said in each. */
export interface ComicData { title: string; lead: string; panels: { art: string; s: Said; means: Said }[]; foot: string }
/** A timetable, and the glass that sweeps over it. `at`: a line and a column, from 0; -1 is the name of the line or of the column. */
export interface Table { head: string; cols: string[]; rows: [string, ...string[]][]; notes: string[] }
export interface GlassData { title: string; lead: string; q: string; en: string; table: Table; steps: { t: string; more: string; at: [number, number] | 'q' | 'note' }[] }
/** Find the box. */
export interface SweepData { tables: Table[]; rounds: { t: number; q: Pair; at: [number, number]; why: string }[] }
/** Small ads, short and in full. */
export interface PinsData { title: string; lead: string; pins: { short: string; full: Said }[]; foot: string }
/** A letter, and what each of its pieces is there for. */
export interface BonesData { title: string; lead: string; parts: { label: string; s: Said; ask: string }[]; sign: string; /** An article, and not a letter: the name of the paper. */ paper?: string }
/** One sentence, and the word that changes: -1 against, 0 nothing shows, 1 for. */
export interface NuanceData { title: string; lead: string; sets: { name: string; line: string; words: { w: string; en: string; tone: -1 | 0 | 1; note: string }[] }[]; foot: string }
/** Sentences of novels, and what is not written. */
export interface BetweenData { title: string; lead: string; rows: { s: Said; under: string; en: string }[]; foot: string }
/** Who speaks in an article: each of its pieces belongs to somebody. */
export interface WhoData { title: string; lead: string; paper: string; head: string; /** A page of a book, and not an article. */ page?: true; who: { name: string; more: string }[]; parts: [text: string, who: number][]; foot: string }
/** Things to say, from the warmest to the coldest. */
export interface WarmthData { title: string; lead: string; rows: { s: Said; who: string; at: number }[]; foot: string }
/** Two traps, side by side: what is said, what is asked, the answer that looks right. */
export interface DuoData { title: string; lead: string; two: { trap: Trap; s: Said; q: string; bad: string; why: string; sign: string }[]; foot?: string }
/** Name the trap: the document, the question, the wrong answer, and four seals. */
export interface TrapData { rounds: { doc: Pair; q: Pair; bad: string; opts: Trap[]; at: Trap; why: string }[] }
/** What to take away from a chapter. */
export interface TagData { items: [string, string][]; line: Said; art: string }
export interface OrdersData { title: string; lead: string; rows: { s: Said; look: string }[]; first: Said[] }

/** What the server sends with a chapter: its recordings. */
export interface ChapterData { keys: string[]; sealed: string[] }
