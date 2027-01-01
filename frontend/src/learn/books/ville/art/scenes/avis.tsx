// Chapter 10: six first mouthfuls, seen from very near. 500 x 700.
import type { ReactNode } from 'react';
import { C } from '../axo';
import { f } from '../clothes';
import { DISH } from '../dishes';
import { heart, man, type Who } from '../facade';
import { FRUIT } from '../fruit';
import { Around, Clip, It } from '../it';
import { CAST, WHO, type Pose } from '../people';
import { G, line } from '../solid';

const W = 157, H = 230, on = (d: Record<string, () => ReactNode>, id: string, x: number, y: number, k: number) => <g transform={`translate(${x} ${y}) scale(${k})`}>{d[id]()}</g>;
const cup = (x: number, y: number) => G(<path d={`M${x + 20} ${y - 28}q18 -2 15 11t-19 9`} className="o" style={{ strokeWidth: 4 }} />, f(`M${x - 24} ${y - 38}H${x + 24}Q${x + 23} ${y} ${x} ${y}Q${x - 23} ${y} ${x - 24} ${y - 38}Z`, '#ffffff'), <ellipse cx={x} cy={y - 38} rx="24" ry="6" className="r" fill="#3a2418" />);
const box = (id: string, i: number, c: string, who: Who, dish: ReactNode, more?: ReactNode) => { const x = 8 + (i % 3) * 164, y = 98 + Math.floor(i / 3) * 238, d = `M${x} ${y}h${W}v${H}h${-W}z`; return <It key={id} id={id} box={`${x} ${y} ${W} ${H}`}><path d={d} className="t" fill={c} /><Clip d={d}><g transform={`translate(${x} ${y})`}>{man({ ...who, x: 74, y: 440, high: 400 })}{more}{f(`M0 196h${W}v40h-${W}z`, C.wood)}{line('M0 208H157')}{dish}</g></Clip><path d={d} className="o" /></It>; };
const spoon: Pose = { b: [[14, -62], [13, -76]], hb: 'fist' };
export const Avis = () => G(
  <Around from={0}><path d="M0 88H500V700H0Z" className="k" /><path d="M0 88H500" className="l" /></Around>,
  box('bon', 0, '#cfe9d3', { look: { ...WHO.karim }, mood: 'smile', pose: { b: [[14, -62], [16, -74]], hb: 'fist' } }, on(DISH, 'omelette', 60, 208, 0.86)),
  box('delicieux', 1, '#ffe39a', { look: { ...CAST.jade }, mood: 'sleep', pose: { a: [[-14, -64], [-6, -72]], b: [[14, -64], [7, -72]], ha: 'flat', hb: 'flat' } }, on(DISH, 'tarte', 78, 210, 0.9), G(heart(22, 40, 1.8), heart(134, 30, 2.2), heart(140, 74, 1.3))),
  box('epice', 2, '#fbd0c4', { look: { ...CAST.tom, skin: '#f28a72' }, mood: 'oh', pose: { a: [[-14, -64], [-8, -76]], b: [[14, -64], [9, -76]], ha: 'flat', hb: 'flat' } }, on(DISH, 'soupe', 78, 212, 0.84), G(...[[18, 60], [138, 50], [146, 92]].map(([x, y]) => <g key={x}>{f(`M${x} ${y}q8 -16 2 -26q14 8 12 22q5 -4 4 -10q8 12 0 22q-6 8 -14 4q-8 -4 -4 -12z`, C.coral)}</g>))),
  box('acide', 3, '#fff3a8', { look: { ...CAST.ana, skin: '#f6e2a0' }, mood: 'cross', pose: { ...spoon } }, G(on(FRUIT, 'citron', 40, 192, 1.6), on(FRUIT, 'citron', 110, 192, 1.6)), line('M26 60l-12 -6M24 74H10M132 60l12 -6M134 74h14', 2)),
  box('amer', 4, '#dcd0c4', { look: { ...CAST.emil }, mood: 'sad', pose: { ...spoon } }, cup(80, 210), line('M24 66q8 -8 0 -16t0 -14M136 66q8 -8 0 -16t0 -14', 2)),
  box('mauvais', 5, '#cfe0b8', { look: { ...CAST.nour, cut: 'shirt', hat: C.lilac, skin: '#b9c987' }, mood: 'sad', pose: { a: [[-14, -66], [-3, -80]], ha: 'flat', b: [[14, -64], [20, -52]] } }, G(f('M34 196Q36 214 58 214H98Q120 214 122 196Z', '#ffffff'), f('M40 196Q48 176 66 184Q78 168 90 184Q110 178 116 196Z', '#6f8f3f'), line('M60 176q-6 -8 0 -16M92 174q-6 -8 0 -16M76 166q-6 -8 0 -16'))),
);
