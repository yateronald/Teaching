// The tools the chapters are written with. Server only, like everything in this folder.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Pair, Sheet } from '../../inside/types';
import type { Mood, Who } from '../art/people';
import type { BriefData, CafeData, ChapterData, ForkData, LaneRow, Line, ParkData, Rule, Said, SceneData, Skid } from '../types';

/** A line that is heard: French, English, and what the voice reads when it is not what is written. */
const voice = (v: Voice) => (fr: string, en: string, read?: string): Said => ({ fr, en, v, ...(read ? { read } : {}) });
/** Inès and the women of the examples; Solange; Nils; Farid. */
export const f = voice('f'), f2 = voice('f2'), m = voice('m'), m2 = voice('m2');
/** A line that is only read. */
export const mute = (fr: string, en: string): Said => ({ fr, en });
const VOICE: Record<Who, Voice> = { solange: 'f2', nils: 'm', ines: 'f', farid: 'm2', mado: 'f', chef: 'm2', gardien: 'm2' };
export const l = (who: Who, fr: string, en: string, mood?: Mood, read?: string): Line => ({ who, fr, en, v: VOICE[who], ...(mood ? { mood } : {}), ...(read ? { read } : {}) });

type Make = (id: string) => Sheet;
type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
type Written = Free<Exclude<Exercise, { kind: 'play' }>>;
const page = (name: string, blocks: (id: string) => Block[], full?: true): Make => id => ({ id: `${id}-${name}`, chapter: id, ...(full ? { full } : { one: true }), blocks: blocks(id) });
const view = (name: string, kind: string, data: object): Make => page(name, id => [{ k: 'view', id: kind, arg: id, data }], true);

/** The road through the windscreen: what is said there, and where one is. */
export const plate = (line: string, en: string): Make => id => ({ id, chapter: id, full: true, opens: true, plate: { line, en }, blocks: [] });
export const brief = (d: Omit<BriefData, 'head' | 'stops'> & { stops: [string, string, string][] }): Make => id => view('depart', 'brief', { head: `Where it skids: ${d.skids.length} mistakes that everybody makes, and the way through the chapter.`, ...d, stops: d.stops.map(([no, name, sheet]) => [no, name, `${id}-${sheet}`]) })(id);
export const scene = (name: string, d: Omit<SceneData, 'head'>): Make => view(name, 'scene', { head: `*${d.fr}* A scene on the road, to read and to hear.`, ...d });
export const cafe = (d: Omit<CafeData, 'head' | 'fr'>): Make => view('cafe', 'cafe', { head: '*Comme on parle*: what people really say, and to whom.', fr: 'Comme on parle', ...d });
/** A page of the code. */
export const article = (name: string, no: string, title: string, ...blocks: Block[]): Make => page(name, () => [{ k: 'head', kicker: /^\d/.test(no) ? `Article ${no}` : no, text: title }, ...blocks]);
export const ex = (name: string, e: Written): Make => page(`x-${name}`, id => [{ k: 'ex', ex: { ...e, id: `${id}-${name}` } as Exercise }]);
export const game = (name: string, title: string, how: string, total: number, data: object): Make => page(`jeu-${name}`, id => [{ k: 'ex', ex: { kind: 'play', id: `${id}-${name}`, title, how, game: name, total, data } }], true);
/** A page that is only here once. */
export const sheet = (name: string, blocks: (id: string) => Block[]): Make => page(name, blocks, true);
export const point: Make = id => ({ id: `${id}-point`, chapter: id, full: true, blocks: [{ k: 'done', chapter: id }] });

/* ── The pieces of a page ─────────────────────────────────────────────────── */

export const p = (text: string): Block => ({ k: 'p', text });
export const sub = (text: string, note?: string): Block => ({ k: 'sub', text, ...(note ? { note } : {}) });
export const keep = (...items: string[]): Block => ({ k: 'keep', items });
export const grid = (cols: string[], widths: string, rows: Extract<Block, { k: 'grid' }>['rows'], more: object = {}): Block => ({ k: 'grid', cols, widths, rows, ...more });
const piece = (id: string, data: object, parts?: number): Block => ({ k: 'view', id, data, ...(parts ? { parts } : {}) });
/** Rules, each on its sign. */
export const signs = (...rules: Rule[]): Block => piece('signs', { rules }, rules.length);
const rule = (k: Rule['k'], pic: string) => (t: string, d?: string, ...ex: Said[]): Rule => ({ k, pic, t, ...(d ? { d } : {}), ...(ex.length ? { ex } : {}) });
/** Danger; forbidden; always; good to know; the other way, as people speak. */
export const danger = rule('danger', 'bang'), must = rule('must', 'tout'), info = rule('info', 'i'), bis = rule('bis', 'tasse');
export const ban = (word: string, t: string, d?: string, ...ex: Said[]): Rule => ({ k: 'ban', word, t, ...(d ? { d } : {}), ...(ex.length ? { ex } : {}) });
export const fork = (d: ForkData): Block => piece('fork', d);
/** The same, for three ways or more: the exits of a road that goes down the page. */
export const exits = (d: ForkData): Block => piece('exits', d, d.ways.length);
export const said = (...rows: Said[]): Block => piece('said', { rows });
/** The same, side by side: under a drawing in three parts. */
export const abreast = (...rows: Said[]): Block => piece('said', { rows, cols: rows.length });
export const skids = (...rows: Skid[]): Block => piece('skids', { rows }, rows.length);
export const lanes = (...rows: LaneRow[]): Block => piece('lanes', { rows }, rows.length);
export const lane = (road: string, x: Said): LaneRow => ({ ...x, road });
export const park = (d: ParkData): Block => piece('park', d);
export const art = (name: string): Block => ({ k: 'view', id: 'art', arg: name });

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
export function chapter(id: string, ...list: Make[]): BookPages['chapters'][number] {
  // An hour is never cut at the end of a line: 10 h 40.
  const sheets = JSON.parse(JSON.stringify(list.map(make => make(id))).replace(/(\d) h (?=\d)/g, '$1\u00a0h\u00a0').replace(/(\d) h\b/g, '$1\u00a0h')) as Sheet[];
  return { id, sheets, data: voices(sheets) };
}
export const pairs = (...rows: Pair[]): Pair[] => rows;
