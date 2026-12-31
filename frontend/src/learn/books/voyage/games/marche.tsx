// Chapter 4: a walk on the map of a town, from corner to corner, with what people say.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { P } from '../art/ink';
import type { Who } from '../art/people';
import { THINGS } from '../art/things';
import type { Said } from '../types';
import { cx, Rounded } from '../ui';
import { Ask } from './ask';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Data { start: string; rounds: (Said & { who: Who; ok: string; word: string })[] }
const X: Record<string, number> = { A: 46, B: 116, C: 186, D: 256 }, Y: Record<string, number> = { 1: 40, 2: 94, 3: 148, 4: 202, 5: 280 };
const spot = (id: string): [number, number] => [X[id[0]], Y[id[1]]];
/** What stands near each corner: where, and how far from it. */
const MARKS: [string, string, number, number, number?][] = [['feu', 'C3', 17, -17, 0.42], ['pharmacie', 'B3', -20, 20], ['parc', 'B1', -2, -24], ['eglise', 'D1', -24, 24], ['arret', 'D3', 22, 20], ['boulangerie', 'D2', 23, 0], ['fontaine', 'A2', 0, 0, 0.5], ['hotel', 'A4', -21, -19], ['metro', 'C5', 28, 4], ['poste', 'C1', -21, 23, 0.46], ['kiosque', 'B4', 21, -19, 0.46], ['eglise', 'A4', 38, 78, 0.4]];

function Town({ at, from, heading, bad, done, hit }: { at: string; from: string[]; heading: number; bad?: string[]; done?: string; hit?: (id: string) => void }) {
  const [x, y] = spot(at), trail = [...from, at].map(spot);
  return (
    <svg viewBox="0 0 300 304" className="vy-town" role="group" aria-label="The map of the town">
      <path d="M0 0H300V304H0Z" fill="#efe3c8" />
      <path d="M0 0H97V31H0ZM0 49H37V85H0Z" fill="#b9cf92" /><path d="M55 49H107V85H55Z" fill="#b9cf92" />
      <path d="M0 226Q80 214 160 226T300 222V256Q220 262 150 254T0 260Z" fill={P.sea} /><path d="M20 236H60M96 240H140M214 238H244M30 249H52M232 249H280" stroke="#69a9c2" strokeWidth="2.400" />
      {/* the streets */}
      <path d="M0 40H300M0 94H300M0 148H300M0 202H300M0 280H300M46 0V212M116 0V212M186 0V304M256 0V212M46 270V304M116 270V304M256 270V304M46 200V290" stroke="#fffdf6" strokeWidth="17" fill="none" />
      <path d="M178 216H194V266H178ZM38 212H54V268H38Z" fill={P.stone} /><path d="M176 214V268M196 214V268M36 212V268M56 212V268" stroke={P.woodD} strokeWidth="2.400" />
      <circle cx="46" cy="94" r="25" fill="#fffdf6" />
      {MARKS.map(([id, c, dx, dy, k]) => { const [a, b] = spot(c); return <g key={id + c} transform={`translate(${a + dx} ${b + dy}) scale(${k ?? 0.52})`}>{THINGS[id]}</g>; })}
      <path d={`M${trail.map(p => p.join(' ')).join('L')}`} fill="none" stroke="var(--tone)" strokeWidth="4.600" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="1 8" />
      {hit && Object.keys(X).flatMap(a => Object.keys(Y).map(b => a + b)).filter(id => id !== at).map(id => { const [a, b] = spot(id); return (
        <g key={id} role="button" tabIndex={0} data-c={id} className={cx('vy-corner', bad?.includes(id) && 'is-bad', done === id && 'is-ok')} aria-label={`Corner ${id}`} onClick={() => hit(id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(id); } }}><circle cx={a} cy={b} r="20" fill="transparent" /><circle cx={a} cy={b} r="7.500" className="vy-corner-dot" /></g>
      ); })}
      <g className="vy-pin" style={{ transform: `translate(${x}px, ${y}px)` }}><circle r="12.500" fill="var(--tone)" /><path d="M0 -8.500L6 5.500L0 2L-6 5.500Z" fill="#fff" transform={`rotate(${heading})`} /></g>
    </svg>
  );
}
export function Marche({ data }: Given) {
  const ex = data as Play<Data>, { start, rounds } = ex.data;
  const g = useRounds(ex.id, ex.total);
  const route = [start, ...rounds.map(r => r.ok)], now = Math.min(g.at + (g.won ? 1 : 0), ex.total), r = rounds[Math.min(g.at, ex.total - 1)];
  const [ax, ay] = spot(route[Math.max(0, now - 1)]), [bx, by] = spot(route[now]);
  const heading = now === 0 ? 0 : bx > ax ? 90 : bx < ax ? 270 : by > ay ? 180 : 0;
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-walk" bravo="On y est !" after={<Town at={route[ex.total]} from={route.slice(0, ex.total)} heading={180} />}>
      <Ask who={r.who} line={r} g={g} word={r.word} />
      <Town at={route[now]} from={route.slice(0, now)} heading={heading} bad={g.bad} done={undefined} hit={id => { if (g.won) return; if (id === r.ok) g.win({ fr: r.word }); else g.miss(id); }} />
    </Rounded>
  );
}
