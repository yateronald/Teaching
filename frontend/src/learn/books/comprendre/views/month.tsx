// Chapter 14: thirty days, a lantern for each; and the sheet where the two estimates meet the goal.
import { useRef } from 'react';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useNote } from '../../store';
import { Ice } from '../art/matin';
import { Picture } from '../art/kit';
import { estimate, LIMITS, useSitting, WORTH } from '../games/sitting';
import { cx, Head, Page } from '../ui';
import { Mark } from './result';

export interface MonthData { title: string; days: string; lead: string; from: number; rows: { fr: string; t: string; to?: string[]; rest?: true }[] }
const sway = (i: number) => 1.9 + 0.85 * Math.sin(i * 1.15 + 0.5);
export function MonthPage({ data }: Given) {
  const d = data as MonthData, [kept, keep] = useNote('trente/days'), { go, pageOf } = useNav(), on = (i: number) => kept[d.from + i] === '1', n = d.rows.filter((_, i) => on(i)).length;
  const touch = (i: number) => keep(Array.from({ length: 30 }, (_, k) => (k === d.from + i ? (on(i) ? '0' : '1') : kept[k] === '1' ? '1' : '0')).join(''));
  const H = d.rows.length * 100, way = d.rows.map((_, i) => [sway(i) * 10, 50 + i * 100]), line = `M${way[0][0]} -40V30` + way.slice(1).map(([x, y], i) => `C${way[i][0]} ${way[i][1] + 46} ${x} ${y - 46} ${x} ${y}`).join('') + `L${way[way.length - 1][0]} ${H + 30}`;
  return (
    <Page bleed className="eq-month">
      <header><h3 lang="fr">{typo(d.title)}</h3><p><b lang="fr">{d.days}</b> {typo(d.lead)}</p></header>
      <div className="eq-days">
        <svg viewBox={`0 0 40 ${H}`} preserveAspectRatio="none" aria-hidden="true"><path d={line} /></svg>
        <ol>{d.rows.map((r, i) => (
          <li key={r.fr} className={cx(on(i) && 'is-lit', r.rest && 'is-rest')}>
            <button type="button" className="eq-day" aria-pressed={on(i)} aria-label={`Day ${d.from + i + 1}: done`} onClick={() => touch(i)} style={{ marginLeft: `${(sway(i) - 1.3).toFixed(2)}em` }}>
              <svg viewBox="0 0 26 34" aria-hidden="true"><path d="M8 7C7 0 19 0 18 7" /><path d="M4 11L8 7H18L22 11Z" /><path className="eq-pane" d="M5 11H21V30H5Z" /><path d="M3 30H23V33H3Z" /></svg><b>{d.from + i + 1}</b>
            </button>
            <div><h4 lang="fr">{typo(r.fr)}</h4><p><Rich text={r.t} /></p></div>
            <nav>{r.to?.map(s => <button type="button" key={s} onClick={() => go(s)} aria-label={`To page ${pageOf(s)}`}>{pageOf(s)}</button>)}</nav>
          </li>
        ))}</ol>
      </div>
      <div className="eq-ice" aria-hidden="true"><Picture box="0 0 300 44" draw={Ice(n / d.rows.length)} at="xMidYMax slice" wavy /></div>
    </Page>
  );
}

interface SumsData { title: string; lead: string; ask: string; papers: { side: 'ear' | 'eye'; fr: string; id: string; sheet: string }[]; foot: string }
/** What a gap is worth, in questions. */
const gap = (n: number) => { const q = Math.ceil(n / WORTH.B2); return `${q === 1 ? 'one more right answer' : `${q} more right answers`} at level B2`; };
function Sum({ x, goal }: { x: SumsData['papers'][number]; goal: number }) {
  const box = useRef<HTMLElement>(null), s = useSitting(x.id, box, false), { go, pageOf } = useNav(), v = estimate(s), line = LIMITS[x.side].find(k => k[1] === goal)?.[0];
  return (
    <section ref={box} className={`is-${x.side}`}>
      <h4><span lang="fr">{x.fr}</span><small>{s.handed ? `${s.right} of ${s.n}` : 'not taken yet'}</small></h4>
      <Mark v={s.handed ? v : undefined} side={x.side} goal={line} />
      {s.handed ? <p>{line === undefined ? 'Choose a goal above: a flag will be planted on the ruler.' : v >= line ? <>NCLC {goal === 10 ? '10 or more' : goal} begins at <b>{line}</b>. You are <b>{v - line || 'just'}</b> {v - line ? 'points above it' : 'there'}: keep a margin, for the nerves.</> : <>NCLC {goal === 10 ? '10 or more' : goal} begins at <b>{line}</b>: {line - v} points to find, or about {gap(line - v)}.</>}</p>
        : <p>{line === undefined ? 'The estimate will be written here after the mock test.' : <>NCLC {goal === 10 ? '10 or more' : goal} begins at <b>{line}</b>. Your estimate will be written here after the mock test.</>} <button type="button" className="eq-link" onClick={() => go(x.sheet)}>To the test, page {pageOf(x.sheet)}</button></p>}
    </section>
  );
}
export function Sums({ data }: Given) {
  const d = data as SumsData, [goal, aim] = useNote('trente/goal');
  return (
    <Page side="eye" className="eq-sums">
      <Head fr={d.title} en={d.lead} />
      <fieldset className="eq-goal"><legend>{typo(d.ask)}</legend>{[4, 5, 6, 7, 8, 9, 10].map(k => <button key={k} type="button" aria-pressed={goal === String(k)} aria-label={`NCLC ${k}${k === 10 ? ' or more' : ''}`} onClick={() => aim(goal === String(k) ? '' : String(k))}>{k === 10 ? '10+' : k}</button>)}</fieldset>
      {d.papers.map(x => <Sum key={x.id} x={x} goal={Number(goal)} />)}
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}
