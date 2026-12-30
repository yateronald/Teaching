import type { OnShelf } from './shelf';

/** A closed book, standing. Everything in `em`: its size is the size of its letters. */
export function Standing({ item: { book, mark } }: { item: Pick<OnShelf, 'book' | 'mark'> }) {
  return (
    <span className="bk-stand" style={{ '--thick': `${book.thick}em` } as React.CSSProperties} aria-hidden="true">
      <span className="bk-stand-in">
        <span className="bk-spine"><book.art.Spine /></span>
        <span className="bk-stand-cover"><book.art.Cover won={book.wins.map((_, i) => !!mark?.won[i])} /></span>
      </span>
    </span>
  );
}
