// What the pages of « Bon voyage ! » are made of. The words themselves are in ./pages, and
// only the server sends them.
import type { Voice } from '../../types';
import type { Pair } from '../inside/types';
import type { Who } from './art/people';

/** Something in French, and in English. `say`: the recording, when it is not the same text; `v`: whose voice. */
export interface Said { fr: string; en: string; say?: string; v?: Voice }
export interface Word extends Said { pic: string }
export interface Line extends Said { who: Who }

/** `head`: what the closed page says of it, for a reader who has no Premium. */
interface Titled { head: string; fr: string; en: string }
export interface StageData { head: string; cells: [string, string, string][]; can: string[]; here: [string, string, string?][]; note: Pair }
export interface WordsData extends Titled { words: Word[]; look?: 'tags' | 'rows' | 'index' | 'shelf' | 'stamps' }
/** `you`: what the traveller says; `they`: what comes back. Either can stand alone. */
export interface TalkData extends Titled { rows: { you?: Said; they?: Said }[]; who?: [string, string] }
export interface SceneData extends Titled { lines: Line[] }
/** A picture with numbers on it: `x` and `y` in its 300 by 250. */
export interface PictureData extends Titled { art: string; spots: (Said & { x: number; y: number })[] }
export interface FactsData extends Titled { items: { pic: string; t: Said; d: string }[]; look?: 'list' | 'cards' }
/** A paper of the journey. `parts`: its lines, by the name the drawing gives them. */
export interface PaperData extends Titled { look: string; parts: Record<string, Pair[]> }

/** The phrase book: the situations (sheet, drawing, French, English), and one page of it. */
export interface PocketData { head: string; fr: string; en: string; items: [string, string, string, string][] }
export interface PhrasesData extends Titled { pics: string[]; /** All the situations: sheet and name. */ tabs: [string, string][]; say: Said[]; hear: Said[] }
/** Place, police, ambulance, fire. */
export interface SosData extends Titled { rows: [string, string, string, string][]; steps: Said[]; note: string }

/** What comes with a chapter, besides its pages: its voices. */
export interface ChapterData { keys: string[]; sealed: string[] }
