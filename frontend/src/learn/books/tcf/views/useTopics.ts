import { exercisesIn, useBook } from '../../inside/book';
import { resultOf } from '../../inside/results';
import { useKept } from '../../store';

/** A topic is finished when its two exercises are. */
export function useTopics() {
  const book = useBook();
  const answers = useKept(k => k.answers);
  const notes = useKept(k => k.notes);
  return (id: string) => {
    const list = exercisesIn(book).filter(e => e.sheet.startsWith(`${id}-`)).map(e => resultOf(e.ex, answers[e.ex.id] ?? {}));
    return { done: list.every(r => r.done === r.total), started: list.some(r => r.done > 0), written: Object.keys(notes).some(k => k.startsWith(`write:${id}:`) && notes[k].trim()) };
  };
}
