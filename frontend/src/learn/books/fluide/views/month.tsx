// The thirty days: a line that winds down the page, one point for each day. The day one has
// touched is written under it: what to do, where it is in the book, a tick, and a line to oneself.
import { useEffect, useState } from 'react';
import { chime } from '../../../audio';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useNote } from '../../store';
import { trace } from '../art/trace';
import type { MonthData } from '../types';
import { sayDay, today } from './chart';
import { classes, Head, Page } from './ui';

const at = (i: number): [number, number] => { const row = Math.floor(i / 10), k = i % 10; return [15 + (row % 2 ? 9 - k : k) * 30, 15 + row * 30 + (k % 2 ? 2.4 : -2.4)]; };
/** The points from one day to another; at the end of a row, the line turns round. */
function way(from: number, to: number) {
  const list: string[] = [];
  for (let i = from; i <= to; i++) {
    const [x, y] = at(i);
    list.push(`${x},${y}`);
    if (i < to && i % 10 === 9) { const right = Math.floor(i / 10) % 2 === 0; list.push(`${right ? 296 : 4},${y + 13}`); }
  }
  return list.length > 1 ? trace(list.join(' ')) : '';
}

function DayNote({ n }: { n: number }) {
  const [text, write] = useNote(`daynote:${n}`);
  return <label><span>One line to yourself</span><textarea rows={2} value={text} onChange={e => write(e.target.value)} maxLength={300} spellCheck={false} placeholder="A block, a word, a surprise…" /></label>;
}

export function Month({ arg, data }: Given) {
  const { head, days } = data as MonthData;
  const { go } = useNav();
  /** `1:2026-12-30 2:2026-12-31`: the days that are done, and when. */
  const [text, write] = useNote('days');
  const done = new Map(text.split(' ').filter(Boolean).map(d => { const [n, when] = d.split(':'); return [Number(n), when] as const; }));
  const next = days.find(d => !done.has(d.n))?.n ?? 0;
  const [picked, pick] = useDraft('month/day', '');
  const [rang, ring] = useState(false);
  useEffect(() => { if (rang) { chime(done.size === days.length ? 'done' : 'right'); ring(false); } }, [rang, done.size, days.length]);
  const n = Number(picked) || next || days.length, day = days[n - 1], when = done.get(n);
  const far = Math.max(0, ...done.keys());
  const tick = () => {
    if (when) done.delete(n); else done.set(n, today());
    write([...done].sort((a, b) => a[0] - b[0]).map(d => d.join(':')).join(' '));
    pick(String(n));
    if (!when) ring(true);
  };
  return (
    <Page className="fl-month" of={arg}>
      <Head kicker={`${done.size} of ${days.length}`} title={head} />
      <div className="fl-month-map">
        <svg viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true"><path d={way(0, days.length - 1)} className="is-left" />{far > 1 && <path d={way(0, far - 1)} className="is-done" />}</svg>
        {days.map((d, i) => <button key={d.n} type="button" style={{ left: `${at(i)[0] / 3}%`, top: `${at(i)[1] / 0.9}%` }} aria-pressed={d.n === n} aria-label={`Day ${d.n}${done.has(d.n) ? ', done' : ''}`} className={classes(done.has(d.n) && 'is-done', d.n === next && 'is-next')} onClick={() => pick(String(d.n))}>{d.n}</button>)}
      </div>
      <section className="fl-day" aria-live="polite">
        <h4><small>Day {n}</small><span lang="fr">{typo(day.name)}</span></h4><p className="fl-soft">{typo(day.en)}</p>
        <ul>{day.todo.map(([time, what]) => <li key={what}><b>{time}</b><span><Rich text={what} /></span></li>)}</ul>
        <p className="fl-day-to">{day.to?.map(([id, name]) => <button key={id} type="button" className="bk-link" onClick={() => go(id)}>{typo(name)}</button>)}</p>
        <DayNote key={n} n={n} />
        <div className="fl-buttons">
          <button type="button" className={classes('fl-btn', !!when && 'is-plain')} onClick={tick}>{when ? 'Take the tick off' : 'Done for today'}</button>
          {when && <span className="fl-soft">Done on {sayDay(when)}.</span>}
          {when && next > 0 && next !== n && <button type="button" className="bk-link" onClick={() => pick(String(next))}>Go to day {next}</button>}
          {!next && <button type="button" className="bk-link" onClick={() => go('trente-bilan')}>Thirty days! Draw your second line</button>}
        </div>
      </section>
    </Page>
  );
}
