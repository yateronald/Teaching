// 13. A whole year seen from one window: four panes, four seasons, and the title painted on the glass.
import { C } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { tulip } from '../greens';
import { Around, Clip } from '../it';
import { WHO } from '../people';
import { flake, leafOf, snow, sunny, gust } from '../sky';
import { G, line } from '../solid';
import { crown, Pigeon } from '../town';
import type { ReactNode } from 'react';

const W = '#ffffff';
const pane = (x: number, y: number, sky: string, hill: string, land: string, tree: ReactNode, more: ReactNode, roof: string = C.brick) => { const d = `M${x} ${y}h218v206h-218z`; return G(<Clip d={d}><g transform={`translate(${x} ${y})`}><path d="M0 0H218V206H0Z" className="t n" fill={sky} style={{ fill: sky }} /><g className="is-on">{f('M0 150Q60 116 130 138T218 124V206H0Z', hill)}{f('M30 176V146H74V176Z', '#fff3d9')}{f('M24 148L52 122L80 148Z', roof)}{f('M46 176V160H57V176Z', C.coral)}{f('M0 176Q100 164 218 178V206H0Z', land)}</g>{tree}{more}</g></Clip>, <path d={d} className="o" />); };
const stump = f('M156 184Q160 150 158 124H168Q168 150 172 184Z', C.oak), ball = (c: string) => G(stump, crown(146, 116, 22, c, 3), crown(182, 116, 22, c, 5), crown(164, 100, 28, c, 7));
export const Saisons = ({ on }: { on: boolean }) => G(
  <Around from={0}><path d="M0 0H500V700H0Z" className="t n" fill="#f6d9a8" style={{ fill: '#f6d9a8' }} /><path d={Array.from({ length: 13 }, (_, i) => `M${i * 42 - 2} 0V700`).join('')} className="l" style={{ stroke: '#ecc686', strokeWidth: 8 }} /><path d="M14 14H486V470H14Z" className="f" fill={W} /></Around>,
  <Around from={0}>
    {pane(28, 28, '#c9dcef', '#eef5fb', W, G(<path d="M163 184V120M163 150L140 126M163 140L188 116M163 124L150 104M163 128L176 98" className="o" style={{ strokeWidth: 5 }} />), G(snow(4, 4, 210, 170, 22, 6), flake(112, 138, 9, 0, 2), flake(196, 84, 8, 10, 2)), W)}
    {pane(254, 28, '#d9f0f7', '#cdeab0', '#a9d98a', ball('#f6b3c0'), G(...[[18, 190], [96, 194], [120, 186], [200, 194]].map(([x, y], i) => <g key={i}>{line(`M${x} ${y + 8}V${y - 4}`, 2)}<circle cx={x} cy={y - 6} r="4.6" className="f" fill={i % 2 ? C.sun : C.coral} /></g>)))}
    {pane(254, 242, '#9ddcf2', '#8fcf6e', '#f0cf6a', ball(C.leaf), G(sunny(36, 100, 11), line('M96 190l4 -12M104 192l2 -13M112 190l6 -12', 2)))}
    {pane(28, 242, '#d9cfe6', '#e0a865', '#cf9156', ball('#ee8a35'), G(gust(10, 120, 0.5, 2.2), ...[[104, 130, 20], [120, 160, 70], [90, 192, 10], [200, 192, 40], [140, 196, -30]].map(([x, y, q], i) => leafOf(x, y, 0.8, ['#ee8a35', '#f2c94c', '#e0663a'][i % 3], q))))}
    <path d="M4 462H496V484H4Z" className="f" fill={W} />
  </Around>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    <text x="250" y="108" fontSize="74" textAnchor="middle" className="mv-paint" fill={C.sun} letterSpacing="-2">Les quatre</text>
    <text x="250" y="324" fontSize="96" textAnchor="middle" className="mv-paint" fill={C.coral} letterSpacing="-2">saisons</text>
  </g>,
  <Around>
    {f('M404 462L410 424H450L456 462Z', C.brick)}{f('M400 418H460V428H400Z', C.brick)}{tulip(430, 420, 34, 1.1, C.coral)}
    {f('M34 590V504Q34 478 62 478H148Q176 478 176 504V590Z', C.leaf)}{f('M50 556H160V590H50Z', '#3d9460')}
    {man({ look: WHO.mamie, x: 96, y: 620, high: 186, mood: 'smile', pose: { n: [-1, -62], h: [0, -28], l: [[17, -28], [17, -4]], m: [[20, -29], [22, -4]], a: [[-9, -44], [10, -44]], b: [[12, -44], [17, -44]], ha: 'fist', hb: 'fist' } })}
    {f('M18 540Q18 528 34 528H46V590H18Z', C.leaf)}
    <path d="M102 538L150 524M104 524L148 544" className="o" style={{ strokeWidth: 3 }} />{f('M122 540Q138 530 148 540L154 584Q138 594 124 586Z', C.coral)}{line('M126 550h22M126 560h24M126 570h25', 1.6)}
    {man({ look: { ...WHO.leo, cut: 'stripes', top: W, more: C.coral, low: C.sea, bare: undefined }, x: 262, y: 606, high: 158, flip: true, mood: 'laugh', pose: { n: [-1, -48], h: [0, -14], l: [[17, -14], [34, -6]], m: [[20, -14], [40, -5]], a: [[-9, -32], [4, -28]], b: [[11, -36], [20, -50]], ha: 'fist', hb: 'point' } })}
    <circle cx="206" cy="584" r="17" className="f" fill={C.coral} />{line('M192 578q14 6 28 0M194 592q12 -8 26 -4M206 567q-6 16 0 34', 1.6)}<path d="M220 594Q250 612 300 600T360 604" className="l" style={{ stroke: C.coral, strokeWidth: 2.4 }} />
    {f('M366 590V520H478V590Z', C.stone)}{line(Array.from({ length: 8 }, (_, i) => `M${378 + i * 13} 526V584`).join(''), 2)}
  </Around>,
  <Pigeon x={338} y={462} s={1.9} flip />,
);
