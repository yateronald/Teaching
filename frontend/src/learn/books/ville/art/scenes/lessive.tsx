// Chapter 4: the washing lines between two houses, where each piece of cloth has one colour. 500 x 700.
import type { ReactNode } from 'react';
import { C } from '../axo';
import * as K from '../clothes';
import { At, f } from '../clothes';
import { Around, It } from '../it';
import { Person, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const peg = (x: number, y: number) => <path key={x} d={`M${x - 2} ${y - 7}H${x + 2}V${y + 6}H${x - 2}Z`} className="f" fill={C.wood} />;
const rope = (y: number, sag: number) => <path d={`M0 ${y}Q250 ${y + sag * 2} 500 ${y + 6}`} className="o" style={{ strokeWidth: 1.8 }} />;
/** Where the rope is, at such a place. */
const at = (y: number, sag: number, x: number) => { const t = x / 500; return y + 4 * sag * t * (1 - t) + 6 * t * t; };
const hung = (id: string, row: [number, number], x: number, k: number, art: ReactNode, w = 26, r = 0) => { const y = at(row[0], row[1], x); return <It key={id} id={id}><At x={x} y={y} k={k} r={r}>{art}</At>{peg(x - w * k, at(row[0], row[1], x - w * k))}{peg(x + w * k, at(row[0], row[1], x + w * k))}</It>; };
const towel = (c: string, edge: string) => G(K.cloth('M-34 0Q0 4 34 0L35 96Q0 101 -35 96Z', c, { l: 'M-35 84Q0 89 35 84M-35 78Q0 83 35 78' }), line('M-30 97v5M-20 98v5M-10 99v5M0 99v5M10 99v5M20 98v5M30 97v5'), edge && f('M-34 6L-34.4 14Q0 18 34.4 14L34 6Q0 10 -34 6Z', edge));
const shutter = (x: number, y: number) => G(f(`M${x} ${y}H${x + 40}V${y + 74}H${x}Z`, '#7cc4e4', 't'), f(`M${x + 18} ${y}H${x + 22}V${y + 74}H${x + 18}Z`, '#ffffff'), f(`M${x - 6} ${y + 74}H${x + 46}V${y + 81}H${x - 6}Z`, '#ffffff'));
const A: [number, number] = [116, 9], B: [number, number] = [238, 9], D: [number, number] = [352, 9], E: [number, number] = [470, 6];
export const Lessive = () => G(
  <Around from={3}><path d="M0 0H500V700H0Z" className="t n" fill="#bfe6f5" /><path d="M0 92H26V640H0ZM474 92H500V640H474Z" className="f" fill="#fbd9b0" />{line('M0 210H26M0 330H26M474 210H500M474 330H500')}</Around>,
  <Around from={6}><g className="is-cloud"><path d="M390 66Q392 48 410 52Q422 36 438 50Q458 46 458 66Z" className="t" fill="#ffffff" /></g></Around>,
  <Around from={3}><path d="M0 600H500V700H0Z" className="t" fill="#e8d9bd" />{shutter(40, 505)}{shutter(420, 505)}</Around>,
  rope(...A), rope(...B), rope(...D), rope(...E),
  hung('rouge', A, 66, 0.74, K.dress('#e2362f', {}, ''), 18, 2), hung('bleu', A, 176, 0.98, K.pull('#2f6fd0'), 28), hung('jaune', A, 292, 1, K.tee('#ffc83d'), 28, -1), hung('vert', A, 408, 1.04, G(<g transform="translate(-24 0)">{K.sock('#3f9f5f', '#3f9f5f')}</g>, <g transform="translate(20 1)">{K.sock('#3f9f5f', '#3f9f5f')}</g>), 22),
  hung('orange', B, 72, 1, K.shorts('#f58a1f'), 24), hung('rose', B, 176, 1.02, K.skirt('#f7a3b8'), 22, -2), hung('violet', B, 292, 0.98, K.shawl('#8a5cc2'), 26), hung('marron', B, 404, 0.94, K.cardigan('#8a5638'), 28),
  hung('noir', D, 70, 0.88, K.trousers('#23263a'), 22), hung('gris', D, 172, 0.92, K.shirt('#a9b2bf'), 28, 1), hung('blanc', D, 288, 1.04, towel('#ffffff', ''), 32), hung('beige', D, 408, 0.84, K.jacket('#dcc5a0'), 30),
  <Around from={9}><Person look={WHO.mamie} x={250} y={650} high={168} pose={{ a: [[-14, -72], [-16, -88]], b: [[14, -72], [16, -88]], ha: 'fist', hb: 'fist', tilt: -8 }} mood="smile" /></Around>,
  hung('clair', E, 130, 0.92, towel('#a9d8f0', '#ffffff'), 32), hung('fonce', E, 372, 0.92, towel('#1f3f86', '#ffffff'), 32),
  <Pigeon x={236} y={116} s={1.2} />,
);
