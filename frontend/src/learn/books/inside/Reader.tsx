// Reading: which pages are open, how they turn (corner, arrow keys, finger), the
// contents and the ribbon. Downloaded when the book is opened; it fills the two
// halves of the object drawn by Hull.tsx.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal, flushSync } from 'react-dom';
import { animate, inOut, out } from '../animate';
import type { Slots } from '../Hull';
import type { Layout } from '../layout';
import { Leaf } from '../leaf';
import { isTaken, setRead, setRibbon, useKept, type Place } from '../store';
import { closedWith, pageFor } from './assemble';
import { BookCtx, chapterOf } from './book';
import { Measure } from './Measure';
import { NavCtx, type BookNav } from './nav';
import { PageView } from './Page';
import { makePages, type Heights, type PageSpec, type Room } from './pages';
import { sheetFor } from './summary';
import type { Book } from './types';
import { typo } from './typo';
import './pages.css';

interface Turn { to: number; drag: boolean }
const READ_AFTER = 4000;

/** A field one writes in: the keys and the finger are for the text, not for the pages. */
const isField = (el: EventTarget | null) => el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement;

/** The page of a place: of the page that says how the chapter opens, when it is not open to this reader. */
const findPlace = (book: Book, pages: PageSpec[], place: Place | null) => {
  if (!place) return -1;
  const sheet = pageFor(book, place.sheet);
  const part = sheet === place.sheet ? place.part : 0;
  let found = -1;
  pages.forEach((p, i) => { if (p.sheet.id === sheet && p.part <= part) found = i; });
  return found;
};

interface ReaderProps {
  book: Book;
  layout: Layout;
  slots: Slots;
  bar: HTMLElement;
  /** The button that goes back to the library: it stays in the bar while one reads. */
  back: ReactNode;
  reduced: boolean;
  /** Open at this page (summary.ts, `sheetFor`), and not at the ribbon. */
  start?: string;
  /** The book is flat and can be read. */
  active: boolean;
  onReady: () => void;
  onClose: () => void;
}

export default function Reader({ book: latest, layout, slots, bar, back, reduced, start, active, onReady, onClose }: ReaderProps) {
  const spread = layout.mode === 'spread';
  const step = spread ? 2 : 1;
  const [turn, setTurn] = useState<Turn | null>(null);
  const [sizes, setSizes] = useState<{ heights: Heights; room: Room; for: Layout; book: Book } | null>(null);
  const onMeasured = useCallback((heights: Heights, room: Room) => { setSizes({ heights, room, for: layout, book: latest }); setTurn(null); }, [layout, latest]);
  // More chapters have just opened: the book on the table changes once its new pages are measured.
  const book = sizes?.book ?? latest;
  const pages = useMemo(() => (sizes ? makePages(book, sizes.heights, sizes.room) : []), [book, sizes]);
  const ribbon = useKept(k => k.ribbon);
  // Opened at the ribbon; the first time, at the title.
  const [place, setPlace] = useState<Place>(() => {
    const asked = start && sheetFor(book, start);
    return asked ? { sheet: asked, part: 0 } : ribbon ?? { sheet: 'title', part: 0 };
  });

  const align = useCallback((n: number) => (spread ? n - (n % 2) : n), [spread]);
  const at = align(Math.max(0, findPlace(book, pages, place)));
  const ribbonPage = findPlace(book, pages, ribbon);
  const ribbonHere = ribbonPage >= 0 && align(ribbonPage) === at;
  const lastPage = align(pages.length - 1);
  const placeOf = useCallback((n: number): Place => {
    // Two pages are open: the place is the first of them that belongs to a chapter.
    const p = pages[n] && pages[n].sheet.id.startsWith('blank') ? pages[n + 1] ?? pages[n] : pages[n];
    return { sheet: p.sheet.id, part: p.part, label: chapterOf(book, p.sheet.chapter)?.name };
  }, [book, pages]);

  // What the handlers read: always the state of the last render.
  const hasRibbon = ribbonPage >= 0;
  const now = useRef({ at, turn, pages, lastPage, ribbonHere, hasRibbon });
  useLayoutEffect(() => { now.current = { at, turn, pages, lastPage, ribbonHere, hasRibbon }; });

  const ready = pages.length > 0;
  useEffect(() => { if (ready) onReady(); }, [ready, onReady]);

  /** Pages turned one by one since the last jump. */
  const readOn = useRef(0);
  /** The pages have arrived. The ribbon follows a page turned and stays behind a jump, until the reader reads on from there. */
  const arrive = useCallback((to: number, from: number) => {
    const next = placeOf(to);
    readOn.current = Math.abs(to - from) <= step ? readOn.current + 1 : 0;
    const follows = now.current.ribbonHere || !now.current.hasRibbon || readOn.current >= 3;
    if (follows && (readOn.current || !now.current.hasRibbon) && !book.passing.has(next.sheet)) setRibbon(next);
    setPlace(next);
    setTurn(null);
  }, [book, placeOf, step]);

  const goTo = useCallback((n: number) => {
    const { at: here, turn: busy, lastPage: end } = now.current;
    const from = busy ? busy.to : here;
    const to = Math.min(end, Math.max(0, align(n)));
    if (to === from) return;
    if (busy) arrive(busy.to, here);
    if (reduced) arrive(to, from);
    else setTurn({ to, drag: false });
  }, [align, arrive, reduced]);
  const next = useCallback((dir: 1 | -1) => goTo((now.current.turn?.to ?? now.current.at) + dir * step), [goTo, step]);

  /** The ribbon stays where one stops reading. */
  const keepPlace = useCallback(() => {
    const here = placeOf(now.current.at);
    if (!book.passing.has(here.sheet)) setRibbon(here);
  }, [book, placeOf]);
  const close = useCallback(() => { keepPlace(); onClose(); }, [keepPlace, onClose]);
  // Gone back to the library, or anywhere else, with the book still open.
  const leave = useRef<(() => void) | null>(null);
  useLayoutEffect(() => { leave.current = active && ready ? keepPlace : null; });
  // (A layout effect: the ribbon is in its place before the book's page writes everything down.)
  useLayoutEffect(() => () => { if (isTaken(book.id)) leave.current?.(); }, [book]);

  // A page is read when it has been in front of the reader for a few seconds: to its end, where one page makes several.
  useEffect(() => {
    if (!active || turn) return;
    const shown = (spread ? [at, at + 1] : [at]).filter(n => pages[n]?.sheet.chapter && pages[n + 1]?.sheet.id !== pages[n].sheet.id && !closedWith(book, pages[n].sheet.id)).map(n => pages[n].sheet.id);
    if (!shown.length) return;
    const timer = window.setInterval(() => { if (!document.hidden) { window.clearInterval(timer); setRead(shown); } }, READ_AFTER);
    return () => window.clearInterval(timer);
  }, [book, active, turn, at, pages, spread]);

  const nav = useMemo<BookNav>(() => {
    const find = (sheet: string) => pages.findIndex(p => p.sheet.id === sheet);
    return {
      go: sheet => { const n = find(pageFor(book, sheet)); if (n >= 0) goTo(n); },
      pageOf: sheet => { const n = find(sheet) < 0 ? find(pageFor(book, sheet)) : find(sheet); return n < 0 ? null : n; },
      close,
      reduced,
    };
  }, [book, pages, goTo, close, reduced]);

  /* ── The leaf that turns ────────────────────────────────────────────────── */

  const dragged = useRef<{ leaf: Leaf; t: number } | null>(null);
  const castLeft = useRef<HTMLElement | null>(null);
  const castRight = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    if (!turn) return;
    const from = now.current.at;
    const forward = turn.to > from;
    const lo = Math.min(from, turn.to);
    const hi = Math.max(from, turn.to);
    const pageEl = (slot: HTMLElement, n: number) => slot.querySelector<HTMLElement>(`[data-page="${n}"]`);
    const front = pageEl(slots.right, spread ? lo + 1 : lo);
    const back = spread ? pageEl(slots.left, hi) : null;
    // A jump turns three leaves, the one in the middle blank.
    const count = Math.abs(turn.to - from) > step ? 3 : 1;
    const strips = layout.w > 460 ? 12 : 9;
    const leaves = Array.from({ length: count }, (_, i) => new Leaf({
      host: slots.leaves, w: layout.w, h: layout.h, strips: count > 1 ? 7 : strips,
      front: i === 0 ? front : null, back: i === count - 1 ? back : null,
      under: i === count - 1 ? { left: castLeft.current, right: castRight.current } : { left: null, right: null },
    }));
    const set = (x: number) => leaves.forEach((leaf, i) => {
      // One after the other, the upper leaf first.
      const lag = 0.16 * (forward ? i : count - 1 - i);
      const own = Math.min(1, Math.max(0, x * (1 + 0.16 * (count - 1)) - lag));
      const t = forward ? own : 1 - own;
      leaf.set(t, 1 + (1 - t) * (count - 1 - i) * 1.5 + t * i * 1.5);
    });
    set(0);
    let stop = () => {};
    if (turn.drag) dragged.current = { leaf: leaves[0], t: forward ? 0 : 1 };
    else stop = animate(count > 1 ? 1150 : layout.w > 460 ? 880 : 640, x => set(inOut(x) * 0.55 + x * 0.45), () => arrive(turn.to, from));
    return () => { stop(); dragged.current = null; leaves.forEach(l => l.destroy()); };
  }, [turn, slots, layout, spread, step, arrive]);

  /* ── Hands: the finger, the mouse, the keyboard ─────────────────────────── */

  useEffect(() => {
    if (!active || !ready) return;
    const object = slots.book;
    let start: { x: number; y: number; id: number; edge: 1 | -1 | 0; touch: boolean } | null = null;
    let dir: 1 | -1 = 1;
    let stop = () => {};
    let skipClick = false;
    const reach = layout.w * (spread ? 1.75 : 1.05);

    const down = (e: PointerEvent) => {
      const el = e.target as HTMLElement;
      skipClick = false;
      if (e.button || now.current.turn || el.closest('input, textarea, select, [data-still]')) return;
      const box = object.getBoundingClientRect();
      // Beyond the text, on the outer edge of a page, the mouse takes the paper too.
      const zone = layout.em * 2.2;
      const rightEdge = box.right, leftEdge = spread ? box.left - layout.w : box.left;
      const edge = e.clientX > rightEdge - zone ? 1 : e.clientX < leftEdge + zone ? -1 : 0;
      const touch = e.pointerType !== 'mouse';
      // What is on the page comes first: a click on a button near the edge is for the button.
      if (!touch && (!edge || el.closest('button:not(.bk-corner), a, [role="button"]'))) return;
      if (!touch) e.preventDefault();
      start = { x: e.clientX, y: e.clientY, id: e.pointerId, edge, touch };
    };
    const move = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (!dragged.current) {
        if (now.current.turn) return;
        if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { start = null; return; }
        if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
        dir = dx < 0 ? 1 : -1;
        const to = now.current.at + dir * step;
        if ((start.edge && !start.touch && start.edge !== dir) || to < 0 || to > now.current.lastPage || reduced) {
          if (reduced && to >= 0 && to <= now.current.lastPage) next(dir);
          start = null;
          skipClick = true;
          return;
        }
        skipClick = true;
        flushSync(() => setTurn({ to, drag: true }));
        try { object.setPointerCapture(e.pointerId); } catch { /* the finger is already up */ }
      }
      const held = dragged.current as { leaf: Leaf; t: number } | null;
      if (!held) return;
      const travel = Math.min(1, Math.max(0, (-dx * dir) / reach));
      const t = Math.acos(1 - 2 * travel) / Math.PI;
      held.t = dir > 0 ? t : 1 - t;
      held.leaf.set(held.t);
    };
    const up = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
      const dx = e.clientX - start.x;
      const { edge, touch } = start;
      start = null;
      const held = dragged.current;
      const busy = now.current.turn;
      if (!held || !busy) {
        // A click on the outer edge of a page turns it.
        if (edge && !touch && !skipClick && e.type === 'pointerup') next(edge);
        return;
      }
      const from = now.current.at;
      const gone = dir > 0 ? held.t : 1 - held.t;
      const goes = e.type === 'pointerup' && (gone > 0.42 || -dx * dir > 46);
      const t0 = held.t;
      const t1 = (dir > 0) === goes ? 1 : 0;
      stop = animate(180 + 420 * Math.abs(t1 - t0), x => held.leaf.set(t0 + (t1 - t0) * out(x)), () => (goes ? arrive(busy.to, from) : setTurn(null)));
    };
    const click = (e: MouseEvent) => { if (skipClick) { skipClick = false; e.preventDefault(); e.stopPropagation(); } };
    const key = (e: KeyboardEvent) => {
      // The Premium window is over the book: the keys are for it.
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('[aria-modal="true"]')) return;
      if (isField(e.target)) { if (e.key === 'Escape') { (e.target as HTMLElement).blur(); slots.book.focus({ preventScroll: true }); } return; }
      if (e.key === 'Escape') { close(); return; }
      const go = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key] as 1 | -1 | undefined;
      if (go) { e.preventDefault(); next(go); }
      else if (e.key === 'Home') { e.preventDefault(); nav.go('contents'); }
    };
    object.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    object.addEventListener('click', click, true);
    window.addEventListener('keydown', key);
    return () => {
      stop();
      object.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      object.removeEventListener('click', click, true);
      window.removeEventListener('keydown', key);
    };
  }, [active, ready, slots, layout, spread, step, reduced, next, arrive, close, nav]);

  // The button that had the focus went away with its page: the keyboard stays in the book.
  useEffect(() => {
    if (active && !turn && (document.activeElement === document.body || document.activeElement?.closest('[inert]'))) slots.book.focus({ preventScroll: true });
  }, [active, turn, at, slots]);

  /* ── What is on the table ───────────────────────────────────────────────── */

  const lo = turn ? Math.min(at, turn.to) : at;
  const hi = turn ? Math.max(at, turn.to) : at;
  const around = (offsets: number[]) => [...new Set(offsets)].filter(n => n >= 0 && n < pages.length).sort((a, b) => a - b);
  const leftList = spread ? around([at - 2, at, at + 2, ...(turn ? [turn.to] : [])]) : [];
  const rightList = spread ? around([at - 1, at + 1, at + 3, ...(turn ? [turn.to + 1] : [])]) : around([at - 1, at, at + 1, ...(turn ? [turn.to] : [])]);
  const leftShown = lo;
  const rightShown = spread ? hi + 1 : hi;
  const layer = (n: number, shown: number, side: 'left' | 'right') => (
    <div key={n} data-page={n} className={`bk-page is-${layout.mode}${n === shown ? '' : ' is-off'}`} inert={n !== shown || !!turn || !active}>
      <PageView page={pages[n]} folio={n} side={side} />
    </div>
  );

  const here = pages[at];
  const other = spread ? pages[at + 1] : undefined;
  const chapter = chapterOf(book, here?.sheet.chapter ?? other?.sheet.chapter);
  const two = spread && at > 0;
  const numbers = two ? `${at}–${Math.min(pages.length - 1, at + 1)}` : `${Math.max(1, at)}`;
  const fraction = lastPage ? at / lastPage : 0;
  const measuring = !sizes || sizes.for !== layout || sizes.book !== latest;

  return (
    <BookCtx.Provider value={book}><NavCtx.Provider value={nav}>
      {measuring && createPortal(<BookCtx.Provider value={latest}><Measure book={latest} layout={layout} onDone={onMeasured} /></BookCtx.Provider>, bar.parentElement!)}
      {ready && createPortal(<>{leftList.map(n => layer(n, leftShown, 'left'))}<i ref={castLeft} className="bk-cast is-left" aria-hidden="true" /></>, slots.left)}
      {ready && createPortal(<>{rightList.map(n => layer(n, rightShown, 'right'))}<i ref={castRight} className="bk-cast is-right" aria-hidden="true" /></>, slots.right)}
      {ready && active && createPortal(
        <div className={`bk-hold is-${layout.mode}`} style={{ '--read': fraction } as React.CSSProperties}>
          {at > 0 && !turn && <button type="button" className="bk-corner is-left" onClick={() => next(-1)} aria-label="Previous page" />}
          {at < lastPage && !turn && <button type="button" className="bk-corner is-right" onClick={() => next(1)} aria-label="Next page" />}
          {hasRibbon && (
            <button type="button" className={`bk-ribbon ${ribbonHere ? 'is-here' : ribbonPage < at ? 'is-before' : 'is-after'}`} disabled={ribbonHere || !!turn} onClick={() => goTo(ribbonPage)}
              aria-label={ribbonHere ? 'The ribbon is on this page' : `Back to the ribbon, page ${ribbonPage}`} title={ribbonHere ? undefined : `Back to page ${ribbonPage}`}><i aria-hidden="true" /></button>
          )}
        </div>, slots.book)}
      {ready && active && createPortal(
        <div className="bk-bar-in">
          <div className="bk-bar-start">
            {back}
            <button type="button" className="bk-bar-btn" onClick={close} aria-label="Close the book"><span aria-hidden="true">×</span> <span className="bk-wide">Close<span className="bk-wider"> the book</span></span></button>
          </div>
          <div className="bk-turner" role="group" aria-label="Pages">
            <button type="button" onClick={() => next(-1)} disabled={at === 0} aria-label="Previous page">‹</button>
            <p role="status"><span lang={(chapter ? chapter.en : book.titleEn) ? undefined : 'fr'} className="bk-wider bk-turner-title">{typo(chapter?.name ?? book.title)}</span> <span><span className="bk-wide">{two ? 'pages' : 'page'} </span>{numbers} <span className="bk-dim">of {pages.length - 1}</span></span></p>
            <button type="button" onClick={() => next(1)} disabled={at >= lastPage} aria-label="Next page">›</button>
          </div>
          <div className="bk-bar-end">
            {hasRibbon && !ribbonHere && <button type="button" className="bk-bar-btn is-ribbon" onClick={() => goTo(ribbonPage)}><span className="bk-wide">Back to the </span>ribbon</button>}
            {hasRibbon && !ribbonHere && !book.passing.has(here.sheet.id) && <button type="button" className="bk-bar-btn bk-wider" onClick={() => setRibbon(placeOf(at))}>Put the ribbon here</button>}
            <button type="button" className="bk-bar-btn" onClick={() => nav.go('contents')}>Contents</button>
          </div>
        </div>, bar)}
    </NavCtx.Provider></BookCtx.Provider>
  );
}
