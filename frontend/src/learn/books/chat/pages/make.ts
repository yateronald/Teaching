// Every chapter has the same eight pages: the picture where the cat is hiding, the words, a
// little scene, a secret about French, three games, and what one has won.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { BookPages, Sheet } from '../../inside/types';
import { CLIPS } from '../../inside/voice';
import type { GameName, Games, SecretData, TalkData, Word, WordsData } from '../types';

/** French, English, picture, and the recording when it is not the same text. */
export const w = (fr: string, en: string, pic: string, say?: string): Word => ({ fr, en, pic, ...(say ? { say } : {}) });

/** The name of each game, and what one does in it. */
const NAMES: Record<GameName, [string, string]> = {
  hear: ['Écoute et trouve', 'Listen, then touch the right picture.'],
  pairs: ['Les paires', 'Turn over two cards: a word and its picture.'],
  spell: ['Les lettres mélangées', 'Put the letters back in their places.'],
  count: ['Combien ?', 'Touch them to count, then choose the number.'],
  train: ['Le petit train', 'Fill the wagons in the right order.'],
  paint: ['À tes pinceaux !', 'Listen to the colour, then take its pot.'],
  spot: ['Cherche et trouve', 'Listen, then touch it in the picture.'],
  stick: ['', ''],
  shadow: ['Les ombres', 'Whose shadow is it? Choose the word.'],
  reply: ['Que dis-tu ?', 'Someone speaks to you. What do you answer?'],
};
const total = (game: GameName, d: Games[GameName]) => {
  const x = d as { rounds?: unknown[]; words?: unknown[]; items?: unknown[]; parts?: unknown[] };
  return (x.rounds ?? x.words ?? x.items ?? x.parts ?? [game]).length;
};
export interface Play { game: GameName; d: Games[GameName]; name?: [string, string] }
export const play = <K extends GameName>(game: K, d: Games[K], name?: [string, string]): Play => ({ game, d, name });

interface Plan {
  /** Where he is, in French; then the story, and the same sentence in English. */
  line: string; story: string; there: string;
  words: Omit<WordsData, 'head'>; talk: Omit<TalkData, 'head'>; secret: SecretData; /** Two pages more: a rhyme, and something to do with it. */ rhyme?: { talk: Omit<TalkData, 'head'>; secret: SecretData }; games: [Play, Play, Play]; prize: Word;
}

const VOICED = new Set(manifest.keys), SEALED = new Set(manifest.sealed ?? []);
/** Every recording a chapter needs: the public list of the site leaves out some of them. */
function voices(content: unknown): { keys: string[]; sealed: string[] } {
  const found = new Set<string>();
  const walk = (x: unknown): void => {
    if (typeof x === 'string') for (const text of CLIPS[x] ? [x, CLIPS[x][0]] : [x]) for (const v of ['f', 'm'] as const) { const k = audioKey(text, v); if (VOICED.has(k)) found.add(k); }
    else if (x && typeof x === 'object') Object.values(x).forEach(walk);
  };
  walk(content);
  walk(['Où est le chat ?', 'le chat', 'À bientôt !']);
  return { keys: [...found], sealed: [...found].filter(k => SEALED.has(k)) };
}

export function chapter(id: string, p: Plan): BookPages['chapters'][number] {
  const page = (name: string, ...blocks: Sheet['blocks']): Sheet => ({ id: `${id}-${name}`, chapter: id, full: true, blocks });
  const list = p.words.words.slice(0, 3).map(x => x.fr).join(', ');
  const sheets: Sheet[] = [
    { id, chapter: id, opens: true, plate: { line: p.line, en: `${p.story} | ${p.there}` }, blocks: [] },
    page('mots', { k: 'view', id: 'words', arg: id, data: { head: `${p.words.words.length} words to hear and say: *${list}*…`, ...p.words } }),
    page('parle', { k: 'view', id: 'talk', arg: id, data: { head: `*${p.talk.fr}* A little scene to listen to and to play.`, ...p.talk } }),
    page('secret', { k: 'view', id: 'secret', arg: id, data: { ...p.secret, head: `Filou’s secret: *${p.secret.title}*` } }),
    ...(p.rhyme ? [
      page('comptine', { k: 'view', id: 'talk', arg: `${id}-comptine`, data: { head: `*${p.rhyme.talk.fr}* A rhyme that French children say.`, ...p.rhyme.talk } }),
      page('panier', { k: 'view', id: 'secret', arg: `${id}-panier`, data: { ...p.rhyme.secret, head: `Filou’s secret: *${p.rhyme.secret.title}*` } }),
    ] : []),
    ...p.games.map(({ game, d, name }, i) => {
      const [title, how] = name ?? NAMES[game];
      return page(`jeu-${i + 1}`, { k: 'ex', ex: { kind: 'play', id: `${id}-${i + 1}`, title, how, game, total: total(game, d), data: d } });
    }),
    page('fin', { k: 'done', chapter: id }, { k: 'view', id: 'prize', data: p.prize }),
  ];
  return { id, sheets, data: voices(sheets) };
}
