// Chapter 7: five people and what they do; under them, what is in a purse. 500 x 700.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { FRUIT } from '../fruit';
import { Around, It } from '../it';
import { CAST, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

/** A coin: two metals, its value. */
export const coin = (x: number, y: number, r: number, t: string, gold = false, k?: string) => <g key={k ?? `${x}${y}`} transform={`translate(${x} ${y})`}><ellipse cx="1.5" cy="4" rx={r} ry={r} className="r" fill="#a98a3a" /><circle r={r} className="f" fill={gold ? '#f0c04a' : '#dfe5ee'} /><circle r={r * 0.72} className="t" fill={gold ? '#ffd873' : t === '1' ? '#dfe5ee' : '#ffd873'} /><text y={r * 0.36} fontSize={r * (t.length > 1 ? 0.8 : 1)} textAnchor="middle" className="mv-paint" fill={INK}>{t}</text></g>;
export const NOTE: Record<string, string> = { 5: '#b9c4d2', 10: '#f2a08c', 20: '#8fc0e6', 50: '#f6c06a' };
export const bill = (x: number, y: number, r: number, t: string, k = 1) => <g key={t + x} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>{f('M-52 -28H52V28H-52Z', NOTE[t])}{f('M-46 -22H46V22H-46Z', '#ffffff', 't')}<path d="M-46 14Q-24 -14 -2 14ZM-40 14Q-24 -6 -8 14" className="f" fill={NOTE[t]} /><text x="24" y="9" fontSize="25" textAnchor="middle" className="mv-paint" fill={INK}>{t}</text><text x="-34" y="-8" fontSize="11" textAnchor="middle" className="mv-paint" fill={INK}>€</text></g>;
const at = (id: string, x: number, y: number, k = 1) => <g key={`${id}${x}${y}`} transform={`translate(${x} ${y}) scale(${k})`}>{FRUIT[id]()}</g>;
export const Argent = () => G(
  <Around from={2}><path d="M0 90H500V330H0Z" className="t n" fill="#ffe9b0" /><path d="M0 312H500V350H0Z" className="t" fill="#d9c7a8" />{line('M0 92H500')}</Around>,
  <It id="acheter">{man({ look: WHO.ines, x: 52, y: 334, high: 208, mood: 'smile', pose: { b: [[15, -70], [8, -58]], hb: 'fist', a: [[-13, -67], [-11, -52]] } })}{at('poireau', 44, 224, 1.1)}{at('salade', 70, 226, 0.95)}{f('M28 232H92L84 274H36Z', C.wood)}{line('M31 246H89M34 260H86M46 232L49 274M60 232V274M74 232L71 274')}<path d="M34 232Q60 190 86 232" className="o" style={{ strokeWidth: 3 }} /></It>,
  <It id="vendre">{man({ look: { ...CAST.awa }, x: 152, y: 334, high: 210, mood: 'laugh', pose: { a: [[-15, -78], [-22, -92]], ha: 'flat', b: [[16, -70], [24, -72]], hb: 'fist' } })}{f('M190 174H214L212 214H192Z', '#e3b77f')}{at('carotte', 202, 172, 0.8)}{f('M112 268H200V334H112Z', C.leaf)}{f('M108 260H204V270H108Z', C.wood, 't')}{[122, 142, 162, 182].map(x => at('pomme', x, 254, 0.75))}</It>,
  <It id="payer">{man({ look: { ...CAST.emil }, x: 254, y: 334, high: 210, mood: 'calm', pose: { b: [[15, -72], [24, -78]], hb: 'fist', a: [[-13, -67], [-12, -52]] } })}{bill(312, 164, -8, '20', 0.42)}</It>,
  <It id="peser">{man({ look: { ...CAST.paul, cut: 'overall', top: C.leaf, more: '#ffffff', low: C.leaf }, x: 350, y: 334, high: 210, mood: 'calm', pose: { a: [[-14, -68], [-2, -62]], b: [[14, -68], [18, -60]], hb: 'flat' } })}{f('M330 252H400V334H330Z', C.brick)}{f('M346 226H386V252H346Z', C.stone)}{f('M334 220H398L390 228H342Z', '#ffffff')}{at('tomate', 354, 212, 0.75)}{at('tomate', 372, 211, 0.75)}{f('M354 232H378V244H354Z', '#cfeaf5')}</It>,
  <It id="compter">{man({ look: { ...WHO.leo, cut: 'stripes', top: '#ffffff', more: C.coral, low: C.sea }, x: 446, y: 334, high: 158, mood: 'smile', pose: { a: [[-13, -70], [-4, -72]], b: [[13, -72], [8, -80]], ha: 'flat', hb: 'point', tilt: 8 } })}<text x="446" y="146" fontSize="21" textAnchor="middle" className="mv-paint" fill={C.coral}>1, 2, 3…</text></It>,
  /* The table */
  <Around from={3}><path d="M0 344H500V700H0Z" className="t" fill="#9fc9e4" />{line(Array.from({ length: 9 }, (_, i) => `M${i * 62} 344L${i * 62 - 60 + i * 14} 700`).join('') + 'M0 420H500M0 506H500M0 600H500')}</Around>,
  <It id="portemonnaie">{f('M26 412Q28 392 56 392H136Q164 392 166 412L176 462Q176 480 158 480H34Q16 480 16 462Z', C.coral)}{f('M30 400Q96 380 162 400L160 412Q96 394 32 412Z', '#d9a92e')}<circle cx="90" cy="386" r="6" className="f" fill={C.sun} /><circle cx="102" cy="386" r="6" className="f" fill={C.sun} />{line('M30 430Q96 444 162 430')}</It>,
  <It id="billet">{bill(250, 404, -10, '20', 1.02)}{bill(268, 446, 6, '10', 1.02)}</It>,
  <It id="carte">{f('M350 372H468Q476 372 476 380V444Q476 452 468 452H350Q342 452 342 444V380Q342 372 350 372Z', '#7a5aa8')}{f('M342 386H476V402H342Z', INK)}{f('M356 414H382V434H356Z', C.sun)}{line('M356 424H382M369 414V434M400 440H462', 1.3)}</It>,
  <It id="piece">{coin(58, 528, 29, '2')}</It>,
  <It id="monnaie">{coin(128, 516, 20, '50', true)}{coin(162, 540, 18, '20', true)}{coin(126, 554, 15, '10', true)}{coin(196, 514, 17, '20', true)}{coin(204, 548, 13, '5', true)}</It>,
  <It id="ticket"><path d="M252 496H322V566l-9 -6l-9 6l-9 -6l-8 6l-9 -6l-9 6l-9 -6l-8 6Z" className="f" fill="#ffffff" />{line('M262 510H296M262 522H290M262 534H298M306 510H314M306 522H314M306 534H314M262 546H314', 1.3)}</It>,
  <It id="prix">{f('M360 500L388 480H476V546H388L360 526Z', C.sun)}<circle cx="380" cy="513" r="6" className="f" fill="#ffffff" /><path d="M374 513Q350 520 344 556" className="o" /><text x="434" y="524" fontSize="31" textAnchor="middle" className="mv-paint" fill={INK}>5 €</text></It>,
  <Pigeon x={440} y={92} s={1.2} flip />,
);
