// Chapter 11: the big board of the station, and the two tickets. 500 x 700.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around, It } from '../it';
import { WHO } from '../people';
import { G, line, RR } from '../solid';
import { Pigeon } from '../town';

const cell = (x: number, y: number, w: number, t: string, c = '#ffffff', bg = '#2b3c74') => <g key={`${x}${y}`}><path d={RR(x, y, w, 30, 3)} className="k" fill={bg} style={{ fill: bg }} /><path d={`M${x} ${y + 15}h${w}`} style={{ stroke: INK, strokeWidth: 1 }} /><text x={x + w / 2} y={y + 21.5} fontSize="16.5" textAnchor="middle" className="mv-paint" fill={c}>{t}</text></g>;
const ROWS = [['15 h 10', '2'], ['15 h 20', '7'], ['15 h 25', '4'], ['15 h 55', '12']];
const wagon = (x: number, y: number, c: string, k = 1) => <g transform={`translate(${x} ${y}) scale(${k})`}>{f('M-26 0V-22Q-26 -30 -18 -30H18Q26 -30 26 -22V0Z', c)}{f(RR(-20, -24, 17, 11, 2), '#a9dcf0')}{f(RR(3, -24, 17, 11, 2), '#a9dcf0')}<circle cx="-14" cy="1" r="4" className="k" /><circle cx="14" cy="1" r="4" className="k" /></g>;
export const Panneau = () => G(
  <Around from={2}><path d="M0 88H500V470H0Z" className="t n" fill="#f7e2b8" /><path d="M0 470H500V700H0Z" className="t" fill="#d9c7a4" />{line('M0 88H500')}{line(Array.from({ length: 11 }, (_, i) => `M${i * 50} 470L${i * 90 - 200} 700`).join('') + 'M0 520H500M0 590H500')}{line('M60 88V104M440 88V104', 3)}</Around>,
  <Around from={0}><path d="M10 104H490V330H10Z" className="k" /></Around>,
  <It id="depart">{f('M22 114H236V152H22Z', C.sun)}<text x="150" y="141" fontSize="23" textAnchor="middle" className="mv-paint" fill={INK}>DÉPARTS</text><g transform="translate(56 137)">{f('M-22 4L18 -4Q24 -8 18 -12L6 -10L-10 -20L-15 -18L-6 -8L-16 -6L-22 -11L-26 -9Z', INK, 'k')}</g></It>,
  <It id="arrivee">{f('M246 114H478V152H246Z', C.leaf)}<text x="376" y="141" fontSize="23" textAnchor="middle" className="mv-paint" fill="#ffffff">ARRIVÉES</text><g transform="translate(274 134) rotate(24) scale(.8)">{f('M-22 4L18 -4Q24 -8 18 -12L6 -10L-10 -20L-15 -18L-6 -8L-16 -6L-22 -11L-26 -9Z', INK, 'k')}</g></It>,
  <Around from={1}>{ROWS.map(([a, b], i) => <g key={a}>{cell(22, 162 + i * 40, 78, a, C.sun)}{cell(246, 162 + i * 40, 34, b, C.sun)}</g>)}{cell(290, 242, 188, 'à quai')}{cell(290, 282, 188, '')}</Around>,
  <It id="destination">{['LYON', 'LILLE', 'NANTES', 'NICE'].map((t, i) => cell(108, 162 + i * 40, 130, t))}</It>,
  <It id="alheure">{cell(290, 162, 188, 'à l’heure', '#ffffff', '#2c7a4c')}</It>,
  <It id="retard">{cell(290, 202, 188, 'retard 20 min', '#ffffff', '#c8452e')}</It>,
  /* Below */
  <It id="sortie">{line('M396 330V346M470 330V346', 3)}{f(RR(380, 346, 106, 50, 4), C.leaf)}{f('M394 356H412V388H394Z', '#ffffff')}{f('M398 360H409V388H398Z', C.leaf)}<path d="M438 372H468M458 361L470 372L458 383" className="o" style={{ strokeWidth: 5 }} /><circle cx="427" cy="360" r="4.4" className="f" fill="#ffffff" />{f('M422 366H432L434 378L430 389H424L425 380L420 389H414L421 377Z', '#ffffff')}</It>,
  <It id="aller"><g transform="translate(24 350) rotate(-4)">{f('M0 0H168V25A7 7 0 0 0 168 39V64H0V39A7 7 0 0 0 0 25Z', '#ffffff')}{f('M0 0H168V15H0Z', C.coral)}<path d="M126 15V64" className="l" style={{ strokeDasharray: '3 3' }} />{wagon(30, 54, C.coral, 0.72)}<path d="M58 42H112M102 33L113 42L102 51" className="o" style={{ strokeWidth: 4.6 }} />{line('M134 26H158M134 34H152M134 42H158M134 50H148')}</g></It>,
  <It id="allerretour"><g transform="translate(40 452) rotate(3)">{f('M0 0H168V25A7 7 0 0 0 168 39V64H0V39A7 7 0 0 0 0 25Z', '#ffffff')}{f('M0 0H168V15H0Z', C.sea)}<path d="M126 15V64" className="l" style={{ strokeDasharray: '3 3' }} />{wagon(30, 54, C.sea, 0.72)}<path d="M58 32H112M102 23L113 32L102 41M112 51H58M68 42L57 51L68 60" className="o" style={{ strokeWidth: 4.2 }} />{line('M134 26H158M134 34H152M134 42H158M134 50H148')}</g></It>,
  <It id="correspondance">{f('M224 346H362V470H224Z', '#ffffff')}<path d="M238 366H292V414" className="o rd" style={{ strokeWidth: 8, stroke: C.coral }} /><path d="M292 414H348" className="o rd" style={{ strokeWidth: 8, stroke: C.leaf }} /><circle cx="238" cy="366" r="6" className="f" fill="#ffffff" /><circle cx="348" cy="414" r="6" className="f" fill="#ffffff" /><circle cx="292" cy="414" r="11" className="f" fill={C.sun} />{wagon(330, 382, C.coral, 0.66)}{wagon(256, 454, C.leaf, 0.66)}{line('M230 352H356V464H230Z')}</It>,
  <Around>{man({ look: { ...WHO.karim }, x: 416, y: 566, high: 158, mood: 'smile', pose: { ...{ a: [[-14, -72], [-9, -84]] }, ha: 'fist', head: [0, -9.6], tilt: -12 } })}{man({ look: { ...WHO.leo, cut: 'stripes', top: '#ffffff', more: C.coral, low: C.sea, bare: undefined }, x: 350, y: 568, high: 112, mood: 'oh', pose: { b: [[13, -84], [19, -99]], hb: 'point', head: [0, -9.6], tilt: -14 } })}{f('M446 520H484V562H446Z', C.sun)}{line('M456 520V562M474 520V562M458 520V508H472V520')}</Around>,
  <Pigeon x={452} y={88} s={1.1} flip />,
);
