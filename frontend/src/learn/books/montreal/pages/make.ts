// Every month has the same twelve pages: the poster, a little scene, the words, two pages of
// grammar with an exercise beside each, a page to listen to, something to read and an
// exercise on it, a mission in the town, and Rose’s letter.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Pair, Sheet } from '../../inside/types';
import { CLIPS, sentences } from '../../inside/voice';
import type { Who } from '../art/people';
import type { ChapterData, EarRound, GameName, Games, Line, Said, SceneData, Word, WordsData } from '../types';
import { CUTS } from './cuts';

/** French, English, the voice when it is not the one of `f`, and the recordings when they are not the same text. */
export const s = (fr: string, en: string, v?: Voice, say?: string): Said => ({ fr, en, ...(v ? { v } : {}), ...(say ? { say } : {}) });
export const w = (fr: string, en: string, pic: string, say?: string): Word => ({ fr, en, pic, ...(say ? { say } : {}) });
export const l = (who: Who, fr: string, en: string, say?: string): Line => ({ who, fr, en, ...(say ? { say } : {}) });
export const phrases = (...rows: Said[]): Block => ({ k: 'view', id: 'phrases', data: { rows } });
export const tiles = (cols: number, list: [string, string, string?][]): Block => ({ k: 'view', id: 'tiles', data: { cols, tiles: list.map(([big, fr, en]) => ({ big, fr, en: en ?? '' })) } });
/** What is heard, the answers, and which of them is right (the first one, always: the page mixes them). */
export const hear = (said: Said, ...options: string[]): EarRound => ({ ...said, options, ok: 0 });

type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
export type Ex = Free<Exclude<Exercise, { kind: 'play' }>>;
export interface Mission<K extends GameName = GameName> { game: K; title: string; how: string; d: Games[K] }
export const mission = <K extends GameName>(game: K, title: string, how: string, d: Games[K]): Mission => ({ game, title, how, d }) as Mission;

export interface Plan {
  /** On the poster: what is said, and the story in a line. */
  line: string; story: string;
  scene: Omit<SceneData, 'head'>;
  words: Omit<WordsData, 'head'>;
  first: Block[]; ex1: Ex;
  second: Block[]; ex2: Ex;
  ear: EarRound[];
  read: Block[]; ex3: Ex;
  mission: Mission;
  /** The line of Rose’s letter one can read at the end of the month. */
  letter: Pair;
}

const VOICED = new Set(manifest.keys), SEALED = new Set(manifest.sealed ?? []), VOICES: Voice[] = ['f', 'm', 'f2', 'm2'];
/** The voices a chapter needs. The public list of the site leaves out some recordings, and says nothing of the pieces. */
function voices(content: unknown): Omit<ChapterData, 'letter'> {
  const found = new Set<string>(), cuts: ChapterData['cuts'] = {};
  const add = (text: string) => {
    for (const v of VOICES) {
      const cut = CUTS[`${v}|${text}`], of = cut ?? (v === 'f' ? CLIPS[text] : undefined), key = audioKey(of?.[0] ?? text, v);
      if (!VOICED.has(key)) continue;
      found.add(key);
      if (cut) cuts[`${v}|${text}`] = cut;
    }
  };
  const walk = (x: unknown): void => {
    if (typeof x === 'string') { const text = x.replace(/\*\*/g, ''); [text, ...sentences(text)].forEach(add); } else if (x && typeof x === 'object') Object.values(x).forEach(walk);
  };
  walk(content);
  return { keys: [...found], sealed: [...found].filter(k => SEALED.has(k)), cuts };
}

export function month(id: string, p: Plan): BookPages['chapters'][number] {
  const sheet = (name: string, blocks: Block[], full?: true): Sheet => ({ id: `${id}-${name}`, chapter: id, ...(full ? { full } : { one: true }), blocks });
  const ex = (n: number, e: Ex): Block => ({ k: 'ex', ex: { ...e, id: `${id}-${n}` } as Exercise });
  const play = (n: number, m: Mission): Block => ({ k: 'ex', ex: { kind: 'play', id: `${id}-${n}`, title: m.title, how: m.how, game: m.game, total: m.d.rounds.length, data: m.d } });
  const some = p.words.words.slice(0, 3).map(x => x.fr).join(', ');
  const sheets: Sheet[] = [
    { id, chapter: id, full: true, opens: true, plate: { line: p.line, en: p.story }, blocks: [] },
    sheet('scene', [{ k: 'view', id: 'scene', arg: id, data: { head: `*${p.scene.fr}* A scene to listen to, then to play yourself.`, ...p.scene } }], true),
    sheet('mots', [{ k: 'view', id: 'words', arg: id, data: { head: `${p.words.words.length} words to see and hear: *${some}*…`, ...p.words } }], true),
    sheet('regle-1', p.first), sheet('exercice-1', [ex(1, p.ex1)]),
    sheet('regle-2', p.second), sheet('exercice-2', [ex(2, p.ex2)]),
    sheet('ecoute', [play(3, mission('ear', 'Tendez l’oreille', 'Listen, then choose. The text comes after.', { rounds: p.ear }))], true),
    sheet('lecture', p.read), sheet('exercice-3', [ex(4, p.ex3)]),
    sheet('mission', [play(5, p.mission)], true),
    sheet('lettre', [{ k: 'done', chapter: id }], true),
  ];
  const [fr, en] = p.letter;
  return { id, sheets, data: { ...voices(sheets), letter: { fr, en } } satisfies ChapterData };
}
