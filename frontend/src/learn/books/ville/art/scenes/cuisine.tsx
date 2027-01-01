// Chapter 2, closer: the kitchen of the house, without its roof. 500 x 700.
import { C, INK, view, type P3 } from '../axo';
import { bottle, bowl, plate, pot, ring, steam } from '../food';
import { Around, It } from '../it';
import { Person, WHO } from '../people';
import { roomOf, tiled } from '../room';
import { blot, box, G, line, mark, O, put, R, rod, RR, shade, turned } from '../solid';
import * as T from '../things';
import { Pigeon } from '../town';

const V = view(24, 40, 84, 150, 252), W = 4.3, D = 4.2, H = 2.35;
const at = (x: number, y: number, z = 0) => { const [a, b] = V.p(x, y, z); return { x: a, y: b }; };
const room = roomOf(V, { w: W, d: D, h: H, wall: '#fbeec4', side: '#fbeec4', floor: '#ffffff', tiles: 42, other: '#bfe0ec', paper: tiled(20, 88, 150) });
const MINT = '#8fc7b0', Z = 0.88;
/** A low cupboard against the back wall, and what is on its front. */
const unit = (x: number, w: number, doors: string, c = MINT) => G(box(V, x, 0, 0.06, w, 0.62, Z - 0.11, c), put(V, 'f', [x, 0.62, 0.06], R(0, 0, w * 100, 6), INK), mark(V, 'f', [x, 0.62, Z - 0.05], doors));
const top = (x: number, w: number) => box(V, x, 0, Z - 0.05, w, 0.66, 0.05, '#ffffff');
export function Cuisine() {
  const f: P3 = [0.7, 3.86, 1.78];
  return G(
    <Around from={2}>{room.ground}{room.walls}</Around>, room.cut,
    /* The wall cupboards, the hood, the window */
    <It id="placard">{box(V, 0.02, 0, 1.5, 1.02, 0.36, 0.66, MINT)}{mark(V, 'f', [0.02, 0.36, 2.16], `${R(4, 4, 45, 58)}${R(53, 4, 45, 58)}M42 30L42 42M60 30L60 42`)}{unit(0, 0.92, `${R(56, 6, 32, 68)}M62 24L62 38`)}{top(0, 0.92)}</It>,
    <Around from={5}>{T.windowIn(V, 1.2, 0, 1.18, 0.86, 0.92, { sky: '#e4f5fb', view: G(put(V, 'f', [1.2, 0, 2.1], 'M0 70Q20 50 44 62T86 56L86 92L0 92Z', C.meadow), put(V, 'f', [1.2, 0, 2.1], O(62, 26, 10), C.sun)) })}{T.curtains(V, 1.2, 0, 1.6, 0.86, 0.56, C.coral, 0.4)}</Around>,
    <Around from={8}>{box(V, 2.72, 0, 1.62, 0.66, 0.34, 0.12, '#c8d3de')}{box(V, 2.9, 0, 1.74, 0.3, 0.24, 0.58, '#c8d3de')}</Around>,
    /* From left to right */
    <It id="evier">{unit(0.92, 1.12, `${R(6, 6, 46, 68)}${R(58, 6, 46, 68)}M46 24L46 38M64 24L64 38`)}{top(0.92, 1.12)}{put(V, 'g', [1.18, 0.14, Z + 0.004], RR(0, 0, 58, 40, 7), '#aebccb')}{put(V, 'g', [1.22, 0.18, Z + 0.004], RR(0, 0, 50, 32, 5), '#cfe6f0')}{put(V, 'g', [1.46, 0.34, Z + 0.006], O(0, 0, 2.4), INK)}</It>,
    <It id="robinet">{rod(V, [1.47, 0.08, Z], [1.47, 0.08, Z + 0.34], 0.035, '#c8d3de', [1.47, 0.16, Z + 0.4], [1.47, 0.28, Z + 0.34])}{rod(V, [1.36, 0.08, Z + 0.04], [1.58, 0.08, Z + 0.04], 0.03, C.coral)}{line(V.on('f', [1.47, 0.28, Z + 0.3], 'M-1 0L-1 22M1 0L1 22'), 1)}</It>,
    <It id="eponge">{box(V, 1.84, 0.4, Z, 0.15, 0.1, 0.05, C.sun, { t: C.leaf })}</It>,
    <It id="vaisselle">{shade(V, 0.62, 0.1, Z, 0.46, 0.4, 0.2)}{box(V, 0.6, 0.1, Z, 0.46, 0.38, 0.03, C.sea)}{[0, 1, 2, 3].map(i => <g key={i}>{(() => { const p: P3 = [0.68 + i * 0.09, 0.3, Z + 0.16]; return G(put(V, 'r', p, O(0, 0, 14), '#ffffff'), mark(V, 'r', p, O(0, 0, 9))); })()}</g>)}{bowl(V, 0.98, 0.44, Z + 0.03, 0.07, 0.07, C.coral)}</It>,
    <It id="lavevaisselle">{box(V, 2.04, 0, 0.06, 0.6, 0.62, Z - 0.11, '#ffffff')}{put(V, 'f', [2.04, 0.62, 0.06], R(0, 0, 60, 6), INK)}{put(V, 'f', [2.04, 0.62, Z - 0.05], R(0, 0, 60, 13), '#c8d3de')}{put(V, 'f', [2.04, 0.62, Z - 0.05], `${O(44, 6.5, 2)}${O(51, 6.5, 2)}`, C.leaf)}{mark(V, 'f', [2.04, 0.62, Z - 0.05], 'M12 22L48 22M6 6L30 6')}{top(2.04, 0.6)}</It>,
    <It id="torchon">{put(V, 'f', [2.16, 0.64, 0.62], 'M0 0L26 0L26 40Q13 45 0 40Z', '#ffffff')}{put(V, 'f', [2.16, 0.64, 0.62], `${R(3, 0, 3, 42)}${R(20, 0, 3, 42)}M0 30L26 30L26 33L0 33Z`, C.coral)}</It>,
    <It id="cuisiniere">{shade(V, 2.64, 0, 0, 0.8, 0.64, 0.6)}{box(V, 2.64, 0, 0.04, 0.8, 0.64, Z - 0.04, '#ffffff')}{box(V, 2.64, 0, Z, 0.8, 0.05, 0.12, '#ffffff')}{put(V, 'g', [2.68, 0.08, Z + 0.004], R(0, 0, 72, 54), '#5b6787')}{put(V, 'g', [2.68, 0.08, Z + 0.006], `${O(19, 15, 10)}${O(53, 15, 10)}${O(19, 40, 10)}${O(53, 40, 10)}`, '#3d4869')}{put(V, 'f', [2.64, 0.64, Z], R(0, 0, 80, 14), '#c8d3de')}{put(V, 'f', [2.64, 0.64, Z], [12, 26, 40, 54, 68].map(x => O(x, 7, 3.4)).join(''), C.coral)}</It>,
    <It id="four">{put(V, 'f', [2.64, 0.64, Z - 0.17], RR(7, 0, 66, 46, 3), '#5b6787')}{put(V, 'f', [2.64, 0.64, Z - 0.17], RR(15, 9, 50, 30, 3), '#ffcf70')}{mark(V, 'f', [2.64, 0.64, Z - 0.17], 'M15 26L65 26M15 32L65 32')}{put(V, 'f', [2.64, 0.64, Z - 0.17], 'M26 26Q28 15 40 17Q53 15 54 26Z', '#c98645')}{rod(V, [2.76, 0.68, Z - 0.21], [3.32, 0.68, Z - 0.21], 0.025, '#c8d3de')}</It>,
    <It id="casserole">{pot(V, 2.88, 0.24, Z, 0.125, 0.13, C.coral, '#ffb54a')}{steam(V, 2.88, 0.24, Z + 0.24)}</It>,
    <Around from={3}>{unit(3.44, 0.84, `${R(6, 6, 34, 68)}${R(44, 6, 34, 68)}M34 24L34 38M50 24L50 38`)}{top(3.44, 0.84)}</Around>,
    <It id="microondes">{shade(V, 3.58, 0.05, Z, 0.6, 0.34, 0.3)}{box(V, 3.58, 0.05, Z, 0.6, 0.32, 0.32, '#c8d3de')}{put(V, 'f', [3.58, 0.37, Z + 0.32], RR(4, 5, 36, 22, 2), '#3d4869')}{put(V, 'f', [3.58, 0.37, Z + 0.32], R(45, 5, 11, 6), C.leaf)}{put(V, 'f', [3.58, 0.37, Z + 0.32], O(50.5, 20, 4), '#ffffff')}</It>,
    <It id="couvercle">{turned(V, 3.98, 0.52, Z, [[0.13, 0], [0.12, 0.02], [0.03, 0.045]], C.coral, { soft: true })}{turned(V, 3.98, 0.52, Z + 0.04, [[0.02, 0], [0.03, 0.03]], INK)}</It>,
    <It id="poele">{(() => { const p: P3 = [3.88, 0, 1.9]; return G(put(V, 'f', p, O(0, 0, 15), '#5b6787'), put(V, 'f', p, O(0, 0, 11.5), '#7d8aa8'), put(V, 'f', p, 'M-2 14L2 14L2.4 38Q0 41 -2.4 38Z', INK)); })()}</It>,
    <It id="louche">{(() => { const p: P3 = [3.6, 0, 2.02]; return G(put(V, 'f', p, 'M-1.2 0L1.2 0L1.2 30L-1.2 30Z', '#c8d3de'), put(V, 'f', p, 'M-7 30L7 30Q7 40 0 40Q-7 40 -7 30Z', '#c8d3de')); })()}</It>,
    /* The left wall */
    <It id="tablier">{(() => { const p: P3 = [0.02, 1.86, 1.92]; return G(put(V, 'r', p, 'M14 0L20 0L30 24Q44 30 46 40L48 92L-10 92L-8 40Q-6 30 4 24Z', C.sun), mark(V, 'r', p, 'M17 0L17 -6M4 24Q17 34 30 24M2 58L36 58L36 76L2 76ZM19 58L19 76M-8 40L46 40')); })()}</It>,
    <It id="frigo">{shade(V, 0, 3.06, 0, 0.7, 0.8, 1.2)}{box(V, 0, 3.06, 0, 0.7, 0.8, 1.78, C.coral)}{mark(V, 'r', f, 'M0 58L80 58')}{put(V, 'r', f, RR(6, 30, 5, 22, 2), '#ffffff')}{put(V, 'r', f, RR(6, 66, 5, 34, 2), '#ffffff')}{put(V, 'r', f, R(28, 14, 20, 16), '#ffffff')}{put(V, 'r', f, R(52, 22, 16, 20), C.sun)}{put(V, 'r', f, O(38, 13, 2.6), C.leaf)}{mark(V, 'r', f, 'M31 20L45 20M31 24L42 24')}</It>,
    <Around from={7}>{T.plant(V, 0.34, 3.44, 1.78, 0.46, C.leaf, '#ffffff')}</Around>,
    /* The table in the middle */
    <Around from={3}>{shade(V, 1.72, 2.02, 0, 1.6, 0.9, 0.8)}{[[1.8, 2.84], [3.24, 2.84], [3.24, 2.1]].map(([x, y]) => <g key={`${x}${y}`}>{rod(V, [x, y, 0], [x, y, 0.8], 0.06, C.wood)}</g>)}{box(V, 1.72, 2.02, 0.78, 1.6, 0.9, 0.07, C.wood)}{plate(V, 2.2, 2.7, 0.85, 0.14)}{bottle(V, 2.96, 2.3, 0.85, C.leaf, 0.34, 0.045, '#ffffff', C.oak)}{ring(V, 2.2, 2.7, 0.875, 0.08, C.coral)}</Around>,
    <It id="balance">{(() => { const x = 1.86, y = 2.16, z = 0.85; return G(shade(V, x, y, z, 0.3, 0.26, 0.2), box(V, x + 0.03, y + 0.03, z, 0.26, 0.22, 0.12, C.sea), put(V, 'f', [x + 0.16, y + 0.25, z + 0.065], O(0, 0, 5), '#ffffff'), mark(V, 'f', [x + 0.16, y + 0.25, z + 0.065], 'M0 0L2.4 -3'), tubeTop(x + 0.16, y + 0.14, z + 0.12)); })()}</It>,
    <It id="bouilloire">{(() => { const x = 2.42, y = 2.22, z = 0.85; return G(blot(V, x, y, z, 0.1, 0.2), rod(V, [x + 0.07, y, z + 0.19], [x + 0.2, y, z + 0.2], 0.03, INK, [x + 0.19, y, z + 0.05], [x + 0.09, y, z + 0.04]), turned(V, x, y, z, [[0.1, 0], [0.105, 0.06], [0.075, 0.2]], C.leaf, { soft: true }), rod(V, [x - 0.07, y, z + 0.14], [x - 0.13, y, z + 0.2], 0.035, C.leaf), turned(V, x, y, z + 0.2, [[0.075, 0], [0.04, 0.03], [0, 0.036]], C.leaf, { soft: true }), turned(V, x, y, z + 0.23, [[0.016, 0], [0.016, 0.025]], INK)); })()}</It>,
    <It id="tabouret">{(() => { const x = 1.5, y = 3.4; return G(blot(V, x, y, 0, 0.16, 0.5), ...[[-0.13, 0.13], [0.13, 0.13], [0.13, -0.12]].map(([a, b]) => rod(V, [x + a, y + b, 0], [x + a * 0.7, y + b * 0.7, 0.5], 0.04, C.oak)), turned(V, x, y, 0.5, [[0.18, 0], [0.18, 0.06]], C.sun)); })()}</It>,
    <Around from={9}><Person look={{ ...WHO.karim, cut: 'apron', top: '#2f8fc4', more: '#ffffff' }} {...at(3.98, 3.36)} high={156} flip pose={{ n: [2, -83], h: [0, -49], a: [[-12, -68], [-2, -62]], b: [[13, -72], [20, -64]], ha: 'flat', hb: 'fist' }} mood="smile" far={<g transform="rotate(-20)"><path d="M-1 2L1 2L1 -14L-1 -14Z" className="f" fill={C.wood} /><path d="M0 -26C4 -26 4.4 -16 0 -13C-4.4 -16 -4 -26 0 -26Z" className="f" fill={C.wood} /></g>} /></Around>,
    <Pigeon {...at(1.86, 0.03, 1.18)} s={0.95} />,
  );
}
const tubeTop = (x: number, y: number, z: number) => G(turned(V, x, y, z, [[0.03, 0], [0.13, 0.03]], '#ffffff'), turned(V, x, y, z + 0.02, [[0.05, 0], [0.08, 0.04], [0.06, 0.08], [0, 0.09]], C.sand, { soft: true }));
