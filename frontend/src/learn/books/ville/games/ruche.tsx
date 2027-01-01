// « Le vol de l'abeille »: it only lands on feminine words. From the bottom of the field up to the hive, one flower in each row.
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { Beast } from '../art/beasts';
import { Thing } from '../art/things-of';
import type { Placed } from '../types';
import { bareOf, cx, GameFrame, Plate } from '../ui';
import type { Play } from '.';
import { order } from './trie';

/** Each row: the right word first. */
export interface RucheData { rows: Placed[][]; say: string }
const nude = (w: Placed) => bareOf(w).replace(/^(le |la |l’|les |un |une )/, ''), HUES = ['#f8bdb5', '#ffe08a', '#cfc0ea', '#bfe4f2'];
const Flower = ({ c }: { c: string }) => <svg viewBox="-50 -32 100 64" preserveAspectRatio="none" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={34 * Math.cos(i * 0.628)} cy={20 * Math.sin(i * 0.628)} rx="15" ry="11" fill={c} stroke="#1b2a5c" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />)}<ellipse rx="39" ry="20" fill="#fffdf4" stroke="#1b2a5c" strokeWidth="1.6" vectorEffect="non-scaling-stroke" /></svg>;
export function Ruche({ data }: Given) {
  const ex = data as Play, { rows, say } = ex.data as RucheData, g = useRounds(ex.id, ex.total), now = Math.min(g.at, rows.length - 1), missed = rows[now].find(w => w.id === g.bad[g.bad.length - 1]);
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-ruche" after={<ul className="mv-colis-said is-two">{rows.map(r => <li key={r[0].id}><Thing scene={r[0].at} id={r[0].id} pad={2} /><Plate w={r[0]} /></li>)}</ul>}>
      <ol className="mv-field">{rows.map((r, i) => { const here = i === g.at, done = i < g.at || (here && g.won); return (
        <li key={r[0].id} className={cx(here && 'is-here', done && 'is-done')}>{order(r, r[0].id + i).map((w, k) => <button type="button" key={w.id} data-id={w.id} disabled={!here || g.won || g.bad.includes(w.id)} onClick={() => { if (w === r[0]) g.win(w); else g.miss(w.id); }} className={cx(done && w === r[0] && 'is-on', here && g.bad.includes(w.id) && 'is-off')}><Flower c={HUES[(i * 3 + k) % 4]} /><span lang="fr" className={nude(w).length > 7 ? 'is-long' : undefined}>{typo(nude(w))}</span>{done && w === r[0] && (i === g.at - (g.won ? 0 : 1)) && <svg viewBox="-60 -98 122 104" className="mv-bee" aria-hidden="true"><Beast id="abeille" x={0} y={0} /></svg>}</button>)}</li>
      ); }).reverse()}</ol>
      <p className="mv-why" role="status">{g.won ? <><Plate w={rows[now][0]} /> {rows[now][0].en}</> : missed ? <><Plate w={missed} />: {say}</> : `Row ${g.at + 1} of ${g.total}, from the bottom.`}</p>
    </GameFrame>
  );
}
