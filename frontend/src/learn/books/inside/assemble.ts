// The book of one reader: the part that everyone downloads, and the pages the
// server sent. A chapter that is not open keeps its picture, and one page that
// says how it opens (Closed.tsx).
import type { Book, BookPages, Closed, Sheet, Shell } from './types';

/** The name of the page that stands for a chapter that is not open. */
export const closedPage = (chapter: string) => `${chapter}-closed`;

const pagesOf = (c: Closed): Sheet[] => [c.first, { id: closedPage(c.id), chapter: c.id, full: true, blocks: [{ k: 'closed', chapter: c.id }] }];

export function assemble({ front, back, take, ...shell }: Shell, { chapters, closed }: BookPages): Book {
  take?.(Object.fromEntries(chapters.filter(c => c.data).map(c => [c.id, c.data])));
  const sheets = shell.chapters.flatMap(({ id }) => {
    const shut = closed.find(c => c.id === id);
    return shut ? pagesOf(shut) : chapters.find(c => c.id === id)?.sheets ?? [];
  });
  return { ...shell, sheets: [...front, ...sheets, ...back], closed, passing: new Set([...shell.passing, ...closed.flatMap(c => [c.id, closedPage(c.id)])]) };
}

/** The chapter `sheet` belongs to, when it is one that is not open. */
export const closedWith = (book: Book, sheet: string) => book.closed.find(c => c.sheets.includes(sheet) || closedPage(c.id) === sheet);

/** Where a link to `sheet` leads: a chapter that is not open has only one page to show. One that has just opened starts after its picture. */
export function pageFor(book: Book, sheet: string): string {
  const shut = closedWith(book, sheet);
  if (shut) return closedPage(shut.id);
  const opened = book.chapters.find(c => closedPage(c.id) === sheet);
  return opened ? book.sheets.filter(s => s.chapter === opened.id)[1]?.id ?? opened.id : sheet;
}
