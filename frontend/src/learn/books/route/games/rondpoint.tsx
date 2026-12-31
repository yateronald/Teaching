// Chapter 3: the roundabout from the air. Five exits, five small words.
import type { Given } from '../../inside/types';
import { CarTop } from '../art/car';
import { C, n } from '../art/ink';
import { cx, Game } from '../ui';
import { Lit, Panel, useTurns, type Round } from './shared';

const X = 150, Y = 100, TURN = [2, -44, -90, -136, -182], REACH = [112, 96, 74, 96, 112];
const on = (a: number, d: number, w = 0): [number, number] => { const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [X + c * d - s * w, Y + s * d + c * w]; };
const road = (a: number, w = 13, len = 220) => `M${[on(a, 30, -w), on(a, len, -w), on(a, len, w), on(a, 30, w)].map(q => q.map(n).join(' ')).join('L')}Z`;
const Tarmac = () => (
  <>
    <path d="M0 0H300V206H0Z" fill="#9cc65e" /><path d="M0 0H104L150 100L0 126Z" fill="#b9d26a" /><path d="M196 0H300V96L150 100Z" fill="#8fbd63" /><path d="M0 118L150 100L118 206H0Z" fill="#7fb35c" /><path d="M150 100L300 104V206H196Z" fill="#c8d873" />
    {[90, ...TURN].map(a => <path key={a} d={road(a, 15)} fill="#e8edd6" />)}<circle cx={X} cy={Y} r="58" fill="#e8edd6" />
    {[90, ...TURN].map(a => <path key={a} d={road(a)} fill={C.tar} />)}<circle cx={X} cy={Y} r="56" fill={C.tar} />
    {[90, ...TURN].map(a => <path key={a} d={`M${on(a, 62).map(n).join(' ')}L${on(a, 220).map(n).join(' ')}`} stroke="#fff" strokeWidth="1.500" strokeDasharray="8 6" />)}
    <circle cx={X} cy={Y} r="26" fill="#fff" /><circle cx={X} cy={Y} r="24" fill="#5fa552" /><circle cx={X} cy={Y} r="15" fill="#ffd24a" />{Array.from({ length: 7 }, (_, i) => { const [x, y] = on(i * 51.4, 10); return <circle key={i} cx={n(x)} cy={n(y)} r="3.200" fill={C.red} />; })}<circle cx={X} cy={Y} r="5" fill="#fff" />
    {[[28, 176, 11], [48, 188, 8], [262, 170, 12], [282, 184, 9], [96, 26, 7], [206, 30, 8]].map(([x, y, r]) => <g key={x}><circle cx={x + 3} cy={y + 4} r={r} fill="#5c8a3e" /><circle cx={x} cy={y} r={r} fill={C.leaf} /><circle cx={x - r * 0.25} cy={y - r * 0.25} r={r * 0.6} fill="#63b05c" /></g>)}
  </>
);
export function Rondpoint({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<{ words: string[]; rounds: Round[] }>(data, 'One more time round. Is there an *à* after this verb?'), { words } = ex.data;
  const stop = g.won ? TURN[words.indexOf(String(r.ok))] : 90;
  return (
    <Game g={g} title={ex.title} how={ex.how} className="cg-rond" bravo="Enfin sortis !" after={<div className="cg-stage"><svg viewBox="0 0 300 206" aria-hidden="true"><Tarmac /><CarTop x={272} y={90} s={0.3} a={90} /></svg></div>}>
      <Panel q={r.q} word={String(r.ok)} won={g.won} en={r.en} />
      <div className="cg-stage">
        <svg viewBox="0 0 300 206" aria-hidden="true"><Tarmac /><g className="cg-orbit" style={{ transform: `translate(${X}px, ${Y}px) rotate(${stop}deg)` }}><g transform={`translate(${g.won ? 41 : 78} ${g.won ? 0 : -7})`}><CarTop s={0.3} a={g.won ? 0 : -90} /></g></g></svg>
        <div role="group" aria-label="Exits">{words.map((w, i) => { const [x, y] = on(TURN[i], REACH[i]); return <button key={w} type="button" data-c={w} lang="fr" className={cx('cg-exit-plate', mark(w))} style={{ left: `${n(x / 3)}%`, top: `${n(y / 2.06)}%` }} onClick={() => take(w)}>{w}</button>; })}</div>
      </div>
      <Lit note={note} idle="You can go round as many times as you like. Solange is patient." />
    </Game>
  );
}
