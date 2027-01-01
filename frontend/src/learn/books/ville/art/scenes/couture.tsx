// Chapter 4: the table of the dressmaker, from above, with a shirt in pieces. 500 x 700.
import type { ReactNode } from 'react';
import { C, INK } from '../axo';
import * as K from '../clothes';
import { At, dot, f, PATTERN } from '../clothes';
import { Around, It } from '../it';
import { G, line } from '../solid';

const lay = (id: string, x: number, y: number, r: number, art: ReactNode, k = 1) => <It key={id} id={id}><At x={x} y={y} r={r} k={k}>{art}</At></It>;
const BLUE = '#bfe0f2', dash = (d: string) => <path d={d} className="l" strokeDasharray="4 3" />;
const spool = (c: string) => G(f('M-13 -20H13V-14H-13ZM-13 14H13V20H-13Z', C.wood), f('M-10 -14H10V14H-10Z', c), line('M-10 -9L10 -11M-10 -4L10 -6M-10 1L10 -1M-10 6L10 4M-10 11L10 9'));
const button = (c: string, r = 15) => G(dot(0, 0, r, c), <circle cx="0" cy="0" r={r * 0.68} className="l" />, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <circle key={i} cx={a * r * 0.22} cy={b * r * 0.22} r={r * 0.1} className="k" />));
export const Couture = () => G(
  <Around from={2}><path d="M0 84H500V700H0Z" className="t" fill="#e9c58f" />{line(Array.from({ length: 6 }, (_, i) => `M0 ${184 + i * 100}H500`).join(''))}<path d="M36 176H452V560H36Z" className="t" fill="#2f8f7c" />{<path d={Array.from({ length: 15 }, (_, i) => `M${62 + i * 26} 176V560`).join('') + Array.from({ length: 14 }, (_, i) => `M36 ${202 + i * 26}H452`).join('')} className="l" style={{ opacity: 0.4 }} />}</Around>,
  /* Along the top */
  lay('tissu', 104, 142, -3, G(<g transform="translate(-14 0)">{K.cloth('M-78 -18H78V60Q4 68 -78 58Z', C.coral, { on: PATTERN.flowers('#ffffff', C.sun), fold: '' })}</g>, f('M-98 -24H74V4H-98Z', C.coral), f('M-108 -20H-98V0H-108ZM74 -20H84V0H74Z', C.wood), line('M-98 -14H74M-98 -6H74'))),
  <It id="machine"><g transform="translate(366 104)">{f('M-96 60H108V80H-96Z', '#ffffff')}{f('M-84 60V44H100V60Z', '#ffffff', 't')}{f('M44 44V8Q44 -8 28 -8H-54Q-72 -8 -72 10V30H-52V16H8V44Z', C.sea)}{f('M44 44V8Q44 -8 28 -8H-54Q-72 -8 -72 10V14Q-72 0 -54 0H20Q32 0 32 12V44Z', C.sea, 'r')}{dot(56, 10, 14, INK)}{dot(56, 10, 5, C.sun)}{line('M-62 30V48M-68 44H-56M-20 -8V-16', 1.6)}{f('M-30 -26H-10V-8H-30Z', C.coral)}{line('M-30 -22L-10 -24M-30 -17L-10 -19M-30 -12L-10 -14M-20 -26Q-60 -36 -62 0')}{dot(18, 22, 4, C.sun)}</g></It>,
  /* The shirt */
  <Around from={5}><At x={246} y={286} k={1.42}>{K.cloth('M-32 8Q0 22 32 8L30 60L34 130H-34L-30 60Z', BLUE, { l: 'M0 16V130' })}{[36, 60, 84, 108].map(y => <circle key={y} cx="0" cy={y} r="2.4" className="f" fill="#ffffff" />)}{dash('M-29 14Q0 26 29 14M-30 124H30')}</At></Around>,
  lay('col', 246, 252, 0, G(f('M-52 4Q0 24 52 4L62 -14Q0 8 -62 -14Z', '#ffffff'), dash('M-50 0Q0 18 50 0'), f('M-50 4L-70 22L-40 34L-14 14Q-34 12 -50 4ZM50 4L70 22L40 34L14 14Q34 12 50 4Z', '#ffffff')), 0.92),
  <It id="manche"><At x={128} y={300} k={1.36} r={14}>{K.cloth('M-24 0Q0 -16 24 0L18 88H-18Z', BLUE, { l: 'M0 74V88' })}{f('M-20 88H20V102H-20Z', '#ffffff')}{dash('M-22 6Q0 -9 22 6')}{dot(12, 95, 2.4, BLUE)}</At><At x={366} y={300} k={1.36} r={-14}>{K.cloth('M-24 0Q0 -16 24 0L18 88H-18Z', BLUE, { l: 'M0 74V88' })}{f('M-20 88H20V102H-20Z', '#ffffff')}{dash('M-22 6Q0 -9 22 6')}{dot(-12, 95, 2.4, BLUE)}</At></It>,
  lay('poche', 278, 360, 4, G(f('M-22 -24H22V14L0 30L-22 14Z', BLUE), f('M-22 -24H22V-14H-22Z', '#ffffff'), dash('M-18 -10V12L0 25L18 12V-10')), 0.98),
  /* Around it */
  lay('ciseaux', 76, 468, -32, G(<path d="M-3 0L-12 -58Q-6 -62 -2 -56L5 0ZM3 0L12 -58Q6 -62 2 -56L-5 0Z" className="f" fill={C.stone} />, dot(0, -2, 3, INK), <path d="M-4 2Q-22 14 -20 30Q-12 44 -4 30Q0 16 -4 2ZM4 2Q22 14 20 30Q12 44 4 30Q0 16 4 2Z" className="f" fill={C.coral} fillRule="evenodd" />, f('M-9 18Q-15 24 -13 30Q-9 34 -7 27ZM9 18Q15 24 13 30Q9 34 7 27Z', '#ffffff')), 1.05),
  lay('fil', 184, 508, 8, G(<g transform="translate(-22 0)">{spool(C.coral)}</g>, <g transform="translate(14 6)">{spool(C.sun)}</g>, <g transform="translate(-4 -30) rotate(80)">{spool(C.sea)}</g>, <path d="M24 14Q44 22 50 6T74 -6" className="o" style={{ stroke: C.sun }} />)),
  lay('aiguille', 310, 508, 58, G(f('M-1.6 -36Q0 -44 1.6 -36L1 34L0 40L-1 34Z', C.stone), line('M0 -39V-33'), <path d="M0 -36Q18 -44 14 -24T26 -6T14 14" className="o" style={{ stroke: '#e2362f' }} />)),
  lay('epingle', 408, 486, 0, G(dot(0, 8, 30, C.coral, 22), line('M0 -14V30M-30 8H30M-21 -8L21 24M21 -8L-21 24'), [[-14, -2, C.sun], [2, -8, C.sea], [16, 0, '#ffffff'], [-4, 10, C.leaf]].map(([x, y, c], i) => <g key={i}><path d={`M${x} ${y}V${(y as number) - 20}`} className="o" style={{ strokeWidth: 1.2 }} />{dot(x as number, (y as number) - 21, 4, c as string)}</g>))),
  lay('bouton', 452, 402, 0, G(<g transform="translate(-14 -12)">{button(C.sun)}</g>, <g transform="translate(12 6)">{button(C.sea, 13)}</g>, <g transform="translate(-10 22)">{button(C.coral, 11)}</g>), 0.96),
  lay('fermeture', 30, 380, 6, G(f('M-9 -56H-2V44H-9ZM2 -56H9V44H2Z', C.lilac), line(Array.from({ length: 24 }, (_, i) => `M-3 ${-54 + i * 4}L3 ${-52 + i * 4}`).join(''), 1.6), f('M-5 -40H5V-28L2 -22H-2L-5 -28Z', C.sun), f('M-2.4 -22H2.4V-8H-2.4Z', C.sun))),
  lay('laine', 452, 258, 0, G(dot(0, 0, 28, C.lilac), line('M-26 -8Q0 -20 26 -6M-27 4Q0 -8 27 6M-22 16Q0 4 24 16M-8 -27Q-20 0 -6 27M6 -27Q18 0 8 27'), <path d="M22 18Q36 30 22 40T8 52" className="o" style={{ stroke: C.lilac }} />, <path d="M-30 -30L14 10M30 -34L-10 12" className="o" style={{ strokeWidth: 3.4, stroke: C.wood }} />, dot(-31, -31, 3.6, C.coral), dot(31, -35, 3.6, C.coral))),
  <It id="metre"><path d="M30 566Q110 536 178 560T320 560T470 548" fill="none" className="o" style={{ strokeWidth: 17 }} /><path d="M30 566Q110 536 178 560T320 560T470 548" fill="none" className="rd" style={{ strokeWidth: 14, stroke: C.sun }} /><path d="M30 566Q110 536 178 560T320 560T470 548" fill="none" className="l" style={{ strokeWidth: 6 }} strokeDasharray="1.2 7" /></It>,
);
