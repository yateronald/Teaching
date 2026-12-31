// Finding a scene, a theme or a list by its name, for every view. They come with
// their chapters: a chapter that is not open yet has none.
import { exercisesIn, useBook } from '../../inside/book';
import { resultOf } from '../../inside/results';
import type { Pair } from '../../inside/types';
import { useKept } from '../../store';
import type { Scene, Theme, WordList } from '../types';

let all: { scenes: Scene[]; themes: Theme[]; lists: WordList[] } = { scenes: [], themes: [], lists: [] };
/** What came with the chapters that are open, by the name of the chapter. */
export function take(data: Record<string, unknown>) {
  all = { scenes: (data.scenes as Scene[] | undefined) ?? [], themes: (data.themes as Theme[] | undefined) ?? [], lists: (data.words as WordList[] | undefined) ?? [] };
}
export const scenes = () => all.scenes;
export const themes = () => all.themes;
export const lists = () => all.lists;
export const sceneOf = (id: string) => all.scenes.find(s => s.id === id);
export const themeOf = (id: string) => all.themes.find(t => t.id === id);

const big = (s: string) => s[0].toUpperCase() + s.slice(1);
/** The prompts of a scene: the first one has a model, the others are only a sentence. */
export const promptsOf = (s: Scene): Pair[][] => [s.prompt, ...s.similar.map((p): Pair[] => [[`${big(p[0])}.`, `${big(p[1])}.`]])];
/** Similar prompts say it themselves when the examiner is a friend, or no longer one. */
export const registerOf = (s: Scene, which: string): Scene['reg'] => (which ? (/\(tu\)/.exec(s.similar[Number(which) - 1][0]) ? 'tu' : /\(vous\)/.exec(s.similar[Number(which) - 1][0]) ? 'vous' : /un\(e\) ami/.test(s.similar[Number(which) - 1][0]) ? 'tu' : 'vous') : s.reg);
/** The pages of the seven structures. */
export const STRUCTURE_PAGE: Record<string, string> = { A: 'argue-a', B: 'argue-b', C: 'argue-c', D: 'argue-d', E: 'argue-e', F: 'argue-f', G: 'argue-g' };

/** A scene or a theme is finished when its exercises are. `played`: it has been spoken aloud, to the end. */
export function useProgress() {
  const book = useBook();
  const answers = useKept(k => k.answers);
  const notes = useKept(k => k.notes);
  return (id: string) => {
    const list = exercisesIn(book).filter(e => e.sheet.startsWith(`${id}-`)).map(e => resultOf(e.ex, answers[e.ex.id] ?? {}));
    return { done: list.length > 0 && list.every(r => r.done === r.total), started: list.some(r => r.done > 0), played: !!notes[`played:${id}`] };
  };
}
