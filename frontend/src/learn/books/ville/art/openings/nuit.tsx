// 14. Nine in the evening, on the roof: the title is written with lamps.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around } from '../it';
import { burst, moon, NAVY, star, twinkle, WALLS } from '../night';
import { POSES, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const FLAME = '#ffd76a', tower = (x: number, y: number, w: number, c: string, n: number, k: number, flat?: boolean) => <g key={x}>{f(`M${x} 620V${y}H${x + w}V620Z`, c)}{flat ? f(`M${x - 4} ${y - 8}H${x + w + 4}V${y}H${x - 4}Z`, '#8ea0cf') : f(`M${x - 6} ${y}L${x + w / 2} ${y - 36}L${x + w + 6} ${y}Z`, '#7c3f58')}{Array.from({ length: n * 6 }, (_, i) => <path key={i} d={`M${x + 9 + (i % n) * ((w - 10) / n)} ${y + 14 + Math.floor(i / n) * 30}h11v17h-11z`} className="f" fill={(i * 7 + k) % 5 < 3 ? FLAME : '#26356f'} style={{ strokeWidth: 1.2 }} />)}</g>;
export const Nuit = ({ on }: { on: boolean }) => <g className="is-night">{G(
  <Around from={0}><path d="M0 0H500V700H0Z" className="k" style={{ fill: NAVY, stroke: 'none' }} />{twinkle(70, 6, 6, 488, 380, 31)}{moon(452, 48, 32)}{star(40, 40, 10)}{star(462, 176, 8)}{star(30, 210, 7)}{burst(74, 288, 44, C.coral)}{burst(416, 290, 52, '#8fd38a', 16)}
    {[[-8, 372, 70, 0, 3, 1], [62, 404, 64, 1, 3, 2], [126, 366, 74, 2, 3, 3], [200, 410, 62, 3, 2, 0], [262, 376, 70, 4, 3, 4], [332, 412, 66, 0, 3, 1], [398, 368, 110, 1, 4, 2]].map(([x, y, w, c, n, k], i) => tower(x, y, w, WALLS[c], n, k, i % 3 === 1))}</Around>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    <text x="250" y="136" fontSize="106" textAnchor="middle" className="mv-paint mv-neon" fill={C.sun} letterSpacing="-2">La nuit</text>
    <text x="250" y="238" fontSize="106" textAnchor="middle" className="mv-paint mv-neon" fill={C.coral} letterSpacing="-2">tombe</text>
  </g>,
  <Around from={0}>{f('M-9 700V566L40 486H460L509 566V700Z', C.brick)}{f('M22 478H478V494H22Z', '#e08a62')}<path d={Array.from({ length: 6 }, (_, r) => Array.from({ length: 15 }, (_, i) => `M${-10 + i * 36 + (r % 2) * 18} ${508 + r * 24}q2 15 18 15t18 -15`).join('')).join('')} className="l" style={{ stroke: INK }} /></Around>,
  <Around>
    {man({ look: WHO.lucien, x: 116, y: 530, high: 168, mood: 'smile', pose: { ...POSES.sit, a: [[-10, -46], [2, -38]], b: [[12, -44], [18, -34]] } })}
    {man({ look: { ...WHO.leo }, x: 214, y: 514, high: 128, mood: 'laugh', pose: { ...POSES.sit, b: [[14, -62], [24, -76]], hb: 'point' } })}
    {man({ look: WHO.zelie, x: 296, y: 528, high: 166, mood: 'smile', pose: { ...POSES.sit, a: [[-9, -46], [4, -38]], b: [[10, -46], [14, -36]] } })}
    {f('M394 486V428H436V486Z', '#a8512f')}{f('M388 416H442V430H388Z', '#e8e0ef')}{line('M408 408q-8 -10 0 -20t0 -20M422 408q-8 -10 0 -20t0 -18', 2)}
  </Around>,
  <Pigeon x={62} y={480} s={1.9} />,
)}</g>;
