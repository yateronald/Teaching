// Chapter 10: the small words, laid on a checked tablecloth: one looks, and one understands. 500 x 700.
import type { ReactNode } from 'react';
import { C, INK } from '../axo';
import { f } from '../clothes';
import { DISH } from '../dishes';
import { Around, It } from '../it';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const on = (id: string, x: number, y: number, k = 0.8) => <g key={`${id}${x}${y}`} transform={`translate(${x} ${y}) scale(${k})`}>{DISH[id]()}</g>;
const cup = (x: number, y: number, c = '#6b3f26', k = 1): ReactNode => <g key={`c${x}`} transform={`translate(${x} ${y}) scale(${k})`}><ellipse cx="0" cy="-3" rx="32" ry="7" className="f" fill="#ffffff" /><path d="M18 -26q14 -2 12 9t-15 8" className="o" style={{ strokeWidth: 3.4 }} />{f('M-20 -32H20Q19 -5 8 -5H-8Q-19 -5 -20 -32Z', '#ffffff')}<ellipse cx="0" cy="-32" rx="20" ry="5" className="r" fill={c} />{line('M-6 -42q-4 -7 0 -13M6 -42q-4 -7 0 -13')}</g>;
const mat = (x: number, y: number, w: number, h: number, c: string) => <Around key={`${x}${y}`} from={2}>{f(`M${x} ${y}h${w}v${h}h${-w}z`, c)}{line(`M${x + 5} ${y + 5}h${w - 10}v${h - 10}h${-w + 10}z`)}</Around>;
const sign = (x: number, y: number, t: string, c: string, size = 40) => <text x={x} y={y} fontSize={size} textAnchor="middle" className="mv-paint" fill={c}>{t}</text>;
const jug = (x: number, y: number, k = 1) => <g transform={`translate(${x} ${y}) scale(${k})`}>{f('M-12 0Q-20 -20 -9 -30L-14 -40L10 -38L10 -30Q20 -18 13 0Z', '#ffffff')}<path d="M13 -28q14 4 6 18" className="o" style={{ strokeWidth: 3 }} /></g>;
const flake = (x: number, y: number) => f(`M${x} ${y}q8 -16 2 -26q14 8 12 22q5 -4 4 -10q8 12 0 22q-6 8 -14 4q-8 -4 -4 -12z`, C.coral);
export const Petitsmots = () => G(
  <Around from={1}><path d="M0 88H500V700H0Z" className="t n" fill="#fff8e8" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 72 - 10} 88h30v612h-30z`} className="t n" fill="#cfe6f8" />)}{Array.from({ length: 9 }, (_, i) => <path key={`h${i}`} d={`M0 ${100 + i * 72}h500v30h-500z`} className="t n" fill="#cfe6f8" style={{ fillOpacity: 0.6 }} />)}{line('M0 88H500')}</Around>,
  mat(12, 100, 230, 106, C.rose), mat(258, 100, 230, 106, C.meadow), mat(12, 218, 230, 106, '#ffe39a'), mat(258, 218, 230, 106, '#e2d8f5'), mat(12, 336, 230, 106, '#cfe9d3'), mat(258, 336, 230, 106, '#fbd0c4'), mat(12, 454, 230, 112, '#cfe6f8'), mat(258, 454, 230, 112, '#ffe39a'),
  <It id="avec">{cup(84, 186, '#c98f55')}{sign(134, 172, '+', C.leaf)}{jug(184, 184, 1.2)}</It>,
  <It id="sans">{cup(330, 186)}{jug(430, 184, 1.2)}<path d="M400 130L462 192M462 130L400 192" className="o" style={{ strokeWidth: 9 }} /><path d="M400 130L462 192M462 130L400 192" className="o rd" style={{ strokeWidth: 6, stroke: C.coral }} /></It>,
  <It id="et">{on('hamburger', 74, 306, 0.94)}{sign(128, 294, '&', INK, 38)}{on('frites', 184, 306, 0.92)}</It>,
  <It id="ou">{on('tarte', 318, 306, 0.9)}{sign(374, 296, '/', INK, 46)}{on('glace', 432, 306, 0.94)}</It>,
  <It id="tres">{on('soupe', 66, 424, 0.86)}{flake(118, 420)}{flake(150, 420)}{flake(182, 420)}</It>,
  <It id="peutetre">{on('plat', 372, 426, 1.02)}{sign(372, 402, '?', C.sea, 30)}</It>,
  <It id="encore">{f('M30 552Q34 562 48 562H78Q92 562 96 552Z', '#ffffff')}<ellipse cx="63" cy="552" rx="34" ry="6.4" className="t" fill="#ffffff" />{line('M50 551q6 3 12 0M66 553q5 2 9 0')}<path d="M112 532H142M132 522L144 532L132 542" className="o" style={{ strokeWidth: 4.6 }} />{on('dessert', 192, 560, 0.86)}</It>,
  <It id="aussi">{on('biere', 316, 558, 0.94)}{sign(372, 540, '=', C.leaf, 38)}{on('biere', 424, 558, 0.94)}</It>,
  <Pigeon x={470} y={88} s={1.1} flip />,
);
