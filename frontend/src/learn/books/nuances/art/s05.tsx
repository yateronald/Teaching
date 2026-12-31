// The small pictures of chapter 5.
import type { ComponentType } from 'react';
import { F, P, tone } from './people';
import { L, Many, O, R } from './things';

const Piscine = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={2} /><circle cx="60" cy="30" r="20" fill="#fff" /><R x={-60} y={104} w={420} h={80} t={4} /><g stroke="#fff" strokeWidth="2.500" strokeLinecap="round"><Many n={20} make={(a, b, c, i) => <path key={i} d={`M${-20 + a * 340} ${114 + b * 56}q${5 + c * 4} -5 ${12 + c * 8} 0`} />} /></g>
    <R x={196} y={56} w={160} h={10} t={7} /><R x={196} y={66} w={160} h={5} t={8} /><R x={262} y={70} w={10} h={110} t={8} /><R x={300} y={70} w={10} h={110} t={8} /><path d="M232 56V22H360" stroke={tone(8)} strokeWidth="4" fill="none" />
    <P who="basile" x={212} y={58} s={0.56} flip sun={-1} mood="worry" pose={{ lean: -6, near: [40, 150], far: [40, 140], legN: [10, -16], legF: [14, -18] }} more={{ wear: 'swim', top: 7 }} />
    <P who="jeanne" x={84} y={204} s={0.92} cut="waist" mood="joy" pose={{ near: [-20, 30], far: [130, 150] }} more={{ wear: 'swim', top: 8, skin: 3, ink: 9 }} /><P who="tom" x={146} y={204} s={1.1} cut="waist" mood="joy" pose={{ near: [-20, 20], far: [130, 160] }} more={{ wear: 'bare', skin: 2, ink: 8 }} />
    <F t={5} d="M-60 116H190Q200 140 176 184H-60Z" o={0.55} /><R x={-60} y={114} w={246} h={3} t={1} />
  </>
);
const Grand = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={2} /><R x={0} y={0} w={200} h={12} t={5} /><R x={0} y={182} w={200} h={18} t={5} /><L d="M24 182V12M18 40H30M18 68H30M18 96H30M18 124H30M18 152H30" t={7} w={3} />
    <P who="leo" x={124} y={186} s={0.98} mood="smile" pose={{ near: [-8, 10], far: [168, 178], legN: [-3, 0], legF: [4, 0] }} more={{ tall: 0.98, top: 7, skin: 3, ink: 9 }} /><P who="ines" x={64} y={186} s={0.72} mood="oh" pose={{ tilt: -14, near: [-40, 40], far: [20, 40] }} more={{ top: 5, skin: 4 }} />
  </>
);
const Gros = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={7} /><F t={6} d="M0 0H150L40 200H0Z" /><R x={0} y={182} w={200} h={18} t={9} />
    <P who="lou" x={84} y={188} s={1.24} mood="oh" pose={{ lean: -8, near: [40, 78], far: [50, 82], legN: [-10, 4], legF: [10, 0] }} more={{ top: 4, skin: 8 }} /><g transform="translate(130 118) rotate(-6)"><R x={-26} y={-34} w={66} h={64} t={1} /><R x={-30} y={-38} w={74} h={7} t={3} /><R x={-30} y={28} w={74} h={7} t={4} /><path d="M-30 -38Q-40 -2 -30 35H-22Q-32 -2 -22 -38Z" fill={tone(4)} /><g stroke={tone(4)} strokeWidth="1.400"><path d="M-24 -24H38M-26 -14H38M-26 -4H38M-26 6H38M-25 16H38" /></g></g>
  </>
);
const Petit = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={3} /><F t={2} d="M-60 -10H190L90 150H-60Z" /><P who="paul" x={78} y={230} s={1.12} cut="waist" mood="worry" pose={{ tilt: 12, near: [40, 120], far: [50, 110] }} more={{ top: 6, skin: 2, ink: 9 }} inNear={<L d="M0 3L8 -16M5 -18l2 6M9 -20l1 6M12 -17l-2 5" t={8} w={1.6} />} /><P who="leo" x={236} y={226} s={1.1} flip sun={-1} cut="waist" mood="calm" pose={{ near: [30, 120], far: [30, 100] }} more={{ top: 9, skin: 4, bow: 1 }} />
    <F t={1} d="M-60 104H360V160H-60Z" /><F t={4} d="M-60 104H360V108H-60Z" /><O x={150} y={122} rx={54} ry={12} t={3} /><O x={150} y={120} rx={54} ry={12} t={0} /><O x={150} y={120} rx={36} ry={7.500} t={2} /><path d="M142 119q4 -5 8 0M150 121q5 -4 9 -1M145 122q3 3 9 1" stroke={tone(7)} strokeWidth="2.600" fill="none" strokeLinecap="round" /><circle cx="168" cy="121" r="2" fill={tone(6)} />
  </>
);
const Beaucoup = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={2} /><R x={-60} y={12} w={420} h={26} t={5} /><path d="M-60 38Q0 32 60 38T180 38T360 38V44H-60Z" fill="#fff" />
    {Array.from({ length: 12 }, (_, i) => { const x = -10 + (i * 61) % 320, y = 62 + (i % 4) * 22, t = [7, 4, 8, 5, 6][i % 5]; return <g key={i}><path d={`M${x} ${y + 16}L${x + 5} ${y - 20}`} stroke={tone(9)} strokeWidth="1.800" /><path d={`M${x - 17} ${y - 12}Q${x + 4} ${y - 40} ${x + 27} ${y - 8}Z`} fill={tone(t)} /><path d={`M${x - 4} ${y - 11}Q${x + 4} ${y - 40} ${x + 12} ${y - 10}Z`} fill="#fff" /></g>; })}
    {Array.from({ length: 26 }, (_, i) => { const x = -14 + (i * 47) % 330, y = 60 + (i * 17) % 74, t = [3, 6, 8, 4][i % 4]; return <g key={i}><rect x={x} y={y + 6} width="24" height="7" rx="1.500" fill={tone([6, 1, 4, 8, 5][i % 5])} /><rect x={x + 6} y={y + 5} width="15" height="5" rx="2.500" fill={tone([7, 5, 9][i % 3])} /><circle cx={x + 3.500} cy={y + 6.500} r="3.600" fill={tone(t)} /><path d={`M${x} ${y + 6}a3.600 3.600 0 0 1 5 -3.400Z`} fill={tone(9)} /></g>; })}
  </>
);
const Flask = ({ x }: { x: number }) => <g transform={`translate(${x} 122)`}><path d="M-22 0V-62Q-22 -76 -9 -80V-94H9V-80Q22 -76 22 -62V0Z" fill="#fff" opacity=".85" /><path d="M-22 0V-20Q-10 -24 0 -20T22 -20V0Z" fill={tone(5)} /><path d="M-22 0V-62Q-22 -76 -9 -80V-94H9V-80Q22 -76 22 -62V0Z" fill="none" stroke={tone(8)} strokeWidth="2.600" /><R x={-10} y={-102} w={20} h={10} t={8} r={2} /></g>;
const Peu = () => (
  <>
    <R x={-60} y={-10} w={210} h={160} t={2} /><R x={150} y={-10} w={210} h={160} t={6} /><circle cx="216" cy="32" r="17" fill={tone(1)} />
    <P who="ines" x={48} y={226} s={1.1} cut="waist" mood="smile" pose={{ near: [30, 80], far: [50, 86] }} more={{ top: 6, skin: 4 }} /><P who="diallo" x={262} y={226} s={1.1} flip sun={-1} cut="waist" mood="worry" pose={{ near: [30, 130], far: [50, 86] }} more={{ top: 4, skin: 8, hatT: 2 }} />
    <F t={4} d="M-60 120H150V150H-60Z" /><F t={8} d="M150 120H360V150H150Z" /><Flask x={106} /><Flask x={194} />
  </>
);
/** Six o'clock in the evening: a handful of bathers, hardly any waves. */
const Presque = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={2} /><circle cx="216" cy="52" r="26" fill="#fff" /><R x={-60} y={52} w={420} h={100} t={4} /><F t={2} d="M192 52H240L268 150H164Z" /><g stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M200 66h32M194 82h44M186 100h60M178 122h76" /></g>
    {[[62, 76, 7, 3], [96, 96, 8, 8], [40, 112, 6, 5]].map(([x, y, t, k]) => <g key={x}><path d={`M${x - 14} ${y + 5}q14 -5 28 0`} stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" /><circle cx={x} cy={y} r="7" fill={tone(k)} /><path d={`M${x - 7} ${y}a7 7 0 0 1 14 0Z`} fill={tone(t)} /></g>)}
    <F t={7} d="M280 60L296 20L300 60Z" /><F t={0} d="M302 60L298 12Q326 36 324 60Z" /><F t={8} d="M270 62H330L320 74H280Z" /><path d="M120 24q6 -8 12 0q6 -8 12 0M150 36q5 -6 9 0q5 -6 9 0" fill="none" stroke={tone(7)} strokeWidth="2" strokeLinecap="round" />
  </>
);
export const S5: Record<string, ComponentType> = { piscine: Piscine, 'd-grand': Grand, 'd-gros': Gros, 'b-petit': Petit, 'b-beaucoup': Beaucoup, 'b-peu': Peu, 'b-presque': Presque };
