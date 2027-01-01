// Fruit and vegetables, each on its own point, about 26 wide; and the crates that hold them.
import type { ReactNode } from 'react';
import { C, seeded } from './axo';
import { f } from './clothes';
import { G, line } from './solid';

type D = () => ReactNode;
const RED = '#e8412f', stem = (d: string) => <path d={d} className="o" style={{ strokeWidth: 1.6 }} />;
const circle = (x: number, y: number, r: number, c: string) => <circle key={`${x},${y}`} cx={x} cy={y} r={r} className="f" fill={c} />;
const leaf = (x: number, y: number, r: number, c: string = C.leaf, k = 1) => <path key={`${x}/${y}/${r}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} d="M0 0Q4 -5 11 -3Q8 4 0 0Z" className="f" fill={c} />;
const dots = (list: [number, number][], c: string) => <path d={list.map(([x, y]) => `M${x} ${y}l.1 1.6`).join('')} style={{ stroke: c, strokeWidth: 1.5, strokeLinecap: 'round' }} className="l" />;
export const FRUIT: Record<string, D> = {
  pomme: () => G(f('M0 -8C6 -13 14 -9 13 1C12 9 6 13 0 11C-6 13 -12 9 -13 1C-14 -9 -6 -13 0 -8Z', RED), stem('M0 -8Q0 -12 3 -14'), leaf(1, -10, -10), line('M-9 -3Q-9 -7 -5 -8')),
  poire: () => G(f('M0 -15C5 -15 5 -8 7 -4C12 2 12 12 0 12C-12 12 -12 2 -7 -4C-5 -8 -5 -15 0 -15Z', '#c9d95a'), stem('M0 -15Q0 -18 3 -20'), leaf(1, -16, 0), line('M-7 4Q-7 0 -4 -3')),
  banane: () => G(f('M-15 -8C-14 8 2 14 15 6L17 9C4 21 -20 14 -19 -8Z', C.sun), f('M-12 -12C-11 3 2 9 14 2L16 5C4 16 -17 9 -17 -12Z', C.sun), f('M-17 -12L-14 -17L-10 -15L-12 -12Z', C.oak), line('M-14 -9Q-12 6 4 9')),
  clementine: () => G(circle(0, 0, 11.5, '#ff9a3c'), leaf(0, -9, -30), stem('M0 -8v-3'), dots([[-5, 2], [-1, 6], [5, 3], [-6, -3]], '#d9742a')),
  citron: () => G(f('M-14 0C-13 -9 -4 -10 2 -10C9 -10 12 -5 16 -1C13 6 8 10 0 10C-7 10 -13 7 -14 0Z', '#ffe14d'), line('M-8 -4Q-5 -7 0 -7'), dots([[4, 3], [0, 5], [7, 0]], '#d9b52a')),
  fraise: () => G(f('M-11 -7C-8 -12 8 -12 11 -7C12 2 6 12 0 14C-6 12 -12 2 -11 -7Z', RED), f('M-10 -8L-5 -7L-3 -3L0 -7L3 -3L5 -7L10 -8L4 -12L0 -10L-4 -12Z', C.leaf), dots([[-6, 0], [0, 1], [6, 0], [-3, 6], [3, 6], [0, 10]], '#ffe08a')),
  cerise: () => G(stem('M-6 3Q-5 -9 4 -16M8 5Q8 -6 4 -16'), circle(-7, 6, 7.5, '#c9213a'), circle(8, 8, 7.5, '#c9213a'), leaf(4, -15, 10), line('M-11 4q1 -3 3 -3M4 6q1 -3 3 -3')),
  raisin: () => G(stem('M0 -11V-17'), leaf(0, -13, -8, C.leaf, 1.2), [[-9, -7], [0, -8], [9, -7], [-5, 0], [4, 0], [-9, 1], [9, 1], [0, 7], [-4, 9], [5, 8], [0, 14]].map(([x, y]) => circle(x, y, 5, '#7a5aa8'))),
  peche: () => G(circle(0, 1, 12, '#ffb27d'), f('M0 -11C8 -11 12 -4 12 1C12 8 7 13 0 13C5 7 5 -5 0 -11Z', '#f58b6b'), leaf(0, -11, -25)),
  abricot: () => G(circle(0, 0, 9.5, '#ffb347'), line('M0 -9Q-4 0 0 9.4'), leaf(0, -9, -20, C.leaf, 0.8)),
  melon: () => G(circle(0, 0, 15, '#e3d9a0'), <path d="M0 -15V15M-7 -13Q-12 0 -7 13M7 -13Q12 0 7 13" className="o" style={{ stroke: '#6f9a4e', strokeWidth: 1.8 }} />, stem('M0 -15v-4')),
  pasteque: () => G(f('M-22 -6A22 22 0 0 0 22 -6Z', C.leaf), f('M-18 -6A18 18 0 0 0 18 -6Z', '#ffffff'), f('M-16 -6A16 16 0 0 0 16 -6Z', RED), dots([[-8, -2], [-2, 2], [5, 0], [0, -4], [9, -3]], '#2c2430')),
  ananas: () => G(f('M0 -12C-2 -20 -10 -22 -12 -26C-6 -26 -3 -22 -2 -20C-3 -26 0 -30 1 -33C3 -29 3 -24 3 -20C5 -24 10 -26 13 -25C11 -21 4 -19 2 -12Z', C.leaf), f('M-10 0C-10 -9 -6 -13 0 -13C6 -13 10 -9 10 0C10 10 6 16 0 16C-6 16 -10 10 -10 0Z', '#e8a83a'), line('M-9 -6L8 9M-10 2L3 14M-4 -12L10 2M9 -6L-8 9M10 2L-3 14M4 -12L-10 2')),
  framboise: () => G([[-5, -3], [1, -4], [6, -2], [-6, 3], [0, 3], [5, 4], [-3, 9], [3, 9], [0, 13]].map(([x, y]) => circle(x, y, 4, '#d9437a')), leaf(0, -7, 200, C.leaf, 0.8), leaf(0, -7, -20, C.leaf, 0.8)),
  mangue: () => G(f('M-13 4C-14 -6 -4 -13 5 -11C14 -9 16 0 11 7C5 14 -12 14 -13 4Z', '#ffb23e'), f('M5 -11C14 -9 16 0 11 7C8 11 3 12.6 -2 12.4C8 6 10 -4 5 -11Z', RED), stem('M4 -11l2 -4')),
  kiwi: () => G(f('M-13 0C-13 -9 13 -9 13 0C13 10 -13 10 -13 0Z', '#8a5f3a'), f('M-10 0C-10 -7 10 -7 10 0C10 7.4 -10 7.4 -10 0Z', '#9ccc4e'), f('M-3 0C-3 -2.4 3 -2.4 3 0C3 2.4 -3 2.4 -3 0Z', '#ffffff'), dots([[-6, -1], [6, -1], [-3, 3], [3, 3], [-3, -5], [3, -5]], '#2c2430')),
  noix: () => G(f('M0 -10C8 -10 11 -4 11 1C11 8 5 11 0 11C-5 11 -11 8 -11 1C-11 -4 -8 -10 0 -10Z', '#c98f55'), line('M0 -10V11M-7 -5Q-3 -2 -7 4M7 -5Q3 -2 7 4M-3 -7Q-1 0 -3 7M3 -7Q1 0 3 7')),
  tomate: () => G(circle(0, 1, 12, '#e8482f'), f('M0 -8L4 -12L5 -7L10 -6L4 -4L2 0L-1 -4L-6 -2L-4 -7L-9 -9L-3 -9Z', C.leaf)),
  carotte: () => G(f('M-6 -10C-3 -13 3 -13 6 -10C6 0 3 12 0 18C-3 12 -6 0 -6 -10Z', '#ff8a2e'), f('M0 -11C-6 -14 -8 -20 -6 -24C-3 -22 -1 -19 0 -16C0 -21 3 -25 6 -25C6 -20 4 -14 0 -11Z', C.leaf), line('M-5 -4H0M5 0H1M-3 5H0')),
  patate: () => G(f('M-13 -2C-12 -10 -3 -10 3 -8C11 -7 14 -1 12 5C9 11 0 10 -5 9C-11 8 -14 4 -13 -2Z', '#d8ae6c'), dots([[-6, -2], [2, 1], [7, 3], [-3, 5], [4, -4]], '#8a5a38')),
  oignon: () => G(f('M0 -13C3 -7 13 -5 13 3C13 10 6 12 0 12C-6 12 -13 10 -13 3C-13 -5 -3 -7 0 -13Z', '#e2a25a'), line('M0 -12Q-8 0 -3 11M0 -12Q8 0 3 11M0 -10V12M-3 12l-1 4M0 12v4M3 12l1 4')),
  ail: () => G(f('M-1 -15H2L3 -8C12 -5 13 4 9 9C5 12 -5 12 -9 9C-13 4 -11 -5 -2 -8Z', '#ffffff'), f('M2 -8C8 -4 8 6 4 11C8 11 11 8 11 3C11 -3 8 -6 2 -8Z', '#e6d3ea'), line('M0 -8Q-6 2 -2 11M1 -8Q5 2 2 11')),
  salade: () => G(f('M-15 3C-18 -4 -13 -9 -9 -8C-8 -14 0 -15 3 -12C9 -15 15 -10 14 -5C19 -1 17 7 12 8C9 13 -9 13 -12 9C-16 9 -17 5 -15 3Z', '#8fcf5a'), f('M-8 4C-10 -2 -5 -6 -1 -5C3 -8 9 -4 8 1C10 6 4 9 0 8C-4 10 -8 7 -8 4Z', '#c6e88a'), line('M0 8Q-1 0 1 -5M-3 6Q-6 2 -5 -2M4 6Q7 2 5 -2')),
  concombre: () => G(<g transform="rotate(-18)">{f('M-20 -5C-14 -8 14 -8 20 -4C22 0 20 4 18 6C10 8 -14 8 -19 5C-22 2 -22 -3 -20 -5Z', '#3f9a5a')}{line('M-16 -2H14M-14 2H16', 1.2)}</g>),
  poivron: () => G(f('M0 -8C5 -12 13 -9 13 -2C13 7 9 13 5 12C3 13 1 12 0 11C-1 12 -3 13 -5 12C-9 13 -13 7 -13 -2C-13 -9 -5 -12 0 -8Z', '#ffc62e'), <path d="M0 -8Q-1 -13 3 -16" className="o" style={{ strokeWidth: 3.4, stroke: '#3f9a5a' }} />, line('M-4 -8Q-7 2 -4 11M4 -8Q7 2 4 11')),
  aubergine: () => G(<g transform="rotate(30)">{f('M-4 -12C-9 -4 -12 4 -9 11C-5 18 6 18 9 11C12 4 8 -4 4 -12Z', '#5f3b86')}{f('M-7 -10C-5 -15 5 -15 7 -10L3 -7L0 -10L-3 -7Z', C.leaf)}{line('M-5 0Q-7 6 -4 11')}</g>, <path d="M7 -12L10 -18" className="o" style={{ strokeWidth: 3, stroke: '#3f9a5a' }} />),
  courgette: () => G(<g transform="rotate(20)">{f('M-19 -4C-12 -7 12 -6 17 -5L17 5C12 7 -12 7 -19 5C-21 2 -21 -2 -19 -4Z', '#5fa845')}{f('M17 -5L22 -3V3L17 5Z', '#c6e08a')}{line('M-15 0H13M-13 -4H12M-13 4H12')}</g>),
  chou: () => G(circle(0, 0, 14, '#a9d9a0'), f('M-14 0C-12 -8 -4 -6 0 2C4 -6 12 -8 14 0C14 9 6 14 0 14C-6 14 -14 9 -14 0Z', '#7fc48a'), line('M0 2V14M0 6Q-6 2 -9 -1M0 8Q6 4 9 1M0 -14Q-3 -6 0 2')),
  haricot: () => G([-7, -2, 3, 8].map((x, i) => <path key={x} transform={`translate(${x} 0) rotate(${(i - 1) * 9})`} d="M-1.8 -13Q2 -15 2.4 -12L2 12Q0 16 -2 12Z" className="f" fill="#4fae52" />)),
  petitpois: () => G(f('M-19 -4C-8 6 8 6 19 -4C16 10 -14 12 -19 -4Z', '#5fb14e'), [[-9, 1], [-3, 3], [3, 3], [9, 1]].map(([x, y]) => circle(x, y, 4, '#a4d860'))),
  champignon: () => G(f('M-4 0H4L5 12Q0 15 -5 12Z', '#ffffff'), f('M-13 2C-13 -9 -5 -12 0 -12C5 -12 13 -9 13 2Q0 6 -13 2Z', '#e3c39a'), line('M-8 -3Q-6 -7 -2 -8')),
  poireau: () => G(<g transform="rotate(8)">{f('M-3.6 18V-4H3.6V18Q0 21 -3.6 18Z', '#ffffff')}{f('M-3.6 -2C-8 -10 -14 -14 -13 -22C-7 -20 -3 -14 0 -8C2 -16 7 -21 13 -21C13 -13 8 -8 3.6 -2Z', '#3f9a5a')}{line('M0 -8V16M-2 19l-1 4M2 19l1 4')}</g>),
  radis: () => G(f('M0 14C-6 9 -9 4 -8 -2C-6 -8 6 -8 8 -2C9 4 6 9 0 14Z', '#e2436f'), f('M0 14C-3 11 -5 9 -6 7H6C5 9 3 11 0 14Z', '#ffffff'), f('M0 -6C-6 -9 -9 -15 -7 -20C-2 -18 0 -14 0 -11C1 -15 4 -19 8 -20C9 -14 5 -9 0 -6Z', C.leaf)),
  mais: () => G(f('M-7 -14C-3 -18 3 -18 7 -14C9 -4 7 8 0 15C-7 8 -9 -4 -7 -14Z', C.sun), line('M-7 -10H7M-8 -5H8M-8 0H8M-6 5H6M-3 -16V11M3 -16V11'), f('M0 17C-12 12 -14 0 -11 -8C-7 0 -3 6 0 17Z', '#6fb84e'), f('M0 17C12 12 14 0 11 -8C7 0 3 6 0 17Z', '#6fb84e')),
  citrouille: () => G(f('M0 -10C6 -14 18 -11 19 1C19 12 9 15 0 14C-9 15 -19 12 -19 1C-18 -11 -6 -14 0 -10Z', '#f58a2c'), line('M0 -10V14M-6 -11Q-13 0 -6 14M6 -11Q13 0 6 14'), <path d="M0 -10Q-1 -15 4 -17" className="o" style={{ strokeWidth: 3.6, stroke: '#5f8f3f' }} />),
};
/** A crate seen from the front and from above: what it holds, heaped; its price. */
export function crate(id: string, x: number, y: number, w: number, d: number, { n = [4, 4, 3], k = 1.25, dy = 0, tag, c = C.wood }: { n?: number[]; k?: number; dy?: number; tag?: string; c?: string } = {}) {
  const draw = FRUIT[id], rnd = seeded(id.length * 97 + x * 7 + 5), rows = n.length, out: ReactNode[] = [];
  n.forEach((m, r) => { for (let i = 0; i < m; i++) { const u = x + (w * (i + 0.5 + (r % 2 ? 0.12 : -0.06))) / m + (rnd() - 0.5) * 4, v = y + 8 + ((d - 4) * (r + 0.35)) / rows + (rnd() - 0.5) * 4 + dy; out.push(<g key={`${r}${i}`} transform={`translate(${u.toFixed(1)} ${v.toFixed(1)}) rotate(${((rnd() - 0.5) * 26).toFixed(0)}) scale(${k})`}>{draw()}</g>); } });
  return G(<path d={`M${x} ${y}H${x + w}V${y + d}H${x}Z`} className="t" fill="#efcf9f" />, ...out, f(`M${x} ${y + d - 4}H${x + w}V${y + d + 19}H${x}Z`, c), line(`M${x} ${y + d + 7}H${x + w}M${x + 4} ${y + d + 1}h.1M${x + w - 4} ${y + d + 1}h.1M${x + 4} ${y + d + 13}h.1M${x + w - 4} ${y + d + 13}h.1`), tag && <g transform={`translate(${x + w / 2} ${y + d + 3})`}><path d="M-19 -9H19V11H-19Z" className="t" fill="#ffffff" /><text x="0" y="6" fontSize="13.5" textAnchor="middle" className="mv-paint" fill={C.ink}>{tag}</text></g>);
}
