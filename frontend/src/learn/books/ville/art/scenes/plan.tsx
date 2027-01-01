// Chapter 6: the town seen from the sky, streets as on a map, houses standing. 500 x 700.
import type { ReactNode } from 'react';
import { C, view, type P2 } from '../axo';
import { f } from '../clothes';
import { Around, It } from '../it';
import { box, face, G, mark, O, pushed, put, R, rod, slab, tube } from '../mapkit';
import { crown, Pigeon, slope } from '../town';

export const MAP = view(0, 50, 20, 0, 96);
const V = MAP, ROAD = '#ffffff', X1 = 7.4, X2 = 16.2, W = 1.7, Y1 = 7.4, Y2 = 21.8;
/** A house with a roof of two slopes, its ridge along x. */
const hut = (x: number, y: number, w: number, d: number, h: number, wall: string, roof: string, top = 1) => G(box(V, x, y, 0, w, d, h, wall), slope(V, [x - 0.1, y + d / 2, h + top], [x + w + 0.1, y + d / 2, h + top], [0, d / 2 + 0.15, -top - 0.1], 'f', roof, w * 5, 40), face(V.poly([[x - 0.1, y - 0.1, h], [x + w + 0.1, y - 0.1, h], [x + w + 0.1, y + d / 2, h + top], [x - 0.1, y + d / 2, h + top]]), 't', roof), put(V, 'f', [x, y + d, h], Array.from({ length: Math.floor(w / 0.9) }, (_, i) => R(24 + i * 88, 34, 34, 44)).join(''), '#7cc4e4'));
const tree = (x: number, y: number, r = 0.62, c: string = C.leaf) => { const [a, b] = V.p(x, y); return <g key={`${x}${y}`}><path d={`M${a} ${b}v${-r * 20}`} className="o" />{crown(a, b - r * 30, r * 20, c, Math.round(x * 7 + y))}</g>; };
const flag = (x: number, y: number, z: number) => { const [a, b] = V.p(x, y, z); return G(<path d={`M${a} ${b}v-22`} className="o" />, f(`M${a} ${b - 22}h7v11h-7z`, C.sea), f(`M${a + 7} ${b - 22}h7v11h-7z`, '#ffffff'), f(`M${a + 14} ${b - 22}h7v11h-7z`, C.coral)); };
export const Plan = () => {
  const water = 'M-20 1500C300 1440 600 1560 1000 1500C1500 1430 2000 1560 2600 1490L2600 1760C2000 1830 1500 1700 1000 1770C600 1830 300 1710 -20 1770Z';
  return G(
    <Around from={1}><path d="M0 90H500V700H0Z" className="t n" fill={C.meadow} /></Around>,
    <It id="riviere"><path d={V.on('g', [0, 0, 0], water)} className="t" fill="#62b3da" />{mark(V, 'g', [0, 0, 0], 'M60 1620Q120 1600 180 1620M320 1660Q380 1640 440 1660M1080 1640Q1140 1620 1200 1640M1340 1600Q1400 1580 1460 1600M2000 1650Q2060 1630 2120 1650M2260 1600Q2320 1580 2380 1600')}</It>,
    /* The streets */
    <Around from={0}>{slab(V, X1, -1, W, 32, ROAD)}{slab(V, X2, -1, W, 32, ROAD)}{slab(V, -1, Y1, 28, W, ROAD)}<path d={V.poly([[X1 + 0.04, Y1 - 0.1, 0], [X1 + W - 0.04, Y1 - 0.1, 0], [X1 + W - 0.04, Y1 + W + 0.1, 0], [X1 + 0.04, Y1 + W + 0.1, 0]])} className="t n" fill={ROAD} /></Around>,
    <It id="avenue">{slab(V, -1, Y2, 28, 2.2, '#ffe39a')}{mark(V, 'g', [0, Y2 + 1.1, 0], Array.from({ length: 13 }, (_, i) => `M${i * 200 + 20} 0L${i * 200 + 120} 0`).join(''), 1.6)}{[1, 3, 5, 11, 13, 19.4, 21.6, 23.8].map(x => tree(x, Y2 + 2.7, 0.5))}</It>,
    <It id="carrefour">{slab(V, X1 - 0.5, Y2 - 0.5, W + 1, 3.2, '#f5a08c')}{mark(V, 'g', [X1, Y2, 0], 'M85 20L85 200M10 110L160 110', 2)}</It>,
    <It id="rondpoint">{put(V, 'g', [X2 + W / 2, Y1 + W / 2, 0.01], O(0, 0, 232), ROAD)}{put(V, 'g', [X2 + W / 2, Y1 + W / 2, 0.02], O(0, 0, 110), C.leaf)}{mark(V, 'g', [X2 + W / 2, Y1 + W / 2, 0.02], 'M-150 60Q-190 -20 -130 -100M150 -60Q190 20 130 100M-60 -150Q0 -190 90 -140', 1.6)}{tree(X2 + W / 2, Y1 + W / 2 + 0.2, 0.8, '#7fbf6a')}</It>,
    <It id="impasse">{slab(V, 18, 13.1, 4.6, 1.1, ROAD)}{put(V, 'g', [22.6, 13.65, 0.01], O(0, 0, 90), ROAD)}</It>,
    /* First row */
    <It id="mairie">{box(V, 1, 2.2, 0, 5.4, 3, 2.4, '#fff3d9')}{put(V, 'f', [1, 5.2, 2.2], [0, 1, 2, 3, 4].filter(i => i !== 2).map(i => R(30 + i * 108, 20, 46, 70) + R(30 + i * 108, 120, 46, 80)).join(''), '#7cc4e4')}{put(V, 'f', [3.1, 5.2, 1.5], 'M0 150L0 40Q60 -10 120 40L120 150Z', C.sea)}{pushed(V, 'y', [[2.6, 2.4], [4.8, 2.4], [3.7, 3.5]] as P2[], 2.4, 5.3, '#7f95b8')}{put(V, 'f', [3.7, 5.3, 2.8], O(0, 0, 26), '#ffffff')}{mark(V, 'f', [3.7, 5.3, 2.8], 'M0 0L0 -18M0 0L12 4', 1.2)}{flag(3.7, 3.8, 3.4)}</It>,
    <It id="musee">{box(V, 9.8, 1.4, 0, 5.6, 4.2, 0.3, C.stone)}{box(V, 10.2, 1.8, 0.3, 4.8, 2.8, 2, C.rose)}{[0, 1, 2, 3, 4].map(i => <g key={i}>{tube(V, 10.6 + i * 1, 5.1, 0.3, 0.17, 1.9, '#ffffff')}</g>)}{pushed(V, 'y', [[9.9, 2.2], [15.3, 2.2], [15.3, 2.5], [12.6, 3.5], [9.9, 2.5]] as P2[], 1.8, 5.4, '#9fb4d3')}{put(V, 'f', [12.6, 5.4, 2.7], O(0, 0, 22), C.sun)}</It>,
    <It id="bibliotheque">{box(V, 19.6, 1.6, 0, 4.8, 3.4, 2.4, C.sand)}{put(V, 'f', [19.6, 5, 2.4], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => R(18 + i * 45, 34 + (i % 3) * 14, 34, 200 - (i % 3) * 14)).join(''), C.sea)}{put(V, 'f', [19.6, 5, 2.4], [1, 4, 7].map(i => R(18 + i * 45, 48, 34, 186)).join(''), C.coral)}{put(V, 'f', [19.6, 5, 2.4], [2, 8].map(i => R(18 + i * 45, 62, 34, 172)).join(''), C.leaf)}{put(V, 'f', [21.4, 5, 1.2], R(0, 0, 90, 120), C.oak)}</It>,
    <Around from={2}>{tree(0.5, 6.4, 0.5)}{tree(6.6, 1.2, 0.5)}{tree(15.7, 6.6, 0.45)}{tree(24.6, 6.6, 0.5)}{tree(19, 5.6, 0.45)}</Around>,
    /* Second row */
    <It id="piscine">{slab(V, 0.4, 9.8, 6.4, 4.6, '#fff3d9')}{put(V, 'g', [1.1, 10.5, 0], R(0, 0, 500, 300), '#4fb5e0')}{mark(V, 'g', [1.1, 10.5, 0], 'M20 75L480 75M20 150L480 150M20 225L480 225', 1.6)}{rod(V, [6.4, 12, 0], [6.4, 12, 1.3], 0.12, C.coral)}{rod(V, [6.4, 12, 1.3], [5.3, 12, 1.3], 0.14, '#ffffff')}{f(`M${V.p(0.9, 14)[0]} ${V.p(0.9, 14)[1]}l14 -22l14 22z`, C.sun)}</It>,
    <It id="supermarche">{box(V, 9.7, 10, 0, 5.9, 3.4, 1.7, '#ffffff', { t: '#ffc9bd' })}{put(V, 'f', [9.7, 13.4, 1.7], R(0, 0, 590, 56), C.coral)}{put(V, 'f', [9.7, 13.4, 1], R(30, 0, 330, 80), '#c9ecf8')}{put(V, 'f', [9.7, 13.4, 1], R(400, 0, 130, 100), '#7cc4e4')}<path d={`M${V.p(12.2, 13.4, 1.5)[0]} ${V.p(12.2, 13.4, 1.5)[1]}l5 1l4 11h13l4 -8h-20m5 12a1.6 1.6 0 1 0 .1 0m9 0a1.6 1.6 0 1 0 .1 0`} className="o" style={{ stroke: '#ffffff' }} />{slab(V, 9.7, 13.5, 5.9, 1.2, '#aab3c4')}</It>,
    <Around from={3}>{hut(18.8, 10, 2.2, 1.9, 1.2, '#ffffff', C.brick)}{hut(21.8, 9.9, 2.2, 1.9, 1.2, C.cream, C.coral)}{tree(24.4, 14, 0.5)}{tree(18.6, 15, 0.42)}</Around>,
    /* The bridges */
    <It id="pont">{box(V, X1 - 0.25, 14.4, 0, W + 0.5, 3.8, 0.34, C.sand)}{put(V, 'g', [X1, 14.4, 0.35], R(0, 0, W * 100, 380), ROAD)}{rod(V, [X1 - 0.2, 14.4, 0.75], [X1 - 0.2, 18.2, 0.75], 0.1, C.oak)}{rod(V, [X1 + W + 0.2, 14.4, 0.75], [X1 + W + 0.2, 18.2, 0.75], 0.1, C.oak)}</It>,
    <Around from={4}>{box(V, X2 - 0.25, 14.4, 0, W + 0.5, 3.8, 0.34, C.sand)}{put(V, 'g', [X2, 14.4, 0.35], R(0, 0, W * 100, 380), ROAD)}{rod(V, [X2 - 0.2, 14.4, 0.75], [X2 - 0.2, 18.2, 0.75], 0.1, C.oak)}{rod(V, [X2 + W + 0.2, 14.4, 0.75], [X2 + W + 0.2, 18.2, 0.75], 0.1, C.oak)}</Around>,
    /* Third row */
    <It id="usine">{box(V, 0.8, 18.8, 0, 5.8, 2.2, 1.5, '#c8a69a')}{pushed(V, 'y', [[0.8, 1.5], [6.6, 1.5], [6.6, 1.6], [4.7, 2.4], [4.7, 1.6], [2.75, 2.4], [2.75, 1.6], [0.8, 2.4]] as P2[], 18.8, 21, C.brick)}{tube(V, 5.6, 19.3, 1.5, 0.28, 2.8, C.brick)}<path d={`M${V.p(5.6, 19.3, 4.5)[0]} ${V.p(5.6, 19.3, 4.5)[1]}q-10 -8 0 -14q14 -4 8 -16`} className="o" style={{ strokeWidth: 3.4, stroke: '#aab3c4' }} />{put(V, 'f', [0.8, 21, 1.2], [0, 1, 2, 3].map(i => R(30 + i * 140, 0, 80, 60)).join(''), C.sun)}</It>,
    <It id="stationservice">{slab(V, 9.6, 18.6, 6, 2.8, '#aab3c4')}{box(V, 10.8, 20, 0, 0.6, 0.4, 0.9, C.coral)}{box(V, 13.2, 20, 0, 0.6, 0.4, 0.9, C.coral)}{put(V, 'f', [10.8, 20.4, 0.8], R(12, 0, 36, 24), '#ffffff')}{put(V, 'f', [13.2, 20.4, 0.8], R(12, 0, 36, 24), '#ffffff')}{rod(V, [12.3, 19.8, 0], [12.3, 19.8, 1.9], 0.16, C.stone)}{box(V, 10, 18.9, 1.9, 5, 1.7, 0.3, C.sun)}{rod(V, [15.2, 20.9, 0], [15.2, 20.9, 1.5], 0.08, C.stone)}{box(V, 14.8, 20.8, 1.2, 0.8, 0.12, 1, C.sea)}</It>,
    <Around from={5}>{hut(18.7, 18.7, 2.4, 2, 1.3, '#ffffff', C.coral)}{hut(21.9, 18.6, 2.6, 2, 1.3, C.rose, C.brick)}</Around>,
    /* Fourth row */
    <It id="stade">{put(V, 'g', [3.4, 27.6, 0], O(0, 0, 330, 240), C.stone)}{put(V, 'g', [3.4, 27.6, 0], O(0, 0, 270, 188), C.coral)}{put(V, 'g', [3.4, 27.6, 0], R(-170, -110, 340, 220), C.leaf)}{mark(V, 'g', [3.4, 27.6, 0], `M0 -110L0 110${O(0, 0, 36)}${R(-170, -40, 40, 80)}${R(130, -40, 40, 80)}`, 1.4)}</It>,
    <Around from={6}>{hut(10, 25.6, 2.4, 2, 1.3, C.cream, C.brick)}{hut(13, 25.4, 2.4, 2, 1.5, '#ffffff', '#7f95b8')}{hut(19.2, 25.4, 2.6, 2.1, 1.4, C.sand, C.brick)}{tree(23.4, 27.4, 0.7)}{tree(22.6, 28.6, 0.6, '#7fbf6a')}{tree(11, 29.4, 0.6)}</Around>,
    <Pigeon x={V.p(20.8, 5, 2.4)[0]} y={V.p(20.8, 3, 2.4)[1]} s={0.8} />,
  ) as ReactNode;
};
