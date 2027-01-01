// The tools the chapters are written with. Server only, like everything in this folder.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Pair, Sheet } from '../../inside/types';
import type { Place } from '../art/cast';
import type { AskPicture, AskReply, AskSound, AskText, Asked, ChapterData, Choice, Doc, NewsData, PaperData, Said, Trap, Turn } from '../types';

const voice = (v: Voice) => (fr: string, en: string, read?: string): Said => ({ fr, en, v, ...(read ? { read } : {}) });
/** `m2` is the voice of the exam: it reads the instructions, the questions and the sentences on a picture. */
export const f = voice('f'), f2 = voice('f2'), m = voice('m'), exam = voice('m2');
export const mute = (fr: string, en: string): Said => ({ fr, en });

type Make = (id: string) => Sheet;
type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
type Written = Free<Exclude<Exercise, { kind: 'play' }>>;
const page = (name: string, blocks: (id: string) => Block[], full?: true): Make => id => ({ id: `${id}-${name}`, chapter: id, ...(full ? { full } : { one: true }), blocks: blocks(id) });
/** A page drawn by the book: the view `kind`, and its words. */
export const view = (name: string, kind: string, data: object | ((id: string) => object)): Make => page(name, id => [{ k: 'view', id: kind, arg: id, data: typeof data === 'function' ? (data as (id: string) => object)(id) : data }], true);
export const plate = (line: string, en: string): Make => id => ({ id, chapter: id, full: true, opens: true, plate: { line, en }, blocks: [] });
export const lesson = (name: string, kicker: string, title: string, ...blocks: Block[]): Make => page(name, () => [{ k: 'head', kicker, text: title }, ...blocks]);
/** An exercise of the engine; `band`: the picture above it, that follows the answers. */
export const ex = (name: string, e: Written, band?: string): Make => page(`x-${name}`, id => [...(band ? [{ k: 'view', id: 'frise', arg: `${id}-${name}`, data: { band } } as Block] : []), { k: 'ex', ex: { ...e, id: `${id}-${name}` } as Exercise }]);
/** The right page of an opening: the contents of the chapter. */
export const board = (head: string, lead: string, ...items: [string, string][]): Make => view('programme', 'board', id => ({ head, lead, items: items.map(([t, to]) => ({ t, to: `${id}-${to}` })) } satisfies NewsData));
/** A game whose place in the chapter has another name than itself. */
export const play = (sheet: string, name: string, game: string, title: string, how: string, total: number, data: object): Make => page(sheet, id => [{ k: 'ex', ex: { kind: 'play', id: `${id}-${name}`, title, how, game, total, data } }], true);
export const game = (name: string, title: string, how: string, total: number, data: object): Make => play(`jeu-${name}`, name, name, title, how, total, data);
/** Questions like those of the day. */
export const paper = (name: string, title: string, how: string, side: PaperData['side'], ...items: Asked[]): Make => play(`q-${name}`, name, 'paper', title, how, items.length, { side, items } satisfies PaperData);
/** Long documents: they have the left page, and their questions the right one. */
export const long = (name: string, title: string, how: string, ...items: AskText[]): Make[] => [view(`doc-${name}`, 'feuille', { ex: name }), play(`q-${name}`, name, 'paper', title, how, items.length, { side: 'eye', items, split: true } satisfies PaperData)];
/** What to do with the result of a paper. `to`: a sheet of the same chapter. */
export const led = (make: Make, t: string, label: string, to: string): Make => id => { const s = make(id); for (const b of s.blocks) if (b.k === 'ex' && b.ex.kind === 'play') (b.ex.data as PaperData).after = { t, label, to: `${id}-${to}` }; return s; };
export const point: Make = id => ({ id: `${id}-point`, chapter: id, full: true, blocks: [{ k: 'done', chapter: id }] });

/* ── The pieces of a page ─────────────────────────────────────────────────── */

export const p = (text: string): Block => ({ k: 'p', text });
export const sub = (text: string, note?: string): Block => ({ k: 'sub', text, ...(note ? { note } : {}) });
export const keep = (...items: string[]): Block => ({ k: 'keep', items });
export const grid = (cols: string[], widths: string, rows: Extract<Block, { k: 'grid' }>['rows'], more: object = {}): Block => ({ k: 'grid', cols, widths, rows, ...more });
export const art = (name: string): Block => ({ k: 'view', id: 'art', arg: name });
export const said = (...rows: Said[]): Block => ({ k: 'view', id: 'said', data: { rows } });

/* ── The questions ────────────────────────────────────────────────────────── */

/** The right answer, and why. */
export const yes = (t: string, why: string): Choice => ({ t, why });
/** A wrong one, and its trap. */
export const no = (trap: Trap, t: string, why: string): Choice => ({ t, why, trap });
const one = (opts: Choice[], what: string) => {
  const ok = opts.findIndex(o => !o.trap);
  if (opts.length !== 4 || ok < 0 || opts.filter(o => !o.trap).length !== 1) throw new Error(`Four answers, one of them right: ${what}`);
  return ok as 0 | 1 | 2 | 3;
};
const heard = (v: Voice, opts: [Choice, string][]) => opts.map(([c, en]) => ({ ...c, fr: c.t, en, v }));
/** Its number, its level, what it is, and where it is said. */
type Num = [n: number, level: Asked['level'], kind: string, place?: Place];
export const image = ([n, level, kind]: Num, pic: string, words: Pair[], ...opts: [Choice, string][]): AskPicture => ({ ask: 'image', n, level, kind, art: pic, words, ok: one(opts.map(o => o[0]), pic), opts: heard('m2', opts) });
export const reply = ([n, level, kind, place = 'rue']: Num, line: Said, v: Voice, words: Pair[], ...opts: [Choice, string][]): AskReply => ({ ask: 'replique', n, level, kind, place, line, words, ok: one(opts.map(o => o[0]), line.fr), opts: heard(v, opts) });
interface About { q: [string, string]; gist: string; proof: string; words: Pair[] }
const inside = (text: string, proof: string) => { if (!text.includes(proof)) throw new Error(`The proof is not in the document: ${proof}`); return proof; };
export const sound = ([n, level, kind, place = 'maison']: Num, turns: Turn[], { q, gist, proof, words }: About, ...opts: Choice[]): AskSound => ({ ask: 'son', n, level, kind, place, turns, q: exam(...q), gist, proof: inside(turns.map(t => t.fr).join('\n'), proof), words, ok: one(opts, q[0]), opts });
export const text = ([n, level, kind]: Num, doc: Doc, { q, gist, proof, words }: About, ...opts: Choice[]): AskText => ({ ask: 'texte', n, level, kind, doc, q: mute(...q), gist, proof: inside([...doc.text, 'foot' in doc ? doc.foot ?? '' : ''].join('\n'), proof), words, ok: one(opts, q[0]), opts });
export const by = (v: Voice, fr: string, who?: string): Turn => ({ v, fr, ...(who ? { who } : {}) });

/* ── The voices ───────────────────────────────────────────────────────────── */

export const bare = (s: string) => s.replace(/\*\*|\*|~/g, '');
export interface Line { text: string; voice: Voice; /** What the voice must read, when it is not what is written: « 17 h 35 » → « dix-sept heures trente-cinq ». */ read?: string; /** Several people in one line, or a pause: the recordings are put together. */ parts?: [string, Voice][] }
/** Everything that has a voice, wherever it is; the people of a document are one line. */
export function voiced(content: unknown): Line[] {
  const found = new Map<string, Line>(), put = (l: Line) => found.set(`${l.voice}|${l.text}`, l);
  const walk = (x: unknown): void => {
    if (!x || typeof x !== 'object') return;
    const s = x as Partial<Said> & { turns?: Turn[] };
    if (s.turns) { const t = s.turns; put({ text: t.map(k => k.fr).join(' '), voice: t[0].v, ...(t.length > 1 ? { parts: t.map(k => [k.fr, k.v]) } : {}) }); }
    if (typeof s.fr === 'string' && 'en' in s && s.v) put({ text: bare(s.fr), voice: s.v, ...(s.read ? { read: s.read } : {}) });
    Object.values(x).forEach(walk);
  };
  walk(content);
  return [...found.values()];
}
const VOICED = new Set(manifest.keys), SEALED = new Set(manifest.sealed ?? []);
function voices(content: unknown): ChapterData {
  const keys = voiced(content).map(l => audioKey(l.text, l.voice)).filter(k => VOICED.has(k));
  return { keys, sealed: keys.filter(k => SEALED.has(k)) };
}
export function chapter(id: string, ...all: (Make | Make[])[]): BookPages['chapters'][number] {
  const list = all.flat();
  // An hour is never cut at the end of a line: 10 h 40.
  const sheets = JSON.parse(JSON.stringify(list.map(make => make(id))).replace(/(\d) h (?=\d)/g, '$1\u00a0h\u00a0').replace(/(\d) h\b/g, '$1\u00a0h')) as Sheet[];
  return { id, sheets, data: voices(sheets) };
}
