// Chapter 4: the shop, on two floors: what one does with clothes. 500 x 700.
import type { ReactNode } from 'react';
import { C } from '../axo';
import * as K from '../clothes';
import { At, f, PATTERN } from '../clothes';
import { Around, It } from '../it';
import { CAST, Person, WHO, type Look, type Mood, type Pose } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const who = (look: Look, x: number, y: number, high: number, pose: Pose, mood: Mood, more: { flip?: true; near?: ReactNode; far?: ReactNode } = {}) => <Person look={look} x={x} y={y} high={high} pose={pose} mood={mood} {...more} />;
/** A curtain, pulled to one side. */
const drape = (x: number, w: number, y: number, h: number, c: string) => G(f(`M${x} ${y}H${x + w}Q${x + w - 7} ${y + h * 0.6} ${x + w + 2} ${y + h}Q${x + w / 2} ${y + h + 6} ${x - 1} ${y + h}Z`, c), line([0.25, 0.5, 0.75].map(t => `M${x + w * t} ${y + 4}Q${x + w * t - 3} ${y + h * 0.6} ${x + w * t} ${y + h}`).join('')));
const F1 = 316, F2 = 574;
const cabin = (x: number, w: number, c: string) => G(<Around from={4}><path d={`M${x} 104H${x + w}V${F1}H${x}Z`} className="t" fill="#fff6e6" />{drape(x, w * 0.2, 116, F1 - 122, c)}{drape(x + w * 0.82, w * 0.18, 116, F1 - 122, c)}{f(`M${x - 4} 104H${x + w + 4}V116H${x - 4}Z`, C.wood)}</Around>);
export const Essayage = () => G(
  <Around from={1}><path d={`M0 84H500V${F1}H0Z`} className="t" fill="#cfe6d6" /><path d={`M0 ${F1 + 16}H500V${F2}H0Z`} className="t" fill="#fbdccf" /></Around>,
  <Around from={3}><path d={`M0 ${F1}H500V${F1 + 16}H0Z`} className="f" fill={C.wood} /><path d={`M0 ${F2}H500V700H0Z`} className="f" fill={C.wood} /></Around>,
  /* Upstairs: the cabins */
  cabin(12, 112, C.coral), cabin(134, 112, C.sun), cabin(256, 112, C.sea),
  <It id="mettre">{who({ ...CAST.sam, cut: 'shirt', top: '#ffffff' }, 68, F1 - 2, 160, { a: [[-15, -78], [-8, -96]], b: [[15, -78], [9, -96]], ha: 'fist', hb: 'fist', tilt: 4 }, 'calm')}<At x={71} y={152} k={0.9}>{K.beanie(C.coral)}</At></It>,
  <It id="enlever">{who({ ...CAST.lin, cut: 'dress' }, 188, F1 - 2, 160, { a: [[-14, -72], [-24, -62]], b: [[14, -74], [22, -66]], ha: 'fist', hb: 'fist' }, 'smile')}<path d="M150 216Q142 244 146 288L166 292Q164 250 172 220ZM222 214Q232 240 230 280L212 286Q214 250 206 222Z" className="f" fill={C.sea} />{line('M154 236Q152 260 154 286M222 236Q224 256 222 280')}</It>,
  <It id="essayer">{who({ ...WHO.mamie, cut: 'dress', top: C.coral }, 312, F1 - 2, 158, { a: [[-14, -72], [-9, -60]], b: [[14, -84], [9, -97]], ha: 'fist', hb: 'fist', tilt: 8 }, 'smile')}<At x={314} y={164} k={0.86} r={10}>{K.hat(C.leaf, C.sun)}</At></It>,
  <It id="porter">{who({ ...CAST.nour, top: C.lilac }, 436, F1 - 2, 160, { a: [[-13, -68], [-15, -52]], b: [[13, -68], [15, -52]], ha: 'fist', hb: 'fist' }, 'smile')}{[[404, 238, C.coral], [468, 238, C.sun]].map(([x, y, c]) => <g key={x as number}><path d={`M${(x as number) - 8} ${(y as number) + 8}V${(y as number) - 4}Q${x} ${(y as number) - 12} ${(x as number) + 8} ${(y as number) - 4}V${(y as number) + 8}`} className="o" />{f(`M${(x as number) - 18} ${(y as number) + 6}H${(x as number) + 18}V${(y as number) + 56}H${(x as number) - 18}Z`, c as string)}</g>)}</It>,
  /* Downstairs */
  <It id="choisir"><path d="M22 380H132M30 380V574M124 380V574" className="o" style={{ strokeWidth: 3.4 }} />{([[46, C.coral], [78, C.sun], [110, C.leaf]] as const).map(([x, c]) => <At key={x} x={x} y={390} k={0.5}>{K.hanger(28)}{K.dress(c, {}, '')}</At>)}{who(WHO.ines, 90, F2 - 2, 158, { a: [[-13, -70], [-3, -84]], ha: 'point', b: [[14, -72], [20, -84]], hb: 'flat', tilt: -4 }, 'calm', { flip: true })}</It>,
  <It id="plier">{who(CAST.tom, 178, F2 - 2, 156, { a: [[-13, -68], [-8, -56]], b: [[13, -68], [10, -56]], ha: 'fist', hb: 'fist', tilt: 6 }, 'calm')}{f('M142 496H222V506H142Z', C.wood)}{f('M148 506H156V574H148ZM208 506H216V574H208Z', C.wood)}{f('M160 484L204 484L208 496H156Z', C.sea)}{line('M182 484V496')}</It>,
  <It id="repasser">{who(WHO.karim, 268, F2 - 2, 160, { a: [[-13, -68], [-5, -58]], b: [[15, -66], [21, -57]], ha: 'soft', hb: 'fist', tilt: 6 }, 'smile')}<path d="M252 500L306 572M306 500L252 572" className="o" style={{ strokeWidth: 3 }} />{f('M236 490H322Q334 495 322 501H236Z', '#dfe5f2')}{f('M288 490Q290 474 302 474H316L322 490Z', C.coral)}<path d="M298 474Q300 466 314 468V474" className="o" />{line('M326 476q6 -4 2 -10M334 482q8 -4 4 -12')}</It>,
  <It id="coudre">{who({ ...CAST.rosa }, 384, F2 - 2, 150, { n: [-1, -62], h: [0, -28], a: [[-8, -46], [8, -40]], b: [[10, -46], [18, -46]], ha: 'fist', hb: 'fist', l: [[17, -28], [17, -4]], m: [[20, -29], [22, -4]], head: [1.6, -8.8], tilt: 12 }, 'calm')}{f('M364 534H396V542H364Z', C.wood)}{f('M368 542H373V572H368ZM388 542H393V572H388Z', C.wood)}<At x={414} y={508} k={0.5} r={-8}>{K.cloth('M-20 0H40L46 74Q10 84 -24 74Z', C.sun, { on: PATTERN.dots('#ffffff', 4) })}</At>{line('M410 505Q424 484 428 498', 1.3)}</It>,
  <It id="ranger">{f('M424 372H492V574H424Z', C.wood)}{[0, 1, 2, 3].map(i => <g key={i}>{f(`M430 ${380 + i * 48}H486V${420 + i * 48}H430Z`, '#f6dcb0')}{i < 3 && [0, 1, 2].slice(0, 3 - (i % 2)).map(j => <path key={j} d={`M${434 + (j % 2)} ${411 + i * 48 - j * 9}H482V${420 + i * 48 - j * 9}H434Z`} className="f" fill={[C.sea, C.coral, C.sun, C.leaf][(i + j) % 4]} />)}</g>)}{who({ ...WHO.leo }, 452, F2 - 2, 100, { a: [[-13, -76], [-4, -88]], b: [[12, -76], [14, -92]], ha: 'fist', hb: 'fist', tilt: -8 }, 'smile')}{f('M446 472H480V484H446Z', C.rose)}</It>,
  <Pigeon x={384} y={104} s={1.1} />,
);
