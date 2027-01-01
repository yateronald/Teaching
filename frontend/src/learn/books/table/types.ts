// What the pages of « À table ! » are made of. The words themselves are in ./pages, and only the
// server sends them.
import type { Voice } from '../../types';

/** Something in French, and in English. `v`: whose voice; `say`: what it plays, when it is not the same text; `read`: how the voice must read figures. */
export interface Said { fr: string; en: string; v?: Voice; say?: string; read?: string }
/** `head`: what the closed page says of it, for a reader who has no Premium. */
interface Titled { head: string; fr: string; en: string }

export interface OpenData { head: string; note: Said; can: string[] }
/** The ingredients, for `n` guests: figures and words change with the cursor. */
export interface StockData extends Titled { pic: string; /** What everybody has in the cupboard, and what can be left out. */ foot?: string; steps: { n: number; who: Said }[]; items: { pic: string; amounts: Said[] }[] }
/** A whole thing, and some of it. */
export interface PartData { rows: { pic: string; whole: Said; some: Said }[] }
/** A conversation, with its big picture (art/talks). `look`: the picture on top or at the bottom; a letter; messages with their days. */
export interface TalkData extends Titled { look?: 'low' | 'letter' | 'days'; where: string; lines: (Said & { who: string; day?: string })[] }
/** One half of a picture that takes two pages, with French words on it. `x`, `y`: in hundredths of this page. */
export interface SceneData { head: string; side: 0 | 1; fr?: string; en: string; low?: true; items: (Said & { x: number; y: number })[] }
/** The pictures of an exercise page: what lies there before and after, and the exercise that changes it. */
export interface LayData { kind: 'side' | 'band' | 'corner' | 'desk' | 'foot'; items: string[]; ex: string }
export interface PicsData extends Titled { items: (Said & { pic: string })[]; foot?: string; cols?: number }
export interface RecipeData extends Titled { from: number; steps: (Said & { pic: string })[]; time?: [string, string][]; tip?: Said }
export interface CustomData extends Titled { items: (Said & { pic: string; name: Said })[]; text: string; foot?: Said }

/** The page that was torn out: written by a child. `{wrong>right}`: struck out, and corrected in red. `say`: what is heard of it. */
export interface TornData extends Titled { by: Said; say: Said; lines: [string, string][]; note: Said }

/** The button of the oven: `c` 300 is the grill. Each stop is a dish of the book, and what its guest said. */
export interface OvenData extends Titled { stops: { c: number; f?: number; th?: string; pic: string; dish: string; who: string; say: Said }[]; rules: string[] }
/** The recipes, three on a page, as one writes them on a card. */
export interface CardsData { head: string; cards: { id: string; time: string; needs: string; steps: string[] }[] }
/** The menu of a restaurant: a part is its name, the English for it, then its dishes. */
export interface MenuData extends Titled { deals: [string, string][]; parts: (string | [string, string])[][]; foot: Said }
/** The page where the reader writes. */
export interface MineData extends Titled { title: Said; needs: Said; steps: Said; tip: Said }

/** What one says, by occasion. */
export interface SaidData extends Titled { groups: { pic: string; title: string; lines: Said[] }[]; foot?: string }

/** One round of a game: somebody speaks, and there is one way to answer: a picture, a sentence, the right moment, a place, a number of things, some money. */
export interface Round {
  who?: string; say: Said; /** What you want, or what you must do. */ want?: string;
  /** What is seen before, and after. */ stage: string; after?: string;
  opts?: { pic: string; name: string; why: string; ok?: true }[];
  says?: { fr: string; en: string; why: string; ok?: true; v?: Voice }[];
  clock?: { stages: string[]; right: number; says: string[]; early: string; late: string; good: string; act: [string, string] };
  spots?: { x: number; y: number; name: string; why: string; ok?: true }[];
  count?: { pic: string; n: number; unit: string; less: string; more: string; good: string };
  pay?: { sum: number; coins: number[]; less: string; more: string; good: string };
}
/** `end`: the last picture; `served`: what is said then. */
export interface GameData { look: 'stove' | 'table'; rounds: Round[]; end: string; served?: Said; bravo?: string }

/** What the server sends with a chapter: its recordings. */
export interface ChapterData { keys: string[]; sealed: string[] }
