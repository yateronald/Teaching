// What the pages of « Où est le chat ? » are made of: the words, the little scenes and
// the games. The pages themselves are in ./pages, and only the server sends them.
import type { CatMood } from './art/cat';
import type { Arm, Mood, Who } from './art/people';

/** A French word and its picture (art/pics.tsx). `say`: the recording, when it is not the same text. */
export interface Word { fr: string; en: string; pic: string; say?: string }
export type Speaker = Who | 'filou';
/** `v`: the voice of a man, when that is the recording there is. */
export interface Line { who: Speaker; fr: string; en: string; say?: string; v?: 'm' }

export type Back = 'jardin' | 'chemin' | 'atelier' | 'salon' | 'chambre' | 'ferme' | 'bain' | 'neige' | 'bois' | 'marche' | 'classe' | 'parc' | 'fete';
export interface Actor { who: Who; x: number; y?: number; s?: number; flip?: boolean; left?: Arm; right?: Arm; mood?: Mood; legs?: 'stand' | 'walk' | 'jump' | 'none'; /** A picture in the right hand. */ hold?: string; hat?: 'bonnet' | 'fete'; baby?: true }
/** A little scene, 300 by 180. */
export interface Stage {
  back: Back;
  cast: Actor[];
  /** Pictures standing in it: name, left, top, size. */
  things?: [string, number, number, number][];
  /** The same, in front of the people. */
  front?: [string, number, number, number][];
  cat?: { pose: 'sit' | 'side' | 'run' | 'curl' | 'peek'; x: number; y: number; s?: number; mood?: CatMood; hat?: true; flip?: true };
}

/** `head`: what the closed page says of it, for a reader who has no Premium. */
export interface WordsData { head: string; fr: string; en: string; words: Word[] }
/** `play`: what the button says, when it is not a scene. */
export interface TalkData { head: string; fr: string; en: string; stage: Stage; lines: Line[]; play?: string }
/** « Le secret de Filou »: one small thing about French, to touch. */
export type SecretData = { head?: string; title: string; en: string; keep: string } & (
  /** Each word goes home when it is touched. */
  | { kind: 'homes'; homes: { name: string; en: string; tone: 'blue' | 'red' | 'gold' | 'green' }[]; words: (Word & { home: number })[] }
  /** Candles one lights: J’ai sept ans. */
  | { kind: 'age'; numbers: Word[] }
  /** Ten cherries to pick, counted aloud. */
  | { kind: 'cherries'; numbers: Word[] }
  /** Two paints make a third. */
  | { kind: 'mix'; mixes: { a: string; b: string; to: string; en: string }[] }
  /** Where the cat is. */
  | { kind: 'where'; places: { id: 'sur' | 'sous' | 'derriere' | 'devant'; fr: string; en: string; say?: string }[] }
  /** The window, and the weather in it. */
  | { kind: 'weather'; words: Word[] }
  /** What one asks for comes with the magic word. */
  | { kind: 'magic'; ask: string; askEn: string; please: Word; thanks: Word; foods: Word[] }
  /** Filou’s week. */
  | { kind: 'week'; days: (Word & { does: string })[] }
  /** The present, and who is in it. */
  | { kind: 'box'; lines: Line[] }
);

export type Choice = { fr: string; en: string; say?: string };
/** The games. Each of them is one exercise of the book, of the kind « play ». */
export interface Games {
  hear: { rounds: Word[]; more?: Word[]; show: 3 | 4 | 6 };
  pairs: { words: Word[] };
  /** `pre`: what stands in front of the word and is given. */
  spell: { words: { pre: string; word: string; en: string; pic: string; say?: string }[] };
  count: { rounds: { pic: string; en: string; n: number; among: number[] }[]; names: string[] };
  train: { items: Word[] };
  paint: { picture: 'montgolfiere'; parts: { id: string; fr: string; en: string }[] };
  spot: { scene: 'chambre' | 'corps' | 'fete'; rounds: Word[] };
  stick: { onto: 'bonhomme' | 'amina' | 'panier' | 'sac'; rounds: Word[]; more?: Word[] };
  shadow: { rounds: Word[] };
  reply: { rounds: { who: Speaker; fr: string; en: string; say?: string; v?: 'm'; options: Choice[]; ok: number }[] };
}
export type GameName = keyof Games;
export type PrizeData = Word;
