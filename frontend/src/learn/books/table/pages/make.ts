// The tools the chapters are written with. Server only, like everything in this folder.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Pair, Sheet } from '../../inside/types';
import { bareOf } from '../said';
import type { CardsData, ChapterData, CustomData, GameData, LayData, MenuData, MineData, OpenData, OvenData, PartData, PicsData, RecipeData, Said, SaidData, SceneData, StockData, TalkData, TornData } from '../types';

/** French, English, whose voice: a woman unless something else is said. `read`: figures in letters, for the recording. */
export const s = (fr: string, en: string, v: Voice = 'f', read?: string): Said => ({ fr, en, v, ...(read ? { read } : {}) });
/** Printed, not heard. */
export const mute = (fr: string, en: string): Said => ({ fr, en });

type Make = (id: string) => Sheet | Sheet[];
type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
type Written = Free<Exclude<Exercise, { kind: 'play' }>>;
type Bare<T> = Omit<T, 'head'>;
const edge = (id: string): Block => ({ k: 'view', id: 'edge', arg: id });
/** A page of the common engine: a sheet of paper, with the cloth along its edge. */
const page = (name: string, blocks: (id: string) => Block[]): Make => id => ({ id: `${id}-${name}`, chapter: id, one: true, blocks: [edge(id), ...blocks(id)] });
/** A page that is drawn. */
const view = (name: string, kind: string, data: object, arg?: (id: string) => string): Make => id => ({ id: `${id}-${name}`, chapter: id, full: true, blocks: [{ k: 'view', id: kind, arg: arg ? arg(id) : `${id}-${name}`, data }] });

/** The two first pages: the table, and the page of the notebook. */
export const open = (line: string, en: string, note: Said, can: string[]): Make => id => [
  { id, chapter: id, full: true, opens: true, plate: { line, en }, blocks: [] },
  view('cahier', 'open', { head: `What this chapter teaches: ${can[0]}…`, note, can } satisfies OpenData, x => x)(id) as Sheet,
];
export const stock = (d: Bare<StockData>): Make => view('courses', 'stock', { head: `*${d.fr}* What you need, for two, four, six or eight.`, ...d });
export const talk = (name: string, d: Bare<TalkData>): Make => view(name, 'talk', { head: `*${d.fr}* ${d.en}`, ...d });
type Tagged = (Said & { x: number; y: number })[];
/** A double page that is one picture. It must begin on a left page. */
export const scene = (name: string, a: { fr: string; en: string; low?: true; items: Tagged }, b: { en: string; low?: true; items: Tagged }): Make => id => [
  view(name, 'scene', { head: `*${a.fr}*: one picture over two pages, and its words.`, side: 0, ...a } satisfies SceneData)(id) as Sheet,
  view(`${name}-2`, 'scene', { head: `*${a.fr}*: the other half of the picture.`, side: 1, ...b } satisfies SceneData)(id) as Sheet,
];
export const pics = (name: string, d: Bare<PicsData>): Make => view(name, 'pics', { head: `*${d.fr}*: ${d.items.length} pictures and their words.`, ...d });
export const recipe = (name: string, d: Bare<RecipeData>): Make => view(name, 'recipe', { head: d.fr ? `*${d.fr}*, step by step.` : 'The end of the recipe.', ...d });
export const custom = (name: string, d: Bare<CustomData>): Make => view(name, 'custom', { head: `*${d.fr}*: ${d.en}`, ...d });
/** What one says at the table. */
export const phrases = (name: string, d: Bare<SaidData>): Make => view(name, 'said', { head: `*${d.fr}*: ${d.en}`, ...d });
/** What lies on the page of an exercise: along its side, across the top, in a corner, on the table around the paper, or along the bottom. `a>b`: b, once that part of the exercise is done. */
type Lay = [LayData['kind'], ...string[]];
/** A page of text; `['foot', …]`: what lies along the bottom of it. */
export const text = (name: string, ...list: (Block | Lay)[]): Make => page(name, id => list.map(b => Array.isArray(b) ? { k: 'view', id: 'lay', arg: id, data: { kind: b[0], items: b.slice(1), ex: '' } satisfies LayData } satisfies Block : b));
export const ex = (name: string, e: Written, lay?: Lay): Make => page(`x-${name}`, id => [...(lay ? [{ k: 'view', id: 'lay', arg: id, data: { kind: lay[0], items: lay.slice(1), ex: `${id}-${name}` } satisfies LayData } satisfies Block] : []), { k: 'ex', ex: { ...e, id: `${id}-${name}` } as Exercise }]);
const game = (name: string, kind: string, title: string, how: string, data: GameData): Make => id => ({ id: `${id}-${name}`, chapter: id, full: true, blocks: [{ k: 'ex', ex: { kind: 'play', id: `${id}-${name}`, title, how, game: kind, total: data.rounds.length, data } }] });
/** The recipe, cooked on the page. */
export const cook = (title: string, how: string, d: Omit<GameData, 'look'>): Make => game('cuisine', 'cook', title, how, { look: 'stove', ...d });
/** The scene at the table. */
export const seat = (title: string, how: string, d: Omit<GameData, 'look'>): Make => game('a-table', 'seat', title, how, { look: 'table', ...d });
/** A page written by a child, and torn out of the notebook. */
export const torn = (name: string, d: Bare<TornData>): Make => view(name, 'torn', { head: `*${d.fr}*: a page torn out of the notebook.`, ...d });
/** The pages of the pantry. */
export const oven = (name: string, d: Bare<OvenData>): Make => view(name, 'oven', { head: `*${d.fr}*: ${d.en}`, ...d });
export const cards = (name: string, list: CardsData['cards']): Make => view(name, 'cards', { head: 'The recipes on cards, three on a page.', cards: list } satisfies CardsData);
export const menu = (name: string, d: Bare<MenuData>): Make => view(name, 'menu', { head: `*${d.fr}*: the menu of a restaurant.`, ...d });
export const mine = (name: string, d: Bare<MineData>): Make => view(name, 'mine', { head: `*${d.fr}*: ${d.en}`, ...d });
export const fin: Make = id => ({ id: `${id}-fin`, chapter: id, full: true, blocks: [{ k: 'done', chapter: id }] });

export const h = (t: string): Block => ({ k: 'head', text: t });
export const p = (t: string): Block => ({ k: 'p', text: t });
export const nb = (t: string): Block => ({ k: 'note', text: t });
export const parts = (...rows: PartData['rows']): Block => ({ k: 'view', id: 'parts', data: { rows } satisfies PartData });
export const grid = (cols: string[], widths: string, ...rows: (string | Pair)[][]): Block => ({ k: 'grid', cols, widths, rows });
export const lines = (...rows: Pair[]): Block => ({ k: 'lines', rows });

/** Every line that has a loudspeaker: what is given to `say`, and who says it. */
export interface Heard { text: string; voice: Voice; read?: string }
export function heard(content: unknown): Heard[] {
  const out: Heard[] = [];
  const walk = (x: unknown): void => {
    if (!x || typeof x !== 'object') return;
    const one = x as Said;
    if (typeof one.fr === 'string' && one.v) out.push({ text: bareOf(one), voice: one.v, ...(one.read ? { read: one.read } : {}) });
    Object.values(x).forEach(walk);
  };
  walk(content);
  return out;
}
const VOICED = new Set(manifest.keys), SEALED = new Set(manifest.sealed ?? []);
/** The recordings of a chapter: the public list of the site leaves out some of them. */
function voices(content: unknown): ChapterData {
  const found = [...new Set(heard(content).map(l => audioKey(l.text, l.voice)))].filter(k => VOICED.has(k));
  return { keys: found, sealed: found.filter(k => SEALED.has(k)) };
}
export function chapter(id: string, ...list: Make[]): BookPages['chapters'][number] {
  const sheets = list.flatMap(f => f(id));
  // A picture over two pages begins on a left page, and so does the next chapter.
  sheets.forEach((x, i) => { const b = x.blocks[0]; if (b?.k === 'view' && b.id === 'scene' && (b.data as SceneData).side !== i % 2) throw new Error(`${x.id}: page ${i} is on the wrong side`); });
  if (sheets.length % 2) throw new Error(`${id}: ${sheets.length} pages, an odd number`);
  return { id, sheets, data: voices(sheets) };
}
