// The picture with numbers: facets, and what they make together.
import { tone } from './people';

/** Number, depth, corners. The number is written in the middle of the largest ones. */
const FACETS: [number, number, string][] = [
  [1, 6, '52,14 84,58 60,84'], [1, 6, '248,14 216,58 240,84'], [2, 8, '58,34 76,58 62,72'], [2, 8, '242,34 224,58 238,72'],
  [3, 5, '84,58 150,52 128,92 60,84'], [3, 4, '216,58 150,52 172,92 240,84'], [4, 6, '128,92 150,52 172,92 150,132'],
  [5, 2, '60,84 128,92 104,118 40,122'], [5, 1, '240,84 172,92 196,118 260,122'], [5, 1, '40,122 104,118 124,152 86,158'], [5, 2, '260,122 196,118 176,152 214,158'],
  [4, 7, '128,92 150,132 124,152 104,118'], [4, 7, '172,92 150,132 176,152 196,118'], [6, 9, '136,152 164,152 150,172'], [3, 5, '150,132 124,152 136,152 164,152 176,152'],
  [1, 3, '86,158 124,152 136,152 150,172 128,184'], [1, 2, '214,158 176,152 164,152 150,172 172,184'],
];
const EYES = ['104,104 122,106 112,114', '196,104 178,106 188,114'];
const middle = (p: string) => { const q = p.split(' ').map(x => x.split(',').map(Number)); return [q.reduce((a, x) => a + x[0], 0) / q.length, q.reduce((a, x) => a + x[1], 0) / q.length + 3]; };
/** `on`: the numbers already painted. */
export function Fox({ on }: { on: number[] }) {
  const all = on.length >= 6;
  return (
    <svg className="nu-fox" viewBox="34 10 232 178" aria-hidden="true">
      {FACETS.map(([n, t, p], i) => { const [x, y] = middle(p), done = on.includes(n); return <g key={i}><polygon points={p} fill={done ? tone(t) : '#fff'} stroke={done ? tone(t) : tone(4)} strokeWidth={done ? 0.6 : 1} strokeLinejoin="round" />{!done && <text x={x} y={y} textAnchor="middle" fontSize="9.500" fontWeight="600" fill={tone(8)}>{n}</text>}</g>; })}
      <g opacity={all ? 1 : 0} style={{ transition: 'opacity .6s' }}>{EYES.map(p => <polygon key={p} points={p} fill={tone(9)} />)}<circle cx="114" cy="107" r="1.500" fill="#fff" /><circle cx="188" cy="107" r="1.500" fill="#fff" /></g>
    </svg>
  );
}
