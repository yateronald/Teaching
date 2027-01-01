// The radio: a report cut into its pieces, a fact between its causes and what follows, and figures one can count.
import { useDraft } from '../../store';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { SCENES } from '../art';
import { n1 } from '../art/engrave';
import { Picture } from '../art/kit';
import type { CrowdData, CutData, LinkData } from '../types';
import { cx, Fr, Head, Page, Wave } from '../ui';

export function Cut({ data, arg }: Given) {
  const d = data as CutData, [at, set] = useDraft(`${arg}/cut`, '0'), total = d.parts.reduce((n, p) => n + p.s.fr.length, 0);
  return (
    <Page side="ear" className="eq-cut">
      <Head fr={d.title} en={d.lead} />
      <div className="eq-cut-strip eq-wide">{d.parts.map((p, i) => <button key={p.label} type="button" aria-pressed={String(i) === at} onClick={() => set(String(i))} style={{ flexGrow: p.s.fr.length / total }} aria-label={p.label}><Wave text={p.s.fr} wide={(320 * p.s.fr.length) / total} high={60} /><b>{i + 1}</b></button>)}</div>
      <ol>{d.parts.map((p, i) => <li key={p.label} className={cx(String(i) === at && 'is-now')} onClick={() => set(String(i))}><b>{i + 1}</b><div><h4 lang="fr">{typo(p.label)}</h4><Fr s={p.s} en={String(i) === at} /><p lang="fr">{typo(p.ask)}</p></div></li>)}</ol>
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}

export function Links({ data }: Given) {
  const d = data as LinkData, s = SCENES[d.art];
  return (
    <Page side="ear" className="eq-links">
      <Head fr={d.title} en={d.lead} />
      <ul>{d.before.map(x => <li key={x.fr}><Fr s={x} /></li>)}</ul>
      <div className="eq-links-art eq-wide"><Picture box={s.box} draw={s.draw} wavy={s.wavy} /><p><Fr s={d.fact} en={false} /></p></div>
      <ul className="is-after">{d.after.map(x => <li key={x.fr}><Fr s={x} /></li>)}</ul>
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}

const SMALL = 'M0 -22C3 -22 4.600 -19.500 4.200 -17C4 -15 2.800 -13.800 2 -13.400C5 -12.600 6.600 -10.500 7 -6L8 6H3.600L3 16H-3L-3.600 6H-8L-7 -6C-6.600 -10.500 -5 -12.600 -2 -13.400C-2.800 -13.800 -4 -15 -4.200 -17C-4.600 -19.500 -3 -22 0 -22Z';
/** Ten people make a hundred. The gold line says where the hundred is. */
export function Crowd({ data }: Given) {
  const d = data as CrowdData;
  return (
    <Page side="ear" className="eq-crowd">
      <Head fr={d.title} en={d.lead} />
      <ol>{d.rows.map(r => <li key={r.s.fr}><div><Fr s={r.s} /><small>{typo(r.note)}</small></div>
        <svg viewBox="-12 -27 250 50" aria-hidden="true">{Array.from({ length: Math.max(r.of ?? 10, Math.ceil(r.n)) }, (_, i) => { const full = i + 1 <= r.n + 0.01, part = !full && i < r.n; return <g key={i} transform={`translate(${n1(i * 19)} 0)`}><path d={SMALL} className={full ? 'is-in' : part ? 'is-part' : ''} />{full && <path d="M-5 -4H5M-5.600 0H5.600M-6 4H6" className="is-lines" />}</g>; })}{!r.of && <path d="M180.500 -26V20" className="is-hundred" />}</svg>
      </li>)}</ol>
    </Page>
  );
}
