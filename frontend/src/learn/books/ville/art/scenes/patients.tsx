// Chapter 9: what happens to one, in the waiting room. 500 x 700.
import { C } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { FRUIT } from '../fruit';
import { Around, It } from '../it';
import { CAST, POSES, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const star = (x: number, y: number, r: number, c: string) => f(`M${x} ${y - r}l${r * 0.3} ${r * 0.7}l${r * 0.7} ${r * 0.3}l${-r * 0.7} ${r * 0.3}l${-r * 0.3} ${r * 0.7}l${-r * 0.3} ${-r * 0.7}l${-r * 0.7} ${-r * 0.3}l${r * 0.7} ${-r * 0.3}z`, c);
export const Patients = () => G(
  <Around from={2}><path d="M0 88H500V330H0Z" className="t n" fill="#d6effa" /><path d="M0 330H500V346H0Z" className="t" fill="#b5d5e6" /><path d="M0 346H500V568H0Z" className="t n" fill="#fbe3cc" /><path d="M0 568H500V700H0Z" className="t" fill="#e8c9a4" />{line('M0 88H500')}{[[54, 104], [214, 104], [372, 104]].map(([x, y], i) => <g key={x}>{f(`M${x} ${y}h72v44h-72z`, '#ffffff')}{f(`M${x + 6} ${y + 6}h60v32h-60z`, [C.meadow, C.rose, C.sun][i])}</g>)}</Around>,
  /* Above */
  <It id="tousser">{man({ look: CAST.sam, x: 62, y: 326, high: 198, mood: 'oh', pose: { n: [4, -81], b: [[14, -72], [12, -84]], hb: 'fist', a: [[-12, -66], [-2, -60]], head: [3, -8.6], tilt: 14 } })}{line('M104 176l12 -4M106 186l13 1M103 196l11 6', 2)}</It>,
  <It id="eternuer">{man({ look: CAST.ana, x: 172, y: 326, high: 196, mood: 'oh', pose: { n: [6, -80], a: [[-2, -68], [10, -78]], b: [[16, -70], [15, -82]], ha: 'fist', hb: 'fist', head: [4, -8], tilt: 20 } })}{f('M196 160L222 150L232 176L206 184Z', '#ffffff')}{[[238, 158], [248, 168], [240, 180], [254, 154], [256, 182], [230, 194]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.6" className="f" fill="#6cc3e6" />)}</It>,
  <It id="fievre">{man({ look: { ...CAST.paul, cut: 'shirt', top: C.lilac, skin: '#f7a58d' }, x: 316, y: 326, high: 198, mood: 'sad', pose: { ...POSES.hip, a: [[-13, -67], [-2, -62]], b: [[13, -67], [4, -58]] } })}{f('M298 206Q316 200 336 206L342 262Q316 272 292 262Z', C.sea)}{line('M302 208L298 264M316 204V268M330 208L334 264M294 226Q316 232 338 226M293 244Q316 252 340 244')}<path d="M324 154L344 146" className="o" style={{ strokeWidth: 5 }} /><path d="M326 153L342 147" className="o rd" style={{ strokeWidth: 2.8, stroke: C.coral }} />{line('M298 118q-5 -5 0 -10M312 112q-5 -5 0 -10M326 114q-5 -5 0 -10', 1.6)}</It>,
  <It id="avoirmal">{man({ look: CAST.tom, x: 440, y: 326, high: 198, mood: 'sad', pose: { a: [[-15, -78], [-7, -90]], b: [[15, -78], [8, -90]], ha: 'flat', hb: 'flat', head: [0, -9], tilt: 6 } })}{star(410, 122, 11, C.coral)}{star(470, 116, 13, C.sun)}{star(440, 104, 9, C.coral)}</It>,
  /* Below */
  <It id="tomber"><g transform="translate(92 552) rotate(-26)">{man({ look: { ...CAST.leon, top: C.sun }, x: 0, y: 0, high: 176, mood: 'oh', pose: { a: [[-15, -84], [-24, -94]], b: [[15, -80], [24, -90]], ha: 'flat', hb: 'flat', l: [[2, -28], [14, -10]], m: [[12, -34], [28, -24]] } })}</g><g transform="translate(136 562) rotate(150) scale(1)">{FRUIT.banane()}</g>{line('M150 540l10 -8M154 550l12 -3', 1.8)}</It>,
  <It id="soigner">{man({ look: { ...WHO.leo, cut: 'stripes', top: '#ffffff', more: C.coral, low: C.leaf, bare: undefined }, x: 182, y: 548, high: 138, mood: 'sad', pose: { ...POSES.sit, m: [[24, -30], [34, -20]] } })}{f('M160 508H206V516H160Z', C.wood)}{f('M166 516h7v52h-7zM194 516h7v52h-7z', C.wood)}{man({ look: { ...CAST.nour, cut: 'shirt', top: '#7cc4e4', low: '#7cc4e4', hat: '#ffffff' }, x: 260, y: 568, high: 182, flip: true, mood: 'smile', pose: { n: [10, -70], h: [-3, -46], a: [[14, -56], [22, -46]], b: [[24, -60], [28, -46]], ha: 'fist', hb: 'fist', l: [[-2, -26], [-6, -4]], m: [[8, -24], [4, -4]], head: [4, -8], tilt: 20 } })}{f('M212 490l16 -6l5 9l-17 7z', '#ffffff')}</It>,
  <It id="sereposer">{f('M288 530H414V540H288Z', C.sea)}{f('M294 540h8v28h-8zM400 540h8v28h-8z', C.stone)}<g transform="translate(410 520) rotate(-86)">{man({ look: { ...WHO.karim }, x: 0, y: 0, high: 128, mood: 'sleep', pose: { a: [[-12, -72], [-2, -64]], b: [[13, -72], [2, -60]] } })}</g>{f('M282 508Q296 498 310 508L308 530H284Z', '#ffffff')}<text x="300" y="490" fontSize="17" className="mv-paint is-hand" fill={C.sea}>z</text><text x="312" y="474" fontSize="24" className="mv-paint is-hand" fill={C.sea}>z</text></It>,
  <It id="guerir">{man({ look: CAST.jade, x: 444, y: 552, high: 178, mood: 'laugh', pose: { a: [[-14, -90], [-20, -104]], b: [[14, -90], [18, -106]], ha: 'fist', hb: 'fist', l: [[-9, -30], [-16, -10]], m: [[9, -32], [14, -12]] } })}<g transform="translate(402 366) rotate(14)">{f('M0 0L36 26L33 31L-3 5Z', C.wood)}</g><g transform="translate(466 384) rotate(-50)">{f('M0 0L30 0V6H0Z', C.wood)}</g>{line('M430 566h12M462 566h12', 1.8)}</It>,
  <Pigeon x={452} y={88} s={1.1} flip />,
);
