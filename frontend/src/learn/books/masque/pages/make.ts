// The tools the chapters are written with. Server only, like everything in this folder.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Pair, Sheet } from '../../inside/types';
import type { Mood } from '../art/heads';
import { bareOf } from '../said';
import type { BackData, ChapterData, ClueData, Kind, LetterData, RoomData, Said, SceneData, Speaker, UnmaskRound, Word } from '../types';

/** French, English, whose voice: a woman unless something else is said. */
export const s = (fr: string, en: string, v: Voice = 'f', say?: string): Said => ({ fr, en, v, ...(say ? { say } : {}) });
/** The same without a voice. */
export const t = (fr: string, en: string): Said => ({ fr, en });
/** The three of the story: Olive (f), Fatou (f2), Barnabé (m2). */
const VOICE: Record<Speaker, Voice> = { olive: 'f', fatou: 'f2', barnabe: 'm2', carpe: 'm' };
export const by = (who: Speaker, fr: string, en: string, mood?: Mood, say?: string) => ({ ...s(fr, en, VOICE[who], say), who, ...(mood ? { mood } : {}) });
/** One word and its mask. `n`: what is worth knowing. */
export const w = (id: string, fr: string, like: string, means: string, ex: Said, en: string, back: string, exBack: Said | undefined, n: string, o: { v?: Voice; kind?: Kind; twin?: Word['twin']; banks?: true } = {}): Word =>
  ({ id, fr, v: o.v ?? 'f', like, kind: o.kind ?? 'full', means, ex, other: { en, fr: back, ...(exBack ? { ex: exBack } : {}) }, n, ...(o.twin ? { twin: o.twin } : {}), ...(o.banks ? { banks: true } : {}) });

type Make = (id: string) => Sheet | Sheet[];
type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
type Written = Free<Exclude<Exercise, { kind: 'play' }>>;
const page = (name: string, blocks: (id: string) => Block[], full?: true): Make => id => ({ id: `${id}-${name}`, chapter: id, ...(full ? { full } : { one: true }), blocks: blocks(id) });
/** A drawn page, by the name of its view. */
export const own = (name: string, kind: string, data: object): Make => page(name, id => [{ k: 'view', id: kind, arg: `${id}-${name}`, data }], true);

/** The two pages of the picture: what happens, and what the chapter teaches. */
export const open = (line: string, en: string, can: string[]): Make => id => [
  { id, chapter: id, full: true, opens: true, plate: { line, en }, blocks: [] },
  own('soir', 'night', { head: `What this chapter teaches: ${can[0]}…`, can })(id) as Sheet,
];
/** Two words, each in its small theatre. */
export const words = (name: string, ...list: Word[]): Make => own(name, 'words', { head: `*${list.map(x => x.fr).join(', ')}*: behind the mask.`, list });
export const letter = (name: string, d: Omit<LetterData, 'head'>): Make => own(name, 'letter', { head: 'The invitation, and what Olive has made of it.', ...d });
export const scene = (name: string, d: Omit<SceneData, 'head'>): Make => own(name, 'scene', { head: `*${d.fr}* A scene, to read and to hear.`, ...d });
/** Things to turn round. Two pages of them make one picture. */
export const room = (name: string, d: Omit<RoomData, 'head'>): Make => own(name, 'room', { head: `*${d.list.map(x => x.fr).join(', ')}*: what is behind them.`, ...d });
/** One great word, with its picture. */
export const poster = (name: string, big: string, word: Word, line?: Said): Make => own(name, 'poster', { head: `*${word.fr}*: a page for one word.`, big, word, ...(line ? { line } : {}) });
/** The small words of a chapter. */
export const list = (name: string, fr: string, en: string, ...words: Word[]): Make => own(name, 'list', { head: `*${words.map(x => x.fr).join(', ')}*: the small masks.`, fr, en, list: words });
/** The other half: from the English to the French, behind a curtain. */
export const back = (name: string, d: Omit<BackData, 'head'>): Make => own(name, 'back', { head: `*${d.fr}* From the English to the French.`, ...d });
/** A page of text. */
/** At the foot of a page: a little scene, by its name in art/bands. */
// (An empty one at the head of the page too: a page that goes on overleaf keeps the colours of its room.)
const band = (room: string, ex = '', scene?: string): Block => ({ k: 'view', id: 'band', arg: ex, data: { room, ...(scene ? { scene } : {}) } });
export const text = (name: string, scene: string | undefined, ...blocks: Block[]): Make => page(name, id => [band(id), ...blocks, band(id, '', scene)]);
export const ex = (name: string, scene: string | undefined, e: Written): Make => page(`x-${name}`, id => [band(id), { k: 'ex', ex: { ...e, id: `${id}-${name}` } as Exercise }, band(id, `${id}-${name}`, scene)]);
export const game = (name: string, kind: string, title: string, how: string, total: number, data: object): Make => page(`jeu-${name}`, id => [{ k: 'ex', ex: { kind: 'play', id: `${id}-${name}`, title, how, game: kind, total, data } }], true);
export const unmask = (title: string, how: string, rounds: UnmaskRound[]): Make => game('masques', 'unmask', title, how, rounds.length, { rounds });
/** What somebody has seen: two questions, and one guest is out. */
export const clue = (title: string, how: string, d: ClueData): Make => game('indice', 'clue', title, how, 2, d);
export const fin: Make = id => ({ id: `${id}-fin`, chapter: id, full: true, blocks: [{ k: 'done', chapter: id }] });

export const h = (t: string): Block => ({ k: 'head', text: t });
export const p = (t: string): Block => ({ k: 'p', text: t });
export const sub = (t: string, note?: string): Block => ({ k: 'sub', text: t, ...(note ? { note } : {}) });
export const said = (...rows: Said[]): Block => ({ k: 'view', id: 'said', data: { rows } });
export const signs: Block = { k: 'view', id: 'signs' };
export const steps = (...items: string[]): Block => ({ k: 'points', mark: 'number', items: items.map(t => ({ t })) });
export const grid = (cols: string[], widths: string, ...rows: (string | Pair)[][]): Block => ({ k: 'grid', cols, widths, rows });
export const nb = (t: string): Block => ({ k: 'note', text: t });

/** Every line that has a loudspeaker: what is given to `say`, and who says it. */
export interface Heard { text: string; voice: Voice }
export function heard(content: unknown): Heard[] {
  const out: Heard[] = [];
  const walk = (x: unknown): void => {
    if (!x || typeof x !== 'object') return;
    const t = x as Said;
    if (typeof t.fr === 'string' && t.v) out.push({ text: bareOf(t), voice: t.v });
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
