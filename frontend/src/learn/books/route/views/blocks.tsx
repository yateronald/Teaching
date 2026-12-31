// The pieces a lesson is made of: rules on their signs, roads that divide, sentences seen
// from above, places painted on the ground, wrong turns.
import type { ReactNode } from 'react';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { PICTURES } from '../art/picList';
import { Sign } from '../art/signs';
import type { ForkData, LaneRow, ParkData, Rule, Said, Skid, Way } from '../types';
import { cx, Fr, Say } from '../ui';

export const Examples = ({ rows }: { rows: Said[] }) => <ul className="cg-said">{rows.map(r => <li key={r.fr}><Fr s={r} /></li>)}</ul>;
export const SaidRows = ({ data }: Given) => { const { rows, cols } = data as { rows: Said[]; cols?: number }; return <div className={cx(!!cols && 'cg-cols')} style={cols ? { ['--n' as string]: cols } : undefined}><Examples rows={rows} /></div>; };

/** One rule: its sign, what it says, and how it sounds. */
export function Signs({ data, part = 0 }: Given) {
  const { rules } = data as { rules: Rule[] }, r = rules[part];
  return (
    <div className={cx('cg-rule', `is-${r.k}`, part === rules.length - 1 && 'is-end')}>
      <Sign k={r.k} pic={r.pic} word={r.word} />
      <div><p className="cg-rule-t"><Rich text={r.t} /></p>{r.d && <p className="cg-rule-d"><Rich text={r.d} /></p>}{r.ex && <Examples rows={r.ex} />}</div>
    </div>
  );
}

const TAR = '#3b3e45';
/** The road that comes from the top and divides: one lane for each column under it. */
function Delta({ n }: { n: number }) {
  const at = (i: number) => (300 / n) * (i + 0.5);
  return (
    <svg viewBox="0 0 300 62" preserveAspectRatio="none" className="cg-delta" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => <path key={i} d={`M150 -4V8C150 40 ${at(i)} 22 ${at(i)} 66`} fill="none" stroke={TAR} strokeWidth="26" />)}
      {Array.from({ length: n }, (_, i) => <path key={i} d={`M150 -4V8C150 40 ${at(i)} 22 ${at(i)} 66`} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="7 6" />)}
    </svg>
  );
}
const WayText = ({ w, children }: { w: Way; children?: ReactNode }) => <><p className="cg-way-to" lang="fr"><span>{typo(w.to)}</span></p>{children}<p className="cg-way-t"><Rich text={w.t} /></p><Examples rows={w.ex} />{w.d && <p className="cg-rule-d"><Rich text={w.d} /></p>}</>;
export function Fork({ data }: Given) {
  const d = data as ForkData;
  return <div className="cg-fork"><p className="cg-trunk"><Rich text={d.trunk} /></p><Delta n={d.ways.length} /><div style={{ gridTemplateColumns: `repeat(${d.ways.length}, 1fr)` }}>{d.ways.map(w => <section key={w.to}><WayText w={w} /></section>)}</div></div>;
}
/** A road that goes down the page, and an exit for each way. */
export function Exits({ data, part = 0 }: Given) {
  const d = data as ForkData, w = d.ways[part], last = part === d.ways.length - 1;
  return (
    <div className={cx('cg-exit', part === 0 && 'is-first', last && 'is-last')}>
      {part === 0 && <p className="cg-trunk"><Rich text={d.trunk} /></p>}
      <svg viewBox="0 0 60 60" preserveAspectRatio="none" aria-hidden="true"><path d="M20 0V14Q20 30 44 30H62" fill="none" stroke={TAR} strokeWidth="16" vectorEffect="none" /><path d="M20 0V14Q20 30 44 30H62" fill="none" stroke="#fff" strokeWidth="1.600" strokeDasharray="6 5" /></svg>
      <section className="cg-way-row"><WayText w={w} /></section>
    </div>
  );
}

/** A sentence seen from above. */
export function Lanes({ data, part = 0 }: Given) {
  const r = (data as { rows: LaneRow[] }).rows[part];
  return (
    <div className="cg-lane">
      <p className="cg-lane-road" lang="fr">{r.road.split('|').map((w, i) => { const t = w.trim(); return t.startsWith('**') ? <b key={i}>{typo(t.slice(2, -2))}</b> : t.startsWith('~') ? <s key={i}>{typo(t.slice(1, -1))}</s> : <span key={i}>{typo(t)}</span>; })}</p>
      <p className="cg-lane-say"><span className="cg-en"><Rich text={r.en} />{r.v && <Say s={r} />}</span></p>
    </div>
  );
}
/** Places painted on the ground. */
export function Park({ data }: Given) {
  const d = data as ParkData, n = d.cols ?? d.bays.length;
  return <div className="cg-park" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>{d.bays.map(b => <section key={b.head}><h4 lang="fr">{typo(b.head)}</h4>{b.en && <small>{typo(b.en)}</small>}<ul>{b.items.map(([fr, en]) => <li key={fr}><span lang="fr"><Rich text={fr} /></span>{en && <small>{typo(en)}</small>}</li>)}</ul></section>)}</div>;
}
/** A wrong turn: the marks of the tyres, then the right road. */
export function Skids({ data, part = 0 }: Given) {
  const r = (data as { rows: Skid[] }).rows[part];
  return <div className="cg-skid"><p className="cg-bad" lang="fr"><i aria-hidden="true">×</i><s>{typo(r.bad)}</s></p><p className="cg-good"><Fr s={r.good} /></p>{r.why && <p className="cg-rule-d"><Rich text={r.why} /></p>}</div>;
}
/** A drawing across the page. */
export function Art({ arg }: Given) {
  const it = PICTURES[arg];
  if (!it) return null;
  const Pic = it.art;
  return <div className="cg-art"><svg viewBox={it.box ?? '0 0 300 130'} preserveAspectRatio="xMidYMid slice" aria-hidden="true"><Pic /></svg></div>;
}
