// Every piece of the book, laid out once out of sight at the width of a page,
// to know which ones fit together on the pages of this screen.
import { useLayoutEffect, useRef } from 'react';
import type { Layout } from '../layout';
import { AsNew } from '../store';
import { PieceView } from './Page';
import { pieceClass, piecesOf, type Heights, type Room } from './pages';
import type { Book } from './types';

/** The space under a piece (.bk-piece): not needed under the last one of a page. */
const GAP = 0.8;

export function Measure({ book, layout, onDone }: { book: Book; layout: Layout; onDone: (heights: Heights, room: Room) => void }) {
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    let live = true;
    const read = () => {
      const root = box.current;
      if (!live || !root) return;
      const heights: Heights = {};
      root.querySelectorAll<HTMLElement>('[data-sheet]').forEach(el => {
        heights[el.dataset.sheet!] = [...el.children].map(c => c.getBoundingClientRect().height);
      });
      const [plain, withSlip] = [...root.querySelectorAll<HTMLElement>('[data-room]')].map(el => el.getBoundingClientRect().height);
      // A book can be printed a little smaller than the unit of the page.
      const em = parseFloat(getComputedStyle(root.firstElementChild!).fontSize);
      onDone(heights, { height: plain, slip: plain - withSlip, gap: GAP * em, spread: layout.mode === 'spread' });
    };
    // The width of the letters counts: the fonts first (never more than two seconds).
    const fonts = Promise.all(['16px "Bk Display"', '16px "Caveat"', 'italic 16px Georgia', '800 16px "Plus Jakarta Sans"', '600 16px "Inter"'].map(f => document.fonts.load(f))).catch(() => []);
    void Promise.race([fonts, new Promise(r => window.setTimeout(r, 2000))]).then(read);
    return () => { live = false; };
  }, [layout, onDone]);
  return (
    <div ref={box} className={`bk-measure is-${layout.mode}`} aria-hidden="true" inert style={{ fontSize: layout.em, width: layout.w, height: layout.h }}>
      <div className="bk-sheet is-right"><div className="bk-body" data-room /></div>
      <div className="bk-sheet is-right"><div className="bk-body" data-room /><div className="bk-slip" /></div>
      <div className="bk-sheet is-right">
        <AsNew.Provider value>
          {book.sheets.filter(s => !s.full && !s.plate).map(s => (
            <div key={s.id} data-sheet={s.id} className="bk-body">{piecesOf(s).map(p => <div className={pieceClass(p)} key={`${p.at}${p.part ?? ''}`}><PieceView piece={p} sheet={s} /></div>)}</div>
          ))}
        </AsNew.Provider>
      </div>
    </div>
  );
}
