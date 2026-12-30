// One book, standing on its shelf. It is an object in three dimensions: a click
// takes it down and opens it, and only then are its pages downloaded
// (inside/Reader.tsx). Closed again, it goes back to the shelf.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentType, type ReactNode, type Ref } from 'react';
import { ArrowDownOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { pageFile } from '../../utils/pageFile';
import { useAccount } from '../account/store';
import { useStudyClock } from '../habits/useStudyClock';
import { booksPath } from '../paths';
import type { Lang } from '../types';
import { About } from './About';
import { ABOUT_ID } from './descriptions';
import { getPages, useFreeChapters, useWho } from './access';
import { Join } from './Join';
import { animate } from './animate';
import { bookPath, type CatalogBook } from './catalog';
import { booksCopy, type BooksCopy } from './copy';
import { Hull, type HullHandle, type Slots } from './Hull';
import type ReaderType from './inside/Reader';
import type { Book } from './inside/types';
import { useLayout, useReducedMotion } from './layout';
import { current, isTaken, setMark, setReading, subscribe, takeBook, useKept, type Kept, type Mark } from './store';
import { follow } from './sync';
import { asksToOpen, isVisitor, toRead } from './visitor';

type Phase = 'shelf' | 'opening' | 'open' | 'closing';
type ReaderComponent = ComponentType<Parameters<typeof ReaderType>[0]>;
interface Inside { Reader: ReaderComponent; book: Book; mark: (kept: Kept) => Partial<Mark> }

const loadCode = (b: CatalogBook) => Promise.all([import('./inside/Reader'), import('./inside/summary'), import('./inside/assemble'), b.load()]);
const loadInside = async (b: CatalogBook, who: string): Promise<Inside> => {
  const [[reader, summary, { assemble }, shell], pages] = await Promise.all([pageFile(() => loadCode(b)), getPages(b.id, who)]);
  const book = assemble(shell, pages);
  return { Reader: reader.default, book, mark: kept => summary.markOf(book, b.wins, kept) };
};
/** How long the closed book waits for what the account has of it, before it opens with what this browser has. */
const WAIT = 1500;

interface Said { lang: Lang; b: CatalogBook; c: BooksCopy }

function Back({ lang, c }: Omit<Said, 'b'>) {
  return (
    <Link to={booksPath(lang)} className="bk-back" aria-label={c.back}>
      <ArrowLeftOutlined aria-hidden /><span className="bk-back-long">{c.back}</span><span className="bk-back-short">{c.title}</span>
    </Link>
  );
}

/** The words beside the closed book. */
function Words({ b, c, go, children, away = false, at }: Omit<Said, 'lang'> & { go: ReactNode; children: ReactNode; away?: boolean; at?: Ref<HTMLElement> }) {
  return (
    <section ref={at} className="bk-intro" aria-hidden={away} inert={away}>
      <h1 lang="fr">{b.title}{b.more && <small>{b.more}</small>}</h1>
      <p className="bk-intro-sub">{c.pick(b.sub)}</p>
      <p className="bk-intro-about">{c.pick(b.about)}</p>
      <p className="bk-intro-go">{go}</p>
      {children}
      <p className="bk-intro-more"><a href={`#${ABOUT_ID}`} onClick={e => { e.preventDefault(); document.getElementById(ABOUT_ID)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }}>{c.about.link}<ArrowDownOutlined aria-hidden /></a></p>
    </section>
  );
}

/** The page as the server sends it, to a visitor, until the browser takes it over: every word, and the shelf still empty. */
export function RoomAsSent({ lang, book: b }: { lang: Lang; book: CatalogBook }) {
  const c = booksCopy(lang);
  return (
    <div className={`bk-room ${b.look} is-shelf`} translate="no">
      <div className="bk-stage">
        <header className="bk-bar"><Back lang={lang} c={c} /></header>
        <Words b={b} c={c} go={<Join lang={lang} book={bookPath(lang, b)} />}><p className="bk-intro-note">{c.shop.account}</p></Words>
      </div>
      <About lang={lang} book={b} c={c} action={<Join lang={lang} book={bookPath(lang, b)} />} />
    </div>
  );
}

/** One reader: signed in, signed out or another account, it is another Room (BooksPage.tsx). */
export function Room({ lang, book: b }: { lang: Lang; book: CatalogBook }) {
  // Before anything reads what is kept: this book, not the one that was open before; and this reader, as soon as the account is known.
  useState(() => takeBook(b.id));
  const account = useAccount();
  const { user, status } = account;
  const known = status !== 'unknown';
  const visitor = isVisitor(account);
  const who = useWho();
  const freeChapters = useFreeChapters()(b);
  const userId = user?.id;
  useLayoutEffect(() => takeBook(b.id), [b.id, userId]);
  const c = booksCopy(lang);
  /** From « go on reading », or back from the sign-in page: the book opens by itself, at the ribbon or at a page. */
  const { state, pathname, search } = useLocation() as { state: { open?: boolean; at?: string } | null; pathname: string; search: string };
  const navigate = useNavigate();
  const atOnce = !visitor && (!!state?.open || asksToOpen(search));
  const [start] = useState(state?.at);
  const layout = useLayout();
  const reduced = useReducedMotion();
  const ribbon = useKept(k => k.ribbon);
  const mark = useKept(k => k.mark);
  const [phase, setPhase] = useState<Phase>('shelf');
  const [wanted, setWanted] = useState(false);
  /** Opened once: its pages are asked for, and again when the reader's access changes. */
  const [asked, setAsked] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inside, setInside] = useState<Inside | null>(null);
  const loaded = useRef(false);
  const [slots, setSlots] = useState<Slots | null>(null);
  const [bar, setBar] = useState<HTMLElement | null>(null);
  const room = useRef<HTMLDivElement>(null);
  const hull = useRef<HullHandle>(null);
  const opener = useRef<HTMLButtonElement>(null);
  /** Where the pointer is, from -1 to 1, and where the book has turned to so far. */
  const aim = useRef({ x: 0, y: 0, peek: 0 });
  const seen = useRef({ x: 0, y: 0, peek: 0 });

  useLayoutEffect(() => { setSlots(hull.current!.slots()); }, []);
  // On a phone the book takes the room left above its words.
  const intro = useRef<HTMLElement>(null);
  const [free, setFree] = useState(layout.vh * 0.5);
  useLayoutEffect(() => {
    const el = intro.current!;
    const look = () => setFree(el.offsetTop);
    look();
    const watch = new ResizeObserver(look);
    watch.observe(el);
    return () => watch.disconnect();
  }, [layout]);

  // The book turns a little towards the pointer, and opens a finger's width under it.
  useEffect(() => {
    if (phase !== 'shelf' || reduced) return;
    let raf = 0;
    const step = () => {
      raf = 0;
      const a = aim.current, s = seen.current;
      let far = 0;
      for (const k of ['x', 'y', 'peek'] as const) { const d = a[k] - s[k]; s[k] += d * 0.11; far = Math.max(far, Math.abs(d)); }
      hull.current?.pose(0, s.x, s.y, s.peek);
      if (far > 0.002) raf = requestAnimationFrame(step);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      aim.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.current.y = (e.clientY / window.innerHeight) * 2 - 1;
      aim.current.peek = (e.target as HTMLElement).closest?.('.bk-obj, .bk-open') ? 1 : 0;
      raf ||= requestAnimationFrame(step);
    };
    window.addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); };
  }, [phase, reduced]);

  const open = useCallback(() => {
    if (phase !== 'shelf') return;
    if (visitor) { navigate(toRead('signUp', lang, bookPath(lang, b))); return; }
    room.current?.scrollTo(0, 0);
    setWanted(true);
    setFailed(false);
    setAsked(true);
  }, [phase, visitor, navigate, lang, b]);
  useEffect(() => {
    if (!asked || !who) return;
    let here = true;
    loadInside(b, who).then(
      next => { if (here) { loaded.current = true; setInside(next); } },
      // With the book already open, one goes on with the pages that are there.
      () => { if (here && !loaded.current) { setFailed(true); setWanted(false); setAsked(false); } },
    );
    return () => { here = false; };
  }, [asked, b, who]);

  // The pages are ready: the cover turns.
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  useEffect(() => {
    if (!wanted || !ready || phase !== 'shelf') return;
    const { x, y, peek } = seen.current;
    setPhase('opening');
    animate(reduced ? 0 : 1650, p => hull.current?.pose(reduced ? 1 : p, x * (1 - p), y * (1 - p), peek * (1 - p)), () => {
      setPhase('open');
      hull.current?.slots().book.focus({ preventScroll: true });
    });
  }, [wanted, ready, phase, reduced]);

  // Closed again: the keyboard goes back to the button, once it can be reached.
  const closed = useRef(false);
  const close = useCallback(() => {
    if (phase !== 'open') return;
    setPhase('closing');
    seen.current = { x: 0, y: 0, peek: 0 };
    aim.current = { x: 0, y: 0, peek: 0 };
    animate(reduced ? 0 : 1350, p => hull.current?.pose(reduced ? 0 : 1 - p), () => {
      setWanted(false);
      setPhase('shelf');
      closed.current = true;
    });
  }, [phase, reduced]);
  useEffect(() => {
    if (phase !== 'shelf' || !closed.current) return;
    closed.current = false;
    opener.current?.focus({ preventScroll: true });
  }, [phase]);

  useEffect(() => {
    if (!atOnce) return;
    // The time to see it on the shelf.
    const t = window.setTimeout(() => opener.current?.click(), reduced ? 0 : 450);
    return () => window.clearTimeout(t);
    // Once, when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The minutes, then the figures, then the account: when one leaves, they end in this order.
  useStudyClock(phase === 'open');
  useEffect(() => {
    if (phase !== 'open') return;
    setReading(true);
    setMark({}, true);
    return () => setReading(false);
  }, [phase]);
  // What has been read and finished is written down for the cover, for the library and for « Book progress ».
  useEffect(() => {
    if (!inside) return;
    const note = () => { if (isTaken(b.id)) setMark(inside.mark(current().kept)); };
    let timer = 0;
    const stop = subscribe(() => { window.clearTimeout(timer); timer = window.setTimeout(note, 300); });
    note();
    return () => { stop(); window.clearTimeout(timer); note(); };
  }, [inside, b]);
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (!known) return;
    if (!userId) { setSettled(true); return; }
    let here = true;
    const go = () => { if (here) setSettled(true); };
    const { ready: arrived, stop } = follow(b.id, userId);
    void arrived.then(go);
    const timer = window.setTimeout(go, WAIT);
    return () => { here = false; window.clearTimeout(timer); stop(); };
  }, [b.id, known, userId]);
  // Opened again after a reload: at the ribbon, not at the page once asked for.
  useEffect(() => { if (phase === 'open' && (state?.at || search)) navigate(pathname, { replace: true, state: { open: true } }); }, [phase, state, pathname, search, navigate]);

  const Reader = inside?.Reader;
  const onShelf = phase === 'shelf' && !(wanted && ready);
  const won = useMemo(() => b.wins.map((_, i) => !!mark?.won[i]), [b, mark]);
  const back = <Back lang={lang} c={c} />;
  return (
    <div ref={room} className={`bk-room ${b.look} is-${phase} is-${layout.mode}${reduced ? ' is-still' : ''}`} translate="no">
      <div className="bk-stage">
        <header className="bk-bar" ref={setBar}>
          {phase !== 'open' && back}
        </header>
        <Hull ref={hull} layout={layout} free={free} art={b.art} thick={b.thick} flat={phase === 'open'} won={won} onOpen={open} />
        <Words b={b} c={c} at={intro} away={!onShelf} go={visitor ? <Join lang={lang} book={bookPath(lang, b)} /> : <>
          <button ref={opener} type="button" className="bk-open" onClick={open} disabled={wanted} onPointerEnter={() => { if (who) void loadInside(b, who).catch(() => { /* asked for again by the click */ }); }}>
            {wanted ? c.opening : ribbon ? c.goOn : c.open}
          </button>
          {ribbon?.label && <span>{c.ribbon} <em>{ribbon.label.replace("'", '’')}</em></span>}
        </>}>
          <p className="bk-intro-note" role={failed ? 'alert' : undefined}>{failed ? c.failed : visitor ? c.shop.account : c.pick(b.note)}</p>
          {!failed && freeChapters !== null && <p className="bk-intro-free">{c.freeThen(freeChapters)}</p>}
        </Words>
      {phase === 'open' && layout.vh < 480 && (
        <div className="bk-low" role="status">
          <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><rect x="21" y="8" width="24" height="42" rx="4" /><path d="M30 44h6M12 34a22 22 0 0 0 7 20M19 54l-7-.4M19 54l.6-7" /></g></svg>
          <p>{layout.vw > layout.vh && layout.vw < 1000 ? c.turnPhone : c.tooLow}</p>
        </div>
      )}
      {Reader && slots && bar && settled && <Reader book={inside.book} layout={layout} slots={slots} bar={bar} back={back} reduced={reduced} start={start} active={phase === 'open'} onReady={onReady} onClose={close} />}
      </div>
      {onShelf && <About lang={lang} book={b} c={c} action={visitor ? <Join lang={lang} book={bookPath(lang, b)} /> : <button type="button" className="bk-open" onClick={open}>{c.open}</button>} />}
    </div>
  );
}
