// Chapter 6: one long road that turns and turns, and Zélie who looks for her way on it. 500 x 700.
import type { ReactNode } from 'react';
import { C, INK, view } from '../axo';
import { f } from '../clothes';
import { man, type Who } from '../facade';
import { Around, It } from '../it';
import { CAST, WHO, type Pose } from '../people';
import { box, face, flat, G, mark, O, put, R, rod } from '../solid';
import { lights, zebra } from '../street';
import { bush, Pigeon, slope, tree } from '../town';

const V = view(7, 40, 41, 14, 196), P = 4.05, H = 0.92, A = 0.9, Z = 10.6;
/** The road: four straight pieces, three bends. */
const straight = (r: number) => (r === 0 ? R(-200, -H * 100, 1260, H * 200) : R(r === 3 ? 330 : 90, r * P * 100 - H * 100, r === 3 ? 730 : 970, H * 200));
const bend = (r: number) => { const y = r * P * 100, x = (r % 2 ? A : Z) * 100, s = r % 2 ? -1 : 1, o = (P * 100) / 2 + H * 100, i = (P * 100) / 2 - H * 100, m = y + (P * 100) / 2, k = 0.552, e = 0.5; return `M${x} ${y - H * 100}C${x + s * o * k * e * 1.4} ${y - H * 100} ${x + s * o * e} ${m - o * k} ${x + s * o * e} ${m}C${x + s * o * e} ${m + o * k} ${x + s * o * k * e * 1.4} ${y + P * 100 + H * 100} ${x} ${y + P * 100 + H * 100}L${x} ${y + P * 100 - H * 100}C${x + s * i * k * e} ${m + i} ${x + s * i * e} ${m + i * k} ${x + s * i * e} ${m}C${x + s * i * e} ${m - i * k} ${x + s * i * k * e} ${m - i} ${x} ${y + H * 100}Z`; };
const ROAD = [0, 1, 2, 3].map(straight).concat([0, 1, 2].map(bend)).map(d => V.on('g', [0, 0, 0], d));
const dash = [0, 1, 2, 3].map(r => Array.from({ length: 11 }, (_, i) => `M${60 + i * 96} ${r * P * 100}L${104 + i * 96} ${r * P * 100}`).join('')).join('');
const go = (id: string, x: number, y: number, w: Partial<Who> & { look?: Who['look'] }, high = 104, more?: ReactNode) => { const [a, b] = V.p(x, y); return <It key={id} id={id}><path className="s" d={`M${a - 12} ${b}a24 8 0 1 0 48 0a24 8 0 1 0 -48 0z`} />{man({ look: WHO.zelie, mood: 'smile', ...w, x: a, y: b, high })}{more}</It>; };
const step: Pose = { l: [[-6, -27], [-15, -8]], m: [[6, -27], [11, -3]], a: [[-13, -68], [-18, -56]], b: [[13, -68], [18, -58]] };
/** An arrow painted on the road: on x, y, in centimetres. */
const arrow = (id: string, x: number, y: number, d: string) => <It key={id} id={id}><path d={V.on('g', [x, y, 0.01], d)} className="t" fill={C.sun} /></It>;
/** The blue sign that says which way one must turn. */
const way = (x: number, y: number, d: string) => G(rod(V, [x, y, 0], [x, y, 1.5], 0.08, C.stone), put(V, 'f', [x, y + 0.02, 1.7], O(0, 0, 66), '#ffffff'), put(V, 'f', [x, y + 0.03, 1.7], O(0, 0, 58), C.sea), put(V, 'f', [x, y + 0.04, 1.7], d.replace(/-?[\d.]+/g, n => String(+n * 0.42)), '#ffffff', ' n'));
const UP = 'M-24 60L-24 -6L-52 -6L0 -76L52 -6L24 -6L24 60Z';
const SIDE = 'M-46 26L10 26L10 60L92 0L10 -60L10 -26L-98 -26L-98 84L-46 84Z';
const back = (d: string) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a: string, b: string) => `${-a} ${b}`);
export const Chemin = () => {
  const [tx, ty] = V.p(9.7, -1.3), [zx, zy] = V.p(0.9, 0.2), c = V.p(2.1, P + 0.2);
  return G(
    <Around from={2}><path d="M0 92H500V700H0Z" className="t n" fill={C.meadow} /></Around>,
    <Around from={0}>{ROAD.map((d, i) => <path key={i} d={d} className="t" fill="#aab3c4" style={{ strokeWidth: 3 }} />)}{ROAD.map((d, i) => <g key={i}>{flat(d, '#aab3c4', 't')}</g>)}{mark(V, 'g', [0, 0, 0], dash, 1.2)}</Around>,
    <Around from={3}>{bush(V, 3.4, -1.5, 0, 0.5, C.leaf, 3)}{tree(V, 6.6, -1.3, 0, 1, 0.6, C.leaf, 2)}{bush(V, 6, P * 1.5, 0, 0.5, C.leaf, 5, C.coral)}{bush(V, 3.1, P * 2.5, 0, 0.45, '#7fbf6a', 6, C.sun)}{bush(V, 8.8, P * 2.5, 0, 0.5, C.leaf, 7)}</Around>,
    /* Far, near */
    <It id="loin"><path d={`M${zx + 26} ${zy - 66}Q${(zx + tx) / 2} ${zy - 108} ${tx - 40} ${ty - 62}`} className="o" style={{ strokeWidth: 2.2, strokeDasharray: '7 6' }} />{man({ look: WHO.zelie, x: zx, y: zy, high: 104, mood: 'calm', pose: { b: [[15, -80], [8, -94]], hb: 'flat' } })}</It>,
    <It id="pres">{box(V, 9.1, -1.8, 0, 1, 1, 1.7, '#ffffff')}{put(V, 'f', [9.1, -0.8, 1.7], R(0, 30, 100, 40) + R(0, 110, 100, 40), C.coral)}{box(V, 8.95, -1.95, 1.7, 1.3, 1.3, 0.14, C.deep)}{box(V, 9.3, -1.6, 1.84, 0.6, 0.6, 0.42, C.sun)}{man({ look: CAST.noe, x: V.p(10.6, -0.3)[0], y: V.p(10.6, -0.3)[1], high: 66, mood: 'laugh', flip: true, pose: { b: [[14, -74], [20, -84]], hb: 'flat' } })}</It>,
    /* Second row, from the right */
    <It id="tourner"><path d={V.on('g', [Z, 0, 0.01], 'M30 -20C110 -20 146 80 146 200C146 300 112 352 70 372L78 408L-26 372L46 296L54 330C82 312 98 270 98 200C98 100 74 28 30 28Z')} className="t" fill={C.sun} /></It>,
    go('attendre', 8.7, P + 0.4, { look: { ...CAST.sam, top: C.coral }, mood: 'calm', pose: { a: [[-13, -68], [1, -70]], ha: 'fist', b: [[13, -67], [12, -52]] } }, 104, lights(V, 9.5, P - 0.5)),
    go('sarreter', 5.8, P + 0.4, { flip: true, mood: 'oh', pose: { b: [[17, -72], [22, -84]], hb: 'flat', a: [[-15, -70], [-20, -60]], ha: 'flat' } }, 104, G(rod(V, [4.6, P - 0.8, 0], [4.6, P - 0.8, 1.7], 0.08, C.stone), put(V, 'f', [4.6, P - 0.78, 1.95], 'M-25 -60L25 -60L60 -25L60 25L25 60L-25 60L-60 25L-60 -25Z', '#d9372f'), <text transform={V.matrix('f', [4.6, P - 0.77, 1.83])} fontSize="38" textAnchor="middle" fill="#ffffff" className="mv-paint">STOP</text>)),
    <It id="coin">{box(V, 0.5, P - 2.2, 0, 1.6, 1.5, 1.7, '#ffffff')}{slope(V, [0.4, P - 1.45, 2.5], [2.2, P - 1.45, 2.5], [0, 0.9, -0.8], 'f', C.brick, 3, 34)}{face(V.poly([[2.1, P - 0.7, 1.7], [2.1, P - 2.2, 1.7], [2.1, P - 1.45, 2.5]]), 'r', '#ffffff')}{put(V, 'f', [0.8, P - 0.7, 1.3], R(0, 0, 40, 56), '#7cc4e4')}{put(V, 'f', [1.5, P - 0.7, 1.4], R(0, 0, 42, 140), C.sea)}{man({ look: { ...CAST.tom }, x: c[0] + 16, y: c[1] - 14, high: 100, mood: 'smile', flip: true, pose: { b: [[14, -78], [19, -90]], hb: 'flat' } })}</It>,
    /* Third row, to the right */
    go('demander', 1.5, 2 * P + 0.3, { mood: 'oh', pose: { b: [[13, -70], [22, -66]], hb: 'flat' } }, 104, man({ look: { ...CAST.leon, hair: 'cap', hat: INK, beard: undefined, top: '#7fb6dd', cut: 'shirt', low: INK, shoes: INK }, x: V.p(2.9, 2 * P + 0.3)[0], y: V.p(2.9, 2 * P + 0.3)[1], high: 112, mood: 'smile', pose: { b: [[16, -74], [28, -74]], hb: 'point', a: [[-13, -67], [-12, -52]] } })),
    <It id="traverser">{zebra(V, 4.6, 2 * P - H, 1.3, H * 2, 5)}{man({ look: WHO.leo, x: V.p(5.3, 2 * P - 0.1)[0], y: V.p(5.3, 2 * P - 0.1)[1], high: 78, mood: 'smile', pose: step })}</It>,
    <It id="gauche">{way(7.3, 2 * P + 0.7, back(SIDE))}</It>,
    <It id="droite">{way(9.5, 2 * P + 0.7, SIDE)}</It>,
    /* Last row, from the right */
    arrow('toutdroit', 9.4, 3 * P, back(UP).replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a: string, b: string) => `${b} ${a}`)),
    go('marcher', 7.4, 3 * P + 0.4, { flip: true, pose: step }),
    go('perdu', 5, 3 * P + 0.5, { look: { ...CAST.paul, hair: 'cap', hat: C.sand, top: C.coral, cut: 'stripes', more: '#ffffff' }, mood: 'oh', pose: { a: [[-14, -68], [2, -64]], b: [[14, -76], [10, -88]], ha: 'fist', hb: 'fist' }, near: f('M-15 -14L15 -18V8L-15 12Z', '#ffffff') }, 106, <text x={V.p(5, 3 * P)[0] - 42} y={V.p(5, 3 * P)[1] - 70} fontSize="30" className="mv-paint" fill={C.coral}>?</text>),
    <It id="bout">{put(V, 'g', [3.3, 3 * P, 0.01], O(0, 0, 118), '#aab3c4')}{box(V, 1.3, 3 * P - 1, 0, 1.3, 1.5, 1.8, C.sun)}{slope(V, [1.2, 3 * P - 0.25, 2.6], [2.7, 3 * P - 0.25, 2.6], [0, 0.9, -0.8], 'f', C.coral, 5, 34)}{face(V.poly([[2.6, 3 * P + 0.5, 1.8], [2.6, 3 * P - 1, 1.8], [2.6, 3 * P - 0.25, 2.6]]), 'r', C.sun)}{put(V, 'f', [1.9, 3 * P + 0.5, 1.4], R(0, 0, 50, 140), C.sea)}</It>,
    <Pigeon x={V.p(4.3, 3 * P + 1.5)[0]} y={V.p(4.3, 3 * P + 1.5)[1]} s={1.2} />,
  );
};
