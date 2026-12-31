// The tools the chapters are written with. Server only, like everything in this folder.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Pair, Sheet } from '../../inside/types';
import { twinOf } from '../said';
import type { ChapterData, DuoData, NoteData, PosterData, Said, Twin, WordPair } from '../types';

/** French, English, whose voice: a woman unless something else is said. */
export const s = (fr: string, en: string, v: Voice = 'f', say?: string): Said => ({ fr, en, v, ...(say ? { say } : {}) });
/** Aurore, the postwoman of the first floor; Samir, the night nurse of the third. */
export const au = (fr: string, en: string, say?: string): Said => s(fr, en, 'f2', say);
export const sa = (fr: string, en: string, say?: string): Said => s(fr, en, 'm2', say);
/** Two opposites: French and English of the day, then of the night. */
export const two = (a: string, aEn: string, b: string, bEn: string, va: Voice = 'f', vb: Voice = 'm'): Twin => ({ a: { fr: a, en: aEn, v: va }, b: { fr: b, en: bEn, v: vb } });
/** A pair of the big list; `f`: the two feminines, when they are not the same. */
export const pair = (a: string, aEn: string, b: string, bEn: string, n: string, f: [string?, string?] = []): WordPair => ({ ...two(a, aEn, b, bEn), n, ...(f[0] ? { fa: f[0] } : {}), ...(f[1] ? { fb: f[1] } : {}) });

type Make = (id: string) => Sheet | Sheet[];
type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
type Written = Free<Exclude<Exercise, { kind: 'play' }>>;
const page = (name: string, blocks: (id: string) => Block[], full?: true): Make => id => ({ id: `${id}-${name}`, chapter: id, ...(full ? { full } : { one: true }), blocks: blocks(id) });
const view = (name: string, kind: string, data: object, arg?: (id: string) => string): Make => page(name, id => [{ k: 'view', id: kind, arg: arg ? arg(id) : `${id}-${name}`, data }], true);

/** The page of the day, and the page of the night: what one says there, and what the chapter teaches. */
export const open = (line: string, en: string, can: string[]): Make => id => [
  { id, chapter: id, full: true, opens: true, plate: { line, en }, blocks: [] },
  view('nuit', 'night', { head: `What this chapter teaches: ${can[0]}…`, can }, x => x)(id) as Sheet,
];
export const words = (fr: [string, string], list: WordPair[]): Make => id => [0, 1].map(side => view(side ? 'mots-2' : 'mots', 'words', { head: `${list.length} words and their opposites: *${list.slice(0, 3).map(p => `${p.a.fr}, ${p.b.fr}`).join('; ')}*…`, fr, side, list }, x => `${x}-mots`)(id) as Sheet);
export const duo = (name: string, d: Omit<DuoData, 'head'>): Make => view(name, 'duo', { head: `*${d.fr}* Drawings cut in two, to touch.`, ...d });
/** The two notes of the stairs, face to face. */
export const notes = (day: Omit<NoteData, 'head' | 'who'>, night: Omit<NoteData, 'head' | 'who'>): Make => id => [
  view('aurore', 'note', { head: 'A note from Aurore, on the stairs.', who: 'aurore', ...day })(id) as Sheet,
  view('samir', 'note', { head: 'The answer of Samir.', who: 'samir', ...night })(id) as Sheet,
];
export const poster = (name: string, d: Omit<PosterData, 'head'>): Make => view(name, 'poster', { head: 'Two big words, face to face.', ...d });
/** A page of text. */
export const text = (name: string, ...blocks: Block[]): Make => page(name, () => blocks);
export const ex = (name: string, e: Written): Make => page(`x-${name}`, id => [{ k: 'ex', ex: { ...e, id: `${id}-${name}` } as Exercise }]);
/** « gaie, triste »: said by her, then by him. */
export const both = (a: string, b: string, en = ''): Twin => two(a, en, b, '');
export const game = (name: string, title: string, how: string, total: number, data: object): Make => page(`jeu-${name}`, id => [{ k: 'ex', ex: { kind: 'play', id: `${id}-${name}`, title, how, game: name, total, data } }], true);
/** Any other view of the book. */
export const own = (name: string, kind: string, data: object): Make => view(name, kind, data);
export const fin: Make = id => ({ id: `${id}-fin`, chapter: id, full: true, blocks: [{ k: 'done', chapter: id }] });

export const h = (t: string): Block => ({ k: 'head', text: t });
export const p = (t: string): Block => ({ k: 'p', text: t });
export const sub = (t: string, note?: string): Block => ({ k: 'sub', text: t, ...(note ? { note } : {}) });
/** Two opposites on each line, half white, half dark. */
export const duets = (rows: Twin[], heads?: [string, string]): Block => ({ k: 'view', id: 'duets', data: { rows, ...(heads ? { heads } : {}) } });
export const said = (...rows: Said[]): Block => ({ k: 'view', id: 'said', data: { rows } });
export const grid = (cols: string[], widths: string, ...rows: (string | Pair)[][]): Block => ({ k: 'grid', cols, widths, rows });
export const nb = (t: string): Block => ({ k: 'note', text: t });

/** Every line that has a loudspeaker: what is given to `say`, and who says it. */
export interface Heard { text: string; voice: Voice; parts?: [string, Voice][] }
export function heard(content: unknown): Heard[] {
  const out: Heard[] = [];
  const isSaid = (x: unknown): x is Said => !!x && typeof x === 'object' && typeof (x as Said).fr === 'string';
  const walk = (x: unknown): void => {
    if (!x || typeof x !== 'object') return;
    const t = x as Twin;
    if (isSaid(t.a) && isSaid(t.b)) { if (!t.mute) out.push(twinOf(t)); return; }
    if (isSaid(x) && x.v) { out.push({ text: (x.say ?? x.fr).replace(/\*\*/g, ''), voice: x.v }); return; }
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
  return { id, sheets, data: voices(sheets) };
}
