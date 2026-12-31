// From the sheets of the book to the pages of this screen. A sheet fills one
// page of the open book on a computer; when the pieces of a sheet do not fit,
// they go on to the next page.
import type { Block, Book, Exercise, Sheet } from './types';

export interface Piece {
  block: Block;
  /** Its place in the sheet. */
  at: number;
  /** For an exercise: its title, the row of accents, or one of its questions. For a table or a text: its top, or one of its lines. */
  part?: 'head' | 'accents' | number;
}
/** `long`: on a very low screen, one piece can be higher than the page. It is printed smaller, by `long` (0.94: 94%); the page then goes on to 84% if it must (useFit), and scrolls after that. */
export interface PageSpec { sheet: Sheet; part: number; pieces: Piece[]; long?: number }

/** An exercise, cut in the pieces that may go to the next page on a small screen. */
const exerciseParts = (ex: Exercise) =>
  (ex.kind === 'choose' || ex.kind === 'type' || ex.kind === 'cross' || ex.kind === 'order' || ex.kind === 'fill' ? ex.items.length : 1);

export const piecesOf = (sheet: Sheet): Piece[] => sheet.blocks.flatMap((block, at): Piece[] => {
  const cut = (n: number, ...before: ('head' | 'accents')[]): Piece[] => [...before.map(part => ({ block, at, part })), ...Array.from({ length: n }, (_, part) => ({ block, at, part }))];
  switch (block.k) {
    case 'ex': return block.ex.kind === 'play' ? [{ block, at, part: 0 }] : cut(exerciseParts(block.ex), 'head', ...(block.ex.kind === 'type' ? ['accents' as const] : []));
    case 'grid': return cut(block.rows.length, ...(block.cols.some(Boolean) ? ['head' as const] : []));
    case 'text': return cut(block.paras.length, ...(block.label ? ['head' as const] : []));
    case 'points': return cut(block.items.length);
    case 'view': return block.parts ? cut(block.parts) : [{ block, at }];
    case 'lines': return block.long ? cut(block.rows.length, ...(block.label ? ['head' as const] : [])) : [{ block, at }];
    default: return [{ block, at }];
  }
});

/** What is written at the foot of the page while one works on it: a correction, or a sentence in English. */
export const slipOf = (pieces: Piece[]): 'ex' | 'text' | null =>
  (pieces.some(p => p.block.k === 'ex') ? 'ex' : pieces.some(p => p.block.k === 'text') ? 'text' : null);

/** A title never stays alone at the foot of a page, nor a drawing's introduction. */
const holdsNext = (p: Piece) => p.block.k === 'head' || p.block.k === 'sub' || p.part === 'head' || p.part === 'accents';

/** Pieces that belong together sit closer than two different things. */
const isTight = (p: Piece) => p.part !== undefined && p.part !== 'head' && p.block.k !== 'ex' && !(p.block.k === 'text' && p.block.look !== 'model' && p.block.look !== 'list');

/** The class of a piece on the page, and while it is measured. */
export const pieceClass = (p: Piece) => `bk-piece${isTight(p) ? ` is-tight is-${p.block.k}` : ''}`;

/** The heights of every piece, sheet by sheet, measured at the width of the page. */
export type Heights = Record<string, number[]>;
export interface Room { height: number; slip: number; gap: number; spread: boolean }

export function makePages({ sheets, views }: Book, heights: Heights, room: Room): PageSpec[] {
  const pages: PageSpec[] = [];
  // On a low screen many things take one page more: only the full pages still open on the left, or half of the book would be free pages.
  const low = room.height / room.gap < 51;
  for (const sheet of sheets) {
    // Two pages side by side: a chapter opens on the left. The page left free is for notes, when the book has some.
    if (room.spread && sheet.opens && (sheet.full || !low) && pages.length % 2) {
      const blank: Sheet = { id: `blank-${sheet.id}`, full: true, chapter: views.notes && sheet.chapter, blocks: views.notes ? [{ k: 'view', id: 'notes', arg: sheet.id }] : [] };
      pages.push({ sheet: blank, part: 0, pieces: piecesOf(blank) });
    }
    const pieces = piecesOf(sheet);
    if (sheet.full || sheet.plate) { pages.push({ sheet, part: 0, pieces }); continue; }
    const max = room.height - (slipOf(pieces) ? room.slip : 0);
    const h = heights[sheet.id] ?? [];
    // What was measured under a piece, and is not needed at the foot of a page.
    const under = (i: number) => (isTight(pieces[i]) && pieces[i + 1] && isTight(pieces[i + 1]) ? 0 : room.gap);
    // A sheet that is meant for one page, and is a little too long for it, is printed smaller (useFit).
    const all = pieces.reduce((n, _, i) => n + (h[i] ?? 0), 0) - under(pieces.length - 1);
    if (sheet.one && all > max && all <= max * (!room.spread ? 1.12 : low ? 1.2 : 1.36)) { pages.push({ sheet, part: 0, pieces, long: Math.floor(Math.sqrt(max / all) * 100) / 100 }); continue; }
    let page: Piece[] = [];
    let used = 0;
    let part = 0;
    const close = (last: number) => {
      const need = used - under(last);
      const over = need > max + 1;
      if (page.length) pages.push({ sheet, part: part++, pieces: page, long: over ? Math.max(0.88, Math.floor(max / need * 98) / 100) : undefined });
      page = []; used = 0;
    };
    for (let i = 0; i < pieces.length;) {
      // A title goes with what follows it.
      let end = i;
      while (end < pieces.length - 1 && holdsNext(pieces[end])) end++;
      const group = pieces.slice(i, end + 1);
      const size = group.reduce((n, _, k) => n + (h[i + k] ?? 0), 0);
      if (page.length && used + size - under(end) > max) close(i - 1);
      page.push(...group);
      used += size;
      i = end + 1;
    }
    close(pieces.length - 1);
  }
  if (room.spread && pages.length % 2) pages.push({ sheet: { id: 'blank-end', full: true, blocks: [] }, part: 0, pieces: [] });
  return pages;
}
