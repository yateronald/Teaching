// The tools the chapters are written with. Server only, like everything in this folder.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Pair, Sheet } from '../../inside/types';
import type { Mood, Who } from '../art/people';
import type { AdvertData, ChapterData, Clause, ComicData, CorridorData, FresqueData, GoodsData, Line, PaperData, Said, SceneData, SpotData, WriteData } from '../types';

type More = Pick<Said, 'read' | 'reg' | 'd'>;
/** A line that is heard: French, English, and what there is to add. */
const voice = (v: Voice) => (fr: string, en: string, more: More = {}): Said => ({ fr, en, v, ...more });
/** Priya and the women of the examples; the men; Hélène, Odette, Solène; Théo, M. Vasseur. */
export const f = voice('f'), f2 = voice('f2'), m = voice('m'), m2 = voice('m2');
/** A line that is only read. */
export const mute = (fr: string, en: string, more: More = {}): Said => ({ fr, en, ...more });
export const VOICE: Record<Who, Voice> = { priya: 'f', helene: 'f2', odette: 'f2', solene: 'f2', karim: 'm', theo: 'm2', vasseur: 'm2', echarpe: 'm', casque: 'f', daniel: 'm2', meera: 'f2', lin: 'f', bruno: 'm', awa: 'f2', luc: 'm', agnes: 'f2' };
export const l = (who: Who, fr: string, en: string, mood?: Mood, read?: string): Line => ({ who, fr, en, v: VOICE[who], ...(mood ? { mood } : {}), ...(read ? { read } : {}) });

type Make = (id: string) => Sheet;
type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
type Written = Free<Exclude<Exercise, { kind: 'play' }>>;
/** The lift, on the edge of the page: it is at the floor of the chapter. */
const rail = (id: string, room?: string): Block => ({ k: 'view', id: 'rail', arg: id, ...(room ? { data: { room } } : {}) });
export const page = (name: string, blocks: (id: string) => Block[], full?: true, room?: (id: string) => string): Make => id => ({ id: `${id}-${name}`, chapter: id, ...(full ? { full } : { one: true }), blocks: full ? blocks(id) : [rail(id, room?.(id)), ...blocks(id)] });
const view = (name: string, kind: string, data: object): Make => page(name, id => [{ k: 'view', id: kind, arg: id, data }], true);

export const plate = (line: string, en: string): Make => id => ({ id, chapter: id, full: true, opens: true, plate: { line, en }, blocks: [] });
export const scene = (name: string, d: SceneData): Make => view(name, 'scene', { head: `*${d.fr}*: ${d.en}`, ...d });
export const advert = (name: string, d: AdvertData): Make => view(name, 'advert', d);
export const lesson = (name: string, title: string, ...blocks: Block[]): Make => page(name, () => [{ k: 'head', text: title }, ...blocks], undefined, id => `${id}-l-${name}`);
/** An exercise, and the small room over it (art/niches, under the id of the exercise). */
export const ex = (name: string, e: Written): Make => page(`x-${name}`, id => [{ k: 'ex', ex: { ...e, id: `${id}-${name}` } as Exercise }], undefined, id => `${id}-${name}`);
export const game = (name: string, title: string, how: string, total: number, data: object): Make => page(`jeu-${name}`, id => [{ k: 'ex', ex: { kind: 'play', id: `${id}-${name}`, title, how, game: name, total, data } }], true);
/** A great picture over two pages; each of them is a page of its own on a phone. `sp`: where one touches (from the left, from the top, of 300 × 318), and what one hears then. */
export const sp = (x: number, y: number, s: Said): SpotData => ({ x, y, ...s });
export const fresque = (name: string, art: string, d: FresqueData, more: { left: SpotData[]; right: SpotData[]; hint?: string }): Make[] => [
  id => ({ ...view(name, 'fresque', { art, half: 0, ...d, spots: more.left })(id), opens: true }),
  view(`${name}-2`, 'fresque', { art, half: 1, hint: more.hint, spots: more.right }),
];
/** One picture that takes a page, with its places to touch. */
export const tableau = (name: string, art: string, d: FresqueData, spots: SpotData[]): Make => view(name, 'fresque', { art, ...d, spots });
/** A document of work, on a desk: what one touches in it is explained. */
export const paper = (name: string, d: PaperData): Make => view(name, 'paper', d);
export const strip = (name: string): Block => ({ k: 'view', id: 'strip', arg: name });
export const comic = (name: string, d: ComicData): Make => view(name, 'comic', d);
export const write = (name: string, title: string, how: string, d: WriteData): Make => view(name, 'write', { head: title, how, room: name, ...d });
export const end: Make = id => ({ id: `${id}-fin`, chapter: id, full: true, blocks: [{ k: 'done', chapter: id }] });

/* ── The pieces of a page ─────────────────────────────────────────────────── */

export const p = (text: string): Block => ({ k: 'p', text });
export const sub = (text: string, note?: string): Block => ({ k: 'sub', text, ...(note ? { note } : {}) });
export const keep = (...items: string[]): Block => ({ k: 'keep', items });
export const grid = (cols: string[], widths: string, rows: Extract<Block, { k: 'grid' }>['rows'], more: object = {}): Block => ({ k: 'grid', cols, widths, rows, ...more });
const piece = (id: string, data: object, parts?: number): Block => ({ k: 'view', id, data, ...(parts ? { parts } : {}) });
/** Sentences to hear, one under the other; each can stand on its own when the page is cut. */
export const said = (...rows: Said[]): Block => piece('said', { rows }, rows.length);
/** The same, with what there is to know beside each sentence. */
export const two = (...rows: Said[]): Block => piece('said', { rows, two: true }, rows.length);
/** What is written, and what one must understand. */
export const between = (...rows: [Said, string][]): Block => piece('between', { rows: rows.map(([s, means]) => ({ s, means })) }, rows.length);
/** Initials, on the plate of a door, and a sentence that uses them. */
export const sigles = (...rows: [string, Said][]): Block => piece('sigles', { rows: rows.map(([plate, s]) => ({ plate, s })) }, rows.length);
export const corridors = (d: CorridorData): Block => piece('corridors', d, d.rows.length);
export const goods = (d: GoodsData): Block => piece('goods', d, Math.ceil(d.rows.length / 2));
export const art = (name: string): Block => ({ k: 'view', id: 'art', arg: name });
/** A document of work, with its look. */
export const doc = (look: string, lines: Clause[], more: object = {}): Block => piece('doc', { look, lines, ...more });

/* ── The voices ───────────────────────────────────────────────────────────── */

export const bare = (s: string) => s.replace(/\*\*|\*|~/g, '');
/** Everything that has a voice, wherever it is. */
export function voiced(content: unknown): (Said & { v: Voice })[] {
  const found: (Said & { v: Voice })[] = [];
  const walk = (x: unknown): void => {
    if (!x || typeof x !== 'object') return;
    const s = x as Partial<Said>;
    if (typeof s.fr === 'string' && s.v) found.push(s as Said & { v: Voice });
    Object.values(x).forEach(walk);
  };
  walk(content);
  return found;
}
const VOICED = new Set(manifest.keys), SEALED = new Set(manifest.sealed ?? []);
function voices(content: unknown): ChapterData {
  const keys = [...new Set(voiced(content).map(s => audioKey(bare(s.fr), s.v)))].filter(k => VOICED.has(k));
  return { keys, sealed: keys.filter(k => SEALED.has(k)) };
}
export function chapter(id: string, ...given: (Make | Make[])[]): BookPages['chapters'][number] {
  const list = given.flat();
  // An hour is never cut at the end of a line: 17 h 50.
  const sheets = JSON.parse(JSON.stringify(list.map(make => make(id))).replace(/(\d) h (?=\d)/g, '$1\u00a0h\u00a0').replace(/(\d) h\b/g, '$1\u00a0h')) as Sheet[];
  return { id, sheets, data: voices(sheets) };
}
export const pairs = (...rows: Pair[]): Pair[] => rows;
