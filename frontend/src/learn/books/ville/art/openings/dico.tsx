// 15. The next morning: a chest of twenty-six drawers, one for each letter.
import type { ReactNode } from 'react';
import { C, INK } from '../axo';
import { Beast } from '../beasts';
import { f } from '../clothes';
import { man } from '../facade';
import { tulip } from '../greens';
import { Around } from '../it';
import { Mille } from '../mille';
import { star } from '../night';
import { POSES, WHO } from '../people';
import { brolly } from '../sky';
import { G, line } from '../solid';

const W = 66, H = 79, X = 19, Y = 262, HUE = [C.coral, '#f7b53c', C.leaf, C.sea, '#8d6fc4', '#e98aa0', '#3f9c8f'];
/** What sticks out of the drawers that are open. */
const OUT: Partial<Record<string, (x: number, y: number) => ReactNode>> = {
  B: (x, y) => G(line(`M${x + 24} ${y}Q${x + 14} ${y - 50} ${x + 22} ${y - 64}M${x + 42} ${y}Q${x + 50} ${y - 30} ${x + 45} ${y - 44}`, 1.6), <ellipse cx={x + 22} cy={y - 82} rx="15" ry="18" className="f" fill={C.coral} />, <ellipse cx={x + 45} cy={y - 60} rx="13" ry="16" className="f" fill={C.sun} />),
  F: (x, y) => G(tulip(x + 18, y + 20, 50, 0.72, C.coral), tulip(x + 34, y + 20, 62, 0.72, C.sun), tulip(x + 50, y + 20, 48, 0.72, '#e98aa0')),
  L: (x, y) => <Beast id="lapin" x={x + 30} y={y + 30} k={0.72} />,
  P: (x, y) => brolly(x + 34, y - 4, 0.8, C.sea, 14),
  E: (x, y) => G(star(x + 20, y - 8, 15), star(x + 44, y - 18, 17), star(x + 34, y + 6, 12)),
  T: (x, y) => G(<circle cx={x + 21} cy={y - 2} r="15" className="f" fill={C.coral} />, <circle cx={x + 46} cy={y} r="15" className="f" fill="#e0503c" />, f(`M${x + 13} ${y - 15}L${x + 21} ${y - 12}L${x + 29} ${y - 16}L${x + 24} ${y - 9}L${x + 17} ${y - 9}ZM${x + 38} ${y - 13}L${x + 46} ${y - 10}L${x + 54} ${y - 14}L${x + 49} ${y - 7}L${x + 42} ${y - 7}Z`, C.leaf)),
  C: (x, y) => G(f(`M${x + 14} ${y + 10}Q${x + 6} ${y - 26} ${x + 33} ${y - 28}Q${x + 60} ${y - 26} ${x + 52} ${y + 10}Z`, '#e9b94a'), line(`M${x + 20} ${y - 18}Q${x + 26} ${y - 4} ${x + 22} ${y + 8}M${x + 33} ${y - 28}V${y + 8}M${x + 46} ${y - 18}Q${x + 40} ${y - 4} ${x + 44} ${y + 8}`, 2)),
  V: (x, y) => G(<circle cx={x + 33} cy={y} r="28" fill="none" className="o" style={{ strokeWidth: 5 }} />, line(Array.from({ length: 8 }, (_, i) => `M${x + 33} ${y}l${(25 * Math.cos(i * Math.PI / 4)).toFixed(1)} ${(25 * Math.sin(i * Math.PI / 4)).toFixed(1)}`).join(''), 1.4)),
};
const drawer = (ch: string, i: number) => {
  const x = X + (i % 7) * W, y = Y + Math.floor(i / 7) * H, out = OUT[ch], d = out ? 13 : 0, oval = i % 2 === 1, c = HUE[(i * 3 + Math.floor(i / 7)) % 7];
  return <g key={ch}>
    {out && <>{f(`M${x + 4} ${y + 4}H${x + W - 4}V${y + 40}H${x + 4}Z`, '#4a3a4e')}{out(x, y + 22)}{f(`M${x + 4} ${y + 4 + d}L${x - 1} ${y + 9 + d}V${y + 20 + d}H${x + 4}Z`, c)}</>}
    {f(`M${x + 4 - d / 4} ${y + 4 + d * 1.6}H${x + W - 4 + d / 4}V${y + H - 4 + d * 0.5}H${x + 4 - d / 4}Z`, c)}
    {oval ? <ellipse cx={x + W / 2} cy={y + 34 + d} rx="21" ry="16" className="f" fill="#ffffff" /> : f(`M${x + 13} ${y + 19 + d}h40v30h-40z`, '#1f5f95')}
    <text x={x + W / 2} y={y + 42 + d} textAnchor="middle" fontSize="23" className="mv-drawer" fill={oval ? INK : '#ffffff'}>{ch}</text>
    <circle cx={x + W / 2} cy={y + 62 + d * 0.8} r="5" className="f" fill="#f4d58a" />
  </g>;
};
export const Dico = ({ on }: { on: boolean }) => G(
  <Around from={0}><path d="M0 0H500V590H0Z" className="t n" fill="#fdebd3" /><path d="M0 576H500V700H0Z" className="t" fill="#c98e5f" />{line('M0 600H500M0 634H500M120 576V600M330 576V600M220 600V634M420 600V634M70 634V700M290 634V700')}</Around>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    <text x="250" y="98" fontSize="68" textAnchor="middle" className="mv-paint" fill={C.sea} letterSpacing="-2">Le</text>
    <text x="250" y="166" fontSize="68" textAnchor="middle" className="mv-paint" fill={C.coral} letterSpacing="-2">dictionnaire</text>
  </g>,
  <Around from={0}>{f(`M${X - 11} ${Y - 8}H${X + 7 * W + 11}V${Y + 4 * H + 6}H${X - 11}Z`, C.wood)}{f(`M${X - 17} ${Y - 17}H${X + 7 * W + 17}V${Y - 6}H${X - 17}Z`, C.oak)}{f(`M${X - 4} ${Y + 4 * H + 6}h20l-4 14h-12zM${X + 7 * W - 16} ${Y + 4 * H + 6}h20l-4 14h-12z`, C.oak)}{[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(drawer)}
    {f(`M${X + 5 * W + 4} ${Y + 3 * H + 4}h${2 * W - 8}v${H - 8}h-${2 * W - 8}z`, '#8a5f3c')}{[[0, C.coral, 40], [1, C.sun, 50], [2, C.sea, 36]].map(([i, c, h]) => <g key={i as number}><path d={`M${X + 5 * W + 28 + +i * 36} ${Y + 4 * H - 24}l${+i * 5 - 5} -${+h}`} className="o" style={{ strokeWidth: 5 }} /><path d={`M${X + 5 * W + 28 + +i * 36} ${Y + 4 * H - 24}l${+i * 5 - 5} -${+h}`} className="o rd" style={{ strokeWidth: 2.6, stroke: C.wood }} />{f(`M${X + 5 * W + 15 + +i * 36} ${Y + 4 * H - 30}h26v24h-26z`, c as string)}</g>)}</Around>,
  <Around from={0}>{man({ look: WHO.leo, x: 236, y: 306, high: 138, mood: 'laugh', pose: { ...POSES.sit, a: [[-9, -46], [6, -48]], b: [[12, -48], [17, -50]], ha: 'fist', hb: 'fist' } })}{f('M232 248L248 254L266 247V264L248 271L232 265Z', '#ffffff')}{line('M248 254V271')}<g transform="translate(24 189) scale(.245)" style={{ '--k': 2.4 } as React.CSSProperties}><Mille /></g></Around>,
);
