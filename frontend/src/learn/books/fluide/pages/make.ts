// What the chapters are written with: short names for the blocks, and the voices each one needs.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Option, Sheet } from '../../inside/types';
import { sentences } from '../../inside/voice';
import type { ArtName } from '../art/lines';
import type { ChapterData, GameName, Games, KeyData, MineData, Row, Said, SelfData } from '../types';

/** French, English; the margin, the voice, the recordings when they are not the same text. */
export const r = (fr: string, en: string, tag?: string, v?: Voice, say?: string): Row => ({ fr, en, ...(tag ? { tag } : {}), ...(v ? { v } : {}), ...(say ? { say } : {}) });
export const s = (fr: string, en: string, v?: Voice, say?: string): Said => ({ fr, en, ...(v ? { v } : {}), ...(say ? { say } : {}) });

export const head = (text: string, kicker?: string): Block => ({ k: 'head', text, ...(kicker ? { kicker } : {}) });
export const p = (text: string): Block => ({ k: 'p', text });
export const sub = (text: string): Block => ({ k: 'sub', text });
/** In the margin, beside what follows it. The first words in bold are its title. */
export const note = (title: string, text: string): Block => ({ k: 'note', text: `**${title}** ${text}` });
export const rows = (...list: Row[]): Block => ({ k: 'view', id: 'rows', parts: list.length, data: { rows: list } });
export const art = (name: ArtName, wide?: true): Block => ({ k: 'view', id: 'art', arg: `${name}${wide ? ' wide' : ''}` });
export const poster = (fr: string, en: string): Block => ({ k: 'view', id: 'poster', data: { fr, en } });

type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
type Ex = Free<Exclude<Exercise, { kind: 'play' }>>;
/** In `o`, the right answer; in `x`, a wrong one. */
export const o = (text: string, why: string): Option => ({ text, why, ok: true });
export const x = (text: string, why: string): Option => ({ text, why });

/** The pages of one chapter. The names of its sheets and of its exercises start with its own. */
export function maker(id: string) {
  const name = (n: string) => (n ? `${id}-${n}` : id);
  let count = 0;
  const own = () => `${id}-${++count}`;
  return {
    page: (n: string, ...blocks: Block[]): Sheet => ({ id: name(n), chapter: id, one: true, blocks }),
    /** An exercise, alone on its page. */
    ex: (n: string, e: Ex, ...before: Block[]): Sheet => ({ id: name(n), chapter: id, one: true, blocks: [...before, { k: 'ex', ex: { ...e, id: own() } as Exercise }] }),
    /** A game or a tool: the whole page. */
    play: <K extends GameName>(n: string, game: K, title: string, how: string, d: Games[K], total?: number): Sheet => ({
      id: name(n), chapter: id, full: true,
      blocks: [{ k: 'ex', ex: { kind: 'play', id: own(), title, how, game, total: total ?? ('rounds' in d ? d.rounds.length : 'times' in d ? d.times.length : 1), data: d } }],
    }),
    mine: (n: string, d: MineData): Sheet => ({ id: name(n), chapter: id, full: true, blocks: [{ k: 'view', id: 'mine', arg: `${id}-${n}`, data: d }] }),
    self: (n: string, d: SelfData): Sheet => ({ id: name(n), chapter: id, full: true, blocks: [{ k: 'view', id: 'self', arg: id, data: d }] }),
    view: <D extends { head: string }>(n: string, view: string, d: D, arg = id): Sheet => ({ id: name(n), chapter: id, full: true, blocks: [{ k: 'view', id: view, arg, data: d }] }),
    /** Its first two pages, those that are given, and the last one. */
    chapter: (plate: { line: string; en: string }, key: KeyData, ...sheets: Sheet[]): BookPages['chapters'][number] => {
      const all: Sheet[] = [
        { id, chapter: id, full: true, opens: true, plate, blocks: [] },
        { id: name('cle'), chapter: id, full: true, blocks: [{ k: 'view', id: 'key', arg: id, data: key }] },
        ...sheets,
        { id: name('fin'), chapter: id, full: true, blocks: [{ k: 'done', chapter: id }] },
      ];
      return { id, sheets: all, data: voices(all) };
    },
  };
}

const VOICED = new Set(manifest.keys), SEALED = new Set(manifest.sealed ?? []), VOICES: Voice[] = ['f', 'm', 'f2', 'm2'];
/** The voices a chapter needs: the public list of the site leaves out some recordings. */
function voices(content: unknown): ChapterData {
  const found = new Set<string>();
  const add = (text: string) => { for (const v of VOICES) { const key = audioKey(text, v); if (VOICED.has(key)) found.add(key); } };
  const walk = (y: unknown): void => {
    if (typeof y === 'string') { const text = y.replace(/\*\*/g, '').replace(/ \/ /g, ' '); [text, ...sentences(text)].forEach(add); } else if (y && typeof y === 'object') Object.values(y).forEach(walk);
  };
  walk(content);
  return { keys: [...found], sealed: [...found].filter(k => SEALED.has(k)) };
}
