// The tools the chapters are written with. Server only, like everything in this folder.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Sheet } from '../../inside/types';
import { sentences } from '../../inside/voice';
import type { Mood, Who } from '../art/people';
import { CHAPTERS } from '../chapters';
import type { ChapterData, Chip, DuelData, DuelSide, Finish, GameName, Games, Line, PairsData, RepaintData, Said, SceneData, Shade, ThreeData, TopData, WriteData } from '../types';

/** Whose voice: Madame Garance has the usual one; everybody keeps their own, in the games too. */
export const VOICE: Record<Who, Voice> = { garance: 'f', mei: 'f', jeanne: 'f', basile: 'm', leo: 'm', tom: 'm', ines: 'f2', rosa: 'f2', haddad: 'f2', awa: 'f2', lou: 'f2', diallo: 'm2', rachid: 'm2', paul: 'm2' };
type More = Partial<Pick<Said, 'say' | 'read'>> & Partial<Pick<Shade, 'w' | 'e' | 'k' | 'r' | 'n'>>;
/** A word that is met in a sentence, outside the scales: it has its place in the colour chart too. */
export const w = (word: string, e: string, k: number, r: Finish = 'c'): More => ({ w: word, e, k, r, n: 0 });
export const s = (fr: string, en: string, v: Voice = 'f', more: More = {}): Said => ({ fr, en, v, ...more });
export const l = (who: Who, fr: string, en: string, mood?: Mood, more: More = {}): Line => ({ who, fr, en, v: VOICE[who], ...(mood ? { mood } : {}), ...more });
/** A shade: word, English, strength (1 to 7), finish, what makes it different, a sentence that needs it, its English. */
export const sh = (w: string, e: string, k: number, r: Finish, d: string, fr: string, en: string, v: Voice = 'f', more: More = {}): Shade => ({ w, e, k, r, d, fr, en, v, n: 0, ...more });
/** Grey on the left, the exact word on the right: grey phrase, phrase in colour, English, the word for the chart, its English. */
export const pr = (grey: string, fr: string, en: string, w: string, e: string, v: Voice = 'f', k = 5, r: Finish = 'c', more: More = {}): Shade & { grey: string } => ({ grey, fr, en, w, e, v, k, r, n: 0, ...more });
export const side = (art: string, w: string, e: string, k: number, d: string, fr: string, en: string, v: Voice = 'f', r: Finish = 'c', more: More = {}): DuelSide => ({ ...sh(w, e, k, r, d, fr, en, v, more), art });

/** A line of a grey text: what is said is the line once it is repainted. */
export const rp = (fr: string, en: string, v: Voice = 'f'): Said => ({ fr, en, v, say: fr.replace(/\[[^|\]]*\|([^|\]]*)\|[^\]]*\]/g, '$1') });

interface Ctx { id: string; c: number }
type Make = (x: Ctx) => Sheet;
type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
type Written = Free<Exclude<Exercise, { kind: 'play' }>>;
const page = (name: string, blocks: (x: Ctx) => Block[], full?: true, flows?: true): Make => x => ({ id: `${x.id}-${name}`, chapter: x.id, ...(full ? { full } : flows ? {} : { one: true }), blocks: blocks(x) });
const view = (name: string, kind: string, data: (x: Ctx) => object): Make => page(name, x => [{ k: 'view', id: kind, arg: `${x.id}-${name}`, data: { c: x.c, ...data(x) } }], true);

/** The opening picture. */
export const plate = (line: string, en: string): Make => ({ id }) => ({ id, chapter: id, full: true, opens: true, plate: { line, en }, blocks: [] });
/** A family, from pale to deep, on two pages that face each other. On a small screen it goes on, band after band. */
export const scale = (name: string, d: Omit<TopData, 'c' | 'head'>, shades: Shade[], ...after: Block[]): Make => x => ({ ...page(name, ({ c }) => [
  { k: 'view', id: 'top', data: { c, head: `*${d.fr}*: ${shades.length} shades, ${d.even ? 'each with its own use' : 'from pale to deep'}`, ...d } },
  { k: 'view', id: 'bands', arg: name, parts: shades.length, data: { c, shades, ...(d.even ? { even: true } : {}) } }, ...after], undefined, true)(x), ...(shades.length > 4 ? { opens: true } : {}) });
/** The foot of a page: what to remember, or the mistake to avoid. */
export const tip = (text: string, sign?: 'x'): Block => ({ k: 'view', id: 'tip', data: { text, ...(sign ? { sign } : {}) } });
export const pairs = (name: string, fr: string, en: string, rows: PairsData['rows'], ...after: Block[]): Make => page(name, ({ c }) => [
  { k: 'view', id: 'top', data: { c, head: `*${fr}* From the grey phrase to the exact one.`, fr, en, even: true } },
  { k: 'view', id: 'pairs', arg: name, parts: rows.length, data: { c, rows } }, ...after]);
export const scene = (name: string, d: Omit<SceneData, 'c' | 'head'>): Make => view(name, 'scene', () => ({ head: `*${d.fr}* A scene in the shop.`, ...d }));
export const duel = (name: string, d: Omit<DuelData, 'c' | 'head'>): Make => view(name, 'duel', () => ({ head: `*${d.fr}* Two words that are not the same.`, ...d }));
export const three = (name: string, d: Omit<ThreeData, 'c' | 'head'>): Make => view(name, 'three', () => ({ head: `*${d.fr}* The same thing to a friend, to a colleague, in a letter.`, ...d }));
export const repaint = (name: string, d: Omit<RepaintData, 'c' | 'head'>): Make => view(name, 'repaint', () => ({ head: `*${d.fr}* A grey text, repainted.`, ...d }));
/** The last pages of the book: the index, the reader’s own card, the page to write on. */
export const find: Make = view('cherche', 'find', () => ({ head: '*Le nuancier* All the shades of the book.' }));
export const mine: Make = view('ma-carte', 'mine', () => ({ head: '*Ma carte* The shades that you have kept.' }));
export const write = (d: Omit<WriteData, 'c' | 'head'>): Make => view('ecrire', 'write', () => ({ head: `*${d.fr}* ${d.en}`, ...d }));
/** A page of text. */
export const text = (name: string, ...blocks: Block[]): Make => page(name, () => blocks);
export const ex = (name: string, e: Written, ...before: Block[]): Make => page(`x-${name}`, x => [...before, { k: 'ex', ex: { ...e, id: `${x.id}-${name}` } as Exercise }]);
export const said = (...rows: Said[]): Block => ({ k: 'view', id: 'said', data: { rows } });
/** A small picture at the head of a page. */
export const pic = (art: string): Block => ({ k: 'view', id: 'pic', arg: art });
export const game = <K extends GameName>(name: K, title: string, how: string, total: number, data: Games[K]): Make => page(`jeu-${name}`, x => [{ k: 'ex', ex: { kind: 'play', id: `${x.id}-${name}`, title, how, game: name, total, data: { c: x.c, ...data } } }], true);
export const end: Make = ({ id }) => ({ id: `${id}-fin`, chapter: id, full: true, blocks: [{ k: 'done', chapter: id }] });

export const bare = (t: string) => t.replace(/\*\*/g, '').replace(/^— /, '');
const VOICED = new Set(manifest.keys), SEALED = new Set(manifest.sealed ?? []);
/** Everything that has a voice in these pages: the text and the voice, as the buttons give them. */
export function spoken(content: unknown): Said[] {
  const out: Said[] = [];
  const walk = (x: unknown): void => {
    if (!x || typeof x !== 'object') return;
    const o = x as Partial<Said>;
    if (typeof o.fr === 'string' && typeof o.v === 'string') out.push(o as Said);
    Object.values(x).forEach(walk);
  };
  walk(content);
  return out;
}
export const textOf = (x: Said) => bare(x.say ?? x.fr);
function voices(content: unknown): Omit<ChapterData, 'chips'> {
  const found = new Set<string>();
  for (const x of spoken(content)) for (const one of [textOf(x), ...sentences(textOf(x))]) { const key = audioKey(one, x.v); if (VOICED.has(key)) found.add(key); }
  return { keys: [...found], sealed: [...found].filter(k => SEALED.has(k)) };
}
/** The shades of these sheets get their numbers, in the order of the pages: 101, 102… */
function numbered(sheets: Sheet[], c: number): Chip[] {
  const chips: Chip[] = [], had = new Map<string, number>();
  for (const sheet of sheets) {
    const walk = (x: unknown): void => {
      if (!x || typeof x !== 'object') return;
      const o = x as Partial<Shade>;
      // A word that comes back in the chapter keeps its number.
      if (typeof o.w === 'string' && o.n === 0) { o.n = had.get(o.w) ?? c * 100 + chips.length + 1; if (!had.has(o.w)) { had.set(o.w, o.n); chips.push([o.n, o.w, o.e!, o.k!, o.r!, sheet.id]); } }
      Object.values(x).forEach(walk);
    };
    sheet.blocks.forEach(b => { if (b.k === 'view') walk(b.data); });
  }
  return chips;
}
export function chapter(id: string, ...list: Make[]): BookPages['chapters'][number] {
  const c = CHAPTERS.findIndex(x => x.id === id) + 1;
  const sheets = JSON.parse(JSON.stringify(list.map(f => f({ id, c })))) as Sheet[];
  const chips = numbered(sheets, c);
  return { id, sheets, data: { ...voices(sheets), chips } satisfies ChapterData };
}
