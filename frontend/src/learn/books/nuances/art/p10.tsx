// 10. Lilac: the neighbours' party in the courtyard, under the wisteria.
import { wob } from './geo';
import { F, P, tone } from './people';
import { At, Bottle, Bread, Glass, L, Many, O, Plate, R } from './things';

/** One bunch of wisteria hanging from 0 0. */
export const Bunch = ({ t = 5, n = 1, h = 44 }: { t?: number; n?: number; h?: number }) => <g>{Array.from({ length: 15 }, (_, i) => { const k = i / 15, w = (1 - k) * 10.5 + 1; return <circle key={i} cx={(wob(i, n) * 2 - 1) * w} cy={k * h} r={4.5 - k * 2.2} fill={tone(t - (i % 3 === 0 ? 1 : 0) + (i % 5 === 0 ? 1 : 0))} />; })}</g>;
export const Leaves = ({ x0 = -20, x1 = 320, y = 0, t = 7, n = 60, deep = 26 }: { x0?: number; x1?: number; y?: number; t?: number; n?: number; deep?: number }) => <g><Many n={n} make={(a, b, c, i) => <path key={i} d="M0 0Q-5 -7 0 -16Q5 -7 0 0Z" fill={tone(t + (i % 2))} transform={`translate(${x0 + a * (x1 - x0)} ${y + b * deep}) rotate(${90 + c * 180}) scale(${0.8 + c * 0.7})`} />} /></g>;
/** A cake on its stand; `cut`: a slice is missing. */
export const Cake = ({ t = 5, cut }: { t?: number; cut?: boolean }) => (
  <g><F t={7} d="M-4 -12H4L7 0H-7Z" /><O x={0} y={-13} rx={34} ry={6} t={2} /><F t={t} d="M-27 -16V-36Q0 -44 27 -36V-16Q0 -9 -27 -16Z" /><F t={t + 1} d="M-27 -26Q0 -19 27 -26V-22Q0 -15 -27 -22Z" /><O x={0} y={-36} rx={27} ry={6.5} t={1} />{[-16, -5, 7, 17].map(x => <circle key={x} cx={x} cy={-40 - (x % 2 ? 1 : 0)} r="3.200" fill={tone(8)} />)}{cut && <F t={8} d="M4 -36L27 -36V-16Q18 -12.500 8 -12.600Z" />}</g>
);
export const Lantern = ({ t = 2 }: { t?: number }) => <g><L d="M0 -14V0" t={9} w={1} /><F t={t} d="M-8 0H8Q13 9 8 18H-8Q-13 9 -8 0Z" /><path d="M-4 0Q-7 9 -4 18M4 0Q7 9 4 18" stroke={tone(t + 2)} strokeWidth="1" fill="none" /><R x={-6} y={-2} w={12} h={3} t={8} /><R x={-6} y={17} w={12} h={3} t={8} /></g>;
export function P10() {
  return (
    <>
      <R x={-60} y={-20} w={420} h={380} t={4} />
      {/* the houses round the courtyard */}
      <R x={-60} y={-20} w={172} h={260} t={3} /><R x={112} y={10} w={96} h={230} t={2} /><R x={208} y={-20} w={160} h={260} t={4} />
      {[[24, 74, 7], [70, 74, 1], [24, 132, 1], [70, 132, 7], [136, 86, 1], [176, 86, 6], [136, 138, 6], [236, 80, 1], [276, 80, 7], [236, 136, 7], [276, 136, 1]].map(([x, y, t]) => <g key={`${x}${y}`}><R x={x - 9} y={y - 16} w={18} h={30} t={t} /><path d={`M${x} ${y - 16}V${y + 14}M${x - 9} ${y - 2}H${x + 9}`} stroke={tone(4)} strokeWidth="1.400" /><R x={x - 17} y={y - 16} w={7} h={30} t={6} /><R x={x + 10} y={y - 16} w={7} h={30} t={6} /></g>)}<F t={8} d="M164 190V150Q164 134 178 134Q192 134 192 150V190Z" />
      <R x={-60} y={190} w={420} h={170} t={5} /><g fill={tone(4)}><Many n={44} make={(a, b, c, i) => <ellipse key={i} cx={-20 + a * 340} cy={198 + b * 110} rx={6 + c * 8} ry={1.6 + c * 1.6} />} /></g>
      {/* the pergola and its wisteria */}
      <g stroke={tone(9)} strokeWidth="5"><path d="M10 262V-20M290 262V-20" /></g><L d="M10 250Q24 160 6 90T20 -20M290 250Q276 170 296 100T284 -20" t={8} w={4} /><R x={-60} y={8} w={420} h={6} t={8} /><Leaves x0={-40} x1={340} y={-14} deep={44} n={80} t={7} />
      <Many n={21} make={(a, b, c, i) => <At key={i} x={-14 + i * 16.2} y={16 + b * 22} s={0.9 + c * 0.5}><Bunch t={[5, 6, 3, 5, 2][i % 5]} n={i} h={40 + a * 24} /></At>} />
      {[[58, 74], [120, 88], [186, 86], [246, 72]].map(([x, y], i) => <At key={x} x={x} y={y} s={0.9}><Lantern t={i % 2 ? 1 : 2} /></At>)}<L d="M10 52Q150 100 290 48" t={8} w={1.2} />
      {/* they dance at the back */}
      <P who="garance" x={166} y={226} s={0.6} mood="love" pose={{ near: [70, 106], far: [96, 128], legN: [-6, 0], legF: [14, -20], foot: [0, 24] }} more={{ wear: 'dress', top: 7, skin: 3, scarf: undefined }} /><P who="diallo" x={200} y={226} s={0.62} flip sun={-1} mood="joy" pose={{ near: [60, 96], far: [96, 128], legN: [-10, 0], legF: [10, 0] }} more={{ top: 8, skin: 8, hatT: 2 }} />
      {/* Leo and Mei have forgotten everybody */}
      <P who="mei" x={40} y={244} s={0.74} mood="love" pose={{ lean: 4, near: [10, 60], far: [40, 90], legN: [-5, 0], legF: [8, 0] }} more={{ top: 1, skin: 2 }} /><P who="leo" x={74} y={244} s={0.76} flip sun={-1} mood="smile" pose={{ lean: 4, near: [10, 60], far: [40, 90], legN: [-5, 0], legF: [8, 0] }} more={{ top: 8, skin: 3 }} />
      {/* Rosa brings the cake, Basile holds out his plate */}
      <P who="rosa" x={116} y={296} s={1.02} mood="joy" pose={{ near: [34, 88], far: [46, 92] }} more={{ top: 1, under: 7, skin: 5, hatT: 8 }} />
      <P who="basile" x={254} y={296} s={1.04} flip sun={-1} mood="calm" pose={{ near: [30, 84], far: [20, 60] }} inNear={<g transform="translate(8 -2) scale(.8)"><Plate t={0} food={0} /></g>} />
      <At x={172} y={222} s={0.92}><Cake t={5} cut /></At>
      {/* the table */}
      <F t={1} d="M-60 262H360V360H-60Z" /><F t={2} d="M-60 262H360V268H-60ZM20 268L10 360H34ZM92 268L88 360H110ZM166 268L166 360H188ZM236 268L240 360H262ZM300 268L314 360H336Z" />
      <At x={20} y={263} s={0.9}><Glass t={6} /></At><At x={44} y={264} s={0.92}><Bottle t={8} /></At><At x={82} y={262} s={0.86}><Bread t={5} /></At><At x={206} y={263} s={0.9}><Glass t={6} /></At><At x={282} y={263} s={0.9}><Bottle t={7} /></At><At x={262} y={263} s={0.9}><Glass t={6} /></At>
      {/* somebody under the table */}
      <F t={8} d="M128 300Q148 284 170 300L176 360H120Z" /><P who="tom" x={146} y={392} s={1.2} cut="waist" mood="chew" pose={{ near: [30, 150], far: [60, 170] }} more={{ top: 6, skin: 2, ink: 6 }} />
      <g fill={tone(4)}><Many n={18} make={(a, b, c, i) => <ellipse key={i} cx={-10 + a * 320} cy={90 + b * 160} rx={2.400} ry={1.500} transform={`rotate(${c * 90} ${-10 + a * 320} ${90 + b * 160})`} />} /></g>
    </>
  );
}
