// Chapter 14: the sky in the telescope of Mamie. 500 x 700.
import { C } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around, It } from '../it';
import { NAVY, star, twinkle } from '../night';
import { CAST, WHO } from '../people';
import { G, line } from '../solid';

const W = '#ffffff';
export const Ciel = () => <g className="is-night">{G(
  <Around from={0}><path d="M0 0H500V700H0Z" className="k" style={{ fill: NAVY, stroke: 'none' }} />{twinkle(60, 6, 92, 488, 380, 11)}{star(218, 118, 7)}{star(470, 300, 8)}{star(30, 330, 7)}{star(330, 410, 6)}</Around>,
  <It id="planete"><circle cx="112" cy="196" r="48" className="f" fill="#e9b46a" /><path d="M68 178Q112 192 157 178M64 198Q112 214 160 198M70 218Q112 232 154 218" className="l" style={{ strokeWidth: 2 }} /><path d="M66 184C20 196 6 220 30 226C66 234 196 204 210 176C214 164 190 162 158 170" className="o" style={{ strokeWidth: 13 }} /><path d="M66 184C20 196 6 220 30 226C66 234 196 204 210 176C214 164 190 162 158 170" className="o rd" style={{ strokeWidth: 9, stroke: '#f6d9a8' }} /></It>,
  <It id="comete">{f('M330 128Q404 100 488 98Q420 120 356 158Z', '#a9dcf0')}{line('M350 134Q410 112 450 106M360 146Q404 128 436 118', 2)}<circle cx="340" cy="146" r="19" className="f" fill={C.sun} /></It>,
  <It id="terre"><circle cx="376" cy="262" r="58" className="f" fill="#3f9bd6" /><path d="M334 224Q350 206 372 214Q384 224 372 236Q378 250 362 256Q346 250 340 264Q326 250 334 224ZM392 236Q412 226 426 244Q434 262 422 284Q408 300 400 282Q404 266 390 258ZM356 284Q374 276 384 292Q384 312 368 314Q352 302 356 284Z" className="f" fill="#6cc06a" /><path d="M330 292Q350 302 370 298M396 216Q412 214 420 224" className="o rd" style={{ strokeWidth: 5, stroke: W }} /></It>,
  <It id="fusee"><g transform="translate(224 268) rotate(28)">{f('M-22 34L-42 62L-20 56ZM22 34L42 62L20 56Z', C.sea)}{f('M0 -76Q30 -40 24 52H-24Q-30 -40 0 -76Z', W)}{f('M0 -76Q16 -58 21 -32H-21Q-16 -58 0 -76Z', C.coral)}<circle cx="0" cy="-8" r="13" className="f" fill="#a9dcf0" />{line('M-25 30H25', 2)}{f('M-14 54Q-22 84 0 112Q22 84 14 54Z', C.sun)}{f('M-7 54Q-10 74 0 90Q10 74 7 54Z', C.coral)}</g></It>,
  <It id="astronaute"><g transform="translate(108 372) rotate(-16)">{f('M-30 -8H-16V36H-30Z', '#c9d3e2')}{f('M-22 -12Q-22 -24 0 -24Q24 -24 24 -10V26Q24 40 0 40Q-22 40 -22 26Z', W)}<path d="M-18 -2L-46 14L-54 -6M20 -4L44 -18L58 -6" className="o" style={{ strokeWidth: 20 }} /><path d="M-18 -2L-46 14L-54 -6M20 -4L44 -18L58 -6" className="o rd" style={{ strokeWidth: 16, stroke: W }} /><path d="M-10 34L-20 62L-6 84M12 34L20 62L40 74" className="o" style={{ strokeWidth: 22 }} /><path d="M-10 34L-20 62L-6 84M12 34L20 62L40 74" className="o rd" style={{ strokeWidth: 18, stroke: W }} /><circle cx="0" cy="-44" r="29" className="f" fill={W} />{f('M-16 -52Q0 -66 20 -54Q26 -38 16 -30Q0 -24 -14 -32Q-20 -42 -16 -52Z', '#e9b46a')}{f('M-10 4H12V20H-10Z', C.coral)}<circle cx="-4" cy="12" r="2.4" className="k" /><circle cx="5" cy="12" r="2.4" className="k" /></g></It>,
  <Around from={2}><path d="M0 538Q120 500 260 520T500 510V700H0Z" className="f" fill="#34457f" />{man({ look: WHO.mamie, x: 430, y: 592, high: 148, flip: true, mood: 'smile', pose: { b: [[14, -78], [24, -84]], hb: 'point' } })}{man({ look: { ...CAST.mina, top: C.sun, low: C.sun }, x: 236, y: 590, high: 100, mood: 'oh', pose: { n: [6, -80], h: [0, -49], a: [[-4, -66], [14, -74]], b: [[18, -72], [22, -82]], ha: 'fist', hb: 'fist', head: [3, -8.6], tilt: -14 } })}</Around>,
  <It id="telescope"><path d="M322 496L296 592M322 496L352 592M322 496V588" className="o" style={{ strokeWidth: 6 }} /><path d="M322 496L296 592M322 496L352 592M322 496V588" className="o rd" style={{ strokeWidth: 3.4, stroke: C.wood }} /><g transform="translate(320 484) rotate(-34)">{f('M-56 -7H-30V7H-56Z', C.stone)}{f('M-32 -12H34V12H-32Z', C.coral)}{f('M34 -17H64V17H34Z', C.sun)}{f('M62 -20H70V20H62Z', C.stone)}</g></It>,
)}</g>;
