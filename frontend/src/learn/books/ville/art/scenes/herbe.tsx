// Chapter 12: flat on one's stomach in the grass. 500 x 700.
import { Beast } from '../beasts';
import { C } from '../axo';
import { f } from '../clothes';
import { daisy, sunflower, tulip } from '../greens';
import { Around, It } from '../it';
import { G, line } from '../solid';

const blade = (x: number, y: number, h: number, w: number, b: number, c: string) => <path key={`${x}${h}`} d={`M${x} ${y}Q${x + b * 0.2} ${y - h * 0.6} ${x + b} ${y - h}Q${x + w + b * 0.4} ${y - h * 0.5} ${x + w} ${y}Z`} className="f" fill={c} />;
export const Herbe = () => G(
  <Around from={2}><path d="M0 0H500V700H0Z" className="t n" fill="#d9f0f7" /></Around>,
  <Around from={4}><circle cx="440" cy="60" r="110" className="t n" fill="#fff6c9" /></Around>,
  <It id="tournesol">{sunflower(76, 560, 388, 66)}</It>,
  <It id="herbe">{[[-10, 250, 26, 30], [36, 170, 22, -26], [118, 210, 24, 34], [168, 150, 22, -24], [236, 240, 26, -34], [296, 170, 22, 30], [350, 260, 26, -36], [402, 180, 24, 28], [456, 290, 28, -20], [484, 200, 26, 30]].map(([x, h, w, b], i) => blade(x, 580, h, w, b, i % 2 ? C.leaf : '#7cc46f'))}{f('M-9 556Q120 536 250 552T509 546V700H-9Z', '#8d6a48')}{line('M40 584h20M130 600h26M260 590h18M370 606h24M440 588h16')}</It>,
  <It id="tulipe">{tulip(238, 562, 214, 1.3, C.coral)}</It>,
  <It id="marguerite">{daisy(392, 562, 316, 54)}</It>,
  <It id="papillon"><Beast id="papillon" x={250} y={214} k={1.06} r={14} /></It>,
  <It id="abeille"><Beast id="abeille" x={176} y={292} k={0.78} flip r={-10} />{line('M232 282q14 -12 26 -2t24 -8', 1.6)}</It>,
  <It id="coccinelle"><Beast id="coccinelle" x={399} y={214} k={0.62} /></It>,
  <It id="araignee"><path d="M460 88V196M500 116L406 132M500 176L424 158" className="l" />{line('M440 126Q452 134 462 124T486 122M430 146Q450 162 466 152T494 160')}<Beast id="araignee" x={460} y={288} k={0.94} /></It>,
  <It id="grenouille"><Beast id="grenouille" x={318} y={568} k={1.12} /></It>,
  <It id="escargot"><Beast id="escargot" x={164} y={566} k={1.04} /></It>,
  <It id="fourmi"><Beast id="fourmi" x={436} y={560} k={0.66} flip /><Beast id="fourmi" x={474} y={452} k={0.4} r={-74} /><Beast id="fourmi" x={40} y={566} k={0.56} /></It>,
);
