// What the library and « Book progress » show of a book that is closed: worked
// out here, where its pages are, and kept with the answers (store.ts).
import type { Kept, Mark } from '../store';
import { pageFor } from './assemble';
import { stateOf, wasDone } from './results';
import type { Book } from './types';
import { typo } from './typo';

/** A title without the light markup of the texts. */
const clean = (s: string) => typo(s.replace(/\*+|~/g, ''));

/** `wins`: the chapters behind each thing that changes on the cover. */
export function markOf(book: Book, wins: string[][], k: Kept): Partial<Mark> {
  const all = stateOf(book, book.chapters.map(c => c.id), k.answers);
  const isDone = (r: { done: number; total: number }) => r.done === r.total;
  const when = (key: string) => k.at[key] ?? 0;
  /** The sheets of each chapter, of the ones that are not open too. */
  const sheets = new Map(book.chapters.map(c => [c.id, book.closed.find(x => x.id === c.id)?.sheets ?? book.sheets.filter(s => s.chapter === c.id).map(s => s.id)]));
  const chapterOfSheet = new Map([...sheets].flatMap(([chapter, list]) => list.map(s => [s, chapter] as const)));
  // What was finished in a chapter that is not open any more: as it was written down when it was.
  const isShut = ({ chapter }: { chapter: string }) => book.closed.some(c => c.id === chapter);
  const shut = book.closed.flatMap(c => c.ex.filter(e => wasDone(e.total, k.answers[e.id])).map(e => ({ ...e, chapter: c.id })));
  const texts = [
    ...(book.texts?.(k.notes) ?? []).map(w => ({ id: w.key.replace(/^write:/, ''), sheet: w.sheet, chapter: chapterOfSheet.get(w.sheet) ?? '', title: w.title, t: when(`n:${w.key}`), words: w.words })),
    ...(k.mark?.texts ?? []).filter(isShut),
  ];
  // A page where something is finished has been read, even if one did not stay on it since.
  const worked = new Set([...all.list.filter(e => isDone(e.result)).map(e => e.sheet), ...shut.map(e => e.sheet), ...texts.map(w => w.sheet)]);
  const chapters = book.chapters.map(c => {
    const { done, total } = stateOf(book, [c.id], k.answers);
    return {
      id: c.id, mark: c.mark, name: clean(c.name), ...(c.en ? { en: true } : {}), ink: c.ink,
      pages: sheets.get(c.id)!.map(s => (k.read[s] || worked.has(s) ? '1' : '0')).join(''), done, total,
    };
  });
  const at = k.ribbon && chapterOfSheet.get(k.ribbon.sheet);
  return {
    done: all.done, total: all.total, won: wins.map(w => stateOf(book, w, k.answers).lit),
    pos: at ? { chapter: at, page: sheets.get(at)!.indexOf(k.ribbon!.sheet) } : undefined,
    chapters,
    finished: [
      ...all.list.filter(e => isDone(e.result)).map(({ ex, chapter, sheet, result }) => {
        const about = book.about?.(sheet);
        return { id: ex.id, chapter, title: clean(ex.title), ...(about ? { about } : {}), t: when(`a:${ex.id}`), right: result.right, of: result.total };
      }),
      ...(k.mark?.finished ?? []).filter(isShut),
    ].sort((a, b) => b.t - a.t),
    texts: texts.sort((a, b) => b.t - a.t),
  };
}

/** The page a link of « Book progress » goes to: c:<chapter>, x:<exercise>, s:<sheet>. */
export function sheetFor(book: Book, to: string): string | undefined {
  const id = to.slice(2);
  const sheet = to.startsWith('c:') ? id
    : to.startsWith('x:') ? book.sheets.find(s => s.blocks.some(b => b.k === 'ex' && b.ex.id === id))?.id ?? book.closed.flatMap(c => c.ex).find(e => e.id === id)?.sheet
    : id;
  const there = sheet && pageFor(book, sheet);
  return book.sheets.some(s => s.id === there) ? there : undefined;
}
