// Chapter 4: Mamie's wardrobe, wide open like a stage. 1000 x 700.
import type { ReactNode } from 'react';
import { C, INK, view } from '../axo';
import * as K from '../clothes';
import { At, f, PATTERN } from '../clothes';
import { Around, It } from '../it';
import { Person, WHO } from '../people';
import { box, G, line, mark, R, rod } from '../solid';
import { Pigeon } from '../town';

const V = view(0, 16, 100, 0, 546), OAK = C.wood, IN = '#f6dcb0', D = 0.8;
/** A place on the page: from the left, and how high. */
const on = (x: number, z: number, y = 0) => { const [a, b] = V.p(x, y, z); return { x: a, y: b }; };
const hang = (id: string, x: number, z: number, k: number, art: ReactNode, w = 0): ReactNode => <It key={id} id={id}><At {...on(x, z)} k={k}>{w ? <Around from={4}>{K.hanger(w)}</Around> : null}{art}</At></It>;
const lay = (id: string, x: number, y: number, k: number, art: ReactNode, r = 0) => <It key={id} id={id}><At x={x} y={y} k={k} r={r}>{art}</At></It>;
const door = (side: -1 | 1) => { const h = side < 0 ? 1.18 : 8.82, e = side < 0 ? -0.1 : 10.1; return G(<path d={V.poly([[h, D, 0], [e, D + 1, 0], [e, D + 1, 4.46], [h, D, 4.46]])} className="f" fill={OAK} />, <path d={V.poly([[h + side * 0.12, D + 0.1, 0.2], [e - side * 0.14, D + 0.9, 0.2], [e - side * 0.14, D + 0.9, 4.26], [h + side * 0.12, D + 0.1, 4.26]])} className="t" fill={IN} />); };
export const Armoire = ({ half }: { half?: 'l' | 'r' }) => G(
  <Around from={3}><path d="M0 0H1000V560H0Z" className="t n" fill="#d9cdf0" /><path d={Array.from({ length: 25 }, (_, i) => `M${i * 40} 0H${i * 40 + 20}V560H${i * 40}Z`).join('')} className="t n" fill="#e8dff6" /></Around>,
  <Around from={2}><path d="M0 546H1000V700H0Z" className="t" fill="#e9c58f" />{line(Array.from({ length: 6 }, (_, i) => `M0 ${566 + i * 26}H1000`).join('') + Array.from({ length: 24 }, (_, i) => `M${(i * 173) % 1000} ${566 + (i % 5) * 26}v26`).join(''))}</Around>,
  <Around from={1}>
    {/* The case */}
    <path d={V.poly([[1.18, 0, 0], [8.82, 0, 0], [8.82, 0, 4.46], [1.18, 0, 4.46]])} className="f" fill={IN} />{mark(V, 'f', [1.18, 0, 4.46], Array.from({ length: 15 }, (_, i) => `M${i * 51 + 24} 0L${i * 51 + 24} 446`).join(''))}
    {box(V, 1.06, 0, 0, 0.12, D, 4.5, OAK)}{box(V, 8.82, 0, 0, 0.12, D, 4.5, OAK)}
    <path d={V.poly([[1.18, 0, 0.06], [8.82, 0, 0.06], [8.82, D, 0.06], [1.18, D, 0.06]])} className="t" fill={OAK} />{box(V, 1.06, D - 0.06, 0, 7.88, 0.08, 0.08, OAK)}
    {box(V, 4.92, 0, 0.06, 0.16, D, 4.4, OAK)}
  </Around>,
  half !== 'r' && <>
    <Around from={5}>{door(-1)}{rod(V, [0.12, 1.5, 4.04], [1.02, 0.96, 3.98], 0.05, C.stone)}{rod(V, [0.12, 1.5, 2.06], [1.02, 0.96, 2.08], 0.05, C.stone)}</Around>
    <Around from={4}>{rod(V, [1.18, 0.1, 4.12], [4.92, 0.1, 4.12], 0.05, C.stone)}{rod(V, [1.18, 0.1, 2.14], [4.92, 0.1, 2.14], 0.05, C.stone)}</Around>
    {lay('cravate', 32, 200, 1.02, K.tie(C.sea, { on: <g transform="rotate(-28)">{PATTERN.stripes(C.sun, 5, 16)}</g> }))}{lay('ceinture', 80, 192, 0.98, K.belt(C.brick))}
    {lay('echarpe', 34, 394, 0.92, K.scarf(C.coral, { on: PATTERN.stripes('#ffffff', 8, 26) }))}{lay('foulard', 86, 384, 0.86, K.shawl(C.lilac, { on: PATTERN.dots('#ffffff', 3.4) }))}
    <Around from={9}><g transform="translate(0 0)"><Person look={{ ...WHO.leo, more: undefined, top: C.coral }} x={224} y={376} high={190} shadow={false} pose={{ b: [[13, -70], [16, -84]], hb: 'flat', tilt: -6 }} mood="laugh" /></g></Around>
    {hang('robe', 2.72, 3.96, 1.06, K.dress(C.coral, { on: PATTERN.dots('#ffffff', 3.2) }), 22)}{hang('manteau', 1.76, 3.96, 1.06, K.coat(C.sea), 32)}
    {hang('veste', 3.62, 3.96, 1.1, K.jacket(C.leaf), 32)}{hang('chemise', 4.5, 3.96, 1.1, K.shirt('#bfe0f2'), 30)}
    {hang('jupe', 1.7, 1.98, 1.08, K.skirt(C.sun), 26)}{hang('pantalon', 2.56, 1.98, 1.06, K.trousers(C.brick), 26)}{hang('jean', 3.4, 1.98, 1.06, K.jeans(), 26)}{hang('short', 4.32, 1.98, 1.14, K.shorts(C.leaf, { on: PATTERN.stripes('#ffffff', 4, 14) }), 28)}
    <It id="cintre"><At {...on(3.0, 4.1)} k={1.1}>{null}</At><At x={326} y={168} k={0.98}>{K.hanger(30, C.sun)}</At></It>
    {lay('basket', 172, 556, 0.92, G(<g transform="translate(-12 -12)">{K.sneaker(C.coral)}</g>, K.sneaker(C.coral)))}{lay('botte', 262, 556, 0.96, G(<g transform="translate(20 -10)">{K.boot(C.sun)}</g>, K.boot(C.sun)))}{lay('sandale', 362, 560, 0.92, G(<g transform="translate(-8 -14)">{K.sandal(C.sea)}</g>, K.sandal(C.sea)))}{lay('chaussure', 448, 558, 0.94, G(<g transform="translate(-10 -10)">{K.heel(C.coral)}</g>, K.heel(C.coral)))}
  </>,
  half !== 'l' && <>
    <Around from={5}>{door(1)}{rod(V, [8.98, 0.96, 3.98], [9.88, 1.5, 4.04], 0.05, C.stone)}{rod(V, [8.98, 0.96, 2.08], [9.88, 1.5, 2.06], 0.05, C.stone)}</Around>
    <Around from={4}>{rod(V, [5.08, 0.1, 4.12], [8.82, 0.1, 4.12], 0.05, C.stone)}{box(V, 5.08, 0, 1.96, 3.74, D, 0.07, OAK)}</Around>
    {hang('pull', 5.72, 3.96, 1.06, K.pull(C.coral, { on: <g transform="translate(0 34)"><path d="M-70 0L-60 10L-50 0L-40 10L-30 0L-20 10L-10 0L0 10L10 0L20 10L30 0L40 10L50 0L60 10L70 0V9L60 19L50 9L40 19L30 9L20 19L10 9L0 19L-10 9L-20 19L-30 9L-40 19L-50 9L-60 19L-70 9Z" className="f n" fill="#ffffff" /></g> }), 32)}
    {hang('gilet', 6.95, 3.96, 1.06, K.cardigan(C.sun), 32)}{hang('teeshirt', 8.16, 3.96, 1.1, K.tee('#ffffff', { on: <circle cx="0" cy="56" r="17" className="f n" fill={C.sea} /> }), 30)}
    {lay('chapeau', 566, 362, 0.94, K.hat(C.sand))}{lay('casquette', 664, 362, 0.92, K.cap(C.sea, C.coral))}{lay('bonnet', 752, 358, 0.92, K.beanie(C.leaf))}{lay('sac', 834, 306, 0.94, K.bag(C.coral))}
    {/* Two drawers, open */}
    <Around from={4}>{box(V, 5.08, 0, 1.1, 3.74, D + 0.2, 0.05, IN)}</Around>
    {lay('chaussette', 550, 372, 0.86, G(<g transform="translate(-12 -5)">{K.sock(C.sea)}</g>, K.sock(C.sea)))}{lay('culotte', 622, 410, 0.94, K.panties(C.rose, { on: PATTERN.dots('#ffffff', 3) }))}{lay('slip', 694, 408, 0.92, K.briefs(C.leaf))}{lay('soutiengorge', 770, 412, 0.92, K.bra(C.coral))}
    <Around from={4}>{box(V, 5.14, D, 0.92, 3.62, 0.3, 0.42, OAK)}{mark(V, 'f', [5.14, D + 0.3, 1.34], R(8, 6, 346, 30))}{rod(V, [6.7, D + 0.34, 1.13], [7.2, D + 0.34, 1.13], 0.05, C.sun)}</Around>
    {lay('collant', 846, 408, 0.86, K.tights('#5b6787'))}
    <Around from={4}><path d={V.poly([[5.14, 0.1, 0.62], [8.76, 0.1, 0.62], [8.76, D + 0.3, 0.62], [5.14, D + 0.3, 0.62]])} className="t" fill="#7a3f5d" /></Around>
    {lay('collier', 552, 492, 0.9, K.necklace())}{lay('bague', 618, 500, 1.02, K.ring())}{lay('bracelet', 672, 502, 0.98, K.bracelet())}{lay('montre', 730, 496, 0.86, K.watch(), 78)}{lay('lunettes', 800, 502, 0.98, K.glasses())}
    <Around from={4}>{box(V, 5.14, D + 0.02, 0.12, 3.62, 0.3, 0.46, OAK)}{mark(V, 'f', [5.14, D + 0.32, 0.58], R(8, 6, 346, 34))}{rod(V, [6.7, D + 0.36, 0.36], [7.2, D + 0.36, 0.36], 0.05, C.sun)}</Around>
    {lay('gant', 936, 214, 1.1, K.gloves(C.brick))}{lay('maillot', 940, 400, 1.14, K.swim(C.sea, { on: PATTERN.stripes('#ffffff', 5, 15) }))}
  </>,
  <Around from={1}>{box(V, 0.98, -0.02, 4.46, 8.04, D + 0.1, 0.14, OAK)}</Around>,
  half !== 'l' && <><Around from={7}>{f('M590 62H690V110H590Z', C.rose)}{f('M584 52H696V66H584Z', C.coral)}{f('M634 52H646V110H634Z', '#ffffff')}{f('M724 78H812V110H724Z', C.sun)}{f('M718 70H818V82H718Z', C.leaf)}</Around><Pigeon x={866} y={106} s={1.5} flip /></>,
  <g className="k n" style={{ fill: INK }} />,
);
