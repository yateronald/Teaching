// The small pictures of chapter 3.
import type { ComponentType } from 'react';
import { F, P, tone } from './people';
import { At, L, Many, O, R } from './things';

/** A house with a pointed or a flat roof, its foot at y = 0. */
export const House = ({ w = 50, h = 80, t = 4, roof = 7, win = 1, rows = 2, cols = 2, flat, door = true }: { w?: number; h?: number; t?: number; roof?: number; win?: number; rows?: number; cols?: number; flat?: boolean; door?: boolean }) => (
  <g>
    <R x={0} y={-h} w={w} h={h} t={t} /><R x={0} y={-h} w={w * 0.16} h={h} t={t + 1} />
    {flat ? <R x={-3} y={-h - 5} w={w + 6} h={6} t={roof} /> : <><F t={roof} d={`M-5 ${-h}L${w * 0.16} ${-h - w * 0.36}H${w * 0.84}L${w + 5} ${-h}Z`} /><F t={Math.min(9, roof + 1)} d={`M-5 ${-h}L${w * 0.16} ${-h - w * 0.36}H${w * 0.26}L${w * 0.12} ${-h}Z`} /></>}
    {Array.from({ length: rows * cols }, (_, i) => { const c = i % cols, r = (i - c) / cols, gw = w / cols, x = gw * c + gw / 2, y = -h + 9 + r * ((h - (door ? 26 : 6)) / rows); return <g key={i}><R x={x - 4.5} y={y} w={9} h={13} t={win} /><R x={x - 8.500} y={y} w={3.4} h={13} t={roof} /><R x={x + 5.100} y={y} w={3.4} h={13} t={roof} /></g>; })}
    {door && <path d={`M${w / 2 - 6} 0V-14Q${w / 2 - 6} -20 ${w / 2} -20Q${w / 2 + 6} -20 ${w / 2 + 6} -14V0Z`} fill={tone(roof)} />}
  </g>
);
export const Camera = () => <g><R x={-11} y={-8} w={22} h={15} t={9} r={2} /><R x={-5} y={-12} w={9} h={5} t={9} r={1} /><circle cx="2" cy="-1" r="5.500" fill={tone(6)} /><circle cx="2" cy="-1" r="3" fill={tone(1)} /></g>;
const Pont = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={2} /><circle cx="238" cy="34" r="20" fill="#fff" />
    <g><At x={-34} y={98}><House w={52} h={58} t={4} roof={6} /></At><At x={16} y={98}><House w={40} h={74} t={3} roof={6} /></At><At x={54} y={98}><House w={56} h={52} t={5} roof={7} cols={3} /></At><At x={196} y={98}><House w={44} h={60} t={4} roof={6} /></At><At x={238} y={98}><House w={60} h={72} t={3} roof={7} cols={3} /></At><At x={296} y={98}><House w={50} h={54} t={5} roof={6} /></At>
      <R x={128} y={40} w={18} h={58} t={5} /><R x={131} y={24} w={12} h={18} t={5} /><F t={7} d="M131 24L137 2L143 24Z" /></g>
    <R x={-60} y={96} w={420} h={30} t={3} /><g stroke="#fff" strokeWidth="1.500" strokeLinecap="round" opacity=".8"><Many n={18} make={(a, b, c, i) => <path key={i} d={`M${-20 + a * 340} ${100 + b * 14}h${6 + c * 14}`} />} /></g>
    <P who="mei" x={104} y={200} s={0.96} mood="joy" pose={{ near: [-20, 24], far: [120, 150] }} more={{ hat: 'straw', hatT: 7, top: 6, skin: 2 }} /><At x={98} y={110} s={0.9}><Camera /></At>
    <P who="basile" x={186} y={204} s={0.98} flip sun={-1} mood="smile" pose={{ near: [6, 14], far: [12, 30] }} />
    <R x={-60} y={122} w={420} h={8} t={6} /><R x={-60} y={130} w={420} h={60} t={5} /><Many n={15} make={(_a, _b, _c, i) => <R key={i} x={-40 + i * 26} y={130} w={2} h={50} t={6} />} />
  </>
);
const Joli = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={2} /><R x={0} y={150} w={200} h={50} t={3} /><R x={36} y={34} w={96} h={96} t={5} /><R x={42} y={40} w={84} h={84} t={1} /><L d="M84 40V124M42 82H126" t={5} w={3} />
    <P who="mei" x={132} y={292} s={1.36} flip sun={-1} mood="smile" cut="waist" pose={{ near: [30, 120], far: [40, 96], tilt: 5 }} more={{ top: 4, skin: 2 }} />
    <R x={0} y={164} w={200} h={36} t={6} /><F t={4} d="M46 164L42 138H72L68 164Z" />{[-26, -8, 10, 28].map((a, i) => <g key={a} transform={`rotate(${a} 57 140)`}><path d="M57 140V110" stroke={tone(7)} strokeWidth="2" /><circle cx="57" cy={104} r="8" fill={tone(i % 2 ? 6 : 5)} /><circle cx="57" cy={104} r="3" fill={tone(1)} /></g>)}
  </>
);
const Beau = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={8} /><circle cx="132" cy="70" r="44" fill={tone(6)} /><circle cx="132" cy="70" r="30" fill={tone(4)} /><circle cx="132" cy="70" r="18" fill={tone(1)} />
    <F t={7} d="M0 128Q40 84 84 118T200 96V200H0Z" /><F t={9} d="M0 150Q60 120 116 146T200 134V200H0Z" /><g stroke={tone(3)} strokeWidth="1.600" strokeLinecap="round"><path d="M112 124h40M118 130h30M124 136h20" /></g>
    <P who="awa" x={62} y={196} s={0.8} mood="bliss" pose={{ tilt: -8, near: [4, 12], far: [10, 16] }} more={{ top: 5, skin: 8, legs: 8 }} />
  </>
);
const Place = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={2} />{[[-52, 62, 84, 4], [8, 46, 96, 3], [52, 58, 78, 5], [186, 54, 92, 4], [238, 44, 80, 3], [280, 66, 98, 5]].map(([x, w, h, t]) => <At key={x} x={x} y={112}><House w={w} h={h} t={t} roof={7} cols={w > 56 ? 3 : 2} /></At>)}
    <R x={-60} y={110} w={420} h={40} t={4} /><O x={148} y={118} rx={34} ry={8} t={6} /><O x={148} y={116} rx={30} ry={6} t={2} /><R x={145} y={72} w={6} h={44} t={7} /><O x={148} y={90} rx={16} ry={4} t={7} /><path d="M148 72Q134 60 132 88M148 72Q162 60 164 88M148 72Q142 56 140 86M148 72Q154 56 156 86" fill="none" stroke="#fff" strokeWidth="1.800" strokeLinecap="round" />
    <P who="lou" x={92} y={130} s={0.56} mood="joy" pose={{ near: [-60, -100], far: [80, 130], legN: [30, -20], legF: [-20, -40] }} /><P who="tom" x={216} y={131} s={0.56} flip sun={-1} mood="joy" pose={{ near: [10, 30], far: [90, 100], legN: [20, 0], legF: [-16, -30] }} />
  </>
);
/** Cute, elegant, gorgeous. */
const Gens = () => (
  <>
    <R x={-60} y={-10} w={150} h={160} t={2} /><R x={90} y={-10} w={120} h={160} t={4} /><R x={210} y={-10} w={150} h={160} t={7} />
    <P who="tom" x={34} y={232} s={1.6} cut="waist" mood="joy" pose={{ near: [-30, 50], far: [60, 120] }} more={{ top: 5, skin: 2, hat: 'beanie', hatT: 4 }} />
    <P who="diallo" x={152} y={228} s={1.12} cut="waist" mood="smile" pose={{ near: [20, 130], far: [20, 40] }} more={{ top: 7, skin: 8, hatT: 7, bow: 1 }} />
    <P who="leo" x={264} y={226} s={1.12} cut="waist" mood="smile" flip pose={{ near: [30, 60], far: [30, 150], tilt: -4 }} more={{ top: 3, skin: 4, ink: 9 }} /><g fill="#fff">{[[226, 24], [300, 40], [288, 14], [222, 84]].map(([x, y]) => <path key={x} d={`M${x} ${y - 6}Q${x + 1} ${y - 1} ${x + 6} ${y}Q${x + 1} ${y + 1} ${x} ${y + 6}Q${x - 1} ${y + 1} ${x - 6} ${y}Q${x - 1} ${y - 1} ${x} ${y - 6}Z`} />)}</g>
  </>
);
/** Out of the lake it came. */
const Monstre = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={6} /><circle cx="60" cy="34" r="18" fill={tone(1)} /><g transform="translate(0 -16)"><F t={7} d="M-60 78Q0 40 70 70T220 60T360 74V150H-60Z" />
    <F t={9} d="M108 134Q98 60 128 40Q132 16 142 34Q152 28 164 34Q174 14 180 40Q210 58 200 134Z" /><F t={8} d="M124 134Q116 72 140 52Q170 44 186 66Q198 96 190 134Z" />
    {[[138, 60, 8], [160, 54, 10], [182, 66, 6]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill={tone(1)} /><circle cx={x - 2} cy={y + 1} r={r * 0.45} fill={tone(9)} /></g>)}<F t={9} d="M126 88Q158 78 194 90Q186 112 158 110Q134 110 126 88Z" /><g fill={tone(1)}><path d="M134 86l5 10l5 -11zM150 84l5 11l6 -11zM168 84l5 11l6 -9z" /><path d="M142 108l4 -8l4 9zM164 109l4 -8l5 6z" /></g>
    <path d="M106 118Q82 106 88 78M202 118Q226 104 220 74" stroke={tone(9)} strokeWidth="9" fill="none" strokeLinecap="round" /><path d="M88 78l-8 -8M88 78l1 -11M88 78l8 -8M220 74l-7 -9M220 74l1 -12M220 74l9 -8" stroke={tone(9)} strokeWidth="3.500" strokeLinecap="round" />
    <R x={-60} y={122} w={420} h={50} t={4} /><g stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M92 126q14 -7 28 0M182 128q14 -7 30 0M20 134h26M236 138h30M140 142h22" /></g>
    <P who="basile" x={264} y={184} s={0.66} flip cut="waist" sun={-1} mood="oh" pose={{ near: [120, 160], far: [130, 170], lean: -8 }} /><F t={8} d="M230 126H298L286 142H242Z" /><F t={7} d="M230 126H298L296 130H232Z" /></g>
  </>
);
/** Garlands, a cake and a ladder. */
const Fete = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={2} /><path d="M-60 8Q20 44 100 10T260 10T360 20" fill="none" stroke={tone(7)} strokeWidth="1.500" /><Many n={18} make={(_a, _b, _c, i) => <path key={i} d="M-7 0H7L0 15Z" fill={tone([6, 4, 8][i % 3])} transform={`translate(${-40 + i * 23} ${22 + Math.sin(i * 0.9) * 8}) rotate(${Math.cos(i * 0.9) * 14})`} />} />
    <path d="M196 130L214 34M246 130L228 34M202 100H240M207 74H235M211 50H231" stroke={tone(7)} strokeWidth="4" strokeLinecap="round" fill="none" /><P who="jeanne" x={222} y={78} s={0.62} mood="smile" pose={{ near: [-30, 20], far: [150, 172] }} more={{ top: 6, skin: 3, legs: 8 }} />
    <R x={36} y={92} w={104} h={50} t={7} /><R x={30} y={88} w={116} h={7} t={5} /><R x={58} y={64} w={60} h={24} t={1} /><R x={68} y={46} w={40} h={18} t={3} /><path d="M58 70q5 8 10 0q5 8 10 0q5 8 10 0q5 8 10 0q5 8 10 0q5 8 10 0V64H58Z" fill={tone(5)} /><path d="M78 46V36M88 46V34M98 46V36" stroke={tone(8)} strokeWidth="2.400" /><path d="M78 34q-3 -5 0 -8q3 3 0 8ZM88 32q-3 -5 0 -8q3 3 0 8ZM98 34q-3 -5 0 -8q3 3 0 8Z" fill={tone(6)} />
    <P who="lou" x={164} y={134} s={0.74} flip mood="joy" pose={{ near: [40, 110], far: [60, 120] }} more={{ top: 5, skin: 7 }} /><R x={-60} y={132} w={420} h={20} t={4} />
  </>
);
export const S3: Record<string, ComponentType> = { pont: Pont, 'd-joli': Joli, 'd-beau': Beau, 'b-place': Place, 'b-gens': Gens, 'b-monstre': Monstre, 'b-fete': Fete };
