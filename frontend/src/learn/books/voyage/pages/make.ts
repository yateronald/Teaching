// The tools the chapters are written with. Server only, like everything in this folder.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Pair, Sheet } from '../../inside/types';
import { sentences } from '../../inside/voice';
import type { Who } from '../art/people';
import type { ChapterData, FactsData, Line, PaperData, PictureData, Said, SceneData, StageData, TalkData, Word, WordsData } from '../types';

/** French, English, the voice when it is not the usual one, and the recording when it is not the same text. */
export const s = (fr: string, en: string, v?: Voice, say?: string): Said => ({ fr, en, ...(v ? { v } : {}), ...(say ? { say } : {}) });
export const w = (fr: string, en: string, pic: string, say?: string): Word => ({ fr, en, pic, ...(say ? { say } : {}) });
/** Who speaks: Maya has the usual voice, her grandfather one that nobody else has. */
const VOICE: Record<Who, Voice> = {
  maya: 'f', joseph: 'm',
  agent: 'f2', dame: 'f2', hotel: 'f2', guide: 'f2', medecin: 'f2', awa: 'f2', mame: 'f2', hina: 'f2', touriste: 'f2', enfant: 'f2',
  douane: 'm2', controleur: 'm2', cycliste: 'm2', serveur: 'm2', marchand: 'm2', policier: 'm2', pharmacien: 'm2', moussa: 'm2', voyageur: 'm2',
};
export const l = (who: Who, fr: string, en: string, v: Voice = VOICE[who], say?: string): Line => ({ who, fr, en, v, ...(say ? { say } : {}) });

type Make = (id: string) => Sheet;
type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
type Written = Free<Exclude<Exercise, { kind: 'play' }>>;
const page = (name: string, blocks: (id: string) => Block[], full?: true): Make => id => ({ id: `${id}-${name}`, chapter: id, ...(full ? { full } : { one: true }), blocks: blocks(id) });
const view = (name: string, kind: string, data: (id: string) => object): Make => page(name, id => [{ k: 'view', id: kind, arg: kind === 'stage' ? id : `${id}-${name}`, data: data(id) }], true);

/** The poster: what is said on it, and the story. */
export const poster = (line: string, en: string): Make => id => ({ id, chapter: id, full: true, opens: true, plate: { line, en }, blocks: [] });
export const stage = (d: Omit<StageData, 'head'>): Make => view('etape', 'stage', () => ({ head: `What this chapter teaches: ${d.can[0].replace(/\.$/, '')}…`, ...d }));
export const words = (name: string, d: Omit<WordsData, 'head'>): Make => view(name, 'words', () => ({ head: `${d.words.length} words, drawn: *${d.words.slice(0, 3).map(x => x.fr).join(', ')}*…`, ...d }));
/** The traveller is a woman, and a man answers. */
export const talk = (name: string, d: Omit<TalkData, 'head'>): Make => view(name, 'talk', () => ({ head: `*${d.fr}* What you say, and what you hear back.`, ...d, rows: d.rows.map(r => (r.they ? { ...r, they: { ...r.they, v: 'm' } } : r)) }));
export const scene = (name: string, d: Omit<SceneData, 'head'>): Make => view(name, 'scene', () => ({ head: `*${d.fr}* A scene to read, then to play yourself.`, ...d }));
/** x, y, French, English: a number on the picture. */
export const at = (x: number, y: number, fr: string, en: string, say?: string): PictureData['spots'][number] => ({ x, y, fr, en, ...(say ? { say } : {}) });
export const picture = (name: string, d: Omit<PictureData, 'head'>): Make => view(name, 'picture', () => ({ head: `*${d.fr}* A picture, and the words of what is in it.`, ...d }));
/** The drawing, French, English, and what there is to know. */
export const fact = (pic: string, fr: string, en: string, d: string, say?: string): FactsData['items'][number] => ({ pic, t: { fr, en, ...(say ? { say } : {}) }, d });
export const facts = (name: string, d: Omit<FactsData, 'head'>): Make => view(name, 'facts', () => ({ head: `*${d.fr}* Things worth knowing before you go.`, ...d }));
export const paper = (name: string, d: Omit<PaperData, 'head'>): Make => view(name, 'paper', () => ({ head: `*${d.fr}* A paper of the journey, to read line by line.`, ...d }));
/** A page of text. */
export const text = (name: string, ...blocks: Block[]): Make => page(name, () => blocks);
export const ex = (name: string, e: Written): Make => page(`x-${name}`, id => [{ k: 'ex', ex: { ...e, id: `${id}-${name}` } as Exercise }]);
/** In a game too, everybody has their own voice (in « oreille », the one of the recording). */
const voiced = (name: string, data: object) => {
  const { rounds } = data as { rounds?: { who?: Who; v?: Voice }[] };
  if (!rounds || name === 'oreille') return data;
  return { ...data, rounds: rounds.map(r => { const who = name === 'souk' ? 'marchand' : r.who; return who && !r.v ? { ...r, v: VOICE[who] } : r; }) };
};
export const game = (name: string, title: string, how: string, total: number, data: object): Make => page(`jeu-${name}`, id => [{ k: 'ex', ex: { kind: 'play', id: `${id}-${name}`, title, how, game: name, total, data: voiced(name, data) } }], true);
export const visa: Make = id => ({ id: `${id}-visa`, chapter: id, full: true, blocks: [{ k: 'done', chapter: id }] });

/** Examples: French, English, and the voice when there is one. */
export const said = (...rows: Said[]): Block => ({ k: 'view', id: 'said', data: { rows } });
export const pairs = (...rows: Pair[]): Pair[] => rows;

const VOICED = new Set(manifest.keys), SEALED = new Set(manifest.sealed ?? []), VOICES: Voice[] = ['f', 'm', 'f2', 'm2'];
/** The recordings of a chapter: the public list of the site leaves out some of them. */
function voices(content: unknown): ChapterData {
  const found = new Set<string>();
  const walk = (x: unknown): void => {
    if (typeof x === 'string') {
      const t = x.replace(/\*\*/g, '');
      for (const one of [t, ...sentences(t)]) for (const v of VOICES) { const key = audioKey(one, v); if (VOICED.has(key)) found.add(key); }
    } else if (x && typeof x === 'object') Object.values(x).forEach(walk);
  };
  walk(content);
  return { keys: [...found], sealed: [...found].filter(k => SEALED.has(k)) };
}
export function chapter(id: string, ...list: Make[]): BookPages['chapters'][number] {
  // An hour is never cut at the end of a line: 10 h 40.
  const sheets = JSON.parse(JSON.stringify(list.map(f => f(id))).replace(/(\d) h (?=\d)/g, '$1\u00a0h\u00a0').replace(/(\d) h\b/g, '$1\u00a0h')) as Sheet[];
  return { id, sheets, data: voices(sheets) };
}
