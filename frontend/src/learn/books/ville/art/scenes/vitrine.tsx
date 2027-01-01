// Chapter 4: the window of the dress shop; each dummy has its adjective. 500 x 700.
import type { ReactNode } from 'react';
import { C, INK } from '../axo';
import * as K from '../clothes';
import { At, f, PATTERN } from '../clothes';
import { Around, Clip, It } from '../it';
import { CAST, Person } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const bust = G(f('M-6 -22H6V2H-6Z', '#ecd3b0'), f('M-8 -26H8V-20H-8Z', C.wood));
const stand = (h: number) => G(f(`M-2.4 100H2.4V${h}H-2.4Z`, INK), f(`M-20 ${h + 4}Q0 ${h - 6} 20 ${h + 4}Z`, INK));
const put = (id: string, x: number, y: number, k: number, art: ReactNode, h = 146, b = true) => <It key={id} id={id}><At x={x} y={y} k={k}>{b && <Around from={2}>{stand(h)}{bust}</Around>}{art}</At></It>;
export const Vitrine = () => G(
  <Around from={1}><path d="M0 0H500V700H0Z" className="t n" fill="#ffe6c4" /><path d="M14 92H486V566H14Z" className="t" fill="#fff8ea" /></Around>,
  <Around from={5}><path d="M14 318H486V334H14Z" className="t" fill="#ffffff" /><path d="M14 334H486V340H14Z" className="r" fill="#dfe5f2" /><path d="M14 540H486V566H14Z" className="t" fill="#ffffff" /></Around>,
  <Around from={3}>{[70, 185, 300, 415].map(x => <g key={x}>{line(`M${x} 92V116`)}<path d={`M${x - 14} 116H${x + 14}L${x + 20} 128H${x - 20}Z`} className="f" fill={C.coral} /></g>)}</Around>,
  put('raye', 72, 172, 0.94, K.tee('#ffffff', { on: PATTERN.stripes(C.sea, 8, 16) })), put('carreaux', 188, 172, 0.94, K.shirt('#ffffff', { on: PATTERN.checks(C.coral, '#ff9f8a') })), put('fleurs', 306, 164, 0.92, K.dress('#ffffff', { on: PATTERN.flowers(C.coral, C.sun) }, C.leaf), 164), put('pois', 422, 172, 0.98, K.skirt(C.leaf, { on: PATTERN.dots('#ffffff', 4.6) }), 140, true),
  <It id="large"><Person look={{ ...CAST.emil, top: 'none', cut: 'shirt', low: '#7b8bb0' }} x={76} y={540} high={176} shadow={false} mood="oh" /><At x={78} y={394} k={1.22}>{K.pull(C.sun)}</At></It>,
  <It id="serre"><Person look={{ ...CAST.hugo, top: C.lilac, cut: 'shirt', low: C.deep, big: 1.24, sleeve: 1 }} x={196} y={540} high={176} shadow={false} pose={{ a: [[-17, -72], [-23, -58]], b: [[17, -72], [23, -58]] }} mood="sad" />{line('M184 420Q196 414 208 420M182 432Q196 426 210 432M184 444Q196 438 208 444', 1.3)}{[416, 428, 440].map(y => <circle key={y} cx="198" cy={y} r="2.2" className="f" fill="#ffffff" />)}</It>,
  <It id="elegant"><Person look={{ ...CAST.leon, cut: 'suit', top: INK, low: INK, shoes: '#101526', more: '#ffffff', beard: undefined, stache: '#2a2230' }} x={302} y={540} high={178} shadow={false} pose={{ a: [[-15, -68], [-6, -58]], ha: 'fist', b: [[14, -70], [19, -56]], hb: 'fist' }} mood="smile" far={<path d="M-1 -4L1 -4L1 58L-1 58Z" className="f" fill={C.wood} />} /><At x={305} y={373} k={0.5}>{K.hat(INK, '#5b6787')}</At>{f('M300 396L307 400L300 404ZM314 396L307 400L314 404Z', C.coral)}</It>,
  put('neuf', 380, 536, 0.84, G(<g transform="translate(-10 -14)">{K.sneaker('#ffffff')}</g>, K.sneaker(C.coral), <path d="M26 -34L52 -46L60 -30L34 -18Z" className="t" fill="#ffffff" />, line('M22 -14L34 -26M42 -36L52 -40M44 -31L54 -35')), 0, false),
  put('use', 448, 536, 0.84, G(K.sneaker('#b9ab94'), f('M24 -10Q34 -8 36 -1L28 0Q30 -6 24 -10Z', INK), <path d="M30 -4V-9M34 -3V-7" className="o" style={{ strokeWidth: 3, stroke: '#f2c19c' }} />, line('M-20 -18L-12 -10M-18 -10L-12 -16M-26 7L-30 14M-10 7V13'), f('M-6 -10L4 -12L5 -4L-5 -3Z', C.sea)), 0, false),
  <Around from={7}>{f('M360 428H486V436H360Z', C.wood)}<At x={394} y={424} k={0.62}>{K.bag(C.sea)}</At><At x={452} y={428} k={0.66}>{K.hat(C.sun, C.leaf)}</At></Around>,
  <Around from={1}><path d="M0 84H500V92H0ZM0 92H14V700H0ZM486 92H500V700H486ZM0 566H500V700H0Z" className="f" fill={C.deep} /><Clip d="M0 92H500V700H0Z">{line('M20 580H480V690H20Z')}</Clip></Around>,
  <Pigeon x={250} y={318} s={1} />,
);
