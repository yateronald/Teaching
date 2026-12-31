// Chapter 1: three lanes, and the words painted on them. The car takes the one that finishes the sentence.
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { CarBack } from '../art/car';
import { C, dark } from '../art/ink';
import { Cloud, Fir, Lamp, Along } from '../art/kit';
import { dashes, strip, type Lay } from '../art/road';
import { cx, Game } from '../ui';
import { Lit, Panel, useTurns, type Round } from './shared';

export function Voies({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<{ lanes: string[]; rounds: Round[] }>(data, 'Read what comes after the gap, then change lanes.'), { lanes } = ex.data, n = lanes.length, ok = Number(r.ok);
  const l: Lay = { x: 150, y: 46, w: 330, h: 124 }, mid = (i: number) => (2 * i + 1) / n - 1;
  const lane = g.won ? ok : (n - 1) / 2;
  return (
    <Game g={g} title={ex.title} how={ex.how} className="cg-voies" after={<div className="cg-voies-end"><svg viewBox="0 0 300 120" aria-hidden="true"><path d="M0 0H300V120H0Z" fill={C.sky} /><path d="M0 60H300V120H0Z" fill={C.leaf} /><path d={strip({ ...l, y: 52, h: 68 }, -1, 1, 1, 30)} fill={C.tar} /><path d={dashes({ ...l, y: 52, h: 68 }, 0)} fill="#fff" /><CarBack x={150} y={112} s={0.5} /></svg></div>}>
      <Panel q={r.q} word={lanes[ok]} won={g.won} en={r.en} />
      <div className="cg-voies-road">
        <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M0 0H300V50H0Z" fill={C.sky} /><Cloud x={52} y={26} s={0.42} /><Cloud x={240} y={18} s={0.36} /><path d="M0 46Q50 22 108 38T210 32T300 44V60H0Z" fill={dark(C.leaf, 0.1)} /><path d="M0 46H300V170H0Z" fill={C.leaf} />
          <path d={strip(l, -1.06, 1.06, 0.9, 30)} fill={dark(C.leaf, 0.3)} /><path d={strip(l, -1, 1, 0.9, 30)} fill={C.tar} />
          <path d={strip(l, -0.985, -0.96, 0.9, 30) + strip(l, 0.96, 0.985, 0.9, 30)} fill="#fff" />{lanes.slice(1).map((w, i) => <path key={w} d={dashes(l, (2 * (i + 1)) / n - 1, { from: 0.9, to: 12, gap: 0.5, len: 0.28, half: 0.012 })} fill="#fff" />)}
          <Along l={l} u={-1.2} at={[2.6, 3.8, 6]} size={1.05}>{p => <Fir {...p} />}</Along><Along l={l} u={1.16} at={[2.3, 3.4, 5.2]} size={0.9}>{p => <Lamp {...p} flip />}</Along>
        </svg>
        <div role="group" aria-label="Lanes" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>{lanes.map((w, i) => <button key={w} type="button" data-c={i} lang="fr" className={mark(i)} onClick={() => take(i)}><span>{typo(w)}</span></button>)}</div>
        <svg viewBox="-64 -120 128 126" className={cx('cg-voies-car', g.won && 'is-gone')} style={{ left: `${50 + mid(lane) * 47}%` }} aria-hidden="true"><CarBack /></svg>
      </div>
      <Lit note={note} idle="The panel lights up when you have chosen." />
    </Game>
  );
}
