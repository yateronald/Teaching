// Chapter 14: Léo in bed, and his drawings on the wall: a question on each. 500 x 700.
import type { ReactNode } from 'react';
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around, It } from '../it';
import { moon, star, twinkle } from '../night';
import { WHO } from '../people';
import { G, line } from '../solid';

const W = '#ffffff';
const sheet = (id: string, x: number, y: number, w: number, h: number, r: number, c: string, art: ReactNode) => <It key={id} id={id}><g transform={`translate(${x} ${y}) rotate(${r})`}><path d={`M${-w / 2} ${-h / 2}H${w / 2}V${h / 2}H${-w / 2}Z`} className="f" fill={c} />{art}<circle cx="0" cy={-h / 2 + 6} r="4.6" className="f" fill={C.coral} /></g></It>;
const sockOf = (x: number, c: string) => <g key={x} transform={`translate(${x} -24) scale(.62)`}>{f('M-10 0H12V44Q14 52 28 54Q40 58 34 68Q14 74 -4 66Q-12 60 -10 46Z', c)}{line('M-10 10H12M-10 18H12', 2)}</g>;
export const Questions = () => G(
  <Around from={0}><path d="M0 88H500V700H0Z" className="t n" fill="#55498f" style={{ fill: '#55498f' }} /><path d="M0 88H500" className="o" /><path d="M0 560H500V700H0Z" className="t" fill="#8a6a50" style={{ fill: '#8a6a50' }} /></Around>,
  <Around from={0}>{f('M392 104H488V214H392Z', '#16224f')}{moon(456, 142, 19)}{twinkle(12, 398, 110, 84, 98, 5)}{star(416, 176, 8)}<path d="M388 100H492V218H388ZM440 104V214M392 159H488" className="o" style={{ strokeWidth: 5, stroke: '#e6dcf7' }} /></Around>,
  sheet('qui', 72, 164, 118, 124, -5, '#ffe9a3', G(f('M-36 -18Q0 -36 36 -18Q40 16 22 18Q8 18 0 6Q-8 18 -22 18Q-40 16 -36 -18Z', INK, 'k'), <ellipse cx="-16" cy="-4" rx="8" ry="6" className="f" fill={W} />, <ellipse cx="16" cy="-4" rx="8" ry="6" className="f" fill={W} />, <circle cx="-14" cy="-4" r="2.6" className="k" />, <circle cx="18" cy="-4" r="2.6" className="k" />, <path d="M-12 36Q0 44 14 34" className="o" style={{ strokeWidth: 3 }} />)),
  sheet('quoi', 206, 158, 116, 118, 3, '#d9f0f7', G(f('M-34 -10H34V42H-34Z', C.coral), f('M-39 -24H39V-8H-39Z', '#f58a74'), f('M-7 -24H7V42H-7Z', C.sun), f('M0 -24Q-26 -44 -24 -24ZM0 -24Q26 -44 24 -24Z', C.sun), line('M-24 10h8M16 22h10', 2))),
  sheet('quand', 326, 170, 104, 116, -3, '#f8d3cb', G(<circle cx="0" cy="6" r="38" className="f" fill={W} />, line(Array.from({ length: 12 }, (_, i) => `M${(31 * Math.cos(i * 0.5236)).toFixed(1)} ${(6 + 31 * Math.sin(i * 0.5236)).toFixed(1)}L${(35 * Math.cos(i * 0.5236)).toFixed(1)} ${(6 + 35 * Math.sin(i * 0.5236)).toFixed(1)}`).join(''), 2), <path d="M0 6V-18M0 6L17 15" className="o" style={{ strokeWidth: 5 }} />, <circle cx="0" cy="6" r="4" className="k" />)),
  sheet('comment', 70, 306, 116, 130, 4, '#cdeab0', G(f('M-24 -40H24V-6H-24Z', '#9fb0c8'), f('M-32 2H32V44H-32Z', C.sea), <path d="M0 -40V-50M-44 6L-32 10M44 6L32 10M-14 44V54M14 44V54" className="o" style={{ strokeWidth: 5 }} />, <circle cx="-10" cy="-24" r="5.4" className="f" fill={C.sun} />, <circle cx="10" cy="-24" r="5.4" className="f" fill={C.sun} />, line('M-10 -12H10M-5 -14V-10M0 -14V-10M5 -14V-10', 2), <circle cx="-14" cy="20" r="6" className="f" fill={C.coral} />, f('M4 12H24V30H4Z', W), line('M8 26L14 18L20 22', 2))),
  sheet('pourquoi', 202, 302, 120, 124, -4, '#ffe9d0', G(f('M-36 40L-44 16L-20 10L-12 24L-2 12L6 42Z', C.sea), f('M12 40L10 22L26 14L34 34L46 42Z', '#5ab0de'), line('M-30 24l12 8M20 26l8 6', 2), <path d="M-20 8Q-26 -20 -44 -26M-8 10Q-4 -18 4 -30" className="o" style={{ strokeWidth: 3, stroke: C.leaf }} />, <circle cx="-46" cy="-28" r="9" className="f" fill={C.coral} />, <circle cx="6" cy="-34" r="9" className="f" fill={C.sun} />, f('M-44 44Q0 50 52 46L50 50H-40Z', '#a9dcf0'))),
  sheet('combien', 330, 304, 112, 126, 3, '#e6dcf7', G(f('M-32 -18H32V46Q32 52 26 52H-26Q-32 52 -32 46Z', '#eaf6fb'), f('M-26 -34H26V-18H-26Z', C.coral), ...[[-20, 40, C.coral], [-4, 42, C.sun], [14, 40, C.leaf], [24, 28, C.sea], [-22, 24, C.sun], [-6, 26, C.lilac], [10, 24, C.coral], [-14, 10, C.leaf], [4, 8, C.sea], [20, 12, C.sun]].map(([x, y, c], i) => <circle key={i} cx={x} cy={y} r="8" className="f" fill={c as string} />))),
  sheet('quel', 440, 306, 100, 124, -3, '#fff3d9', G(line('M-46 -26Q0 -18 46 -26', 2), sockOf(-32, C.coral), sockOf(-4, C.sun), sockOf(24, C.leaf))),
  <Around from={0}>{f('M28 410H50V586H28Z', C.oak)}{f('M450 448H472V586H450Z', C.oak)}{f('M50 530H450V566H50Z', C.wood)}{f('M58 486Q60 462 104 464Q142 466 142 492V530H58Z', W)}</Around>,
  <Around from={1}><g transform="translate(96 492) rotate(-84)">{man({ look: { ...WHO.leo, bare: true }, x: 0, y: 140, high: 156, mood: 'oh' })}</g>{f('M150 530Q154 466 220 476Q330 462 440 488V542H150Z', C.sea)}{line('M210 480q10 20 0 50M290 472q12 24 2 58M370 478q10 20 2 52', 2)}{f('M150 530Q152 486 168 478Q182 500 176 536H150Z', W)}</Around>,
  <Around from={0}>{[[176, C.coral], [214, C.coral]].map(([x, c]) => <g key={x as number}>{f(`M${x} 612Q${+x - 4} 598 ${+x + 10} 598H${+x + 20}Q${+x + 32} 600 ${+x + 32} 612Z`, c as string)}<ellipse cx={+x + 10} cy="600" rx="9" ry="3.4" className="r" fill="#b3322b" /></g>)}{f('M300 604L348 598L352 608L304 614Z', C.sun)}{f('M304 614L352 608V613L305 619Z', W)}</Around>,
);
