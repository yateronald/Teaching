// « Book progress »: what the learner has read, practised and written in the
// books, on all their devices. The last book first, shown by the edge of its
// pages; then the time, what has just been finished, and each book by chapter.
import { useId, useMemo, useState, type ReactNode } from 'react';
import { CheckCircleOutlined, ClockCircleOutlined, DownOutlined, EditOutlined, FileTextOutlined, FormOutlined, LockOutlined, ReadOutlined, TrophyOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { dateTag } from '../../locale/core';
import { accountPath } from '../account/paths';
import { useAccount } from '../account/store';
import { dayKey } from '../habits/model';
import { bookProgressPath, booksPath, hubPath } from '../paths';
import { Crumbs } from '../shell';
import type { Lang } from '../types';
import { UI } from '../ui';
import { useMounted } from '../useMounted';
import { EmptyState, PageHead } from '../workspace/Page';
import { PageSkeleton } from '../workspace/Skeleton';
import { useFreeChapters } from './access';
import { booksCopy, type BooksCopy } from './copy';
import { bookPath } from './catalog';
import { useShelf, type OnShelf } from './shelf';
import { Standing } from './Standing';
import type { Mark, MarkChapter } from './store';
import './library.css';
import './progress.css';

interface Common { lang: Lang; c: BooksCopy }
/** A book that has been opened since its pages are counted. */
type Read = OnShelf & { mark: Mark & { chapters: MarkChapter[] } };
const isRead = (i: OnShelf): i is Read => i.opened && !!i.mark?.chapters?.length;

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
const readIn = (pages: string) => pages.split('1').length - 1;
const pagesOf = (i: Read) => { const all = i.mark.chapters.map(ch => ch.pages).join(''); return { read: readIn(all), total: all.length }; };
/** Never 100 before the last page, nor 0 after the first one. */
const percent = (n: number, total: number) => (!n || !total ? 0 : n >= total ? 100 : Math.min(99, Math.max(1, Math.round((n / total) * 100))));

const DAY = 86400000;
const atNoon = (key: string) => new Date(`${key}T12:00:00`);
function words({ lang, c }: Common) {
  const p = c.progress;
  const short = (d: Date) => d.toLocaleDateString(dateTag(lang), { day: 'numeric', month: 'short' });
  const today = dayKey(new Date()), yesterday = dayKey(new Date(atNoon(today).getTime() - DAY));
  return {
    short,
    day: (d: Date) => { const k = dayKey(d); return k === today ? p.today : k === yesterday ? p.yesterday : short(d); },
    /** The same day, in the middle of a sentence. */
    since: (d: Date) => { const k = dayKey(d); return k === today ? p.today.toLowerCase() : k === yesterday ? p.yesterday.toLowerCase() : short(d); },
    long: (d: Date) => d.toLocaleDateString(dateTag(lang), { weekday: 'long', day: 'numeric', month: 'long' }),
    time: (seconds: number) => {
      const m = Math.round(seconds / 60), h = Math.floor(m / 60);
      return !h ? p.minutes(seconds > 0 ? Math.max(1, m) : 0) : m % 60 ? `${p.hours(h)} ${p.minutes(m % 60)}` : p.hours(h);
    },
  };
}

/* ── The last book, and the edge of its pages ───────────────────────────── */

/** The pages of a chapter as one sees them on the edge of a closed book, the ones that have been read in the colour of its cloth. */
function Pages({ pages }: { pages: string }) {
  const runs = pages.match(/0+|1+/g) ?? [];
  return <span className={`bk-edge-pages${pages.length > 30 ? ' is-long' : ''}`} style={{ '--n': pages.length } as React.CSSProperties}>{runs.map((r, i) => <i key={i} className={r[0] === '1' ? 'is-read' : undefined} style={{ flexGrow: r.length }} />)}</span>;
}

/** From this many pages on, one no longer sees the light between two of them. */
const THICK = 150;
function Edge({ item, lang, c, rest }: Common & { item: Read; /** What the line says while no chapter is pointed at. */ rest: ReactNode }) {
  const p = c.progress;
  const { chapters, pos } = item.mark;
  const [on, setOn] = useState<string | null>(null);
  const seen = chapters.find(ch => ch.id === on);
  const figures = (ch: MarkChapter) => `${p.pages(readIn(ch.pages), ch.pages.length)}${ch.total ? `, ${p.exercises(ch.done, ch.total)}` : ''}`;
  return (
    <div className={`bk-edge${sum(chapters.map(ch => ch.pages.length)) > THICK ? ' is-thick' : ''}`} onPointerLeave={() => setOn(null)}>
      <ol>
        {chapters.map(ch => (
          <li key={ch.id} style={{ flexGrow: ch.pages.length }}>
            <Link to={bookPath(lang, item.book)} state={{ open: true, at: `c:${ch.id}` }} aria-label={`${ch.name}: ${figures(ch)}`}
              onPointerEnter={() => setOn(ch.id)} onFocus={() => setOn(ch.id)} onBlur={() => setOn(null)}>
              <Pages pages={ch.pages} />
              {pos?.chapter === ch.id && <b className="bk-edge-ribbon" style={{ left: `${((Math.max(0, pos.page) + 0.5) / ch.pages.length) * 100}%` }} aria-hidden="true" />}
              <span aria-hidden="true">{ch.mark}</span>
            </Link>
          </li>
        ))}
      </ol>
      <p aria-hidden={!!seen}>{seen ? <><em lang={seen.en ? undefined : 'fr'}>{seen.name}</em>: {figures(seen)}</> : rest}</p>
    </div>
  );
}

function LastBook({ item, lang, c }: Common & { item: Read }) {
  const p = c.progress;
  const { book, mark } = item;
  const { read, total } = pagesOf(item);
  const at = mark.chapters.find(ch => ch.id === mark.pos?.chapter);
  const to = bookPath(lang, book);
  return (
    <section className={`bk-now ${book.look}`} aria-labelledby="bk-now-h">
      <Link to={to} className="bk-now-book" tabIndex={-1} aria-hidden="true"><Standing item={item} /></Link>
      <div className="bk-now-text">
        <h2 id="bk-now-h"><span className="bk-hush">{p.last}</span><span lang="fr">{book.title}{book.more && <small>{book.more}</small>}</span></h2>
        <p className="bk-now-read"><strong>{percent(read, total)}<small>%</small></strong> {p.ofBook}</p>
        <Link to={to} state={{ open: true }} className="bk-now-go">{c.goOn}</Link>
      </div>
      <Edge item={item} lang={lang} c={c} rest={at ? <>{c.ribbon} <em lang={at.en ? undefined : 'fr'}>{at.name}</em>, {p.pageOf(Math.max(0, mark.pos!.page) + 1, at.pages.length)}</> : p.pages(read, total)} />
    </section>
  );
}

/* ── The time ───────────────────────────────────────────────────────────── */

interface Bar { key: string; name: string; tick: string; seconds: number }
/** The steps of the scale, in minutes. */
const STEPS = [5, 10, 15, 20, 30, 60, 120, 180, 240, 360, 600];

function Time({ days, ...common }: Common & { days: Record<string, number> }) {
  const p = common.c.progress;
  const [range, setRange] = useState<'days' | 'weeks'>('days');
  const [on, setOn] = useState<number | null>(null);
  const w = words(common);
  const today = atNoon(dayKey(new Date()));
  const back = (n: number, from = today) => new Date(from.getFullYear(), from.getMonth(), from.getDate() - n, 12);
  let bars: Bar[];
  if (range === 'days') bars = Array.from({ length: 14 }, (_, i) => {
    const d = back(13 - i);
    return { key: dayKey(d), name: i > 11 ? w.day(d) : w.long(d), tick: i === 13 ? p.today : w.short(d), seconds: days[dayKey(d)] ?? 0 };
  });
  else {
    const monday = back((today.getDay() + 6) % 7);
    bars = Array.from({ length: 13 }, (_, i) => {
      const d = back((12 - i) * 7, monday);
      return { key: dayKey(d), name: i === 12 ? p.thisWeek : p.weekOf(w.short(d)), tick: i === 12 ? p.thisWeek : w.short(d), seconds: sum(Array.from({ length: 7 }, (_, j) => days[dayKey(back(-j, d))] ?? 0)) };
    });
  }
  const total = sum(bars.map(b => b.seconds));
  const first = bars[0].key;
  const count = Object.entries(days).filter(([d, s]) => d >= first && s > 0).length;
  const most = Math.max(...bars.map(b => b.seconds)) / 60;
  const step = STEPS.find(s => most / s <= 4) ?? Math.ceil(most / 240) * 60;
  const top = Math.max(2, Math.ceil(most / step)) * step;
  const lines = Array.from({ length: top / step + 1 }, (_, i) => i * step);
  const shown = on !== null ? bars[on] : null;
  const move = (e: React.KeyboardEvent) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (e.key === 'Escape') setOn(null);
    if (!by) return;
    e.preventDefault();
    setOn(n => Math.min(bars.length - 1, Math.max(0, n === null ? bars.length - 1 : n + by)));
  };
  return (
    <section className="ws-panel bk-time" aria-labelledby="bk-time-h">
      <header>
        <div><h2 id="bk-time-h">{p.reading}</h2><p>{total ? p.onDays(w.time(total), count) : p.noTime}</p></div>
        <div className="ws-seg" role="group" aria-label={p.reading}>
          {(['days', 'weeks'] as const).map(r => <button key={r} type="button" aria-pressed={range === r} onClick={() => { setRange(r); setOn(null); }}>{r === 'days' ? p.twoWeeks : p.threeMonths}</button>)}
        </div>
      </header>
      <div className="bk-chart" style={{ '--bars': bars.length } as React.CSSProperties}>
        <div className="bk-chart-scale" aria-hidden="true">{lines.map(m => <span key={m} style={{ bottom: `${(m / top) * 100}%` }}>{m && m % 60 === 0 && step >= 60 ? p.hours(m / 60) : p.minutes(m)}</span>)}</div>
        <div className="bk-chart-plot" role="group" tabIndex={0} aria-label={`${p.reading}: ${total ? p.onDays(w.time(total), count) : p.noTime}`} onKeyDown={move} onBlur={() => setOn(null)} onPointerLeave={() => setOn(null)}>
          {lines.map(m => <i key={m} style={{ bottom: `${(m / top) * 100}%` }} aria-hidden="true" />)}
          <ol>
            {bars.map((b, i) => (
              <li key={b.key} className={on === i ? 'is-on' : undefined} onPointerEnter={() => setOn(i)} onPointerDown={() => setOn(i)}>
                {b.seconds > 0 && <b style={{ height: `${Math.max(1.5, (b.seconds / 60 / top) * 100)}%` }} aria-hidden="true" />}
                <span className="bk-hush">{b.name}: {w.time(b.seconds)}</span>
              </li>
            ))}
          </ol>
          {shown && <p className={`bk-chart-tip${on! < 3 ? ' is-first' : on! > bars.length - 4 ? ' is-last' : ''}`} style={{ left: `${((on! + 0.5) / bars.length) * 100}%`, bottom: `${Math.min(100, (shown.seconds / 60 / top) * 100)}%` }} role="status"><strong>{w.time(shown.seconds)}</strong> {shown.name}</p>}
        </div>
        <ol className="bk-chart-ticks" aria-hidden="true">{bars.map((b, i) => <li key={b.key}>{(bars.length - 1 - i) % 3 === 0 && <span>{b.tick}</span>}</li>)}</ol>
      </div>
    </section>
  );
}

/* ── What has just been finished ────────────────────────────────────────── */

interface Event { key: string; t: number; icon: ReactNode; title: string; fr?: boolean; what: string; item: Read; at: string }

function eventsOf(item: Read, c: BooksCopy): Event[] {
  const p = c.progress;
  const { chapters, finished = [], texts = [] } = item.mark;
  const id = item.book.id;
  return [
    ...finished.map((f): Event => ({ key: `${id}x${f.id}`, t: f.t, icon: <CheckCircleOutlined />, title: f.title, what: `${p.exercise(f.right, f.of)}${f.about ? ` · ${f.about}` : ''}`, item, at: `x:${f.id}` })),
    ...texts.map((x): Event => ({ key: `${id}t${x.id}`, t: x.t, icon: <FormOutlined />, title: x.title, fr: true, what: p.text(x.words), item, at: `s:${x.sheet}` })),
    // A chapter is finished with its last exercise.
    ...chapters.filter(ch => ch.total && ch.done === ch.total).map((ch): Event => ({ key: `${id}c${ch.id}`, t: Math.max(0, ...finished.filter(f => f.chapter === ch.id).map(f => f.t)) + 1, icon: <TrophyOutlined />, title: ch.name, fr: !ch.en, what: readIn(ch.pages) === ch.pages.length ? p.chapterDone : p.allDone, item, at: `c:${ch.id}` })),
  ];
}

const LATELY = 6;
function Lately({ items, ...common }: Common & { items: Read[] }) {
  const { lang, c } = common;
  const p = c.progress;
  const w = words(common);
  const list = items.flatMap(i => eventsOf(i, c)).sort((a, b) => b.t - a.t).slice(0, LATELY);
  return (
    <section className="ws-panel bk-lately" aria-labelledby="bk-lately-h">
      <h2 id="bk-lately-h">{p.lately}</h2>
      {!list.length ? <p className="bk-lately-none">{p.nothing}</p> : (
        <ul>
          {list.map(e => (
            <li key={e.key}>
              <Link to={bookPath(lang, e.item.book)} state={{ open: true, at: e.at }}>
                <i aria-hidden="true">{e.icon}</i>
                <span><strong lang={e.fr ? 'fr' : undefined}>{e.title}</strong><small>{e.what}</small></span>
                <time dateTime={new Date(e.t).toISOString()}>{w.day(new Date(e.t))}</time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* ── Book by book ───────────────────────────────────────────────────────── */

function Cover({ item }: { item: OnShelf }) {
  const { book, mark } = item;
  return <span className={`bk-tiny ${book.look}`} aria-hidden="true"><span className="bk-stand-cover"><book.art.Cover won={book.wins.map((_, i) => !!mark?.won[i])} /></span></span>;
}

/** `free`: how many chapters of the book are free; `null` for a reader who has them all. */
function BookRow({ item, open, free, ...common }: Common & { item: OnShelf; open: boolean; free: number | null }) {
  const { lang, c } = common;
  const p = c.progress;
  const w = words(common);
  const { book } = item;
  const title = <strong lang="fr">{book.title}{book.more && <> <span>{book.more}</span></>}</strong>;
  if (!isRead(item)) return (
    <li className="bk-mine-row is-new">
      <Cover item={item} />
      <div className="bk-mine-title">{title}<small>{item.opened && item.mark ? p.opened(w.since(new Date(item.mark.at))) : item.opened ? null : p.never}</small></div>
      <Link className="ws-btn is-ghost" to={bookPath(lang, book)} state={{ open: true }}>{item.ribbon ? c.goOn : c.open}</Link>
    </li>
  );
  const { mark } = item;
  const { read, total } = pagesOf(item);
  const time = sum(Object.values(item.days));
  return (
    <li className={book.look}>
      <details open={open}>
        <summary className="bk-mine-row">
          <Cover item={item} />
          <div className="bk-mine-title">{title}<small>{time > 0 && <span>{w.time(time)} {p.time}</span>}<span>{p.opened(w.since(new Date(mark.at)))}</span></small></div>
          <p className="bk-mine-figures"><span>{p.pages(read, total)}</span><span>{p.exercises(mark.done, mark.total)}</span></p>
          <b>{percent(read, total)}%</b>
          <DownOutlined aria-hidden />
        </summary>
        <table>
          <thead><tr><th scope="col">{p.chapter}</th><th scope="col"><ReadOutlined aria-hidden /> <span className="bk-hush">{p.pagesRead(2, total)}</span></th><th scope="col"><EditOutlined aria-hidden /> <span className="bk-hush">{p.exercisesDone(2, mark.total)}</span></th></tr></thead>
          <tbody>
            {mark.chapters.map((ch, i) => {
              const n = readIn(ch.pages);
              const whole = n === ch.pages.length && ch.done === ch.total;
              return (
                <tr key={ch.id}>
                  <th scope="row"><Link to={bookPath(lang, book)} state={{ open: true, at: `c:${ch.id}` }}><i>{ch.mark}</i><span lang={ch.en ? undefined : 'fr'}>{ch.name}</span>{whole && <CheckCircleOutlined aria-label={p.chapterDone} />}{free !== null && i >= free && <LockOutlined aria-label={c.needsPremium} title={c.needsPremium} />}</Link></th>
                  <td><Pages pages={ch.pages} /><span>{p.pages(n, ch.pages.length)}</span></td>
                  <td>{ch.total ? p.exercises(ch.done, ch.total) : '–'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </details>
    </li>
  );
}

/* ── The page ───────────────────────────────────────────────────────────── */

function Kpi({ icon, value, name }: { icon: ReactNode; value: ReactNode; name: string }) {
  return <div className="ws-kpi"><i aria-hidden="true">{icon}</i><div><b>{value}</b><span>{name}</span></div></div>;
}

export function BookProgress({ lang }: { lang: Lang }) {
  const c = booksCopy(lang);
  const p = c.progress;
  const { user, status } = useAccount();
  const mounted = useMounted();
  const { items, state } = useShelf();
  const free = useFreeChapters();
  const id = useId();
  const read = useMemo(() => items.filter(isRead).sort((a, b) => b.mark.at - a.mark.at), [items]);
  if (mounted && status !== 'unknown' && !user) return (
    <div className="lp-wrap ws-section bk-lib">
      <header className="bk-lib-head">
        <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [c.title, booksPath(lang)], [p.title]]} />
        <h1>{p.guest}</h1><p>{p.guestSub}</p>
        <p className="bk-sign-in"><Link className="lp-btn lp-btn-primary" to={accountPath('signIn', lang, bookProgressPath(lang))}>{p.signIn}</Link></p>
      </header>
    </div>
  );
  const totals = read.map(pagesOf);
  const pages = sum(totals.map(t => t.read));
  const done = sum(read.map(i => i.mark.done));
  const texts = sum(read.map(i => i.mark.texts?.length ?? 0));
  const days: Record<string, number> = {};
  for (const i of items) for (const [d, s] of Object.entries(i.days)) days[d] = (days[d] ?? 0) + s;
  const common = { lang, c };
  const w = words(common);
  return (
    <div className="lp-wrap ws-section bk-lib bk-progress">
      <PageHead title={p.title} sub={p.sub}><Link className="ws-btn is-ghost" to={booksPath(lang)}><ReadOutlined aria-hidden /> {p.all}</Link></PageHead>
      {!mounted || state === 'loading' ? <PageSkeleton lang={lang} kind="report" title={false} /> : <>
        {state === 'alone' && <p className="bk-alone" role="status">{p.alone}</p>}
        {!read.length ? (
          <EmptyState icon={<ReadOutlined />} title={p.none} text={p.noneSub}><Link className="ws-btn is-primary" to={booksPath(lang)}>{p.choose}</Link></EmptyState>
        ) : <>
          <LastBook {...common} item={read[0]} />
          <div className="ws-kpis">
            <Kpi icon={<ClockCircleOutlined />} value={w.time(sum(Object.values(days)))} name={p.time} />
            <Kpi icon={<FileTextOutlined />} value={pages} name={p.pagesRead(pages, sum(totals.map(t => t.total)))} />
            <Kpi icon={<CheckCircleOutlined />} value={done} name={p.exercisesDone(done, sum(read.map(i => i.mark.total)))} />
            <Kpi icon={<FormOutlined />} value={texts} name={p.written(texts)} />
          </div>
          <div className="bk-two"><Time {...common} days={days} /><Lately {...common} items={read} /></div>
          <section aria-labelledby={id}>
            <div className="ws-sub"><h2 id={id}>{p.yours}</h2><p>{p.yoursSub}</p></div>
            <ul className="bk-mine">{[...read, ...items.filter(i => !isRead(i))].map((i, n) => <BookRow key={i.book.id} {...common} item={i} open={n === 0} free={free(i.book)} />)}</ul>
          </section>
        </>}
      </>}
    </div>
  );
}
