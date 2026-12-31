// The game of the goose, with a worm: each right answer throws the die, and Monsieur Ver goes on
// towards his glass.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Art } from '../art/card';
import { A, C, Ty, X } from '../art/ink';
import { Worm } from '../art/worm';
import { cx, Rounded } from '../ui';
import type { Play } from './ask';

interface Data { /** The pictures on the squares where he stops. */ rounds: { q: string; en: string; pick: string[]; ok: number; why: string; /** How far the die sends him, and what is drawn there. */ go: number; pic: string }[] }
/** The squares, in a spiral: 8 along the top, 3 down, 7 back, 2 up, 6 inside. */
const WAY: [number, number][] = [...Array.from({ length: 8 }, (_, i) => [i, 0]), [7, 1], [7, 2], [7, 3], ...Array.from({ length: 7 }, (_, i) => [6 - i, 3]), [0, 2], [0, 1], ...Array.from({ length: 6 }, (_, i) => [i + 1, 1])] as [number, number][];
const TINT = ['w', 'gl', 'yl', 'rl', 'bl', 'vl'], PIPS: Record<number, [number, number][]> = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
function Board({ stops, at, die, happy }: { stops: Map<number, string>; at: number; die: number; happy?: boolean }) {
  const [cx0, cy0] = WAY[Math.min(at, WAY.length - 1)];
  return (
    <svg viewBox="-3 -3 326 186" className="hm-board" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <X d="M-2 -2H322V182H-2Z" f="yl" />
      {WAY.map(([x, y], i) => <g key={i}><X d={`M${x * 40 + 1.5} ${y * 45 + 1.5}h37v42h-37Z`} f={TINT[i % TINT.length]} w={1.1} />{stops.has(i) ? <svg x={x * 40 + 4} y={y * 45 + 6} width="32" height="32" viewBox="0 0 100 100"><Art pic={stops.get(i)!} /></svg> : <Ty x={x * 40 + 20} y={y * 45 + 29} s={17}>{i + 1}</Ty>}</g>)}
      <X d="M41.5 91.5H278.5V133.5H41.5Z" f="g" p="dw" /><Ty x={150} y={119} s={22} f="w">Arrivée</Ty>
      <svg x="236" y="90" width="44" height="44" viewBox="0 0 100 100"><Art pic="glass" /></svg>
      <A x={66} y={113} r={-8}><X d="M-13 -11Q-13 -13 -11 -13H11Q13 -13 13 -11V11Q13 13 11 13H-11Q-13 13 -13 11Z" f="w" />{(PIPS[die] ?? []).map(([x, y], i) => <C key={i} x={x * 6.4} y={y * 6.4} r={2.5} f="r" w={0} />)}</A>
      <g className="hm-pawn" style={{ transform: `translate(${cx0 * 40 + 17}px, ${cy0 * 45 + 41}px)` }}><A s={0.62} thin={0.9}><Worm tail={false} eyes={happy ? 'shut' : 'open'} /></A></g>
    </svg>
  );
}
export function Oie({ data }: Given) {
  const ex = data as Play<Data>, { rounds } = ex.data;
  const g = useRounds(ex.id, ex.total), at = Math.min(g.at, ex.total - 1), r = rounds[at], last = g.bad.length ? r.pick[Number(g.bad[g.bad.length - 1])] : undefined;
  const sums = rounds.map((_, i) => rounds.slice(0, i + 1).reduce((n, x) => n + x.go, 0)), stops = new Map(rounds.map((x, i) => [sums[i], x.pic] as const).filter(x => x[0] < WAY.length));
  const n = g.at + (g.won ? 1 : 0), here = n ? sums[Math.min(n, rounds.length) - 1] : 0;
  return (
    <Rounded g={g} title={ex.title} how={ex.how} on="tone" className="hm-goose" bravo="À la vôtre !" after={<Board stops={stops} at={WAY.length - 1} die={6} happy />}>
      <Board stops={stops} at={here} die={g.won ? r.go : g.at ? rounds[g.at - 1].go : 1} happy={g.won} />
      <div className="hm-ask-one"><p lang="fr">{typo(r.q.split('___')[0])}{g.won ? <b>{r.pick[r.ok]}</b> : <i className="hm-hole" />}{typo(r.q.split('___')[1] ?? '')}</p><small>{typo(r.en)}</small></div>
      <ul className="hm-picks">{r.pick.map((w, i) => { const bad = g.bad.includes(String(i)); return <li key={w}><button type="button" data-c={i} lang="fr" disabled={bad} className={cx(bad && 'is-bad', g.won && i === r.ok && 'is-ok')} onClick={() => { if (i === r.ok) g.win(); else g.miss(i); }}>{typo(w)}</button></li>; })}</ul>
      <p className="hm-says" role="status">{g.won ? <Rich text={r.why} /> : last ? <Rich text={`*${last}* does not get him any further. Try again.`} /> : `Square ${here + 1} of ${WAY.length}.`}</p>
    </Rounded>
  );
}
