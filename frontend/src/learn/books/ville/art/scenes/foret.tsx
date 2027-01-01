// Chapter 12: the forest at the end of the park, in the shade. 500 x 700.
import { Beast } from '../beasts';
import { C } from '../axo';
import { f } from '../clothes';
import { fir, scatter, tufts } from '../greens';
import { Around, It } from '../it';
import { G, line } from '../solid';

const W = '#ffffff', trunk = (x: number, w: number, c: string) => <g key={x}>{f(`M${x - w * 0.8} 480Q${x - w * 0.45} 440 ${x - w * 0.5} 360V88H${x + w * 0.5}V360Q${x + w * 0.45} 440 ${x + w * 0.9} 480Z`, c)}{line(`M${x - w * 0.2} 150V200M${x + w * 0.16} 240V310M${x - w * 0.16} 350V400`)}</g>;
const bird = (x: number, y: number, k: number) => <g transform={`translate(${x} ${y}) scale(${k})`}>{line('M-3 -4V2M4 -4V2', 2)}{f('M-26 -14L-10 -20Q-4 -34 10 -32Q22 -30 20 -18Q18 -4 2 -3Q-8 -3 -12 -10Z', C.sea)}{f('M4 -4Q18 -6 19 -18Q10 -20 4 -14Z', C.sun)}{f('M20 -25L31 -22L20 -19Z', '#f7913d')}<circle cx="13" cy="-25" r="2.2" className="k" />{f('M-10 -16Q0 -20 5 -12Q-2 -6 -10 -10Z', C.deep)}</g>;
export const Foret = () => G(
  <It id="foret"><path d="M0 88H500V500H0Z" className="t n" fill="#cfe6d4" />{line('M0 88H500')}{[24, 96, 204, 290, 372, 470].map((x, i) => <path key={x} d={`M${x - 8} 88H${x + 8}V430H${x - 8}Z`} className="t" fill={i % 2 ? '#8fb89c' : '#7aa98a'} />)}<path d="M0 88H500V150Q470 176 440 152Q408 182 372 154Q340 178 306 150Q270 180 236 154Q204 178 170 150Q136 180 104 154Q70 178 40 152Q20 170 0 156Z" className="f" fill="#3d8f63" /></It>,
  <Around from={2}><path d="M0 402Q130 380 250 398T500 388V700H0Z" className="f" fill="#8fc77c" /></Around>,
  <It id="sapin">{fir(430, 432, 270, '#2f7a58')}</It>,
  <It id="cerf"><Beast id="cerf" x={300} y={428} k={1.16} flip /></It>,
  <Around from={3}>{trunk(70, 56, '#a06a42')}</Around>,
  <It id="branche"><path d="M92 214Q150 214 206 190M150 208Q170 222 196 224" className="o" style={{ strokeWidth: 13 }} /><path d="M88 214Q150 214 206 190M150 208Q170 222 196 224" className="o rd" style={{ strokeWidth: 9, stroke: '#a06a42' }} />{[[206, 184], [224, 192], [200, 226], [216, 218], [174, 186]].map(([x, y], i) => <path key={i} d={`M${x} ${y}q4 -13 18 -13q-1 13 -18 13z`} className="f" fill={C.leaf} />)}</It>,
  <It id="hibou"><Beast id="hibou" x={128} y={208} k={0.78} /></It>,
  <It id="nid">{f('M146 186Q150 214 176 214Q200 212 204 180Z', '#b9905c')}{line('M150 194l50 -8M152 204l48 -10M160 210l36 -16M156 188l30 22M172 186l22 20', 1.6)}<ellipse cx="164" cy="182" rx="7" ry="9" className="f" fill={W} /><ellipse cx="179" cy="180" rx="7" ry="9" className="f" fill={W} /></It>,
  <It id="oiseau">{bird(262, 206, 1.35)}</It>,
  <It id="ecureuil"><Beast id="ecureuil" x={40} y={352} k={0.86} /></It>,
  <It id="rocher">{f('M330 500Q318 452 356 438Q376 408 420 422Q462 424 474 460Q496 480 486 504Q410 520 330 500Z', '#9aa7bb')}{f('M356 438Q376 408 420 422Q440 424 452 432Q420 436 404 450Q380 442 356 438Z', '#c3cedd', 't')}{line('M372 470l16 12M440 462l-8 18M404 494h18')}</It>,
  <Around from={3}>{f('M0 500Q120 470 260 500T500 498V700H0Z', '#7ab86c')}</Around>,
  <It id="renard"><Beast id="renard" x={150} y={520} k={1.22} /></It>,
  <It id="lapin"><Beast id="lapin" x={300} y={560} k={0.96} flip /></It>,
  <It id="herisson"><Beast id="herisson" x={420} y={562} k={0.92} flip /></It>,
  <Around from={5}>{tufts([...scatter(8, 10, 540, 80, 40, 3), ...scatter(12, 10, 590, 480, 90, 7), [226, 556], [350, 540], [480, 548]])}{[[62, 562, 1.2], [92, 570, 0.8]].map(([x, y, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>{f('M-6 0Q-4 -12 -5 -18H5Q4 -12 7 0Z', '#fff3d9')}{f('M-18 -16Q-16 -36 0 -36Q16 -36 18 -16Q0 -10 -18 -16Z', C.coral)}<circle cx="-7" cy="-24" r="3" className="f" fill={W} /><circle cx="6" cy="-28" r="3" className="f" fill={W} /><circle cx="9" cy="-19" r="2.4" className="f" fill={W} /></g>)}</Around>,
);
