// Chapter 2: the cupboard of the kitchen, its doors open. 500 x 700.
import type { ReactNode } from 'react';
import { C, INK, view, type P3 } from '../axo';
import { bottle, jar, packet } from '../food';
import { Around, It } from '../it';
import { blot, box, face, G, line, mark, O, put, R, RR, shade, turned, words } from '../solid';
import { Pigeon } from '../town';

const V = view(9, 13, 190, 62, 530), W = 2.02, D = 0.42, S = [0, 0.56, 1.1, 1.62], H = 2.24, OUT = '#8fc7b0';
/** Something on the front of a thing, from its upper left corner. */
const on = (x: number, y: number, z: number, ...list: [string, string][]) => list.map(([d, c], i) => <g key={i}>{put(V, 'f', [x, y, z], d, c)}</g>);
const say = (x: number, y: number, z: number, t: string, size: number, c: string = INK) => words(V, 'f', [x, y, z], t, size, c);
const Leaf = ({ side }: { side: 1 | -1 }) => { const x = side > 0 ? W : 0, dir: P3 = side > 0 ? [0.34, 0.94, 0] : [-0.5, 0.86, 0], pl: [P3, P3] = [dir, [0, 0, -1]]; return G(put(V, pl, [x, D, H], R(0, 0, 50, H * 100), OUT, side > 0 ? '' : ''), mark(V, pl, [x, D, H], `${R(6, 7, 38, 96)}${R(6, 112, 38, 98)}`)); };
export function Placard() {
  const shelf = (z: number): ReactNode => G(box(V, 0, 0, z - 0.035, W, D, 0.035, '#ffffff'), line(''));
  return G(
    <Around from={2}><path d="M0 0H500V700H0Z" className="t n" fill="#fdeec2" />{line(Array.from({ length: 12 }, (_, i) => `M${i * 44 + 10} 0V700`).join(''))}</Around>,
    <Around from={3}>
      {box(V, -0.05, 0, -0.16, W + 0.1, D, 0.16, OUT)}
      {face(V.poly([[0, 0, 0], [W, 0, 0], [W, 0, H], [0, 0, H]]), 'f', '#cbe5da')}{face(V.poly([[0, 0, 0], [0, D, 0], [0, D, H], [0, 0, H]]), 'r', '#cbe5da')}
      {shelf(S[3])}
    </Around>,
    /* The top shelf */
    <It id="boite">{G(shade(V, 0.12, 0.08, S[3], 0.46, 0.28, 0.2), box(V, 0.12, 0.08, S[3], 0.46, 0.28, 0.22, C.sea), box(V, 0.1, 0.06, S[3] + 0.2, 0.5, 0.32, 0.06, '#7fc0e2'), on(0.12, 0.36, S[3] + 0.19, [O(23, 9, 14, 7), '#ffffff']), mark(V, 'f', [0.12, 0.36, S[3] + 0.19], 'M14 9Q17 5 20 9Q23 13 26 9Q29 5 32 9'))}</It>,
    <It id="bocal">{jar(V, 0.88, 0.24, S[3], '#a9d98a', C.leaf, '', 0.125, 0.33)}{[[-6, 24], [0, 20], [6, 25], [-2, 12]].map(([a, b], i) => <g key={i}>{on(0.88 + a / 100, 0.36, S[3] + b / 100, ['M-2 0Q0 -8 2 0Q3 9 0 11Q-3 9 -2 0Z', '#5e9c4a'])}</g>)}</It>,
    <It id="biscuit">{G(packet(V, 1.24, 0.1, S[3], 0.6, 0.24, 0.17, C.sun), on(1.24, 0.34, S[3] + 0.17, ['M0 0L60 0L60 5L0 5Z', C.coral], [O(13, 10.6, 4.6), '#e5a24f'], [O(47, 10.6, 4.6), '#e5a24f']), say(1.54, 0.34, S[3] + 0.045, 'biscuits', 6.4), ...[[1.38, 0], [1.6, 1]].map(([x], i) => <g key={i}>{turned(V, x, 0.22, S[3] + 0.17, [[0.07, 0], [0.075, 0.03], [0.05, 0.045]], '#e5a24f', { soft: true })}{mark(V, 'g', [x, 0.22, S[3] + 0.215], 'M-3 -1L-2 -1M1 -2L2 -2M-1 2L0 2M3 1L4 1', 1.6)}</g>))}</It>,
    <Around from={3}>{shelf(S[2])}</Around>,
    /* The second */
    <It id="farine">{G(shade(V, 0.1, 0.1, S[2], 0.32, 0.24, 0.3), box(V, 0.1, 0.1, S[2], 0.32, 0.24, 0.4, '#f3e3c8'), box(V, 0.13, 0.12, S[2] + 0.4, 0.26, 0.2, 0.05, '#e6cfa6'), on(0.1, 0.34, S[2] + 0.4, ['M0 13L32 13L32 27L0 27Z', C.coral]), say(0.26, 0.34, S[2] + 0.172, 'farine', 8, '#ffffff'), mark(V, 'f', [0.1, 0.34, S[2] + 0.12], 'M16 9L16 0M16 6Q12 5 12 1M16 6Q20 5 20 1M16 9Q11 9 10 5M16 9Q21 9 22 5'))}</It>,
    <It id="riz">{G(shade(V, 0.56, 0.1, S[2], 0.34, 0.24, 0.3), put(V, 'f', [0.56, 0.32, S[2]], 'M0 0L34 0Q38 -18 35 -34L30 -38L4 -38L-1 -34Q-4 -18 0 0Z', '#ffffff'), put(V, 'f', [0.56, 0.32, S[2]], 'M2 -36L32 -36L33 -41L1 -41Z', C.leaf), put(V, 'f', [0.56, 0.32, S[2]], O(17, -17, 12.5, 9), C.leaf), say(0.73, 0.32, S[2] + 0.145, 'riz', 9, '#ffffff'), line(V.on('f', [0.56, 0.32, S[2]], 'M3 -4L5 -5M9 -5L11 -4M16 -4L18 -5M24 -5L26 -4M30 -4L31 -5M6 -30L8 -31M26 -30L28 -29')))}</It>,
    <It id="pates">{G(packet(V, 1.08, 0.12, S[2], 0.26, 0.18, 0.43, C.sea), on(1.08, 0.3, S[2] + 0.43, [R(4, 6, 18, 18), '#ffe08a']), mark(V, 'f', [1.08, 0.3, S[2] + 0.43], [6, 8.5, 11, 13.5, 16, 18.5].map(x => `M${x} 6L${x} 24`).join('')), say(1.21, 0.3, S[2] + 0.09, 'pâtes', 7, '#ffffff'), ...[0, 1, 2, 3, 4, 5].map(i => <g key={i}>{put(V, 'f', [1.42 + i * 0.07, 0.36, S[2] + 0.085], `M0 0L5.4 -1L5.4 7L0 8Z`, '#ffd66b')}{mark(V, 'f', [1.42 + i * 0.07, 0.36, S[2] + 0.085], 'M0 3L5.4 2')}</g>))}</It>,
    <Around from={3}>{shelf(S[1])}</Around>,
    /* The third */
    <It id="huile">{bottle(V, 0.22, 0.22, S[1], '#f2c12e', 0.5, 0.085, '#ffffff', C.leaf)}{on(0.17, 0.31, S[1] + 0.2, ['M5 0Q9 6 5 9Q1 6 5 0Z', '#7f9c3a'])}</It>,
    <It id="vinaigre">{bottle(V, 0.52, 0.22, S[1], '#8e2f3a', 0.5, 0.07, '#ffffff', INK)}{say(0.52, 0.3, S[1] + 0.13, 'vin', 5)}</It>,
    <It id="moutarde">{jar(V, 0.86, 0.22, S[1], '#e0a92e', C.sun, '#ffffff', 0.1, 0.24)}{say(0.86, 0.33, S[1] + 0.085, 'moutarde', 3.4)}</It>,
    <It id="conserve">{[[1.2, 0.2, 0], [1.48, 0.2, 0], [1.34, 0.2, 0.23]].map(([x, y, z], i) => <g key={i}>{blot(V, x, y, S[1] + z, 0.11, 0.1)}{turned(V, x, y, S[1] + z, [[0.12, 0], [0.12, 0.22]], '#c8d3de')}{turned(V, x, y, S[1] + z + 0.025, [[0.122, 0], [0.122, 0.17]], [C.coral, C.leaf, C.sun][i])}{on(x, y + 0.122, S[1] + z + 0.11, [O(0, 0, 5.2, 4.6), ['#ffffff', '#ffffff', '#ffffff'][i]])}</g>)}</It>,
    <It id="epice">{[0, 1, 2].map(i => <g key={i}>{jar(V, 1.7 + i * 0.115, 0.3 - i * 0.05, S[1], ['#d7462f', '#e0a92e', '#6f8f3a'][i], INK, '', 0.05, 0.17)}</g>)}</It>,
    <Around from={3}>{shelf(S[0])}</Around>,
    /* The last one */
    <It id="bonbon">{jar(V, 0.24, 0.22, 0, '#eaf6fb', C.coral, '', 0.14, 0.36)}{[[-8, 5], [0, 4], [7, 6], [-5, 12], [4, 13], [-8, 19], [1, 20], [8, 19], [-3, 26], [6, 26]].map(([a, b], i) => <g key={i}>{on(0.24 + a / 100, 0.35, b / 100, [`M-4.6 -1.6L-2.4 0L-4.6 1.6ZM4.6 -1.6L2.4 0L4.6 1.6Z${O(0, 0, 2.6)}`, [C.coral, C.sun, C.leaf, C.lilac, C.sea][i % 5]])}</g>)}</It>,
    <It id="chips">{G(shade(V, 0.56, 0.12, 0, 0.36, 0.2, 0.4), put(V, 'f', [0.56, 0.32, 0], 'M2 0L36 0L38 -3Q33 -20 38 -42L36 -45L2 -45L0 -42Q5 -20 0 -3Z', C.coral), put(V, 'f', [0.56, 0.32, 0], O(19, -26, 12, 8.6), C.sun), say(0.75, 0.32, 0.232, 'chips', 8), ...[[0.68, -9], [0.8, -7], [0.74, -13]].map(([x, b], i) => <g key={i}>{put(V, 'f', [x, 0.32, 0], `M-5 ${b}Q0 ${b - 5} 5 ${b}Q0 ${b + 4} -5 ${b}Z`, '#ffe08a')}</g>), mark(V, 'f', [0.56, 0.32, 0], 'M2 -42L36 -42M3 -3L35 -3'))}</It>,
    <It id="paquet">{G(shade(V, 1.12, 0.08, 0, 0.62, 0.3, 0.3), box(V, 1.12, 0.08, 0, 0.62, 0.3, 0.34, '#d9b98a'), put(V, 'f', [1.12, 0.38, 0.34], R(28, 0, 5, 34), C.coral), put(V, 'f', [1.12, 0.38, 0.34], R(0, 15, 62, 4), C.coral), put(V, 'g', [1.12, 0.08, 0.342], R(28, 0, 5, 30), C.coral), put(V, 'f', [1.12, 0.24, 0.36], 'M30 0C20 -12 10 -8 14 -1Q20 4 30 0C40 -12 52 -8 48 -1Q42 4 30 0Z', C.coral), put(V, 'f', [1.12, 0.38, 0.34], RR(38, 22, 18, 9, 1), '#ffffff'), mark(V, 'f', [1.12, 0.38, 0.34], 'M41 25L53 25M41 28L49 28'))}</It>,
    <Around from={3}>{Leaf({ side: -1 })}{Leaf({ side: 1 })}{box(V, -0.05, 0, H, W + 0.1, D + 0.03, 0.05, OUT)}</Around>,
    <Pigeon {...(() => { const [x, y] = V.p(1.86, 0.2, H + 0.05); return { x, y }; })()} s={1.4} flip />,
  );
}
