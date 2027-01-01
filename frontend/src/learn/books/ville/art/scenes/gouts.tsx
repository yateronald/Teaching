// Chapter 2: two tables side by side, and on each what the other one is not. Seen from above. 500 x 700.
import type { ReactNode } from 'react';
import { C, view, type P2 } from '../axo';
import { arm, bowl, cup, glass, lay, pan, plate, ring, steam } from '../food';
import { Around, It } from '../it';
import { box, G, line, mark, O, put, RR, turned } from '../solid';
import { Pigeon } from '../town';

const V = view(4, 55, 300, 0, 0);
const g = (X: number, Y: number): P2 => { const a = X / V.s, b = Y / (V.s * V.se); return [a * V.ca + b * V.sa, b * V.ca - a * V.sa]; };
type T3 = [number, number, number];
const at = (X: number, Y: number, z = 0): T3 => [...g(X, Y), z];
const L = 128, Q = 372, Y = (i: number) => 152 + i * 87;
const ice = (x: number, y: number, z: number, k = 1) => G(box(V, x, y, z, 0.035 * k, 0.035 * k, 0.035 * k, '#cfeefa'));
const spots = (x: number, y: number, z: number, list: [number, number, number][], c: string) => put(V, 'g', [x, y, z], list.map(([a, b, r]) => O(a, b, r)).join(''), c);
const mat = (X: number, i: number, c: string) => put(V, lay(i % 2 ? 2 : -2), at(X, Y(i) + 6, 0.004), RR(-34, -15.5, 68, 31, 3), c);
const cloth = (x0: number, x1: number, c: string, d: string) => G(<path d={`M${x0 + 8} 104H${x1 + 8}V716H${x0 + 8}Z`} className="s" />, <path d={`M${x0} 94H${x1}V710H${x0}Z`} className="t" fill={c} />, <path d={d} className="t n" fill="#ffffff" fillOpacity=".5" />);
const dots = (x0: number) => Array.from({ length: 60 }, (_, i) => { const x = x0 + 14 + (i % 5) * 46 + (Math.floor(i / 5) % 2) * 20, y = 110 + Math.floor(i / 5) * 48; return `M${x - 5} ${y}a5 4 0 1 0 10 0a5 4 0 1 0 -10 0Z`; }).join('');
const bars = (x0: number) => Array.from({ length: 13 }, (_, i) => `M${x0} ${106 + i * 46}h236v12h-236Z`).join('');
export function Gouts() {
  const pair = (i: number, a: string, A: ReactNode, b: string, B: ReactNode) => <g key={a}><It id={a}>{mat(L, i, C.sun)}{A}</It><It id={b}>{mat(Q, i, '#bfe4f2')}{B}</It></g>;
  return G(
    <Around from={2}><path d="M0 0H500V700H0Z" className="t n" fill="#e6cfa6" />{line(Array.from({ length: 9 }, (_, i) => `M0 ${i * 84 + 20}H500M${(i % 2) * 130 + 90} ${i * 84 + 20}v84M${(i % 2) * 130 + 350} ${i * 84 + 20}v84`).join(''))}</Around>,
    <Around from={3}>{cloth(10, 240, '#f7b09f', dots(10))}{cloth(256, 488, '#a9d3ea', bars(254))}</Around>,
    pair(0, 'chaud', G(plate(V, ...at(L, Y(0)), 0.12), cup(V, ...at(L - 2, Y(0) - 2, 0.02), C.coral, '#4a2c1c', 0.075, 0.1), steam(V, ...at(L, Y(0) - 26), 1.3)),
      'froid', G(glass(V, ...at(Q - 22, Y(0) + 8), '#8fd0e6', 0.17, 0.052), ...[[-26, -20], [-14, -12]].map(([a, b], i) => <g key={i}>{ice(...at(Q + a, Y(0) + b, 0.1))}</g>), ice(...at(Q + 34, Y(0) + 14), 1.3), ice(...at(Q + 50, Y(0) + 20), 1.3), ice(...at(Q + 42, Y(0) + 6, 0.03), 1.3), line(`M${Q + 62} ${Y(0) - 26}v18M${Q + 54} ${Y(0) - 21.5}l16 9M${Q + 70} ${Y(0) - 21.5}l-16 9`, 1.5))),
    pair(1, 'plein', G(bowl(V, ...at(L, Y(1)), 0.13, 0.12, C.leaf, '#ffffff', '#ffb54a'), ring(V, ...at(L, Y(1), 0.116), 0.125, '#ffb54a'), mark(V, 'g', at(L, Y(1), 0.12), 'M-6 -2Q-3 -4 0 -2T6 -2M-3 4Q0 2 4 4')),
      'vide', bowl(V, ...at(Q, Y(1)), 0.13, 0.12, C.leaf, '#ffffff')),
    pair(2, 'sucree', G(plate(V, ...at(L, Y(2)), 0.15, '#ffffff'), (() => { const p = at(L, Y(2) - 4, 0.02); return G(turned(V, ...p, [[0.075, 0], [0.11, 0.025], [0.085, 0.055]], '#e5a24f', { soft: true, open: C.rose }), put(V, 'g', [p[0], p[1], 0.076], O(0, 0, 3), '#ffffff'), ...[[-5, -2, C.sea], [4, -5, C.sun], [6, 2, C.leaf], [-4, 5, C.sun], [1, 6.4, C.sea], [-1, -6.6, C.leaf]].map(([a, b, c], i) => <g key={i}>{put(V, 'g', [p[0], p[1], 0.078], `M${+a - 1.4} ${+b - 0.5}L${+a + 1.4} ${+b - 0.5}L${+a + 1.4} ${+b + 0.5}L${+a - 1.4} ${+b + 0.5}Z`, c as string)}</g>)); })()),
      'sale', G(bowl(V, ...at(Q - 4, Y(2)), 0.13, 0.07, C.coral, '#ffffff'), ...[[-22, -4], [-4, -12], [16, -6], [-10, 6], [10, 8], [-28, 6], [26, 4], [0, -2]].map(([a, b], i) => <g key={i}>{put(V, lay(i * 47), at(Q - 4 + a, Y(2) + b - 12, 0.05), 'M-5 0Q-3 -4.4 1 -4Q5.4 -3 5 .6Q3 4.2 -1 3.8Q-5 3.4 -5 0Z', '#ffe08a')}{mark(V, lay(i * 47), at(Q - 4 + a, Y(2) + b - 12, 0.05), 'M-2 -1L-1.6 -.8M1 1L1.4 1.2M1.6 -1.6L2 -1.4', 1.3)}</g>))),
    pair(3, 'cru', G(plate(V, ...at(L, Y(3)), 0.16, C.sea), (() => { const p = at(L, Y(3) - 3, 0.026); return G(put(V, 'g', p, 'M-11 -2C-11 -8 -4 -9 2 -8C9 -8 12 -4 11 1C10 6 4 7 -1 6C-7 7 -11 4 -11 -2Z', '#d7352f'), put(V, 'g', p, 'M-11 -2C-11 -8 -4 -9 2 -8C9 -8 12 -4 11 1L9.4 1C10 -3 7 -6 2 -6.2C-4 -7 -9 -6 -9.2 -1.6Z', '#fbe3dd'), mark(V, 'g', p, 'M-5 -1Q-2 -3 1 -1M0 2Q3 0 6 2')); })()),
      'cuit', pan(V, ...at(Q - 12, Y(3)), 0.16, '#5b6787', (() => { const p = at(Q - 12, Y(3) - 2, 0.02); return G(put(V, 'g', p, 'M-11 -2C-11 -8 -4 -9 2 -8C9 -8 12 -4 11 1C10 6 4 7 -1 6C-7 7 -11 4 -11 -2Z', '#8a5538'), mark(V, 'g', p, 'M-8 3L-2 -7M-3 5L4 -7M3 5L9 -4', 1.6), steam(V, ...p, 1)); })(), -6)),
    pair(4, 'propre', G(plate(V, ...at(L, Y(4)), 0.17, '#ffffff'), line(`M${L + 38} ${Y(4) - 34}v14M${L + 31} ${Y(4) - 27}h14M${L + 54} ${Y(4) - 18}v10M${L + 49} ${Y(4) - 13}h10`, 1.6)),
      'sale2', G(plate(V, ...at(Q, Y(4)), 0.17, '#ffffff'), (() => { const p = at(Q, Y(4) - 2, 0.026); return G(put(V, 'g', p, 'M-9 -1C-8 -6 -3 -4 0 -6C4 -8 9 -4 8 0C10 4 4 4 2 5C-2 8 -4 3 -7 4C-10 3 -10 1 -9 -1Z', '#d7352f'), spots(...p, [[-12, 4, 1.4], [11, -5, 1.1], [9, 6, 1.6]], '#d7352f'), put(V, 'g', p, 'M-2 -1Q1 -4 3 -1Q2 2 -1 1Z', '#6f8f3a')); })())),
    <Around from={5}>{arm(V, ...at(82, 600, 0.03), -10, '#d99a6c', '#46a86c', { long: 70, stripes: '#a9d98a' })}{arm(V, ...at(434, 596, 0.03), 10, '#f2c19c', '#b9a1dc', { long: 70, flip: true })}</Around>,
    <Pigeon x={214} y={118} s={1.5} />,
  );
}
