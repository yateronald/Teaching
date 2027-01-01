// Chapter 10: two rooms of the restaurant, and what one does there. 500 x 700.
import { C } from '../axo';
import { f } from '../clothes';
import { DISH } from '../dishes';
import { heart, man } from '../facade';
import { Around, It } from '../it';
import { CAST, POSES, WHO, type Look, type Mood, type Pose } from '../people';
import { G, line, RR } from '../solid';
import { Pigeon } from '../town';

const on = (id: string, x: number, y: number, k = 0.62) => <g key={`${id}${x}`} transform={`translate(${x} ${y}) scale(${k})`}>{DISH[id]()}</g>;
const sat = (look: Look, x: number, y: number, mood: Mood, pose: Pose = {}, flip?: true, high = 178) => G(f(`M${x - (flip ? -8 : 22)} ${y - 54}h${14}v54h-14z`, C.oak, 'r'), f(`M${x - 24} ${y - 50}h48v7h-48z`, C.oak), man({ look, x, y, high, mood, flip, pose: { ...POSES.sit, a: [[-9, -48], [6, -49]], b: [[11, -48], [18, -48]], ...pose } }));
const table = (x: number, y: number, w: number, c = '#ffffff') => G(f(`M${x - w} ${y - 84}H${x + w}L${x + w + 6} ${y - 46}L${x + w - 8} ${y - 54}L${x + w - 22} ${y - 44}H${x - w + 22}L${x - w + 8} ${y - 54}L${x - w - 6} ${y - 46}Z`, c), <path d={`M${x - w + 14} ${y - 46}V${y}M${x + w - 14} ${y - 46}V${y}`} className="o" style={{ strokeWidth: 4.4 }} />);
export const Service = () => G(
  <Around from={2}><path d="M0 88H500V324H0Z" className="t n" fill="#d9ecd4" /><path d="M0 324H500V340H0Z" className="t" fill="#b98a5a" /><path d="M0 340H500V566H0Z" className="t n" fill="#fbdcc4" /><path d="M0 566H500V700H0Z" className="t" fill="#b98a5a" />{line('M0 88H500')}{line(Array.from({ length: 12 }, (_, i) => `M${i * 44 + 8} 236V324M${i * 44 + 8} 480V566`).join('') + 'M0 236H500M0 480H500')}</Around>,
  /* Above */
  <It id="reserver">{man({ look: CAST.jade, x: 42, y: 322, high: 184, mood: 'smile', pose: { b: [[13, -80], [8, -92]], hb: 'fist', a: [[-13, -67], [-11, -52]] } })}{f('M52 146q6 -1 6 5l-1 14q-1 5 -7 4z', '#22305e')}{f(RR(70, 104, 62, 52, 3), '#ffffff')}<text x="101" y="126" fontSize="15" textAnchor="middle" className="mv-paint" fill={C.coral}>20 h</text><text x="101" y="146" fontSize="13" textAnchor="middle" className="mv-paint" fill={C.sea}>× 4</text></It>,
  <It id="commander">{sat({ ...CAST.hugo }, 172, 322, 'smile', { b: [[13, -58], [24, -66]], hb: 'point' })}{table(218, 322, 34, '#ffffff')}{f('M204 236L222 214L240 218L224 240Z', '#fff8e8')}{line('M214 232L228 218M220 234L233 220')}{man({ look: { ...CAST.leon, top: '#ffffff', cut: 'shirt', low: '#3a4568' }, x: 278, y: 322, high: 186, flip: true, mood: 'calm', pose: { n: [4, -81], a: [[-12, -70], [0, -66]], b: [[14, -70], [8, -62]], ha: 'fist', hb: 'fist', head: [3, -8.8], tilt: 12 } })}{f('M256 200l15 -3l3 19l-15 3z', C.sun)}</It>,
  <It id="partager">{sat({ ...WHO.leo, cut: 'stripes', top: '#ffffff', more: C.coral, low: C.sea, bare: undefined }, 350, 322, 'laugh', { b: [[12, -56], [20, -62]], hb: 'fist' }, undefined, 168)}{sat({ ...CAST.lola }, 458, 322, 'laugh', { b: [[12, -56], [20, -62]], hb: 'fist' }, true, 168)}{table(404, 322, 44, '#ffffff')}{on('pizza', 404, 240, 0.7)}<path d="M384 214L396 230M426 214L414 230" className="o" style={{ strokeWidth: 3 }} /></It>,
  /* Below */
  <It id="aimer">{sat({ ...WHO.mamie, cut: 'shirt', skirt: true }, 40, 564, 'laugh', { b: [[13, -58], [15, -74]], hb: 'fist' })}{table(94, 564, 34, C.sun)}{on('tarte', 96, 482, 0.62)}{heart(74, 384, 2.1)}{heart(100, 398, 1.2)}</It>,
  <It id="detester">{sat({ ...CAST.noe }, 170, 564, 'cross', { a: [[-12, -56], [0, -52]], b: [[14, -58], [4, -53]] })}{table(216, 564, 30, C.sun)}{on('soupe', 220, 482, 0.62)}{f('M196 392L204 384L212 392L220 384L228 392L220 400L228 408L220 416L212 408L204 416L196 408L204 400Z', C.coral)}</It>,
  <It id="hesiter">{sat({ ...CAST.sam }, 288, 564, 'calm', { b: [[14, -60], [4, -72]], hb: 'fist', a: [[-9, -48], [6, -49]] })}{table(334, 564, 34, C.sun)}{on('glace', 318, 482, 0.56)}{on('dessert', 350, 482, 0.5)}<text x="330" y="412" fontSize="34" textAnchor="middle" className="mv-paint" fill={C.sea}>?</text></It>,
  <It id="trinquer">{sat({ ...CAST.ana }, 390, 564, 'laugh', { b: [[14, -62], [22, -70]], hb: 'fist' }, undefined, 176)}{sat({ ...CAST.tom }, 472, 564, 'laugh', { b: [[14, -62], [19, -70]], hb: 'fist' }, true, 176)}{table(431, 564, 26, C.sun)}<g transform="translate(423 448) rotate(8) scale(.62)">{DISH.vin()}</g><g transform="translate(441 448) rotate(-8) scale(.62)">{DISH.vin()}</g>{line('M432 396v-9M421 399l-5 -7M443 399l5 -7', 1.8)}</It>,
  <Pigeon x={452} y={88} s={1.1} flip />,
);
