// Chapter 8: a computer as big as a house, and those who live in it. 500 x 700.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around, It } from '../it';
import { CAST, WHO } from '../people';
import { G, line, RR } from '../solid';
import { Pigeon } from '../town';

const KEYS = ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN,;:!'], keyAt = (r: number, i: number) => { const w = 38.4 + r * 2.6, x = 36 - r * 13 + i * (w + 4), y = 424 + r * 37; return [x, y, w, 31] as const; };
const key = (r: number, i: number, c = '#ffffff') => { const [x, y, w, h] = keyAt(r, i); return <g key={`${r}${i}`}>{f(RR(x, y + 5, w, h, 5), '#b5c1d0', 'r')}{f(RR(x, y, w, h, 5), c)}<text x={x + w / 2} y={y + 21} fontSize="16" textAnchor="middle" className="mv-paint" fill={INK}>{KEYS[r][i]}</text></g>; };
const env = (x: number, y: number, k = 1, c = '#ffffff', r = 0) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>{f('M-28 -19H28V19H-28Z', c)}<path d="M-28 -19L0 4L28 -19M-28 19L-8 -2M28 19L8 -2" className="o" /></g>;
export const Ecran = () => G(
  <Around from={2}><path d="M0 88H500V700H0Z" className="t n" fill="#e2d8f5" /><path d="M0 388H500V700H0Z" className="t" fill="#c9b6e6" /></Around>,
  /* The screen */
  <Around from={0}>{f('M202 372H298L312 412H188Z', '#b5c1d0', 'r')}</Around>,
  <It id="ecran">{f(RR(16, 94, 468, 284, 12), '#3a4568')}{f('M30 108H470V360H30Z', '#8fd3ec')}{f('M30 300Q120 262 220 296T470 280V360H30Z', C.leaf)}{f('M30 330Q160 300 280 332T470 322V360H30Z', C.meadow)}<circle cx="250" cy="369" r="3.4" className="f" fill="#ffffff" /></It>,
  /* A page of the web */
  <It id="site">{f(RR(44, 120, 214, 156, 6), '#ffffff')}{f('M44 126Q44 120 50 120H252Q258 120 258 126V142H44Z', C.sea)}{[0, 1, 2].map(i => <circle key={i} cx={56 + i * 12} cy={131} r="3.6" className="f" fill={[C.coral, C.sun, C.meadow][i]} />)}{f(RR(96, 125, 152, 12, 5), '#ffffff')}<text x="104" y="134.4" fontSize="9.4" className="mv-paint" fill={INK}>www.ville-aux-mots.fr</text>{f('M56 154H150V214H56Z', C.sun)}<text x="103" y="192" fontSize="23" textAnchor="middle" className="mv-paint" fill="#ffffff">La ville</text>{line('M162 158H244M162 168H244M162 178H220M162 194H244M162 204H232M56 226H244M56 236H200')}{f(RR(56, 248, 58, 17, 4), C.coral)}{f(RR(122, 248, 58, 17, 4), C.leaf)}</It>,
  <It id="motdepasse">{f(RR(278, 120, 176, 74, 6), '#ffffff')}<path d="M296 158V146A10 10 0 0 1 316 146V158" className="o" style={{ strokeWidth: 4 }} />{f(RR(288, 156, 36, 28, 4), C.sun)}<path d="M306 166v8" className="o" style={{ strokeWidth: 3 }} />{f(RR(336, 148, 106, 24, 4), '#eef2f7')}{[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={348 + i * 13} cy="160" r="4" className="k" />)}</It>,
  <It id="message">{f(RR(278, 206, 176, 72, 6), '#ffffff')}{env(310, 240, 0.78, '#cfe6f8')}<circle cx="332" cy="224" r="9" className="f" fill={C.coral} /><text x="332" y="228.6" fontSize="12.5" textAnchor="middle" className="mv-paint" fill="#ffffff">1</text><text x="348" y="238" fontSize="14" className="mv-paint" fill={INK}>Zélie</text>{line('M348 248H442M348 258H424')}</It>,
  /* Those who live in it */
  <It id="fichier">{man({ look: CAST.hugo, x: 78, y: 352, high: 82, mood: 'smile', pose: { a: [[-13, -90], [-8, -104]], b: [[13, -90], [9, -104]], ha: 'flat', hb: 'flat' } })}{f('M44 226H92L108 242V270H44Z', '#ffffff')}{f('M92 226V242H108Z', C.stone)}{line('M52 238H84M52 247H98M52 256H98')}{f('M52 260H76V268H52Z', C.coral)}</It>,
  <It id="effacer">{man({ look: WHO.leo, x: 186, y: 350, high: 78, mood: 'smile', pose: { a: [[-12, -70], [2, -64]], b: [[14, -72], [20, -70]], ha: 'fist', hb: 'fist' } })}{f('M194 286L216 274L228 296L206 308Z', '#ffffff')}{f('M194 286L205 280L217 302L206 308Z', C.rose)}{f('M212 306q16 -12 40 -2q18 10 2 20q-26 10 -42 -2z', '#ffffff', 't')}</It>,
  <It id="envoyer">{man({ look: WHO.zelie, x: 330, y: 354, high: 88, mood: 'laugh', pose: { b: [[15, -86], [23, -98]], hb: 'flat', a: [[-14, -74], [-20, -66]] } })}{env(394, 282, 0.72, '#ffffff', -16)}<path d="M358 300Q372 300 380 292M352 288Q362 288 370 284M362 312Q378 314 392 304" className="o" /></It>,
  /* The keyboard */
  <It id="clavier">{f('M22 414H470L496 548H-4Z', '#dfe6ee')}{f('M-4 548H496V560H-4Z', '#aebccd', 'r')}{KEYS.map((l, r) => [...l].map((_, i) => (r === 1 && i === 5 ? null : key(r, i))))}{f(RR(92, 534, 268, 12, 4), '#ffffff')}</It>,
  <It id="touche">{key(1, 5, C.sun)}{man({ look: WHO.karim, x: 246, y: 474, high: 92, mood: 'laugh', pose: { a: [[-15, -86], [-22, -98]], b: [[15, -86], [22, -98]], ha: 'flat', hb: 'flat', l: [[-11, -34], [-8, -12]], m: [[10, -34], [12, -14]] } })}{line('M228 474l-10 5M264 474l12 5M246 482v7', 1.8)}</It>,
  /* The mouse */
  <It id="souris">{<path d="M448 470C452 440 470 430 500 426" className="o" style={{ strokeWidth: 3.4 }} />}{f('M392 544C388 494 412 470 446 470C480 470 500 496 496 544C492 580 396 580 392 544Z', '#ffffff')}{f('M392 520C394 488 416 470 444 470V520Z', C.stone)}{f(RR(438, 482, 12, 24, 6), INK)}{line('M392 520H497M444 470V520')}</It>,
  <It id="cliquer">{man({ look: CAST.lola, x: 418, y: 506, high: 88, mood: 'laugh', pose: { a: [[-15, -84], [-20, -96]], b: [[15, -84], [21, -96]], ha: 'flat', hb: 'flat' } })}{line('M396 500l-9 -4M398 510l-10 2M440 500l7 -5', 1.8)}</It>,
  <It id="cleusb">{man({ look: { ...CAST.tom }, x: 40, y: 570, high: 98, mood: 'smile', pose: { a: [[-13, -80], [-6, -92]], b: [[13, -80], [20, -90]], ha: 'flat', hb: 'flat' } })}{<g transform="translate(50 470) rotate(-5)">{f(RR(-46, -15, 78, 27, 5), C.coral)}{f('M32 -10H58V7H32Z', C.stone)}{line('M39 -5h6M39 2h6')}<circle cx="-32" cy="-1.5" r="4" className="f" fill="#ffffff" /></g>}</It>,
  <Pigeon x={438} y={94} s={1.2} flip />,
);
