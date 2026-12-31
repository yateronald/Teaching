// 2. Green: a campsite, on the third day of rain.
import { F, P, tone } from './people';
import { At, L, Many, O, Pan, R } from './things';

export const Fir = ({ x, y, s = 1, t = 7 }: { x: number; y: number; s?: number; t?: number }) => (
  <At x={x} y={y} s={s}><R x={-4} y={-14} w={8} h={14} t={9} />{[0, 1, 2, 3].map(i => <g key={i}><F t={t} d={`M0 ${-128 + i * 14}L${22 + i * 8} ${-62 + i * 16}Q${10 + i * 3} ${-58 + i * 16} 0 ${-62 + i * 16}Q${-10 - i * 3} ${-58 + i * 16} ${-22 - i * 8} ${-62 + i * 16}Z`} /><F t={t + 1} d={`M0 ${-128 + i * 14}L${-22 - i * 8} ${-62 + i * 16}Q${-10 - i * 3} ${-58 + i * 16} 0 ${-62 + i * 16}Q${-6} ${-90 + i * 14} 0 ${-128 + i * 14}Z`} /></g>)}</At>
);
export const Rain = ({ n = 60, t = 1, o = 0.6 }: { n?: number; t?: number; o?: number }) => <g stroke={tone(t)} strokeWidth="1.300" strokeLinecap="round" opacity={o}><Many n={n} make={(a, b, c, i) => <path key={i} d={`M${-40 + a * 380} ${b * 320}l${-5 - c * 4} ${16 + c * 14}`} />} /></g>;
/** Two slopes of cloth and the dark inside. */
const Tent = ({ t = 3, inside = 8 }: { t?: number; inside?: number }) => (
  <g>
    <F t={t + 2} d="M-96 0L-40 -112L36 -112L-14 0Z" /><F t={t + 1} d="M-96 0L-40 -112L-32 -112L-84 0Z" /><F t={t} d="M36 -112L100 0H-28Z" /><F t={inside} d="M36 -98L66 0H4Z" /><F t={t + 1} d="M36 -98L4 0H-6Q26 -50 36 -98ZM36 -98L66 0H80Q46 -50 36 -98Z" />
    <L d="M36 -112L56 -128M-40 -112L-62 -132M100 0L122 10M-96 0L-118 8" t={2} w={1.4} /><path d="M10 -112Q14 -100 4 -96" fill="none" stroke={tone(t)} strokeWidth="1.200" />
  </g>
);
export function P02() {
  return (
    <>
      <R x={-60} y={-20} w={420} h={370} t={4} /><F t={3} d="M-60 -20H360V72Q300 92 240 76T120 84T-60 70Z" />
      {[[30, 34, 1.5], [128, 22, 1.8], [236, 36, 1.6], [312, 18, 1.4]].map(([x, y, s]) => <At key={x} x={x} y={y} s={s}><F t={2} d="M-40 0Q-52 -2 -48 -13Q-40 -22 -29 -16Q-24 -34 -4 -32Q12 -30 15 -17Q28 -24 38 -13Q46 -2 34 0Z" /></At>)}
      <F t={5} d="M-60 156Q-10 104 50 128T170 112T360 130V240H-60Z" /><F t={6} d="M-60 178Q30 146 110 164T360 152V240H-60Z" />
      {[[-8, 208, 1.1, 7], [34, 204, 0.86, 6], [272, 206, 1.18, 7], [316, 210, 1, 6], [236, 200, 0.76, 6]].map(([x, y, s, t]) => <Fir key={x} x={x} y={y} s={s} t={t} />)}
      <F t={5} d="M-60 200Q120 188 360 202V360H-60Z" /><F t={6} d="M-60 282Q120 262 360 288V360H-60Z" />
      {/* the washing that will never be dry */}
      <L d="M14 150Q60 164 112 146" t={9} w={1.4} /><F t={1} d="M34 155V174Q34 180 42 180L50 180Q52 176 46 173V157Z" /><F t={2} d="M60 157V176Q60 182 68 182L76 182Q78 178 72 175V158Z" /><F t={8} d="M88 154L84 178H98L100 151Z" />{[39, 66, 91].map((x, i) => <path key={x} d={`M${x} ${188 + i * 4}q-2.500 5 0 7q2.500 -2 0 -7Z`} fill={tone(1)} />)}
      <At x={172} y={250} s={1.12}><Tent t={2} inside={8} /></At>
      {/* a lamp in the tent, a hole in its roof */}
      <F t={5} d="M212 148L242 250H184Z" o={0.9} /><circle cx="213" cy="182" r="7" fill="#fff" /><L d="M213 142V175" t={9} w={1.2} />
      {/* puddles */}
      {[[60, 300, 46], [250, 312, 52], [150, 326, 30]].map(([x, y, r]) => <g key={x}><O x={x} y={y} rx={r} ry={r * 0.17} t={3} /><O x={x - 6} y={y - 1} rx={r * 0.4} ry={r * 0.06} t={1} /><ellipse cx={x + r * 0.4} cy={y + 1} rx={r * 0.22} ry={r * 0.045} fill="none" stroke="#fff" strokeWidth="1" /></g>)}
      {/* Inès, in her raincoat, laughs; Basile, on his folding chair, does not */}
      <P who="ines" x={62} y={296} s={0.98} mood="joy" pose={{ near: [30, 92], far: [40, 112], legN: [-4, 0], legF: [7, 0] }} more={{ hat: 'hood', hatT: 2, wear: 'coat', top: 2, under: 7, legs: 8, shoes: 8, phones: undefined, hair: 'braid' }} inFar={<g transform="translate(6 -4) rotate(68)"><Pan t={8} /></g>} />
      <L d="M176 300L212 262M212 300L176 262M172 264H216M172 264L166 224" t={9} w={3.2} />
      <P who="basile" x={196} y={300} s={1.04} hips={36} mood="tired" pose={{ lean: 6, tilt: 8, near: [28, 118], far: [30, 96], legN: [80, -78], legF: [88, -80] }} inNear={<><R x={-2} y={-13} w={12} h={14} t={0} r={2} /><path d="M10 -9q6 2 0 8" fill="none" stroke="#fff" strokeWidth="2" /></>} />
      {/* his umbrella has seen better days */}
      <L d="M222 252L236 152" t={9} w={2.4} /><g transform="rotate(9 236 152)"><F t={8} d="M180 160Q190 112 236 108Q282 112 292 160Q278 150 264 160Q250 150 236 160Q222 150 208 160Q194 150 180 160Z" /><F t={9} d="M180 160Q190 112 236 108Q208 124 208 160Q194 150 180 160Z" /><F t={2} d="M246 124L258 130L252 140L243 134Z" /></g>
      <path d="M252 140q-3 6 0 9q3 -3 0 -9ZM240 176q-3 6 0 9q3 -3 0 -9ZM243 216q-3 6 0 9q3 -3 0 -9Z" fill="#fff" />
      {/* grass */}
      <g fill={tone(8)}><Many n={34} make={(a, b, c, i) => <path key={i} d={`M${-20 + i * 10.4} 338q${-4 - a * 5} ${-14 - b * 18} ${-7 + c * 14} ${-22 - b * 18}q2 ${12} 6 ${40}Z`} />} /></g><g fill={tone(7)}><Many n={26} make={(a, b, c, i) => <path key={i} d={`M${-14 + i * 13.4} 340q${4 + a * 5} ${-10 - b * 12} ${8 - c * 14} ${-18 - b * 12}q-6 ${10} -8 ${30}Z`} />} /></g>
      <Rain n={74} />
    </>
  );
}
