// Chapter 11: eight things one does on a platform. 500 x 700.
import { C } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around, Clip, It } from '../it';
import { CAST, POSES, WHO } from '../people';
import { G, line, RR } from '../solid';
import { Pigeon } from '../town';

const bag = (x: number, y: number, c: string, k = 1, r = 0) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>{f('M-17 -52H17V-5H-17Z', c)}{line('M-8 -52V-5M8 -52V-5')}<path d="M-6 -52V-74H8V-52" className="o" style={{ strokeWidth: 2.6 }} /><circle cx="-11" cy="-3" r="4" className="k" /><circle cx="11" cy="-3" r="4" className="k" /></g>;
const rush = (x: number, y: number) => line(`M${x} ${y}h-22M${x - 5} ${y + 14}h-24M${x} ${y + 28}h-18`, 2);
export const Quai = () => G(
  <Around from={2}><path d="M0 88H500V312H0Z" className="t n" fill="#cfe6f8" /><path d="M0 312H500V336H0Z" className="t" fill={C.stone} /><path d="M0 336H500V552H0Z" className="t n" fill="#fbe6c0" /><path d="M0 552H500V700H0Z" className="t" fill={C.stone} />{line('M0 88H500')}<path d="M0 318H500V324H0ZM0 558H500V564H0Z" className="t n" fill={C.sun} /></Around>,
  /* The train that goes away */
  <Around from={4}>{f('M0 128H176V296H0Z', C.leaf)}{f('M0 140H176V148H0Z', '#ffffff')}{f('M168 128H214Q236 214 236 296H168Z', C.leaf)}{f('M186 142H208Q220 176 224 208H186Z', '#a9dcf0')}{f('M10 160H42V226H10Z', '#a9dcf0')}<circle cx="224" cy="262" r="7" className="f" fill={C.sun} />{line('M0 244H232')}</Around>,
  <It id="partir" box="54 144 104 156">{f(RR(62, 152, 88, 84, 8), '#fff0c9')}<Clip d={RR(62, 152, 88, 84, 8)}>{man({ look: { ...CAST.jade, top: C.coral }, x: 100, y: 330, high: 170, mood: 'smile', pose: { b: [[14, -78], [18, -91]], hb: 'flat' } })}</Clip><path d={RR(62, 152, 88, 84, 8)} className="o" /><path d="M70 272H136M122 258L138 272L122 286" className="o" style={{ strokeWidth: 6 }} /></It>,
  <It id="rater">{man({ look: CAST.sam, x: 282, y: 312, high: 172, mood: 'sad', pose: { a: [[-16, -76], [-8, -90]], b: [[16, -76], [8, -90]], ha: 'flat', hb: 'flat' } })}{f('M250 306Q256 290 270 296L280 304L270 314Z', C.oak)}{line('M240 230h-8M241 244h-10M239 258h-8', 2)}</It>,
  <It id="arriver">{man({ look: WHO.ines, x: 372, y: 312, high: 168, mood: 'laugh', pose: { ...POSES.walk, a: [[-16, -74], [-20, -86]], b: [[15, -76], [24, -86]], ha: 'flat', hb: 'flat' } })}{bag(336, 312, C.sea, 0.8)}</It>,
  <Around from={5}>{man({ look: WHO.mamie, x: 456, y: 312, high: 160, flip: true, mood: 'laugh', pose: { a: [[-13, -74], [-14, -88]], b: [[15, -74], [22, -84]], ha: 'flat', hb: 'flat' } })}</Around>,
  /* Below */
  <It id="courir"><g transform="rotate(7 58 552)">{man({ look: CAST.tom, x: 62, y: 552, high: 172, mood: 'oh', pose: { n: [7, -81], h: [0, -49], a: [[-6, -64], [-16, -74]], b: [[20, -66], [28, -76]], ha: 'fist', hb: 'fist', l: [[-8, -30], [-26, -26]], m: [[14, -36], [15, -10]], fl: 60 } })}</g>{rush(34, 440)}</It>,
  <It id="tirer">{man({ look: { ...WHO.lucien }, x: 172, y: 552, high: 172, flip: true, mood: 'oh', pose: { n: [6, -80], h: [0, -48], a: [[-12, -64], [-24, -56]], b: [[2, -62], [-22, -54]], ha: 'fist', hb: 'fist', l: [[-6, -28], [-8, -5]], m: [[12, -30], [18, -6]] } })}{bag(238, 552, C.coral, 1.16, 18)}</It>,
  <It id="pousser">{man({ look: { ...WHO.zelie }, x: 296, y: 552, high: 172, mood: 'laugh', pose: { n: [7, -80], h: [0, -48], a: [[14, -66], [26, -60]], b: [[18, -68], [28, -60]], ha: 'fist', hb: 'fist', l: [[-8, -29], [-18, -7]], m: [[8, -29], [10, -5]], fl: 24 } })}<path d="M344 446L352 536H414" className="o" style={{ strokeWidth: 5 }} />{f('M354 496H412V532H354Z', C.lilac)}{f('M360 462H404V496H360Z', C.sun)}{line('M368 496V532M398 496V532M370 462V496M394 462V496')}<circle cx="362" cy="544" r="8" className="k" /><circle cx="404" cy="544" r="8" className="k" /></It>,
  <It id="sasseoir">{f('M428 508H498V516H428Z', C.oak)}{f('M428 462H498V470H428ZM428 478H498V486H428Z', C.oak)}{line('M436 516V552M490 516V552M434 460V516M492 460V516', 3)}{man({ look: { ...CAST.paul }, x: 456, y: 552, high: 166, mood: 'smile', pose: { ...POSES.sit, a: [[-10, -48], [4, -40]], b: [[11, -48], [16, -38]] } })}<path d="M470 384v22m-7 -8l7 9l7 -9" className="o" style={{ strokeWidth: 4 }} /></It>,
  <Pigeon x={452} y={88} s={1.1} flip />,
);
