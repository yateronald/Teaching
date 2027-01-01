// How to spend the hour of the reading paper.
import { useDraft } from '../../store';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Hour, Pass } from '../art/heure';
import { Picture } from '../art/kit';
import { Head, Page } from '../ui';

export interface HourData { title: string; lead: string; parts: { name: string; min: number; what: string; t: string }[]; hint: string }
export function HourPage({ data, arg }: Given) {
  const d = data as HourData, [now, set] = useDraft(`${arg}/hour`, ''), at = now ? Number(now) : -1, x = d.parts[at], choose = (i: number) => set(i === at ? '' : String(i));
  return (
    <Page side="eye" className="eq-hour">
      <Head fr={d.title} en={d.lead} />
      <div className="eq-hour-art eq-wide"><Picture box="0 0 300 212" draw={Hour(d.parts.map(p => p.min), at, choose)} /></div>
      <ol>{d.parts.map((p, i) => <li key={p.name}><button type="button" aria-pressed={i === at} onClick={() => choose(i)}><b>{p.name}</b><small>{p.min} min</small></button></li>)}</ol>
      <section aria-live="polite">{x ? <><h4>{typo(x.what)}</h4><p><Rich text={x.t} /></p></> : <p>{typo(d.hint)}</p>}</section>
    </Page>
  );
}
export interface PassData { title: string; lead: string; rows: { fr: string; when: string; t: string }[]; foot: string }
export function Passes({ data }: Given) {
  const d = data as PassData;
  return (
    <Page side="eye" className="eq-passes">
      <Head fr={d.title} en={d.lead} />
      <ol>{d.rows.map((r, i) => <li key={r.fr}><div><Picture box="0 0 100 78" draw={Pass(i)} /></div><section><h4><span lang="fr">{typo(r.fr)}</span><small>{r.when}</small></h4><p><Rich text={r.t} /></p></section></li>)}</ol>
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}
