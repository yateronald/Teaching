// 2. The window of the kitchen: Zélie passes by in the street, and follows her nose.
import { C, view, type P3 } from '../axo';
import { baguette, bowl, croissant, cup, moka, plate } from '../food';
import { far, rowsOf } from '../far';
import { Around } from '../it';
import { Person, WHO } from '../people';
import { box, flat, line, mark, O, put, R, rod, words } from '../solid';
import * as T from '../things';
import { Pigeon } from '../town';

const V = view(9, 24, 334, 54, 408), W = 1.18, H = 1.2, SILL = 0;
const TOWN = rowsOf({ w: 500, from: 212, rows: 7, seed: 61 });
const at = (x: number, y: number, z: number) => { const [a, b] = V.p(x, y, z); return { x: a, y: b }; };
const hole = V.poly([[0, 0, SILL], [W, 0, SILL], [W, 0, H], [0, 0, H]]);
const steamy = (d: string) => <><path d={d} className="o" style={{ strokeWidth: 15 }} /><path d={d} className="o" style={{ strokeWidth: 12, stroke: '#ffffff' }} /></>;
/** The tiles of the wall, around the window. */
const tile = () => { let d = ''; for (let i = -5; i < 24; i++) { const x = i * 12 - 7; d += x > -8 && x < 126 ? `M${x} -60L${x} -7M${x} 125L${x} 190` : `M${x} -60L${x} 190`; } for (let j = -5; j < 16; j++) { const y = j * 12 - 7; d += y > -8 && y < 126 ? `M-60 ${y}L-7 ${y}M125 ${y}L240 ${y}` : `M-60 ${y}L240 ${y}`; } return d; };
const w0: P3 = [0, 0.02, H];
export const Cafe = ({ on }: { on: boolean }) => (
  <>
    {far({ w: 500, h: 700, town: TOWN, sea: 190, sun: [118, 176, 58], clouds: [], boats: [[210, 200, 0.8, C.coral], [262, 198, 0.7, C.leaf]] })}
    <Around><Person look={WHO.zelie} {...at(0.86, -0.42, -1.12)} high={440} shadow={false} flip pose={{ n: [2, -83], h: [0, -49], head: [2.4, -9], tilt: -9, a: [[-13, -66], [-6, -54]], b: [[13, -68], [6, -56]], ha: 'flat', hb: 'flat' }} mood="sleep" /></Around>
    {/* The wall, and its hole */}
    <path d={`M-10 -10H510V710H-10Z${hole}`} fillRule="evenodd" className="f" fill="#ffe9a8" />
    <path d={`${V.on('f', [0, 0, H], tile())}`} className="l" style={{ stroke: '#d9b04f' }} />
    <path d={V.poly([[0, 0, SILL], [W, 0, SILL], [W, -0.14, SILL], [0, -0.14, SILL]])} className="t" fill="#ffffff" />
    <path d={V.poly([[0, 0, SILL], [0, -0.14, SILL], [0, -0.14, H], [0, 0, H]])} className="r" fill="#dfe5f2" />
    {line(hole)}
    <Around>
      {put(V, 'f', [-0.07, 0.01, H + 0.07], `${R(0, 0, 132, 7)}`, '#ffffff')}{put(V, 'f', [-0.07, 0.01, H], R(0, 0, 7, 124), '#ffffff')}{put(V, 'f', [W, 0.01, H], R(0, 0, 7, 124), '#ffffff')}
      {box(V, -0.12, 0, SILL - 0.05, W + 0.24, 0.12, 0.05, '#ffffff')}
    </Around>
    {/* The blind, that has been painted */}
    <Around>
      {rod(V, [-0.05, 0.05, H + 0.01], [W + 0.05, 0.05, H + 0.01], 0.055, C.wood)}
      {flat(V.on('f', w0, 'M2 0L116 0L116 56Q106 60 97 56Q87 60 78 56Q68 60 59 56Q49 60 40 56Q30 60 21 56Q11 60 2 56Z'), '#ffffff', 'f')}
      {put(V, 'f', w0, 'M2 51L116 51L116 56Q106 60 97 56Q87 60 78 56Q68 60 59 56Q49 60 40 56Q30 60 21 56Q11 60 2 56Z', C.coral)}
      {line(V.on('f', w0, 'M59 56L59 72'))}{put(V, 'f', w0, O(59, 74, 2.2), C.sun)}
    </Around>
    <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
      <g className="is-done">{words(V, 'f', [0.06, 0.03, H - 0.235], 'Ça', 24, C.sea, { anchor: 'start', spacing: -0.8 })}</g>
      {words(V, 'f', [0.44, 0.03, H - 0.235], 'sent', 24, C.sea, { anchor: 'start', spacing: -0.8 })}
      {words(V, 'f', [0.1, 0.03, H - 0.465], 'le café', 24, C.coral, { anchor: 'start', spacing: -0.6 })}
    </g>
    {/* What is on the worktop */}
    <Around from={3}>
      {box(V, -0.6, 0.16, -0.34, 3, 0.62, 0.05, '#ffffff')}{box(V, -0.6, 0.18, -1.4, 3, 0.58, 1.06, C.leaf)}{mark(V, 'f', [-0.6, 0.76, -0.34], `${R(8, 8, 58, 80)}${R(74, 8, 58, 80)}${R(140, 8, 58, 80)}`)}
      {[0.2, 0.86].map(x => <g key={x}>{rod(V, [x, 0.79, -0.42], [x + 0.14, 0.79, -0.42], 0.018, '#ffffff')}</g>)}
      {T.plant(V, 1.08, 0.06, SILL, 0.24, C.leaf, C.brick)}
      
      {moka(V, 0.44, 0.42, -0.29, '#b9c4d2')}
      {plate(V, 0.76, 0.5, -0.29, 0.085)}{cup(V, 0.76, 0.5, -0.275, C.coral, '#4a2c1c', 0.05, 0.07)}
      {bowl(V, 0.12, 0.5, -0.29, 0.085, 0.085, C.sea, '#ffffff', '#c79262')}
      {baguette(V, 1.1, 0.36, -0.29, -14, 52)}{croissant(V, 1.12, 0.58, -0.29, 12, 1)}
    </Around>
    {(() => { const [x, y] = V.p(0.36, 0.42, -0.08), [a, b] = V.p(0.72, 0, 0.36); return steamy(`M${x} ${y}C${x - 34} ${y - 40} ${x + 44} ${y - 62} ${x + 6} ${y - 108}S${a - 46} ${b + 44} ${a} ${b}`); })()}
    <Pigeon {...at(0.2, 0.05, SILL)} s={1.9} />
  </>
);
