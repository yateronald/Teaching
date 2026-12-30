import { createContext, useContext } from 'react';
import type { Book, Chapter, Exercise } from './types';

export const BookCtx = createContext<Book | null>(null);
/** The book that is open. */
export const useBook = () => useContext(BookCtx)!;

export const chapterOf = (book: Book, id?: string): Chapter | undefined => (id ? book.chapters.find(c => c.id === id) : undefined);

export interface Placed { ex: Exercise; sheet: string; chapter: string }
const placed = new WeakMap<Book, Placed[]>();
/** Every exercise, with the sheet it is on and the chapter it counts for. */
export function exercisesIn(book: Book): Placed[] {
  let list = placed.get(book);
  if (!list) {
    list = book.sheets.flatMap(sheet => sheet.blocks.flatMap(b => (b.k === 'ex' && sheet.chapter ? [{ ex: b.ex, sheet: sheet.id, chapter: sheet.chapter }] : [])));
    placed.set(book, list);
  }
  return list;
}
