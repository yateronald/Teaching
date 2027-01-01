// Chapter 3: the bathroom of the house, without its roof. 500 x 700.
import { C, INK, view, type P3 } from '../axo';
import { steam } from '../food';
import { Around, It } from '../it';
import { Person, WHO } from '../people';
import { roomOf, tiled } from '../room';
import { box, disc, G, line, mark, O, pushed, put, R, rod, RR, shade, turned } from '../solid';
import { Pigeon } from '../town';

const V = view(37, 37, 91, 208, 262), W = 3.7, D = 3.55, H = 2.25;
const at = (x: number, y: number, z = 0) => { const [a, b] = V.p(x, y, z); return { x: a, y: b }; };
const room = roomOf(V, { w: W, d: D, h: H, wall: '#fbd9d2', side: '#fbd9d2', floor: '#ffffff', tiles: 30, other: '#f3b8ab', paper: tiled(18, 12, 150) });
const drop = (x: number, y: number, z: number) => { const [a, b] = V.p(x, y, z); return `M${a.toFixed(1)} ${b.toFixed(1)}l-1 7`; };
export function Bains() {
  return G(
    <Around from={2}>{room.ground}{room.walls}</Around>, room.cut,
    /* Against the back wall: the shower, the basin, the machine */
    <It id="douche">{put(V, 'g', [0.02, 0.02, 0.01], R(0, 0, 96, 92), '#dbe7f2')}{box(V, 0.02, 0.02, 0, 0.96, 0.92, 0.1, '#ffffff')}{put(V, 'g', [0.08, 0.08, 0.102], R(0, 0, 84, 80), '#dbe7f2')}{rod(V, [0.5, 0.05, 1.1], [0.5, 0.05, 2.02], 0.035, '#c8d3de', [0.5, 0.36, 2.02])}{turned(V, 0.5, 0.38, 1.9, [[0.13, 0], [0.12, 0.03], [0.03, 0.09]], '#c8d3de')}{rod(V, [0.4, 0.06, 1.1], [0.6, 0.06, 1.1], 0.045, C.coral)}{line([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => drop(0.42 + (i % 3) * 0.08, 0.32 + (i % 2) * 0.1, 1.86 - i * 0.13)).join(''), 1.1)}{rod(V, [0.98, 0.02, 1.95], [0.98, 0.94, 1.95], 0.03, '#c8d3de')}{rod(V, [0.98, 0.94, 0.1], [0.98, 0.94, 1.95], 0.03, '#c8d3de')}{mark(V, 'r', [0.98, 0.94, 1.95], 'M0 0L92 0L92 185L0 185ZM16 30L52 90M30 30L66 90', 1)}</It>,
    <It id="lavabo">{shade(V, 1.32, 0, 0, 0.72, 0.5, 0.6)}{box(V, 1.6, 0.06, 0, 0.18, 0.18, 0.72, '#ffffff')}{box(V, 1.32, 0.02, 0.7, 0.74, 0.5, 0.14, '#ffffff')}{put(V, 'g', [1.39, 0.12, 0.842], RR(0, 0, 60, 34, 12), '#cfe6f0')}{rod(V, [1.69, 0.07, 0.84], [1.69, 0.07, 0.98], 0.035, '#c8d3de', [1.69, 0.24, 1.0])}</It>,
    <It id="eau">{line((() => { const [a, b] = V.p(1.69, 0.24, 0.98), [, d] = V.p(1.69, 0.24, 0.85); return `M${a - 1.4} ${b}V${d}M${a + 1.4} ${b}V${d}`; })(), 1.1)}{put(V, 'g', [1.44, 0.2, 0.845], RR(0, 0, 50, 24, 10), '#5fb7e0')}{mark(V, 'g', [1.44, 0.2, 0.845], 'M8 12Q14 8 20 12T32 12M22 18Q28 15 34 18')}</It>,
    <Around from={5}>{put(V, 'f', [1.36, 0.02, 1.98], RR(0, 0, 66, 84, 8), C.sun)}{put(V, 'f', [1.41, 0.03, 1.93], RR(0, 0, 56, 74, 6), '#dff1f8')}{mark(V, 'f', [1.41, 0.03, 1.93], 'M10 34L30 10M14 46L42 12')}</Around>,
    <It id="machine">{shade(V, 2.42, 0, 0, 0.66, 0.6, 0.7)}{box(V, 2.42, 0, 0, 0.66, 0.62, 0.86, '#ffffff')}{put(V, 'f', [2.42, 0.62, 0.86], R(0, 0, 66, 14), '#c8d3de')}{put(V, 'f', [2.42, 0.62, 0.86], `${O(52, 7, 4)}${O(40, 7, 2)}`, C.coral)}{disc(V, 2.75, 0.62, 0.36, 0.24, 0.03, '#c8d3de')}{put(V, 'f', [2.75, 0.65, 0.36], O(0, 0, 18.5), '#3d5f9a')}{put(V, 'f', [2.75, 0.65, 0.36], 'M-16 8Q-10 -4 -2 4Q6 -8 12 2L16 8Q8 18 0 18Q-10 18 -16 8Z', C.sun)}{put(V, 'f', [2.75, 0.65, 0.36], 'M-6 12Q0 2 6 10Q4 17 -2 17Z', C.coral)}</It>,
    <It id="lessive">{shade(V, 2.5, 0.12, 0.86, 0.26, 0.16, 0.2)}{box(V, 2.5, 0.14, 0.86, 0.26, 0.16, 0.3, C.sea)}{put(V, 'f', [2.52, 0.3, 1.12], 'M11 0L14 8L22 11L14 14L11 22L8 14L0 11L8 8Z', '#ffffff')}</It>,
    <It id="linge">{shade(V, 3.2, 0.1, 0, 0.42, 0.42, 0.3)}{turned(V, 3.4, 0.36, 0, [[0.19, 0], [0.24, 0.46]], C.wood, { open: C.oak })}{mark(V, 'f', [3.18, 0.56, 0.4], 'M2 8L42 8M3 20L41 20M5 32L39 32')}{[[3.3, 0.3, C.coral], [3.5, 0.32, '#ffffff'], [3.4, 0.46, C.sun]].map(([x, y, c], i) => <g key={i}>{turned(V, x as number, y as number, 0.42, [[0.12, 0], [0.13, 0.06], [0.07, 0.14], [0, 0.16]], c as string, { soft: true })}</g>)}{put(V, 'f', [3.42, 0.6, 0.5], 'M0 0L18 -2L15 18L10 24L4 17Z', C.leaf)}</It>,
    /* The left wall: the toilet, then the bath */
    <It id="toilettes">{shade(V, 0, 1.3, 0, 0.7, 0.44, 0.4)}{box(V, 0, 1.3, 0.38, 0.2, 0.46, 0.42, '#ffffff')}{pushed(V, 'z', [[0.2, 1.36], [0.5, 1.34], [0.64, 1.42], [0.68, 1.53], [0.64, 1.64], [0.5, 1.72], [0.2, 1.7]], 0, 0.36, '#ffffff', { soft: true })}{pushed(V, 'z', [[0.2, 1.33], [0.52, 1.31], [0.68, 1.4], [0.72, 1.53], [0.68, 1.66], [0.52, 1.75], [0.2, 1.73]], 0.36, 0.42, C.sea, { soft: true })}{turned(V, 0.1, 1.53, 0.8, [[0.035, 0], [0.035, 0.02]], '#c8d3de')}</It>,
    <It id="papier">{rod(V, [0.03, 1.02, 0.78], [0.14, 1.02, 0.78], 0.02, '#c8d3de')}{(() => { const p: P3 = [0.12, 1.12, 0.78]; return G(put(V, 'r', [0.06, 1.18, 0.78], 'M-2 0L18 0L18 20L-2 20Z', '#ffffff'), disc(V, p[0] + 0.02, 1.1, 0.78, 0.075, 0.1, '#ffffff', 'r'), put(V, 'r', [0.245, 1.1, 0.78], O(0, 0, 2.6), INK)); })()}</It>,
    <It id="baignoire">{shade(V, 0, 1.98, 0, 0.84, 1.5, 0.5)}{pushed(V, 'z', [[0.02, 1.98], [0.7, 1.98], [0.82, 2.1], [0.82, 3.34], [0.7, 3.46], [0.02, 3.46]], 0, 0.56, '#ffffff', { soft: true })}{put(V, 'g', [0.1, 2.08, 0.563], RR(0, 0, 62, 128, 14), '#8fd0e6')}{rod(V, [0.4, 2.0, 0.56], [0.4, 2.0, 0.74], 0.035, '#c8d3de', [0.4, 2.16, 0.74])}</It>,
    <It id="mousse">{[[0.24, 2.5, 0.12], [0.5, 2.44, 0.14], [0.34, 2.72, 0.13], [0.58, 2.78, 0.11], [0.26, 3.02, 0.13], [0.5, 3.08, 0.12], [0.38, 2.6, 0.12], [0.44, 2.92, 0.14]].map(([x, y, r], i) => <g key={i}>{turned(V, x, y, 0.55, [[r * 0.9, 0], [r, 0.05], [r * 0.6, 0.12], [0, 0.15]], '#ffffff', { soft: true })}</g>)}{[[0.7, 2.6, 0.95, 0.045], [0.5, 2.9, 1.15, 0.035], [0.86, 2.9, 1.2, 0.03]].map(([x, y, z, r], i) => { const p = V.p(x, y, z); return <g key={i}><circle cx={p[0]} cy={p[1]} r={r * 91} className="t" fill="#e4f5fb" />{line(`M${p[0] - r * 50} ${p[1] - r * 30}q2 -2 4 -2`)}</g>; })}</It>,
    <Around from={6}>{steam(V, 0.5, 2.3, 0.9, 1.4)}</Around>,
    <It id="peignoir">{(() => { const p: P3 = [0.02, 3.42, 1.95]; return G(put(V, 'r', p, 'M20 0L28 0L42 9L52 44L42 48L38 34L40 96L8 96L10 34L6 48L-4 44L6 9Z', C.sun), mark(V, 'r', p, 'M20 0L25 40L28 0M9 52L39 52M24 52L21 74M26 52L30 72M42 40L50 38M-2 38L6 40')); })()}</It>,
    /* On the floor */
    <It id="pesepersonne">{shade(V, 2.3, 1.05, 0, 0.36, 0.34, 0.05)}{box(V, 2.3, 1.05, 0, 0.38, 0.36, 0.06, C.leaf)}{put(V, 'g', [2.4, 1.1, 0.062], RR(0, 0, 18, 9, 2), '#ffffff')}{mark(V, 'g', [2.4, 1.1, 0.062], 'M9 8L12 3')}</It>,
    <Around from={4}>{put(V, 'g', [1.1, 2.1, 0.012], RR(0, 0, 84, 110, 10), C.sea)}{put(V, 'g', [1.16, 2.16, 0.014], RR(0, 0, 72, 98, 8), '#7fc0e2')}</Around>,
    <It id="sechecheveux">{(() => { const p: P3 = [2.6, 2.3, 0]; return G(shade(V, 2.42, 2.12, 0, 0.5, 0.42, 0.45), box(V, 2.42, 2.12, 0.42, 0.5, 0.42, 0.06, C.wood), rod(V, [2.45, 2.51, 0], [2.45, 2.51, 0.42], 0.04, C.wood), rod(V, [2.89, 2.51, 0], [2.89, 2.51, 0.42], 0.04, C.wood), rod(V, [2.89, 2.15, 0], [2.89, 2.15, 0.42], 0.04, C.wood), rod(V, [p[0] + 0.06, p[1] + 0.04, 0.52], [p[0] + 0.16, p[1] + 0.16, 0.5], 0.06, C.lilac), disc(V, p[0] - 0.02, p[1] - 0.02, 0.57, 0.075, 0.2, C.lilac), put(V, 'f', [p[0] - 0.02, p[1] + 0.18, 0.57], O(0, 0, 5), INK), line(V.on('g', [p[0] + 0.16, p[1] + 0.16, 0.49], 'M0 0Q14 4 10 14Q0 22 12 30'), 1.6)); })()}</It>,
    <Around from={9}><Person look={{ ...WHO.ines, cut: 'coat', top: '#ffffff', low: '#f2c19c', skirt: true, shoes: C.coral, scarf: undefined }} {...at(1.66, 1.42)} high={160} flip pose={{ a: [[-13, -67], [-6, -57]], ha: 'fist', b: [[14, -78], [6, -92]], hb: 'fist', tilt: 6 }} mood="smile" /></Around>,
    <Pigeon {...at(0.1, 3.3, 0.57)} s={1.1} />,
  );
}
