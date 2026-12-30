import { createContext, useContext } from 'react';

/** What a page may ask of the book. */
export interface BookNav {
  /** Opens the page where a sheet starts (the contents, a chapter, an exercise). */
  go: (sheet: string) => void;
  /** The number printed on the page where a sheet starts. */
  pageOf: (sheet: string) => number | null;
  close: () => void;
  reduced: boolean;
}
export const NavCtx = createContext<BookNav>({ go: () => {}, pageOf: () => null, close: () => {}, reduced: false });
export const useNav = () => useContext(NavCtx);
