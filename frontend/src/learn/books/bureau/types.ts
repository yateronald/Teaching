// What the pages of « Premier jour » are made of. The words themselves are in ./pages, and only the
// server sends them.
import type { Voice } from '../../types';
import type { Mood, Who } from './art/people';

/** French, its English, and the voice that says it: with a voice, there is a button. `read`: what the voice reads, when it is not what is written. */
export interface Said { fr: string; en: string; v?: Voice; read?: string; /** Who says that, and to whom: *courant*, *familier*, *soutenu*. */ reg?: string; /** One thing more, in English. */ d?: string }
export interface Line extends Said { who: Who; mood?: Mood }
export interface SceneData { art: string; /** A picture over two pages: this is its left half, or its right one. */ half?: 0 | 1; fr: string; en: string; /** The novel: French, sentence by sentence, with its English. */ story: [string, string][]; lines: Line[] }
/** A document under the lamp: its lines; `at`: what one touches in it, and what it means. */
export interface Clause { fr: string; /** Its place in the correction: what it says, what it means. */ en?: string; means?: string }
export interface AdvertData { title: Said & Clause; head: string; place: string; parts: { h: string; items: Clause[] }[]; foot: Clause; hint: string }
export interface CorridorData { rows: { id: string; name: Said; d: string }[] }
export interface GoodsData { rows: (Said & { id: string })[] }
export interface WriteData { key: string; lines: { ask: string; ph: string }[]; model: [string, string][]; tip: string }
/** A place to touch in a great picture. */
export interface SpotData extends Said { x: number; y: number }
export interface FresqueData { fr: string; en: string; line?: string }
/** A document: its parts, each with its lines. `cls`: how a part looks; `struck`: words one has crossed out. */
export interface PaperData { look: 'cv' | 'lettre' | 'mail' | 'notes' | 'paie' | 'fiche' | 'discours'; head: string; hint: string; parts: { h?: string; cls?: string; items: (Clause & { v?: Voice; read?: string })[] }[] }
export interface ComicData { fr: string; en: string; frames: { art: string; lines: Said[] }[] }

/** What the server sends with a chapter: its recordings. */
export interface ChapterData { keys: string[]; sealed: string[] }
