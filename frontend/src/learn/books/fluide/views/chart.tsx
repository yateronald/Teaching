// The curve of the reader: after each time spoken against the clock, how many long stops in a minute.
import { useNav } from '../../inside/nav';
import { useNote } from '../../store';
import { trace } from '../art/trace';
import { Head, Page } from './ui';

/** `day`: 2026-12-30. */
export interface Try { day: string; secs: number; stops: number }
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export function useTries(): [Try[], (secs: number, stops: number) => void] {
  const [text, write] = useNote('tries');
  const list = text.split(' ').filter(Boolean).map(s => { const [day, secs, stops] = s.split('|'); return { day, secs: Number(secs), stops: Number(stops) }; });
  return [list, (secs, stops) => write([...text.split(' ').filter(Boolean), `${today()}|${secs}|${stops}`].slice(-120).join(' '))];
}
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const sayDay = (day: string) => { const [, m, d] = day.split('-').map(Number); return `${d} ${MONTHS[m - 1]}`; };
const rate = (t: Try) => Math.min(12, (t.stops * 60) / Math.max(10, t.secs));

export function Courbe() {
  const { go } = useNav();
  const [tries] = useTries();
  const last = tries.slice(-24);
  const W = 520, H = 250, x = (i: number) => (last.length < 2 ? W / 2 : 14 + (i / (last.length - 1)) * (W - 28)), y = (t: Try) => 12 + (H - 24) * (1 - rate(t) / 12);
  const best = tries.reduce((a, t) => Math.max(a, t.stops === 0 ? t.secs : 0), 0);
  const total = Math.round(tries.reduce((a, t) => a + t.secs, 0) / 60);
  return (
    <Page className="fl-curve">
      <Head kicker="Ma courbe" title="Your line, from the first try to the last" how={last.length ? 'Each point is one time you spoke against the clock: the lower the line, the fewer the long stops.' : 'Nothing here yet. Each time you speak against the clock, a point is added, and the line starts.'} />
      <div className="fl-curve-chart">
        <p><span>12</span><span>6</span><span>0</span></p>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={last.length ? `Long stops in a minute, over ${last.length} tries: from ${rate(last[0]).toFixed(1)} to ${rate(last[last.length - 1]).toFixed(1)}` : 'An empty chart'}>
          <path d={`M0 12H${W}M0 ${H / 2}H${W}M0 ${H - 12}H${W}`} className="is-grid" />
          {last.length > 1 && <path d={trace(last.map((t, i) => `${x(i).toFixed(1)},${y(t).toFixed(1)}`).join(' '))} className="is-curve" />}
        </svg>
        {last.map((t, i) => <i key={i} style={{ left: `${(x(i) / W) * 100}%`, top: `${(y(t) / H) * 100}%` }} title={`${sayDay(t.day)}: ${t.stops} in ${t.secs} seconds`} />)}
      </div>
      <p className="fl-curve-foot">{last.length > 0 && <><span>{sayDay(last[0].day)}</span><span>long stops in a minute</span><span>{sayDay(last[last.length - 1].day)}</span></>}</p>
      <dl className="fl-curve-facts">
        <div><dt>{tries.length}</dt><dd>{tries.length === 1 ? 'time you have spoken' : 'times you have spoken'}</dd></div>
        <div><dt>{total}</dt><dd>{total === 1 ? 'minute in all' : 'minutes in all'}</dd></div>
        <div><dt>{best ? `${best} s` : '–'}</dt><dd>your longest time without a long stop</dd></div>
      </dl>
      <p className="fl-soft">Three pages feed it: <button type="button" className="bk-link" onClick={() => go('lancer-parler')}>the first clock</button>, <button type="button" className="bk-link" onClick={() => go('fil-raconter')}>the story told three times</button>, <button type="button" className="bk-link" onClick={() => go('vie-situation')}>the real-life cards</button>.</p>
    </Page>
  );
}
