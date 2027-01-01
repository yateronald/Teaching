// Reading fast: a timetable under the glass, the small ads and what they hide.
import { useLayoutEffect, useRef } from 'react';
import { chime } from '../../../audio';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { answer, useDraft } from '../../store';
import { BANDS } from '../art/bands';
import { Picture } from '../art/kit';
import type { GlassData, PinsData, SweepData, Table } from '../types';
import { cx, Fr, Head, Page, Restart, useSeries } from '../ui';

const Grid = ({ table, cell }: { table: Table; cell: (r: number, c: number, text: string) => React.ReactNode }) => (
  <table className="eq-times" lang="fr"><caption>{typo(table.head)}</caption><thead><tr><td />{table.cols.map((c, i) => <th key={c} scope="col" data-at={`-1.${i}`}>{typo(c)}</th>)}</tr></thead>
    <tbody>{table.rows.map(([name, ...cells], r) => <tr key={name}><th scope="row" data-at={`${r}.-1`}>{typo(name)}</th>{cells.map((x, c) => <td key={c} data-at={`${r}.${c}`}>{cell(r, c, x)}</td>)}</tr>)}</tbody>
  </table>
);

const Lens = () => <svg viewBox="-30 -30 78 78"><path d="M19 19L42 42" stroke="#191b22" strokeWidth="10" strokeLinecap="round" /><path d="M20 20L41 41" stroke="#8a5a2e" strokeWidth="6.500" strokeLinecap="round" /><circle r="25" fill="#f4d48c" fillOpacity=".28" stroke="#191b22" strokeWidth="6" /><circle r="25" fill="none" stroke="#c8953a" strokeWidth="3" /><path d="M-15 -9Q-10 -17 -2 -18" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" /></svg>;
/** Four moves of the eye. The glass goes where the eye should go. */
export function Glass({ data, arg }: Given) {
  const d = data as GlassData, [at, set] = useDraft(`${arg}/glass`, '0'), box = useRef<HTMLDivElement>(null), lens = useRef<HTMLDivElement>(null), now = d.steps[Number(at)], key = Array.isArray(now.at) ? now.at.join('.') : now.at;
  useLayoutEffect(() => {
    const put = () => {
      const b = box.current, l = lens.current, x = b?.querySelector<HTMLElement>(`[data-at="${key}"]`);
      if (!b || !l || !x) return;
      let [left, top] = [x.offsetWidth / 2, x.offsetHeight / 2];
      for (let e: HTMLElement | null = x; e && e !== b; e = e.offsetParent as HTMLElement | null) { left += e.offsetLeft; top += e.offsetTop; }
      l.style.transform = `translate(${left}px, ${top}px)`;
    };
    put();
    const w = new ResizeObserver(put);
    if (box.current) w.observe(box.current);
    return () => w.disconnect();
  }, [key]);
  return (
    <Page side="eye" className="eq-glass">
      <Head fr={d.title} en={d.lead} />
      <div className="eq-glass-box" ref={box}>
        <p className="eq-glass-q" lang="fr"><span data-at="q">{typo(d.q)}</span><small lang="en">{typo(d.en)}</small></p>
        <Grid table={d.table} cell={(_, __, x) => typo(x)} />
        <p className="eq-times-note" lang="fr">{d.table.notes.map((n, i) => <span key={n} data-at={i ? undefined : 'note'}>{typo(n)}</span>)}</p>
        <div ref={lens} className="eq-lens" aria-hidden="true"><Lens /></div>
      </div>
      <ol className="eq-glass-steps">{d.steps.map((s, i) => <li key={s.t}><button type="button" aria-pressed={String(i) === at} onClick={() => set(String(i))}><b>{i + 1}</b><span><strong>{typo(s.t)}</strong> {typo(s.more)}</span></button></li>)}</ol>
    </Page>
  );
}

type Play = Extract<Exercise, { kind: 'play' }>;
/** One question, one box of the timetable. */
export function Sweep({ data }: Given) {
  const ex = data as Play, { tables, rounds } = ex.data as SweepData, s = useSeries(ex.id, rounds.length), r = rounds[s.at], given = r ? s.given(s.at) : undefined, table = r && tables[r.t], wide = table ? table.cols.length : 1;
  const pick = (k: number) => { if (given) return; s.stay(); const ok = k === r.at[0] * wide + r.at[1]; chime(ok ? 'right' : 'wrong'); answer(ex.id, { [s.at]: ok ? 'right' : 'help', [`p${s.at}`]: String(k) }); };
  return (
    <Page side="eye" ex={ex.id} className="eq-sweep" state={`${s.at}.${given ?? ''}`}>
      <header><p className="eq-no">Exercise <span>{s.done} of {rounds.length}</span></p><h3 lang="fr">{typo(ex.title)}</h3><p>{typo(ex.how)}</p></header>
      {r ? <>
        <p className="eq-glass-q" lang="fr"><span>{typo(r.q[0])}</span>{given && <small lang="en">{typo(r.q[1])}</small>}</p>
        <Grid table={table} cell={(y, x, text) => { const k = y * wide + x, ok = k === r.at[0] * wide + r.at[1]; return text === '–' ? '–' : <button type="button" disabled={!!given} onClick={() => pick(k)} className={cx(given && (ok ? 'is-right' : s.picked(s.at) === k && 'is-wrong'))}>{typo(text)}</button>; }} />
        <p className="eq-times-note" lang="fr">{table.notes.map(n => <span key={n}>{typo(n)}</span>)}</p>
        {given && <div className="eq-verdict-row"><p><b>{given === 'right' ? 'Exactly.' : 'No.'}</b> <Rich text={r.why} /></p><button type="button" className="eq-btn" onClick={() => s.go(s.next < 0 ? rounds.length : s.next)}>{s.next < 0 ? 'See the result' : 'Next'}</button></div>}
      </> : <><div className="eq-end-lens" aria-hidden="true"><Lens /></div><Restart id={ex.id} s={s} /></>}
    </Page>
  );
}

/** A cork board. Each paper says it all, once it is turned over. */
export function Pins({ data, arg }: Given) {
  const d = data as PinsData, [open, set] = useDraft(`${arg}/pins`, ''), seen = open ? open.split(',') : [];
  return (
    <Page side="eye" className="eq-pins">
      <Head fr={d.title} en={d.lead} />
      <div className="eq-cork eq-wide"><div aria-hidden="true"><Picture box="100 6 100 40" draw={BANDS.annonce} /></div>
        <ul>{d.pins.map((x, i) => { const on = seen.includes(String(i)); return <li key={x.short}><button type="button" aria-expanded={on} onClick={() => set((on ? seen.filter(v => v !== String(i)) : [...seen, String(i)]).join(','))}>{on ? <Fr s={x.full} /> : <span className="eq-short" lang="fr">{typo(x.short)}</span>}</button></li>; })}</ul>
      </div>
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}
