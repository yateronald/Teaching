// The tools the chapters are written with. Server only, like everything in this folder.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Sheet } from '../../inside/types';
import type { ActsData, ChapterData, PickData, Placed, Said, SceneData, TalkData, Word } from '../types';

/** French, English, whose voice. */
export const s = (fr: string, en: string, v: Voice = 'f'): Said => ({ fr, en, v });
export const zelie = (fr: string, en: string): Said & { who: string } => ({ ...s(fr, en, 'f2'), who: 'Zélie' });
export const lucien = (fr: string, en: string): Said & { who: string } => ({ ...s(fr, en, 'm2'), who: 'Lucien' });
export const by = (who: string, v: Voice, fr: string, en: string): Said & { who: string } => ({ ...s(fr, en, v), who });

type Phrase = [string, string];
const noun = (k: 'm' | 'f') => (id: string, fr: string, en: string, ph?: Phrase | Said, tip?: string): Word => ({ id, k, fr, en, v: k, ...(ph ? { ph } : {}), ...(tip ? { tip } : {}) });
/** A masculine noun, said by the man; a feminine one, said by the woman. */
export const le = noun('m'), la = noun('f');
/** A verb: its phrase is said, or only printed; then one hears the verb itself. */
export const verb = (id: string, fr: string, en: string, ph: Said | Phrase, tip?: string): Word => ({ id, k: 'v', fr, en, v: !Array.isArray(ph) && ph.v?.[0] === 'm' ? 'm' : 'f', ph, ...(tip ? { tip } : {}) });
/** What a thing is like, and a phrase that is printed. */
export const adj = (id: string, fr: string, en: string, ph: Phrase | Said, tip?: string): Word => ({ id, k: 'a', fr, en, v: 'f', ph, ...(tip ? { tip } : {}) });
/** A small word, a greeting. */
export const small = (id: string, fr: string, en: string, v: Voice, ph?: Phrase | Said, tip?: string): Word => ({ id, k: 'x', fr, en, v, ...(ph ? { ph } : {}), ...(tip ? { tip } : {}) });

type Make = (id: string) => Sheet | Sheet[];
type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
type Written = Free<Exclude<Exercise, { kind: 'play' }>>;
const page = (name: string, blocks: (id: string) => Block[], full?: true): Make => id => ({ id: `${id}-${name}`, chapter: id, ...(full ? { full } : { one: true }), blocks: blocks(id) });
/** `head`: what the page is about, for the search and for a closed chapter. */
export const view = (name: string, kind: string, data: object, full: true | undefined = true): Make => page(name, id => [{ k: 'view', id: kind, arg: id, data }], full);

export const open = (line: string, en: string): Make => id => ({ id, chapter: id, full: true, opens: true, plate: { line, en }, blocks: [] });
export const scene = (name: string, d: SceneData): Make => view(name, 'scene', d);
export const talk = (name: string, d: TalkData): Make => view(name, 'talk', d);
/** The words of a chapter that are drawn, each with the name of its picture. */
export const placed = (scenes: Record<string, Word[]>) => { const all = Object.entries(scenes).flatMap(([at, list]) => list.map(w => ({ ...w, at }))); return (...ids: string[]): Placed[] => ids.map(id => { const w = all.find(x => x.id === id); if (!w) throw new Error(`no word « ${id} »`); return w; }); };
/** The two plates, straight and oval, on one page. */
export const twoPlates = (name: string, words: Placed[]): Make => page(name, id => [{ k: 'view', id: 'plates', arg: id, data: { words } }]);
/** Small figures, two in a row, on as many pages as they need. */
export const acts = (name: string, title: [string, string], look: ActsData['look'], words: Word[], talks: ActsData['talks'] = undefined, lit: string[] = []): Make => id => {
  const list: (Word | NonNullable<typeof talks>[number])[] = talks ?? words, out: Sheet[] = [];
  // Four cells on a page, and the title is the first one.
  for (let i = 0; i < list.length; i += i ? 4 : 3) { const part = list.slice(i, i ? i + 4 : 3); out.push({ id: `${id}-${name}${i ? `-${out.length + 1}` : ''}`, chapter: id, full: true, blocks: [{ k: 'view', id: 'acts', arg: id, data: { ...(i ? {} : { title }), look, words: talks ? [] : part as Word[], ...(talks ? { talks: part as typeof talks } : {}), lit } satisfies ActsData }] }); }
  return out;
};
export const text = (name: string, ...blocks: Block[]): Make => page(name, () => blocks);
/** `row`: a few things of the pictures, above the exercise. */
export const ex = (name: string, { row, ...e }: Written & { row?: string[] }): Make => page(`x-${name}`, id => [...(row ? [{ k: 'view', id: 'row', data: row } as Block] : []), { k: 'ex', ex: { ...e, id: `${id}-${name}` } as Exercise }]);
export const pick = (pic: string, q: string, ...options: [string, string][]): PickData => ({ pic, q, options: options.map(([t, why]) => (t[0] === '+' ? { text: t.slice(1), why, ok: true } : { text: t, why })) });
export const game = (name: string, title: string, how: string, total: number, kind: string, data: object): Make => page(`jeu-${name}`, id => [{ k: 'ex', ex: { kind: 'play', id: `${id}-${name}`, title, how, game: kind, total, data } }], true);
/** A sentence that leads to a thing, for the games in a picture. */
export const at = (id: string, fr: string, en: string, v: Voice = 'f') => ({ at: id, ...s(fr, en, v) });
/** The same, but printed only. */
export const read = (id: string, fr: string, en: string) => ({ at: id, fr, en });
/** What one asks for by voice, and the things that are meant. */
export const take = (ids: string, fr: string, en: string, v: Voice = 'f') => ({ ids: ids.split(' '), ...s(fr, en, v) });
/** The letters that have fallen from a sign. */
export const sign = (words: Placed[]) => words.map(w => { const [, the, bare] = w.fr.match(/^(le |la |l’|les |un |une )(.+)$/)!; return { ...w, the: the.trim(), bare }; });
export const fin: Make = id => ({ id: `${id}-fin`, chapter: id, full: true, blocks: [{ k: 'done', chapter: id }] });
export const h = (t: string): Block => ({ k: 'head', text: t });
export const p = (t: string): Block => ({ k: 'p', text: t });
export const nb = (t: string): Block => ({ k: 'note', text: t });

/** Every line that has a loudspeaker: what is given to `say`, and who says it. */
export interface Heard { text: string; voice: Voice; parts?: [string, Voice][] }
export function heard(content: unknown): Heard[] {
  const out: Heard[] = [];
  const walk = (x: unknown): void => {
    if (!x || typeof x !== 'object') return;
    const t = x as Said;
    // (A verb, a small word: its phrase is what one hears.)
    const w = x as Word, own = !(w.k && w.ph && !Array.isArray(w.ph));
    if (own && typeof t.fr === 'string' && t.v) out.push({ text: t.fr.replace(/\*\*/g, ''), voice: t.v, ...(t.parts ? { parts: t.parts } : {}) });
    Object.values(x).forEach(walk);
  };
  walk(content);
  return out;
}
/** Every word of the book: what is counted, and what the dictionary is made of. */
export function wordsIn(content: unknown): Word[] {
  const out = new Map<string, Word>();
  const walk = (x: unknown): void => {
    if (!x || typeof x !== 'object') return;
    const w = x as Word;
    if (typeof w.fr === 'string' && w.id && w.k && !out.has(w.fr)) out.set(w.fr, w);
    Object.values(x).forEach(walk);
  };
  walk(content);
  return [...out.values()];
}
const VOICED = new Set(manifest.keys), SEALED = new Set(manifest.sealed ?? []);
function voices(content: unknown): ChapterData {
  const found = [...new Set(heard(content).map(l => audioKey(l.text, l.voice)))].filter(k => VOICED.has(k));
  return { keys: found, sealed: found.filter(k => SEALED.has(k)) };
}
export function chapter(id: string, ...list: Make[]): BookPages['chapters'][number] {
  const sheets = list.flatMap(f => f(id));
  return { id, sheets, data: voices(sheets) };
}
