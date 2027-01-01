// Chapter 13: the match of the young ones, and the cup at the end. 500 x 700.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { tufts, scatter } from '../greens';
import { Around, It } from '../it';
import { CAST, WHO, type Look } from '../people';
import { G, line } from '../solid';

const W = '#ffffff', kit = (l: Look, top: string, low: string): Look => ({ ...l, cut: 'shirt', top, low, sleeve: 1, skirt: undefined, shoes: INK, bare: undefined, kid: true });
const win = (x: number, l: Look, high: number, y = 566) => man({ look: kit(l, C.sun, C.sea), x, y, high, mood: 'laugh', pose: { a: [[-15, -84], [-18, -100]], b: [[15, -84], [18, -100]], ha: 'fist', hb: 'fist' } }, x);
const medal = (x: number, y: number, k = 1) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>{f('M-14 -30L-4 -30L4 -8L-4 -6Z', C.coral)}{f('M14 -30L4 -30L-4 -8L4 -6Z', C.sea)}<circle cx="0" cy="4" r="13" className="f" fill={C.sun} /><path d="M0 -4L2.4 1.6L8 2L3.8 5.8L5 11.4L0 8.4L-5 11.4L-3.8 5.8L-8 2L-2.4 1.6Z" className="f" fill={W} style={{ strokeWidth: 1 }} /></g>;
export const Match = () => G(
  <It id="match" box="0 92 500 210"><path d="M0 92H500V190H0Z" className="t n" fill="#bfe4f2" /><path d="M0 92H500" className="o" /><path d="M0 150H500V192H0Z" className="f" fill="#8fa3c8" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={8 + i * 17} cy={148 - (i % 3) * 3} r="8" className="f" fill={[C.sun, C.coral, '#a96a44', W, C.leaf, '#f2c19c', C.sea][(i * 3) % 7]} />)}<path d="M0 156H500V186H0Z" className="f" fill={C.coral} /><path d="M0 186H500V700H0Z" className="t" fill="#8fcf6e" /><path d="M0 246H500V306H0ZM0 366H500V426H0ZM0 486H500V546H0ZM0 606H500V700H0Z" className="t n" fill="#a3da84" /></It>,
  <It id="filet"><path d={`${Array.from({ length: 16 }, (_, i) => `M${158 + i * 12} 118L${146 + i * 13.6} 246`).join('')}${Array.from({ length: 10 }, (_, i) => `M${156 - i * 1.2} ${124 + i * 13}H${342 + i * 1.6}`).join('')}`} className="l" style={{ stroke: 'var(--net, #fff)', strokeWidth: 1.6 }} /></It>,
  <It id="but"><path d="M140 262V110H360V262" className="o" style={{ strokeWidth: 10 }} /><path d="M140 262V110H360V262" className="o rd" style={{ strokeWidth: 6.4, stroke: W }} /></It>,
  <It id="attraper"><g transform="translate(252 190) rotate(-62)">{man({ look: kit(CAST.mina, '#8d6fc4', INK), x: 0, y: 46, high: 100, mood: 'oh', pose: { a: [[-4, -98], [4, -114]], b: [[12, -96], [12, -114]], ha: 'flat', hb: 'flat', l: [[-8, -28], [-15, -8]], m: [[8, -28], [6, -6]] } })}</g><circle cx="180" cy="146" r="12" className="f" fill={W} />{f('M180 140L185 144L183 151H177L175 144Z', INK, 'k')}</It>,
  <It id="lancer">{man({ look: kit(CAST.noe, C.leaf, W), x: 56, y: 330, high: 104, mood: 'calm', pose: { n: [-2, -82], a: [[-10, -96], [0, -112]], b: [[10, -96], [8, -112]], ha: 'flat', hb: 'flat', l: [[-6, -27], [-13, -5]], m: [[8, -28], [10, -4]] } })}<circle cx="62" cy="206" r="12" className="f" fill={W} />{f('M62 200L67 204L65 211H59L57 204Z', INK, 'k')}{line('M82 196q10 -6 20 -4M84 208q10 -2 18 2', 2)}</It>,
  <It id="arbitre">{man({ look: { ...CAST.sam, cut: 'shirt', top: INK, low: INK, sleeve: 1, glasses: undefined, shoes: W }, x: 430, y: 342, high: 158, flip: true, mood: 'calm', pose: { a: [[-14, -88], [-11, -106]], ha: 'fist', b: [[13, -76], [9, -86]], hb: 'fist' } })}{f('M439 160L453 156L458 176L444 180Z', C.coral)}<circle cx="418" cy="204" r="5" className="f" fill={C.sun} />{line('M408 198l-9 -4M406 206h-10M410 213l-8 5', 2)}</It>,
  <Around from={3}>{tufts([...scatter(5, 120, 290, 260, 50, 4), ...scatter(8, 10, 590, 480, 90, 9)])}</Around>,
  <It id="equipe">{win(40, CAST.jade, 112, 548)}{win(168, CAST.tom, 114, 548)}</It>,
  <It id="gagner">{win(104, WHO.leo, 128, 566)}{f('M84 392H124Q124 420 108 424V432H116V438H92V432H100V424Q84 420 84 392Z', C.sun)}<path d="M84 398Q72 398 76 410Q80 416 88 414M124 398Q136 398 132 410Q128 416 120 414" className="o" style={{ strokeWidth: 3 }} /></It>,
  <It id="perdre">{man({ look: kit(CAST.hugo, C.leaf, W), x: 262, y: 560, high: 112, mood: 'sad', pose: { n: [2, -81], head: [3, -7.6], tilt: 22 } })}{man({ look: kit({ ...CAST.lin, hair: 'tail' }, C.leaf, W), x: 322, y: 560, high: 112, mood: 'sad', flip: true, pose: { n: [2, -81], head: [3, -7.6], tilt: 18, a: [[-15, -68], [-6, -56]], ha: 'fist' } })}</It>,
  <It id="medaille">{medal(392, 420, 1.5)}</It>,
  <It id="raquette"><g transform="translate(420 516) rotate(28)"><path d="M0 62V26" className="o" style={{ strokeWidth: 11 }} /><path d="M0 62V26" className="o rd" style={{ strokeWidth: 7.6, stroke: C.coral }} />{f('M-6 24L0 30L6 24L4 14H-4Z', C.sun)}<ellipse cx="0" cy="-12" rx="25" ry="32" className="f" fill={C.sun} /><ellipse cx="0" cy="-12" rx="19" ry="26" className="f" fill={W} />{line('M-18 -20H18M-19 -11H19M-18 -2H18M-15 6H15M-16 -28H16M-10 -33V9M-3 -37V13M4 -37V13M11 -33V9')}</g></It>,
  <It id="balle"><circle cx="472" cy="556" r="13" className="f" fill="#dff05a" /><path d="M462 547Q470 556 462 566M482 547Q474 556 482 566" className="l" style={{ strokeWidth: 1.6 }} /></It>,
);
