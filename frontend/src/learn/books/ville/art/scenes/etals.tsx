// Chapter 7: the fishmonger, the butcher, the cheese: three counters, one above the other. 500 x 700.
import type { ReactNode } from 'react';
import { C, seeded } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around, It } from '../it';
import { CAST } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const fish = (x: number, y: number, k: number, c: string, r = 0) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>{f('M-30 0C-22 -12 -2 -14 14 -6L28 -13L25 0L28 13L14 6C-2 14 -22 12 -30 0Z', c)}{f('M-8 -11L4 -17L8 -8Z', c)}{line('M-17 -8Q-11 0 -17 8M-6 -4Q-3 0 -6 4M2 -4Q5 0 2 4M9 -3Q12 0 9 3M18 -5L25 -8M18 5L25 8')}<circle cx="-22" cy="-2" r="1.8" className="k" /></g>;
const shrimp = (x: number, y: number, r: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>{f('M-10 2C-10 -9 8 -10 9 1L13 6L6 6C6 -1 -4 -1 -4 5Q-9 7 -10 2Z', '#ff9a80')}{line('M-5 -5L-3 0M0 -7L0 -1M5 -5L3 0M-9 0Q-18 -4 -20 4M-9 2Q-16 2 -17 8')}</g>;
const mussel = (x: number, y: number, r: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>{f('M0 -10C8 -8 9 6 0 11C-9 6 -8 -8 0 -10Z', '#3c4a78')}{line('M0 -7C4 -4 4 4 0 8')}</g>;
const ice = (x: number, w: number, y: number, seed: number) => { const r = seeded(seed); return G(f(`M${x} ${y}q${w * 0.1} -16 ${w * 0.2} -10t${w * 0.2} -4t${w * 0.2} 2t${w * 0.2} -2t${w * 0.2} 14z`, '#d9f1fa', 't'), line(Array.from({ length: 12 }, () => { const a = x + 8 + r() * (w - 18), b = y - 3 - r() * 8; return `M${a} ${b}l5 -4l4 4`; }).join(''))); };
const steak = (x: number, y: number, k = 1, r = 0) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>{f('M-26 4C-30 -10 -14 -18 2 -15C18 -18 30 -8 26 4C24 14 8 10 0 13C-12 17 -24 14 -26 4Z', '#d9483f')}{f('M-20 3C-22 -6 -12 -11 1 -9C14 -12 22 -6 20 2C18 8 6 5 0 7C-10 10 -18 9 -20 3Z', '#e8726a', 't')}{line('M-14 -2Q-6 -6 0 -2M4 0Q10 -4 15 -1')}</g>;
const board = (y: number, c: string, front: string, words?: ReactNode) => G(f(`M0 ${y}H500V${y + 9}H0Z`, '#ffffff', 't'), f(`M0 ${y + 9}H500V${y + 30}H0Z`, c), <path d={Array.from({ length: 26 }, (_, i) => `M${i * 20} ${y + 9}h10v21h-10z`).join('')} className="t n" fill={front} />, words);
const bell = (d: string) => <path d={d} className="o" style={{ strokeWidth: 1.8 }} />;
export const Etals = () => G(
  <Around from={3}><path d="M0 92H500V262H0Z" className="t n" fill="#d6effa" />{line(Array.from({ length: 6 }, (_, j) => `M0 ${106 + j * 24}H500${Array.from({ length: 13 }, (_, i) => `M${i * 40 + (j % 2) * 20} ${106 + j * 24}v24`).join('')}`).join(''))}</Around>,
  /* The fishmonger */
  <It id="poissonnier">{man({ look: { ...CAST.leon, hair: 'cap', hat: C.sea, cut: 'overall', top: C.sea, more: '#ffffff', low: C.sea }, x: 62, y: 344, high: 236, mood: 'smile', pose: { b: [[15, -76], [21, -84]], hb: 'fist', a: [[-13, -67], [-10, -54]] }, far: fish(4, 12, 0.72, '#8fb0cf', 90) })}</It>,
  <Around from={2}>{ice(116, 384, 246, 7)}{board(244, C.sea, '#ffffff')}</Around>,
  <It id="poisson">{fish(172, 214, 1.2, '#f08a7a', -6)}{fish(254, 210, 1.3, '#8fb0cf', 5)}{fish(206, 236, 1.2, '#7fb6dd', 3)}{fish(290, 236, 1.15, '#f0c36a', -4)}</It>,
  <It id="crevette">{[[344, 214, 0], [366, 220, 40], [348, 234, -20], [374, 238, 10], [392, 224, -30]].map(([x, y, r]) => shrimp(x, y, r))}</It>,
  <It id="moule">{[[424, 214, 20], [444, 210, -30], [466, 216, 60], [420, 234, 80], [440, 230, 10], [460, 236, -40], [480, 232, 30]].map(([x, y, r]) => mussel(x, y, r))}</It>,
  /* The butcher */
  <Around from={3}>{f('M0 274H500V424H0Z', '#fbdcd5', 't')}</Around>,
  <Around from={4}><path d="M0 288H340" className="o" style={{ strokeWidth: 3.6 }} /></Around>,
  <It id="saucisse">{bell('M60 288V296M96 288V296')}{[0, 1, 2, 3].map(i => <g key={i} transform={`translate(${36 + i * 28} ${304 + (i === 1 || i === 2 ? 20 : 8)}) rotate(${[62, 24, -24, -62][i]})`}>{f('M-14 -7Q0 -12 14 -7Q19 0 14 7Q0 3 -14 7Q-19 0 -14 -7Z', '#d9705a')}{line('M-6 -4Q0 -6 6 -4')}</g>)}</It>,
  <It id="jambon">{bell('M200 288V298')}{f('M200 296C206 304 212 310 224 326C238 346 226 374 200 374C174 374 162 346 176 326C188 310 194 304 200 296Z', '#e79a86')}{f('M178 330C166 350 176 374 200 374C224 374 234 350 222 330C210 346 190 346 178 330Z', '#f6c7b8')}{f('M192 356C192 348 208 348 208 356C208 364 192 364 192 356Z', '#ffffff')}{line('M196 306L204 306')}</It>,
  <It id="saucisson">{bell('M290 288V296M318 288V296')}{[290, 318].map((x, i) => <g key={x}>{f(`M${x - 9} 304Q${x} 292 ${x + 9} 304L${x + 9} ${360 - i * 12}Q${x} ${374 - i * 12} ${x - 9} ${360 - i * 12}Z`, '#a8433a')}{line(`M${x - 9} 312L${x + 9} 324M${x + 9} 312L${x - 9} 324M${x - 9} 330L${x + 9} 342M${x + 9} 330L${x - 9} 342`)}</g>)}</It>,
  <It id="bouchere">{man({ look: { ...CAST.ana, cut: 'overall', top: C.coral, more: '#ffffff', low: C.coral, hair: 'tail' }, x: 428, y: 510, high: 236, flip: true, mood: 'laugh', pose: { a: [[-15, -70], [-7, -62]], b: [[17, -76], [22, -88]], ha: 'fist', hb: 'fist' }, far: f('M-2 -2H2V-34H14V-14H2V-2ZM-2 -2V8H2V-2Z', C.stone) })}</It>,
  <Around from={2}>{board(406, C.coral, '#ffffff')}</Around>,
  <It id="viande">{steak(44, 394, 1.2)}{steak(98, 388, 1.15, -10)}{steak(82, 402, 1.1, 6)}</It>,
  <It id="poulet"><g transform="translate(250 386)">{f('M-44 14C-46 -8 -22 -22 4 -20C30 -20 46 -4 42 14Z', '#e9b46a')}{f('M20 12C24 -4 40 -10 50 -2L64 -10Q70 -14 70 -6Q74 0 66 0L54 10Q40 20 20 12Z', '#dc9c4e')}{f('M-20 10C-16 -6 2 -10 12 0C8 10 -8 16 -20 10Z', '#dc9c4e')}{line('M-34 0Q-30 -10 -18 -14')}{f('M-58 14H76Q74 22 62 22H-46Q-56 22 -58 14Z', '#ffffff')}</g></It>,
  /* Cheese and olives */
  <Around from={3}>{f('M0 436H500V700H0Z', '#fff0c9', 't')}</Around>,
  <Around from={5}>{f('M0 478H330V486H0Z', C.wood, 't')}{line('M40 486V500M290 486V500')}</Around>,
  <It id="fromage">{f('M20 456C20 446 116 446 116 456V476C116 484 20 484 20 476Z', '#ffd873')}<ellipse cx="68" cy="456" rx="48" ry="9" className="t" fill="#ffe9a8" />{f('M136 478V456L196 446L212 460V478Z', C.sun)}{f('M136 456L196 446L212 460Z', '#ffe9a8', 't')}{[[156, 468, 5], [182, 462, 6], [196, 472, 4]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} className="f" fill="#ffffff" />)}{f('M232 462C232 454 292 454 292 462V474C292 482 232 482 232 474Z', '#ffffff')}<ellipse cx="262" cy="462" rx="30" ry="7" className="t" fill="#fffaf0" /></It>,
  <It id="olive">{[[44, '#8fae3f'], [116, '#4a3f6a'], [188, '#a8c04a']].map(([x, c], i) => <g key={i}>{[[-20, 0], [-8, -3], [4, -2], [16, 0], [-14, -8], [-2, -11], [10, -8]].map(([a, b], j) => <ellipse key={j} cx={(x as number) + a} cy={534 + b} rx="7.4" ry="6" className="f" fill={c as string} />)}{f(`M${(x as number) - 34} 534H${(x as number) + 34}Q${(x as number) + 28} 560 ${(x as number) + 12} 562H${(x as number) - 12}Q${(x as number) - 28} 560 ${(x as number) - 34} 534Z`, i === 1 ? C.coral : C.sea)}</g>)}</It>,
  <Around from={3}>{board(562, C.sun, '#ffffff')}</Around>,
  <Pigeon x={470} y={562} s={1.6} flip />,
);
