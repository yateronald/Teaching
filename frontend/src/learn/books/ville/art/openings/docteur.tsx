// 9. A quarter to twelve: a leg in plaster as high as a house, and everybody wants to sign it.
import { C } from '../axo';
import { f } from '../clothes';
import { heart, man } from '../facade';
import { Around } from '../it';
import { CAST, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const SKIN = '#e9b48f';
export const Docteur = ({ on }: { on: boolean }) => G(
  <Around from={0}><path d="M0 0H500V700H0Z" className="t n" fill="#f8b4ab" /><path d="M0 540H500V700H0Z" className="t n" fill="#f5d3b0" />{line('M0 540H500')}</Around>,
  /* The leg */
  <Around>{f('M60 -10H338V40H60Z', SKIN)}{f('M422 392Q470 380 482 420Q490 470 470 500L400 510Z', SKIN)}{f('M424 396C440 366 482 372 484 408C486 440 452 452 432 440Z', SKIN)}{f('M444 382Q470 376 476 402L452 408Z', '#ffe4d6')}{[[462, 440, 17], [464, 468, 15], [458, 494, 13]].map(([x, y, r]) => <g key={y}><circle cx={x} cy={y} r={r} className="f" fill={SKIN} />{line(`M${x + 4} ${y - r + 4}q8 3 8 9`)}</g>)}</Around>,
  <Around from={0}><path className="s" d="M70 560H480L500 540H70Z" /><path d="M48 26Q200 44 350 26C346 140 338 250 344 330Q352 362 392 372Q444 384 442 448Q444 520 418 540H112Q58 538 58 480C70 330 50 180 48 26Z" className="f" fill="#ffffff" style={{ fill: '#ffffff' }} /><path d="M48 26Q200 44 350 26C346 140 338 250 344 330Q352 362 392 372Q444 384 442 448Q444 520 418 540H112Q58 538 58 480C70 330 50 180 48 26Z" className="o" />{line('M49 50Q200 68 348 50M57 400Q190 424 330 390M60 440Q220 470 400 420M66 506Q240 530 436 480M56 300Q110 314 160 312')}</Around>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    <text x="198" y="176" fontSize="116" textAnchor="middle" className="mv-paint" fill={C.coral} letterSpacing="-3">Aïe,</text>
    <text x="198" y="268" fontSize="58" textAnchor="middle" className="mv-paint" fill={C.sea} letterSpacing="-2">docteur !</text>
  </g>,
  <Around>{heart(110, 356, 2.4)}<text x="150" y="366" fontSize="34" className="mv-paint is-hand" fill={C.leaf} transform="rotate(-6 150 366)">Léo</text><text x="104" y="494" fontSize="30" className="mv-paint is-hand" fill={C.lilac} transform="rotate(4 104 494)">Courage !</text><text x="276" y="456" fontSize="30" className="mv-paint is-hand" fill={C.sea} transform="rotate(-8 276 456)">Zélie</text></Around>,
  /* Those who sign */
  <Around>{man({ look: { ...CAST.sam, top: '#ffffff', cut: 'coat', low: '#5b6787' }, x: 398, y: 377, high: 196, flip: true, mood: 'smile', pose: { b: [[15, -76], [25, -78]], hb: 'fist', a: [[-13, -67], [-11, -52]] } })}{f('M328 218l22 4l-2 8l-22 -4z', C.coral)}<path d="M326 222l-8 0" className="o" style={{ strokeWidth: 4 }} /></Around>,
  <Around>{man({ look: { ...WHO.leo, cut: 'stripes', top: '#ffffff', more: C.coral, low: C.sea, bare: undefined }, x: 34, y: 598, high: 138, mood: 'laugh', pose: { b: [[14, -80], [23, -92]], hb: 'fist' } })}{man({ look: WHO.zelie, x: 250, y: 620, high: 176, mood: 'smile', pose: { b: [[13, -86], [18, -100]], hb: 'fist', a: [[-13, -67], [-11, -52]] } })}</Around>,
  <Pigeon x={458} y={381} s={1.7} flip />,
);
