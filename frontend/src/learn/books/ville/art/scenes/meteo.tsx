// Chapter 13: the weather on television. 500 x 700.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around, It } from '../it';
import { CAST } from '../people';
import { cloud, flake, gust, rain, sunny } from '../sky';
import { G, line } from '../solid';
import { outline } from './france';

const W = '#ffffff';
/** A thermometer: how far it is filled, and its colour. */
const heat = (x: number, y: number, t: number, c: string) => <g transform={`translate(${x} ${y})`}>{f('M-8 -58A8 8 0 0 1 8 -58V-8A15 15 0 1 1 -8 -8Z', W)}<path d={`M0 4V${-56 * t}`} className="o rd" style={{ strokeWidth: 7, stroke: c }} /><circle cx="0" cy="4" r="9" className="f" fill={c} />{line('M8 -52h6M8 -40h6M8 -28h6M8 -16h6')}</g>;
export const Meteo = () => G(
  <It id="meteo" box="0 92 500 480"><path d="M0 92H500V700H0Z" className="t n" fill="#39539c" /><path d="M0 92H500" className="o" /><path d="M10 104H490V560H10Z" className="f" fill="#a9dcf0" /></It>,
  <Around from={1}><g transform="translate(46 44.6) scale(.84)">{outline().map((d, i) => <path key={i} d={d} className="f" fill="#dcefc0" />)}</g></Around>,
  <g transform="translate(18.6 -12) scale(.913)">
  <It id="brouillard"><g transform="translate(258 158)">{cloud(0, 0, 0.9, '#e6ebf1')}<path d="M-52 20H32M-38 32H50M-52 44H24" className="o" style={{ strokeWidth: 8 }} /><path d="M-52 20H32M-38 32H50M-52 44H24" className="o rd" style={{ strokeWidth: 5, stroke: '#e6ebf1' }} /></g></It>
  <It id="tempete"><g transform="translate(66 176)"><path d="M-46 34Q-34 -20 2 -26Q34 -28 34 -2Q32 12 20 10Q24 -4 10 -6Q-8 -4 -4 20Q2 40 40 38V54H-50V34Z" className="f" fill="#2f78b8" />{line('M-34 34Q-24 -2 2 -12M-40 46Q-10 40 30 47', 2)}<path d="M20 10l6 8M34 -2l10 4M2 -26l-4 -10M26 -22l8 -8" className="o" style={{ strokeWidth: 2.4 }} /></g></It>
  <It id="pleut"><g transform="translate(130 238)">{rain(-34, 14, 62, 30, 11, 4, 1.1)}{cloud(0, 0, 0.94, '#9fb0c8')}</g></It>
  <It id="froid"><g>{heat(404, 262, 0.22, C.sea)}{flake(376, 214, 10, 0, 2)}</g></It>
  <It id="ilneige"><g transform="translate(344 386)">{f('M-44 34L-14 -22L2 4L16 -16L46 34Z', '#8f9fc0')}{f('M-26 0L-14 -22L0 2L-8 -2L-14 6L-18 -1ZM6 -2L16 -16L30 6L20 2L14 8Z', W)}{cloud(4, -44, 0.72)}{flake(-22, -22, 7, 0, 1.8)}{flake(6, -16, 7, 10, 1.8)}{flake(34, -22, 7, 0, 1.8)}</g></It>
  <It id="ventx"><g>{gust(196, 322, 0.72, 2.6)}</g></It>
  <It id="chaud">{heat(152, 460, 0.96, C.coral)}<g>{line('M176 412q7 -8 0 -16M188 416q7 -8 0 -16M176 440q7 -8 0 -16', 2.4)}</g></It>
  <It id="beau">{sunny(272, 470, 26)}</It>
  </g>,
  <Around from={2}>{man({ look: { ...CAST.lin, hair: 'bob', top: C.coral, low: C.coral, shoes: INK }, x: 62, y: 590, high: 250, mood: 'smile', pose: { b: [[14, -74], [27, -80]], hb: 'flat' } })}</Around>,
  <It id="degre"><g transform="translate(428 452)">{f('M-36 -24H40V26H-36Z', W)}<text x="-2" y="13" fontSize="36" textAnchor="middle" className="mv-paint" fill={C.coral}>32</text><circle cx="28" cy="-11" r="5" className="o" style={{ strokeWidth: 4 }} /><circle cx="28" cy="-11" r="5" className="o rd" style={{ strokeWidth: 2, stroke: C.coral }} /></g></It>,
);
