// 5. Turquoise: noon at the swimming pool, seen from the ten metres.
import { F, P, tone } from './people';
import { At, L, Many, O, R } from './things';

/** Somebody who swims or floats, seen from above. */
const Swimmer = ({ x, y, s = 1, a = 0, ring, skin = 3, cap = 7 }: { x: number; y: number; s?: number; a?: number; ring?: number; skin?: number; cap?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{ring ? <><circle r="13" fill={tone(ring)} /><g fill="#fff">{[0, 90, 180, 270].map(q => <path key={q} d="M-3 -13.500H3L2 -6H-2Z" transform={`rotate(${q})`} />)}</g><circle r="7" fill={tone(4)} /></> : <path d="M-22 -8q8 4 16 0M-22 8q8 -4 16 0" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />}<ellipse rx="11" ry="5.500" fill={tone(cap)} /><path d="M4 -4Q14 -14 20 -8M4 4Q14 14 20 8" stroke={tone(skin)} strokeWidth="4" fill="none" strokeLinecap="round" /><circle cx="9" r="5.500" fill={tone(skin)} /><path d="M9 -5.500A5.500 5.500 0 0 0 9 5.500Q3 5 3 0Q3 -5 9 -5.500Z" fill={tone(cap)} /></g>
);
const Shade = ({ x, y, r = 17, t = 7 }: { x: number; y: number; r?: number; t?: number }) => <g transform={`translate(${x} ${y})`}><ellipse cx="5" cy="6" rx={r} ry={r} fill={tone(5)} opacity=".35" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 0L${r * Math.cos((i * 45 - 22.5) * Math.PI / 180)} ${r * Math.sin((i * 45 - 22.5) * Math.PI / 180)}A${r} ${r} 0 0 1 ${r * Math.cos((i * 45 + 22.5) * Math.PI / 180)} ${r * Math.sin((i * 45 + 22.5) * Math.PI / 180)}Z`} fill={i % 2 ? '#fff' : tone(t)} />)}<circle r="2" fill={tone(9)} /></g>;
export function P05() {
  return (
    <>
      {/* far below: the ground, the pool, and people as big as ants */}
      <R x={-60} y={-20} w={420} h={380} t={2} /><g stroke={tone(3)} strokeWidth="1.500"><Many n={11} make={(_a, _b, _c, i) => <path key={i} d={`M-60 ${-10 + i * 36}L360 ${-60 + i * 36}`} />} /></g>
      <F t={5} d="M-60 96L166 58L238 268L-60 330Z" /><F t={4} d="M-60 106L160 69L228 262L-60 320Z" /><g stroke={tone(6)} strokeWidth="3"><path d="M-60 160L180 122M-60 214L198 172M-60 268L214 218" strokeDasharray="10 6" /></g><g stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".8"><Many n={26} make={(a, b, c, i) => <path key={i} d={`M${-10 + a * 190} ${110 + b * 170}q${4 + c * 5} -4 ${9 + c * 10} 0`} />} /></g>
      <Swimmer x={96} y={112} a={-10} cap={8} skin={6} /><Swimmer x={44} y={146} a={168} cap={6} /><Swimmer x={150} y={164} a={-12} ring={7} skin={8} cap={9} /><Swimmer x={30} y={238} a={-8} ring={1} skin={3} cap={7} /><Swimmer x={118} y={206} s={0.7} a={-100} cap={7} skin={2} />
      <Shade x={26} y={62} t={7} /><Shade x={70} y={42} r={15} t={6} /><Shade x={118} y={30} t={8} r={18} /><Shade x={254} y={132} t={7} r={20} /><Shade x={278} y={206} t={6} r={16} />{[[44, 78, -10], [92, 58, 8], [230, 104, 70], [250, 172, 76], [142, 46, -14]].map(([x, y, a], i) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}><rect x="-10" y="-4.500" width="20" height="9" rx="2" fill={i % 2 ? '#fff' : tone(4)} /><ellipse cx="0" cy="0" rx="6" ry="2.600" fill={tone(i % 2 ? 7 : 8)} /><circle cx="7.500" cy="0" r="2.600" fill={tone(i % 2 ? 6 : 3)} /></g>)}
      {/* the ladder of the tower, and the board */}
      <g><path d="M330 360L262 268M300 372L244 280" stroke={tone(8)} strokeWidth="6" /><F t={7} d="M360 238L176 252L190 276L360 268Z" /><F t={8} d="M190 276L360 268V282L191 288Z" /><F t={6} d="M176 252L190 276V288L176 262Z" /><g stroke={tone(6)} strokeWidth="2"><path d="M212 250l12 24M246 248l10 24" /></g></g>
      <path d="M262 262V170M330 262V164M250 182L360 170" stroke={tone(8)} strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Basile, in his bathing suit, at the very edge; Jeanne waits behind him */}
      <P who="jeanne" x={284} y={274} s={0.98} flip sun={-1} mood="joy" pose={{ near: [-46, 30], far: [70, 86] }} more={{ wear: 'swim', top: 8, hat: undefined, skin: 3, ink: 9 }} />
      <P who="basile" x={204} y={268} s={1.06} flip sun={-1} mood="worry" pose={{ lean: -8, tilt: 12, near: [40, 150], far: [36, 140], legN: [10, -16], legF: [16, -20] }} more={{ wear: 'swim', top: 7 }} />
      {/* a gull at the same height as he is */}
      <At x={70} y={190} s={1.1} turn={-6}><F t={0} d="M0 0Q-18 -18 -46 -12Q-24 -8 -10 6Q0 12 10 6Q28 -8 48 -14Q20 -18 0 0Z" /><F t={3} d="M-46 -12Q-24 -8 -10 6L-4 4Q-20 -12 -46 -12Z" /><path d="M8 2L22 6L10 8Z" fill={tone(8)} /><circle cx="6" cy="2" r="1.500" fill={tone(9)} /></At>
      <O x={74} y={302} rx={26} ry={6} t={5} o={0.45} /><L d="M-60 344Q150 318 360 338" t={3} w={0.1} />
    </>
  );
}
