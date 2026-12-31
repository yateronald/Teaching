// The tools the chapters are written with. Server only, like everything in this folder.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Sheet } from '../../inside/types';
import type { CardLine, ChapterData, FamilyData, Member, Said, SceneData, TestData, Tone, Who } from '../types';

/** French, English, and whose voice: nobody in particular when it is left out (turn() gives the four of them, one after the other). */
export const s = (fr: string, en: string, v?: Voice): Said => ({ fr, en, v: v ?? next() });
const FOUR: Voice[] = ['f', 'm', 'f2', 'm2'];
let at = 0;
const next = () => FOUR[at++ % 4];
/** The spelling, what stands before it, its picture, what it is, its English, an example. */
export const m = (w: string, art: string, pic: string, g: string, en: string, ex: Said, more?: Said): Member => ({ w, ...(art ? { art } : {}), ...(pic ? { pic } : {}), g, en, ex, ...(more ? { more } : {}) });
const VOICE: Record<Who, Voice> = { odette: 'f2', bruno: 'm2', nadia: 'f', sami: 'm' };
export const l = (who: Who, fr: string, en: string): Said & { who: Who } => ({ who, fr, en, v: VOICE[who] });

type Make = (id: string) => Sheet;
type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
export type Written = Free<Exclude<Exercise, { kind: 'play' }>>;
const page = (name: string, blocks: (id: string) => Block[], full?: true): Make => id => ({ id: `${id}-${name}`, chapter: id, ...(full ? { full } : { one: true }), blocks: blocks(id) });
export const view = (name: string, kind: string, data: object): Make => page(name, id => [{ k: 'view', id: kind, arg: `${id}-${name}`, data }], true);

export const plate = (line: string, en: string): Make => id => ({ id, chapter: id, full: true, opens: true, plate: { line, en }, blocks: [] });
/** `id`: the name of its page. */
export const fam = (d: Omit<FamilyData, 'head'>): Make => view(`f-${d.id}`, 'family', { head: `La famille ${d.name}: *${d.members.map(x => x.w).join(', ')}*`, ...d });
/** Two small families on the same page. */
export const duo = (...list: Omit<FamilyData, 'head' | 'look'>[]): Make => view(`f-${list.map(d => d.id).join('-')}`, 'duo', { head: `*${list.map(d => d.members.map(x => x.w).join(', ')).join('; ')}*`, list: list.map(d => ({ ...d, look: 'rows' })) });
/** Words with two articles, two on a page: `le` first, then `la`. */
export const flip = (...list: Omit<FamilyData, 'head' | 'look'>[]): Make => view(`f-${list.map(d => d.id).join('-')}`, 'flip', { head: `*${list.map(d => `le ${d.name.toLowerCase()}, la ${d.name.toLowerCase()}`).join('; ')}*`, list: list.map(d => ({ ...d, look: 'rows' })) });
/** Words with two sounds, two on a page; each member has its own `ipa`. */
export const voices = (...list: Omit<FamilyData, 'head' | 'look' | 'ipa'>[]): Make => view(`f-${list.map(d => d.id).join('-')}`, 'voices', { head: `*${list.map(d => d.name.toLowerCase()).join('; ')}*: two sounds each`, list: list.map(d => ({ ...d, ipa: d.members.map(x => x.ipa).join(' · '), look: 'rows' })) });
/** The same page for words that are nearly alike: two sounds, and two spellings. */
export const near = (...list: Omit<FamilyData, 'head' | 'look' | 'ipa'>[]): Make => view(`f-${list.map(d => d.id).join('-')}`, 'voices', { head: `*${list.map(d => d.name.toLowerCase()).join('; ')}*: nearly alike`, kicker: '', list: list.map(d => ({ ...d, ipa: d.members.map(x => x.ipa).join(' · '), look: 'rows' })) });
export const test = (name: string, d: Omit<TestData, 'head'>): Make => view(name, 'test', { head: d.fr, ...d });
/** The rows of a test: before the gap, which of the two, after it, English, why, and a voice (a test is read, not heard: it is not used). `good`: the one that the word of the test can replace. A last string: the whole sentence once it is changed. */
export const rows = (pick: [string, string], tried: string, good: 0 | 1, ...list: [string, 0 | 1, string, string, string, Voice?, string?][]): TestData['rows'] => list.map(([before, ok, after, en, why, , alt]) => ({ ...(alt ? { alt } : {}), pick, ok, before, after, tried: /(^|[.!?] )$/.test(before) ? tried[0].toUpperCase() + tried.slice(1) : tried, works: ok === good, why, said: { fr: `${before}${/(^|[.!?] )$/.test(before) ? pick[ok][0].toUpperCase() + pick[ok].slice(1) : pick[ok]}${after}`, en } }));
export const scene = (name: string, d: Omit<SceneData, 'head'>): Make => view(name, 'scene', { head: `*${d.fr}* A Sunday with the Vernets.`, ...d });
export const text = (name: string, ...blocks: Block[]): Make => page(name, () => blocks);
/** `pics`: the pictures of a few cards, above it. */
export const ex = (name: string, e: Written, pics?: string[], tone: Tone = 'g'): Make => page(`x-${name}`, id => [...(pics ? [{ k: 'view', id: 'row', data: { pics, tone } } as Block] : []), { k: 'ex', ex: { ...e, id: `${id}-${name}` } as Exercise }]);
export const game = (name: string, kind: string, title: string, how: string, total: number, data: object): Make => page(`jeu-${name}`, id => [{ k: 'ex', ex: { kind: 'play', id: `${id}-${name}`, title, how, game: kind, total, data } }], true);
export const done: Make = id => ({ id: `${id}-fin`, chapter: id, full: true, blocks: [{ k: 'done', chapter: id }] });

const VOICED = new Set(manifest.keys), SEALED = new Set(manifest.sealed ?? []);
/** Everything that a button can say: each object that has French and a voice. */
export function saids(x: unknown, out: Said[] = []): Said[] {
  if (Array.isArray(x)) x.forEach(y => saids(y, out));
  else if (x && typeof x === 'object') { const o = x as Partial<Said>; if (typeof o.fr === 'string' && typeof o.v === 'string') out.push(o as Said); Object.values(x).forEach(y => saids(y, out)); }
  return out;
}
export const bare = (fr: string) => fr.replace(/\*\*/g, '').replace(/^— /, '');
export interface Seek { spot: string; fr: string; en: string; v?: Voice }
export function chapter(id: string, v: Voice, seek: Seek[], ...list: Make[]): BookPages['chapters'][number] {
  const sheets = list.map(f => f(id));
  const fams = sheets.flatMap(x => x.blocks.flatMap(b => (b.k === 'view' && b.id === 'family' ? [b.data as FamilyData] : b.k === 'view' && (b.id === 'duo' || b.id === 'flip' || b.id === 'voices') ? (b.data as { list: FamilyData[] }).list : [])));
  const cards: CardLine[] = fams.flatMap(d => d.members.map(x => ({ w: x.w, ...(x.art ? { art: x.art } : {}), ...(x.pic ? { pic: x.pic } : {}), en: x.en.replace(/\*/g, ''), sign: d.sign, tone: d.tone, fam: d.id, name: d.name, ipa: d.ipa })));
  const found = seek.map(x => ({ ...x, v: x.v ?? v }));
  const said = [{ fr: sheets[0].plate!.line, en: '', v }, ...found, ...saids(sheets)];
  const keys = [...new Set(said.map(x => audioKey(bare(x.fr), x.v)))].filter(k => VOICED.has(k));
  return { id, sheets, data: { keys, sealed: keys.filter(k => SEALED.has(k)), v, seek: found, cards } satisfies ChapterData };
}
