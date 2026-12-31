// 8. Night blue: the harbour, the last boat, and somebody who is late.
import { F, P, tone } from './people';
import { At, L, Many, O, R } from './things';

export const Suitcase = ({ t = 6 }: { t?: number }) => <g><path d="M-7 0V-8H7V0" stroke={tone(9)} strokeWidth="3" fill="none" /><R x={-20} y={0} w={40} h={30} t={t} r={3} /><R x={-20} y={0} w={7} h={30} t={t + 1} r={3} /><path d="M-9 0V30M9 0V30" stroke={tone(t + 2)} strokeWidth="2.600" /></g>;
/** The ferry, its foot in the water at y = 0. */
export const Ferry = ({ lit = 1 }: { lit?: number }) => (
  <g>
    <F t={1} d="M-92 -34H92L76 0H-70Z" /><F t={5} d="M-84 -16H84L76 0H-70Z" /><R x={-66} y={-54} w={124} h={21} t={2} /><R x={-50} y={-72} w={92} h={19} t={1} /><R x={-6} y={-94} w={18} h={23} t={6} /><R x={-6} y={-90} w={18} h={5} t={1} /><R x={-44} y={-84} w={24} h={13} t={2} />
    <g fill={lit ? '#fff' : tone(4)}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-58 + i * 13} y="-48" width="7" height="8" rx="1" />)}{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-42 + i * 14} y="-67" width="8" height="7" rx="1" />)}</g><g fill={tone(8)}>{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-62 + i * 18} cy="-25" r="2.400" />)}</g><L d="M-40 -84V-104L56 -72" t={3} w={1} />
  </g>
);
export function P08() {
  return (
    <>
      <R x={-60} y={-20} w={420} h={380} t={8} /><F t={7} d="M-60 60Q80 20 200 60T360 50V190H-60Z" /><F t={6} d="M-60 120Q80 90 200 118T360 104V190H-60Z" />
      <g fill="#fff"><Many n={46} make={(a, b, c, i) => <circle key={i} cx={-20 + a * 340} cy={b * 110} r={0.6 + c * 1.1} opacity={0.5 + c * 0.5} />} /></g><circle cx="230" cy="42" r="21" fill={tone(1)} /><circle cx="222" cy="37" r="20" fill={tone(8)} opacity=".16" /><circle cx="236" cy="48" r="4" fill={tone(2)} /><circle cx="224" cy="34" r="2.600" fill={tone(2)} />
      {/* the far shore and the lighthouse */}
      <F t={8} d="M-60 172Q-20 150 30 158T92 172V184H-60Z" /><g fill={tone(1)}>{[[4, 166], [16, 169], [30, 165], [44, 170], [-6, 171]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.300" />)}</g><F t={1} d="M58 118L-60 92V136Z" o={0.22} /><F t={1} d="M52 170L55 124H63L66 170Z" /><path d="M53.500 156H64.600L64.200 146H54Z" fill={tone(6)} /><R x={54} y={114} w={10} h={10} t={3} /><F t={6} d="M52 114L59 106L66 114Z" />
      {/* the sea, and the light of the moon on it */}
      <R x={-60} y={178} w={420} h={190} t={7} /><F t={5} d="M206 178H256L282 270H176Z" o={0.7} /><g stroke="#fff" strokeWidth="1.800" strokeLinecap="round"><Many n={24} make={(a, b, c, i) => <path key={i} d={`M${196 + a * 62 - b * 14} ${182 + b * 80}h${5 + c * 14}`} />} /></g><g stroke={tone(5)} strokeWidth="1.800" strokeLinecap="round"><Many n={34} make={(a, b, c, i) => <path key={i} d={`M${-20 + a * 340} ${184 + b * 84}h${6 + c * 18}`} />} /></g>
      {/* the ferry goes away, lights and all */}
      <At x={186} y={218} s={0.98}><Ferry /></At><g stroke="#fff" strokeWidth="2.400" strokeLinecap="round" fill="none"><path d="M96 220q-14 6 -30 4M112 226q-22 8 -48 6M262 220q8 4 18 2" /></g><g fill={tone(4)} opacity=".6"><circle cx="196" cy="112" r="9" /><circle cx="210" cy="100" r="12" /><circle cx="230" cy="92" r="14" /></g>
      {/* the quay */}
      <F t={9} d="M-60 266H196L222 282V370H-60Z" /><F t={8} d="M-60 266H196L222 282H-60Z" /><g stroke={tone(9)} strokeWidth="1.500"><path d="M-10 266L-20 282M40 266L36 282M90 266L92 282M140 266L148 282" /></g><R x={196} y={286} w={26} h={8} t={6} /><F t={6} d="M168 268Q166 252 172 250H186Q192 252 190 268Z" /><R x={166} y={247} w={26} h={6} t={5} r={3} /><path d="M178 262Q210 262 214 240" stroke={tone(3)} strokeWidth="3" fill="none" strokeLinecap="round" />
      <L d="M34 270V150Q34 138 46 138H54" t={9} w={4.4} /><F t={9} d="M48 138H70L66 128H52Z" /><O x={59} y={140} rx={8} ry={3} t={0} /><F t={1} d="M51 140H67L92 270H22Z" o={0.24} />
      {/* he runs, his case opens */}
      <P who="basile" x={104} y={306} s={1.12} mood="oh" pose={{ lean: 14, near: [-60, -30], far: [70, 140], legN: [60, -18], legF: [-28, -86], foot: [-6, 60] }} /><g transform="translate(46 208) rotate(-24)"><Suitcase t={5} /></g><F t={1} d="M20 214q-10 4 -14 -4q10 2 16 -6ZM8 238l-12 6l-4 -8Z" /><F t={2} d="M30 248q-12 8 -20 2q12 -2 12 -10Z" /><F t={3} d="M-6 262l10 -4l2 6l-10 4Z" />
      <g stroke={tone(3)} strokeWidth="2.200" strokeLinecap="round"><path d="M34 176h-26M28 190h-16M44 284h-24" /></g>
    </>
  );
}
