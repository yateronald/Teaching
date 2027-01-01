// Which words the reader has found: one note for each chapter, with the names of its words.
import { useNote } from '../store';

export const noteOf = (chapter: string) => `w:${chapter}`;
export const listOf = (note: string | undefined) => (note ? note.split(' ') : []);
export function useFound(chapter: string) {
  const [note, keep] = useNote(noteOf(chapter)), list = listOf(note);
  return { list, has: (id: string) => list.includes(id), add: (...ids: string[]) => { const more = ids.filter(id => !list.includes(id)); if (more.length) keep([...list, ...more].join(' ')); } };
}
