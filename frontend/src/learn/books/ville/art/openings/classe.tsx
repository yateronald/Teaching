// 8. A quarter past eleven: a page of school paper as big as a square, and a pencil that needs four people.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around } from '../it';
import { CAST, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const LINES = 44;
export const Classe = ({ on }: { on: boolean }) => G(
  <Around from={0}><path d="M0 0H500V700H0Z" className="t n" fill="#fffdf6" /><path d={Array.from({ length: 64 }, (_, i) => `M0 ${i * 11 + 4}H500`).join('')} className="l" style={{ stroke: '#b9a1dc', strokeWidth: 0.7 }} /><path d={Array.from({ length: 16 }, (_, i) => `M0 ${i * LINES + 4}H500`).join('')} className="l" style={{ stroke: '#8f78c4', strokeWidth: 1.7 }} /><path d={Array.from({ length: 11 }, (_, i) => `M${i * LINES + 96} 0V700`).join('')} className="l" style={{ stroke: '#b9a1dc', strokeWidth: 0.9 }} /><path d="M74 0V700" className="o" style={{ stroke: C.coral, strokeWidth: 2.4 }} />{[70, 350, 630].map(y => <g key={y}><ellipse cx="32" cy={y} rx="14" ry="14" className="k" style={{ fill: C.sea }} /></g>)}</Around>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    <text x="96" y="140" fontSize="73" className="mv-paint" fill={C.sea} letterSpacing="-3">En classe,</text>
    <text x="96" y="250" fontSize="73" className="mv-paint" fill={C.coral} letterSpacing="-3">au bureau</text>
  </g>,
  <Around>{man({ look: { ...WHO.leo, cut: 'stripes', top: '#ffffff', more: C.coral, low: C.sea, bare: undefined }, x: 446, y: 252, high: 96, flip: true, mood: 'laugh', pose: { b: [[14, -84], [20, -98]], hb: 'flat' } })}</Around>,
  /* The pencil and those who carry it */
  <Around>{man({ look: CAST.sam, x: 236, y: 548, high: 150, flip: true, mood: 'oh', pose: { a: [[-13, -90], [-7, -104]], b: [[13, -90], [8, -104]], ha: 'flat', hb: 'flat' } })}{man({ look: WHO.ines, x: 322, y: 540, high: 150, mood: 'smile', pose: { a: [[-13, -90], [-7, -104]], b: [[13, -90], [8, -104]], ha: 'flat', hb: 'flat' } })}{man({ look: CAST.nour, x: 408, y: 532, high: 150, mood: 'laugh', pose: { a: [[-13, -90], [-7, -104]], b: [[13, -90], [8, -104]], ha: 'flat', hb: 'flat' } })}
    <g transform="translate(126 398) rotate(-5)">{f('M0 0L64 -26H338V26H64Z', C.sun)}{f('M0 0L64 -26Q52 -13 64 -9Q52 0 64 9Q52 13 64 26Z', '#f6d9b4')}<path d="M0 0L20 -8V8Z" className="k" />{f('M64 -9H338V9H64Z', '#ffe08a', 't')}{f('M322 -26H346V26H322Z', C.stone)}{f('M346 -26Q372 -26 372 0Q372 26 346 26Z', C.rose)}{line('M330 -26V26M338 -26V26')}<path d="M0 0L64 -26H346Q372 -26 372 0Q372 26 346 26H64Z" className="o" /></g></Around>,
  <path d="M126 398q-10 12 -22 8t-20 12" className="o" style={{ strokeWidth: 4, stroke: INK }} />,
  <Around><g transform="translate(0 -62)">{f('M104 612L186 598L204 628L122 644Z', '#ffffff')}{f('M104 612L186 598V626L122 644Z', C.sea, 'n')}{f('M104 612L186 598L204 628L122 644Z', C.sea)}{f('M122 644L204 628V654L122 670Z', '#1f6d9c')}{f('M104 612L122 644V670L104 636Z', '#ffffff')}{man({ look: CAST.lola, x: 156, y: 632, high: 96, mood: 'laugh', pose: { a: [[-15, -84], [-22, -94]], b: [[15, -84], [22, -94]], ha: 'flat', hb: 'flat' } })}{line('M212 640h18M214 650h26M212 660h14', 1.8)}</g></Around>,
  <Pigeon x={392} y={349} s={1.7} flip />,
);
