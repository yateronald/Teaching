// Chapter 12: eight things to do outside. 500 x 700.
import { Beast } from '../beasts';
import { C } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { oak, tufts } from '../greens';
import { Around, It } from '../it';
import { CAST, POSES, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const W = '#ffffff', leo = { ...WHO.leo, cut: 'stripes', top: W, more: C.coral, low: C.sea, bare: undefined } as const;
export const Plein = () => G(
  <Around from={2}><path d="M0 88H500V250H0Z" className="t n" fill="#d9f0f7" /><path d="M0 250Q130 226 260 246T500 238V360H0Z" className="t" fill={C.meadow} /><path d="M0 336H500V500H0Z" className="t n" fill="#d9f0f7" /><path d="M0 330H500V338H0Z" className="k" /><path d="M0 488Q130 466 260 484T500 478V700H0Z" className="t" fill={C.meadow} />{line('M0 88H500')}</Around>,
  /* Above */
  <It id="jouer">{man({ look: leo, x: 48, y: 322, high: 122, mood: 'laugh', pose: { l: [[-6, -27], [-12, -5]], m: [[10, -34], [24, -24]], a: [[-15, -72], [-20, -58]], b: [[14, -72], [20, -60]] } })}<circle cx="104" cy="272" r="15" className="f" fill={W} />{f('M104 264L111 270L108 278H100L97 270Z', '#1b2a5c', 'k')}{line('M104 264V257M111 270L118 267M108 278L112 285M100 278L96 285M97 270L90 267')}{line('M74 306q8 -8 14 -18', 1.6)}</It>,
  <It id="sauter">{man({ look: { ...CAST.mina, top: C.sun, low: C.sun }, x: 172, y: 296, high: 118, mood: 'laugh', pose: { a: [[-15, -84], [-14, -100]], b: [[15, -84], [15, -100]], ha: 'fist', hb: 'fist', l: [[-10, -30], [-16, -14]], m: [[11, -30], [17, -14]] } })}<path d="M156 178Q172 88 188 178M156 178Q110 250 136 306Q172 334 208 306Q234 250 188 178" className="l" style={{ strokeWidth: 2.4 }} />{line('M156 322h32')}</It>,
  <It id="sepromener">{man({ look: CAST.lin, x: 262, y: 322, high: 164, mood: 'smile', pose: POSES.walk })}{line('M280 236Q310 262 330 282', 2)}<g transform="translate(346 322) scale(.6)">{f('M-34 0V-22Q-40 -44 -20 -48H18Q28 -62 36 -66L38 -78L46 -68Q60 -68 64 -58L74 -54Q74 -46 62 -44L52 -42Q48 -34 40 -30V0H30V-20H-20V0Z', C.oak)}{f('M36 -66L32 -48Q42 -46 44 -56Z', '#8a5a38')}<path d="M-34 -40Q-50 -48 -46 -62" className="o" style={{ strokeWidth: 7 }} /><circle cx="54" cy="-59" r="2.6" className="k" /><circle cx="73" cy="-53" r="3.4" className="k" /></g></It>,
  <Around from={4}>{oak(446, 324, 236, C.leaf, 6)}</Around>,
  <It id="grimper">{man({ look: { ...CAST.noe }, x: 430, y: 292, high: 112, mood: 'smile', pose: POSES.climb })}</It>,
  /* Below */
  <It id="planter">{man({ look: { ...WHO.karim }, x: 40, y: 562, high: 158, mood: 'smile', pose: { n: [14, -56], h: [-4, -30], l: [[14, -26], [12, -4]], m: [[4, -6], [-14, -4]], a: [[14, -40], [24, -22]], b: [[24, -40], [30, -22]], ha: 'fist', hb: 'fist', head: [4, -8], tilt: 20 } })}{f('M78 566Q92 552 108 566Z', '#8d6a48')}{line('M92 560V528', 2.4)}{f('M92 538q-14 -2 -16 -14q14 0 16 14zM92 532q14 -2 16 -14q-14 0 -16 14z', C.leaf)}</It>,
  <It id="arroser">{man({ look: { ...WHO.mamie }, x: 146, y: 562, high: 156, mood: 'smile', pose: { b: [[14, -66], [24, -64]], hb: 'fist' } })}{f('M178 456H206V484H178Z', C.sea)}{f('M206 474L228 452L232 457L206 484Z', C.sea)}<path d="M182 456Q192 436 202 456" className="o" style={{ strokeWidth: 3 }} />{line('M236 462l2 9M242 470l2 9M234 478l2 9M244 484l2 9M238 492l2 9', 2)}{line('M240 562V528', 2)}<circle cx="240" cy="522" r="9" className="f" fill={C.coral} /></It>,
  <It id="cueillir">{man({ look: { ...WHO.zelie }, x: 288, y: 562, high: 162, mood: 'smile', pose: { n: [18, -70], h: [-3, -49], a: [[10, -54], [12, -40]], b: [[27, -54], [28, -38]], ha: 'fist', hb: 'fist', l: [[-4, -26], [-7, -4]], m: [[5, -26], [5, -4]], head: [5, -7.6], tilt: 24 } })}{[[330, C.coral], [344, C.sun], [358, C.lilac]].map(([x, c], i) => <g key={x as number}>{line(`M${x} 564V${512 + i * 9}`, 2)}<circle cx={x} cy={506 + i * 9} r="8.4" className="f" fill={c as string} /><circle cx={x} cy={506 + i * 9} r="3" className="f" fill={W} /></g>)}</It>,
  <It id="caresser">{man({ look: { ...WHO.ines }, x: 396, y: 562, high: 158, mood: 'laugh', pose: { b: [[15, -64], [27, -52]], hb: 'flat' } })}</It>,
  <Around from={5}><Beast id="ane" x={458} y={564} k={0.86} flip /></Around>,
  <Around from={6}>{tufts([[20, 326], [224, 326], [392, 326], [24, 580], [120, 584], [270, 580], [386, 586], [470, 584]])}</Around>,
  <Pigeon x={452} y={88} s={1.1} flip />,
);
