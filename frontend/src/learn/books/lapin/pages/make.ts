// Every chapter is made the same way: the opening picture, a guess, ten expressions by twos,
// one thing to know about using them, and exercises in between. The order changes a little.
import manifest from '../../../audio-manifest.json';
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import type { Block, BookPages, Exercise, Pair, Sheet } from '../../inside/types';
import { CLIPS, sentences } from '../../inside/voice';
import type { ChapterData, Expr, GameName, Games, Short } from '../types';

/** An expression: number, French, word for word, meaning, two examples, how it is said. */
export const x = (n: number, fr: string, lit: string, en: string, ex: [Pair, Pair] | [Pair], how: string, rest: Partial<Pick<Expr, 'plus' | 'where' | 'near' | 'more' | 'say'>> = {}): Expr => ({ n, fr, lit, en, ex, how, ...rest });

type Free<T> = T extends { id: string } ? Omit<T, 'id'> : never;
/** `pics`: the drawings at the head of its page, when there is room for them. */
export type Ex = Free<Exclude<Exercise, { kind: 'play' }>> & { pics?: number[] };
export interface Play<K extends GameName = GameName> { game: K; title: string; how: string; d: Games[K] }
export const play = <K extends GameName>(game: K, title: string, how: string, d: Games[K]): Play => ({ game, title, how, d }) as Play;

export interface Plan {
  /** Under the name of the chapter: French, and English. */
  line: string; en: string;
  guess: Play;
  list: Expr[];
  lesson: Block[];
  /** Beside the lesson; two after the eighth expression, two after the tenth. */
  ex: [Ex, Ex, Ex, Ex, Ex];
  game: Play;
}

const VOICED = new Set(manifest.keys), SEALED = new Set(manifest.sealed ?? []), VOICES: Voice[] = ['f', 'm', 'f2', 'm2'];
/** The recordings a chapter needs. */
export function voices(content: unknown): Omit<ChapterData, 'list'> {
  const found = new Set<string>();
  const add = (text: string) => { for (const v of VOICES) { const key = audioKey((v === 'f' ? CLIPS[text]?.[0] : undefined) ?? text, v); if (VOICED.has(key)) found.add(key); } };
  const walk = (y: unknown): void => {
    if (typeof y === 'string') { const text = y.replace(/^— /, '').replace(/\*\*/g, ''); [text, ...sentences(text)].forEach(add); } else if (y && typeof y === 'object') Object.values(y).forEach(walk);
  };
  walk(content);
  return { keys: [...found], sealed: [...found].filter(k => SEALED.has(k)) };
}

const sheetOf = (e: Expr): Sheet => ({ id: `e-${e.n}`, full: true, blocks: [{ k: 'view', id: 'expr', arg: String(e.n), data: e }] });
export const makers = (id: string) => ({
  sheet: (name: string, blocks: Block[], full?: true): Sheet => ({ id: `${id}-${name}`, chapter: id, ...(full ? { full } : { one: true }), blocks }),
  ex: (n: number, { pics, ...e }: Ex): Block[] => [...(pics ? [{ k: 'view', id: 'band', data: pics } as Block] : []), { k: 'ex', ex: { ...e, id: `${id}-${n}` } as Exercise }],
  play: (n: number, m: Play): Block => ({ k: 'ex', ex: { kind: 'play', id: `${id}-${n}`, title: m.title, how: m.how, game: m.game, total: m.d.rounds.length, data: m.d } }),
});
export function chapter(id: string, p: Plan): BookPages['chapters'][number] {
  const { sheet, ex, play: game } = makers(id), e = p.list.map(y => ({ ...sheetOf(y), chapter: id }));
  const sheets: Sheet[] = [
    { id, chapter: id, full: true, opens: true, plate: { line: p.line, en: p.en }, blocks: [] },
    sheet('devine', [game(1, p.guess)], true),
    ...e.slice(0, 4),
    sheet('lecon', p.lesson), sheet('ex-2', ex(2, p.ex[0])),
    ...e.slice(4, 8),
    sheet('ex-3', ex(3, p.ex[1])), sheet('ex-4', ex(4, p.ex[2])),
    ...e.slice(8),
    sheet('ex-5', ex(5, p.ex[3])), sheet('ex-6', ex(6, p.ex[4])),
    sheet('jeu', [game(7, p.game)], true),
    sheet('fin', [{ k: 'done', chapter: id }], true),
  ];
  return { id, sheets, data: { ...voices(sheets), list: p.list.map((y): Short => ({ n: y.n, fr: y.fr, en: y.en })) } satisfies ChapterData };
}
