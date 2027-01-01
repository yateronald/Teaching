// Chapter 12: the merry-go-round, with two floors. 500 x 700.
import { Beast } from '../beasts';
import { C } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around, It } from '../it';
import { CAST, POSES, WHO, type Look } from '../people';
import { G, line } from '../solid';

const W = '#ffffff', ride = { ...POSES.sit, l: [[9, -18], [6, 2]], m: [[13, -20], [14, 0]], a: [[-8, -46], [8, -44]], b: [[12, -46], [20, -46]], ha: 'fist', hb: 'fist' } as never;
const pole = (x: number, y: number, h: number) => <><path d={`M${x} ${y}V${y - h}`} className="o" style={{ strokeWidth: 7 }} /><path d={`M${x} ${y}V${y - h}`} className="o rd" style={{ strokeWidth: 4.4, stroke: C.sun }} /></>;
const on = (id: string, x: number, y: number, k: number, h: number, flip?: boolean, who?: { look: Look; dx: number; dy: number; high: number }) => <It key={id} id={id}>{pole(x, y + 16, h)}<Beast id={id} x={x} y={y} k={k} flip={flip} />{who && man({ look: who.look, x: x + who.dx, y: y + who.dy, high: who.high, flip: flip ? true : undefined, mood: 'laugh', pose: ride })}</It>;
const bulbs = (y: number, n: number) => Array.from({ length: n }, (_, i) => <circle key={i} cx={14 + (i * 472) / (n - 1)} cy={y} r="5" className="f" fill={i % 2 ? W : C.sun} />);
export const Manege = () => G(
  <Around from={2}><path d="M0 0H500V700H0Z" className="t n" fill="#ffe7bd" /></Around>,
  <It id="manege">
    {f('M250 92L500 176V190H0V176Z', C.coral)}{[1, 3, 5, 7].map(i => <g key={i}>{f(`M250 92L${i * 62.5} 190H${(i + 1) * 62.5}Z`, W)}</g>)}
    {f('M243 92V74H257V92Z', C.sun)}{f('M250 78V56L274 64L250 72', C.sea)}
    {f('M0 188H500V208Q484 222 469 208Q453 222 438 208Q422 222 406 208Q391 222 375 208Q359 222 344 208Q328 222 313 208Q297 222 281 208Q266 222 250 208Q234 222 219 208Q203 222 188 208Q172 222 156 208Q141 222 125 208Q109 222 94 208Q78 222 63 208Q47 222 31 208Q16 222 0 208Z', C.sun)}
    <path d="M0 216H500V344H0Z" className="t n" fill="#fff3d9" />{f('M196 212H304V344H196Z', C.lilac)}{f('M210 226Q250 212 290 226V334H210Z', '#d5ecf6')}
    {f('M0 344H500V368H0Z', C.sea)}{bulbs(356, 17)}
    <path d="M0 368H500V560H0Z" className="t n" fill="#fff3d9" />{f('M190 368H310V560H190Z', C.lilac)}{f('M206 386Q250 370 294 386V548H206Z', '#d5ecf6')}
    {f('M0 560H500V588H0Z', C.coral)}{bulbs(574, 17)}{f('M0 588H500V700H0Z', '#b9df94')}
  </It>,
  on('tigre', 62, 334, 0.8, 122), on('singe', 154, 334, 0.92, 122), on('lion', 252, 334, 0.94, 122, undefined, { look: { ...WHO.leo, cut: 'stripes', top: W, more: C.coral, low: C.sea, bare: undefined }, dx: -14, dy: -34, high: 78 }), on('zebre', 352, 334, 0.86, 122), on('ours', 444, 334, 0.84, 122, true),
  on('crocodile', 82, 546, 0.94, 172), on('girafe', 180, 548, 1.02, 176, undefined, { look: WHO.lucien, dx: -10, dy: -36, high: 118 }), on('elephant', 318, 548, 1, 176, undefined, { look: { ...CAST.mina, top: C.sun, low: C.sun }, dx: -22, dy: -62, high: 92 }), on('loup', 436, 548, 0.92, 176),
  <Around from={5}>{line('M10 208V344M490 208V344M10 368V560M490 368V560', 4)}</Around>,
);
