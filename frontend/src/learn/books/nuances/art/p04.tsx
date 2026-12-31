// 4. Yellow: the village fair, in a field in flower.
import { F, P, tone } from './people';
import { House } from './s03';
import { At, L, Many, O, R } from './things';

export const Bike = ({ t = 7, bow }: { t?: number; bow?: boolean }) => (
  <g>
    {[-30, 30].map(x => <g key={x}><circle cx={x} cy={-20} r="19" fill="none" stroke={tone(9)} strokeWidth="3.200" /><g stroke={tone(t)} strokeWidth=".9">{[0, 45, 90, 135].map(a => <path key={a} d="M-18 0H18" transform={`translate(${x} -20) rotate(${a})`} />)}</g><circle cx={x} cy={-20} r="2.600" fill={tone(9)} /></g>)}
    <path d="M-30 -20L-14 -52H18L-2 -20ZM-2 -20L-18 -60M30 -20L16 -62" fill="none" stroke={tone(t)} strokeWidth="4.200" strokeLinejoin="round" strokeLinecap="round" /><path d="M-26 -62H-10M16 -62Q18 -70 8 -70" fill="none" stroke={tone(9)} strokeWidth="4" strokeLinecap="round" /><circle cx="-2" cy="-20" r="5" fill={tone(9)} />
    {bow && <g transform="translate(16 -66)"><F t={1} d="M0 0L-15 -11V9ZM0 0L15 -11V9Z" /><F t={3} d="M0 0L-15 9V2ZM0 0L15 9V2Z" /><path d="M0 0L-7 20M0 0L8 19" stroke={tone(1)} strokeWidth="4" strokeLinecap="round" /><circle r="4" fill={tone(1)} /></g>}
  </g>
);
/** Little flags on a string. */
export const Flags = ({ d, n, at, t = [1, 6, 4] }: { d: string; n: number; at: (k: number) => [number, number, number]; t?: number[] }) => <g><path d={d} fill="none" stroke={tone(8)} strokeWidth="1.200" />{Array.from({ length: n }, (_, i) => { const [x, y, a] = at((i + 0.5) / n); return <path key={i} d="M-6 0H6L0 13Z" fill={tone(t[i % t.length])} transform={`translate(${x} ${y}) rotate(${a})`} />; })}</g>;
const sag = (x0: number, y0: number, x1: number, y1: number, s: number) => (k: number): [number, number, number] => { const y = (q: number) => (1 - q) * (1 - q) * y0 + 2 * q * (1 - q) * (Math.max(y0, y1) + s) + q * q * y1; const x = x0 + (x1 - x0) * k; return [x, y(k), Math.atan2(y(k + 0.01) - y(k), (x1 - x0) * 0.01) * 57.3]; };
export function P04() {
  return (
    <>
      <R x={-60} y={-20} w={420} h={200} t={3} /><F t={2} d="M-60 -20H360V60Q220 110 90 82T-60 96Z" /><circle cx="230" cy="58" r="34" fill="#fff" /><circle cx="230" cy="58" r="48" fill="#fff" opacity=".35" />
      <At x={56} y={64} s={0.9}><F t={1} d="M-40 0Q-52 -2 -48 -13Q-40 -22 -29 -16Q-24 -34 -4 -32Q12 -30 15 -17Q28 -24 38 -13Q46 -2 34 0Z" /></At>
      <F t={5} d="M-60 148Q40 112 140 138T360 128V220H-60Z" /><F t={6} d="M-60 160Q80 132 170 156T360 150V220H-60Z" />
      {/* the village on its hill */}
      <At x={14} y={140} s={0.54}><House w={46} h={46} t={2} roof={7} rows={1} door={false} /></At><At x={40} y={138} s={0.54}><House w={40} h={60} t={1} roof={8} rows={2} door={false} /></At><At x={64} y={138} s={0.54}><R x={0} y={-92} w={22} h={92} t={2} /><F t={8} d="M-3 -92L11 -132L25 -92Z" /><circle cx="11" cy="-78" r="6" fill={tone(8)} /></At><At x={80} y={139} s={0.54}><House w={58} h={42} t={1} roof={7} rows={1} cols={3} door={false} /></At>
      {[[118, 134, 9], [130, 132, 12], [-18, 146, 14], [288, 134, 13], [270, 136, 9]].map(([x, y, r]) => <g key={x}><O x={x} y={y - r} rx={r} ry={r * 1.2} t={7} /><path d={`M${x - r} ${y - r}A${r} ${r * 1.2} 0 0 0 ${x} ${y + r * 0.2}Q${x - r * 0.4} ${y - r * 0.6} ${x - r} ${y - r}Z`} fill={tone(8)} /></g>)}
      {/* the field in flower */}
      <F t={4} d="M-60 176Q120 160 360 178V360H-60Z" /><g fill={tone(5)}><Many n={90} make={(a, b, _c, i) => <circle key={i} cx={-20 + a * 340} cy={176 + b * 60} r={1.6 + b * 1.8} />} /></g><g fill="#fff"><Many n={40} make={(a, b, _c, i) => <circle key={i} cx={-20 + b * 340} cy={180 + a * 60} r={1 + a * 1.4} />} /></g>
      {/* flags across the sky */}
      <L d="M-40 250V84M330 250V70" t={8} w={5} /><Flags d="M-40 90Q145 190 330 76" n={17} at={sag(-40, 90, 330, 76, 55)} t={[1, 7, 6, 2]} />
      <F t={5} d="M-60 240Q120 226 360 242V360H-60Z" />
      {/* the prize table */}
      <P who="paul" x={248} y={266} s={0.86} flip sun={-1} mood="shout" pose={{ near: [30, 150], far: [150, 176] }} more={{ top: 2, skin: 2, ink: 8, hat: 'straw', hatT: 1 }} inNear={<g transform="rotate(-52)"><F t={8} d="M-3 -4H8L22 -11V9L8 3H-3Z" /></g>} />
      <R x={206} y={222} w={92} h={44} t={1} /><F t={2} d="M206 222H298V228H206ZM206 266V222H214V266Z" /><g fill={tone(7)}><path d="M222 222V206H238V222Z" /><circle cx="256" cy="212" r="10" /><path d="M272 222L276 200H284L288 222Z" /></g><R x={222} y={212} w={16} h={4} t={1} /><path d="M246 212H266" stroke={tone(1)} strokeWidth="3" />
      <text x="252" y="252" textAnchor="middle" fontSize="15" fill={tone(9)} style={{ fontFamily: 'var(--bk-display)' }}>Tombola</text>
      {/* Tom leaps, Basile holds his bicycle */}
      <P who="tom" x={66} y={268} s={1.12} mood="joy" pose={{ lean: -4, near: [-140, -156], far: [132, 150], legN: [50, -74], legF: [-30, -56], foot: [10, 50] }} more={{ top: 8, skin: 2, legs: 7, ink: 8 }} /><O x={66} y={304} rx={30} ry={4} t={6} />
      <At x={176} y={312} s={1.18}><Bike t={7} bow /></At>
      <P who="basile" x={132} y={312} s={1.04} mood="calm" pose={{ near: [16, 60], far: [52, 78], legN: [-4, 0], legF: [6, 0] }} />
      <g fill={tone(7)}><Many n={26} make={(a, b, c, i) => <path key={i} d={`M${-20 + i * 13.4} 342q${-4 - a * 4} ${-12 - b * 12} ${-6 + c * 12} ${-20 - b * 12}q2 12 6 32Z`} />} /></g><g fill="#fff"><Many n={16} make={(a, b, _c, i) => <circle key={i} cx={-10 + i * 21} cy={312 + a * 14} r={2 + b * 1.6} />} /></g>
    </>
  );
}
