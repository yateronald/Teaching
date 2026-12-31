// The small pictures of chapter 8.
import type { ComponentType, ReactNode } from 'react';
import { Ferry, Suitcase } from './p08';
import { F, P, tone } from './people';
import { House } from './s03';
import { At, Many, O, R } from './things';

const Port = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={7} /><g fill="#fff"><Many n={30} make={(a, b, c, i) => <circle key={i} cx={-20 + a * 340} cy={b * 60} r={0.6 + c} />} /></g><R x={-60} y={84} w={420} h={100} t={6} /><g stroke={tone(4)} strokeWidth="2" strokeLinecap="round"><Many n={18} make={(a, b, c, i) => <path key={i} d={`M${-20 + a * 300} ${92 + b * 24}h${8 + c * 14}`} />} /></g><At x={64} y={96} s={0.6}><Ferry /></At>
    <R x={204} y={-10} w={156} h={200} t={8} /><R x={214} y={18} w={78} h={92} t={2} /><R x={204} y={-6} w={98} h={20} t={5} /><text x="253" y="9" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" style={{ fontFamily: 'var(--bk-serif)' }}>BILLETS</text>
    <P who="awa" x={252} y={222} s={0.98} flip sun={-1} mood="calm" pose={{ near: [20, 100], far: [90, 100] }} more={{ top: 5, skin: 7 }} /><R x={204} y={108} w={156} h={80} t={8} /><R x={200} y={104} w={164} h={8} t={5} />
    <P who="basile" x={150} y={206} s={0.98} mood="oh" pose={{ lean: 5, near: [6, 14], far: [70, 110] }} /><At x={138} y={112} s={0.95}><Suitcase t={5} /></At><R x={-60} y={150} w={264} h={40} t={9} />
  </>
);
const Dinner = ({ children, t = 2 }: { children: ReactNode; t?: number }) => <><R x={0} y={0} w={200} h={200} t={t} /><R x={112} y={16} w={74} h={168} t={t + 5 > 8 ? 9 : t + 4} /><R x={119} y={23} w={60} h={161} t={t > 5 ? 2 : 1} /><circle cx="126" cy="108" r="3" fill={tone(9)} /><R x={0} y={182} w={200} h={18} t={t + 2 > 9 ? 9 : t + 2} />{children}</>;
const Apporter = () => (
  <Dinner><P who="jeanne" x={74} y={190} s={0.92} mood="smile" pose={{ near: [30, 84], far: [44, 88], legN: [10, 0], legF: [-8, -14] }} more={{ top: 6, skin: 3, legs: 8, ink: 8 }} /><O x={118} y={112} rx={26} ry={5} t={0} /><F t={5} d="M98 110V92Q118 84 138 92V110Q118 117 98 110Z" /><F t={1} d="M98 92Q118 84 138 92Q118 100 98 92Z" /><circle cx="118" cy="88" r="4" fill={tone(7)} /></Dinner>
);
const Amener = () => (
  <Dinner t={7}><P who="tom" x={118} y={190} s={1.08} mood="calm" pose={{ near: [-60, -40], far: [10, 20], legN: [12, 0], legF: [-10, -18] }} more={{ top: 3, skin: 2, legs: 8, ink: 6 }} /><P who="leo" x={62} y={190} s={0.92} mood="smile" pose={{ near: [-8, 10], far: [14, 12], legN: [12, 0], legF: [-10, -18] }} more={{ top: 4, skin: 3, legs: 9, ink: 9 }} /></Dinner>
);
/** Here, there, home: three arrows. */
const Retour = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={2} /><R x={-60} y={112} w={420} h={40} t={4} />
    <At x={24} y={114} s={0.86}><House w={56} h={52} t={5} roof={7} rows={1} /></At><F t={6} d="M212 114Q216 70 244 74Q250 42 270 58Q292 44 300 76Q326 80 326 114Z" /><At x={236} y={114} s={0.9}><R x={0} y={-60} w={26} h={60} t={1} /><F t={7} d="M-4 -60L13 -88L30 -60Z" /><path d="M8 0V-14Q13 -22 18 -14V0Z" fill={tone(7)} /></At>
    <P who="basile" x={150} y={128} s={0.52} mood="think" pose={{ near: [20, 148], far: [26, 40] }} />
    <g fill="none" strokeWidth="4.600" strokeLinecap="round" strokeLinejoin="round"><path d="M172 60Q204 20 236 34M225 26L238 34L228 45" stroke={tone(7)} /><path d="M128 60Q100 20 70 44M71 30L68 46L84 47" stroke={tone(5)} /><path d="M134 104A22 9 0 1 0 170 106M160 101L171 105L166 116" stroke={tone(9)} /></g>
  </>
);
const Chute = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={6} /><F t={5} d="M-60 -10H250L90 150H-60Z" /><F t={8} d="M-60 52H30V72H70V92H110V112H150V150H-60Z" /><F t={3} d="M-60 52H30V57H-60ZM30 72H70V77H30ZM70 92H110V97H70ZM110 112H150V117H110Z" />
    <g transform="translate(150 64) rotate(98)"><P who="paul" x={0} y={0} s={0.62} mood="oh" pose={{ near: [-140, -160], far: [120, 150], legN: [60, -60], legF: [-30, -50] }} more={{ top: 2, skin: 2, ink: 9, legs: 8 }} /></g><F t={2} d="M208 98q14 -6 24 4q-12 6 -24 -4Z" /><circle cx="250" cy="128" r="7" fill={tone(2)} /><circle cx="276" cy="133" r="6" fill={tone(3)} /><circle cx="232" cy="136" r="5" fill={tone(2)} />
    <R x={150} y={138} w={220} h={14} t={8} /><g stroke={tone(2)} strokeWidth="2.600" strokeLinecap="round" fill="none"><path d="M54 30q10 -8 20 0M84 18q10 -8 20 0M176 60q12 -4 18 6" /></g>
  </>
);
const Perroquet = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={3} /><path d="M60 -10V20" stroke={tone(9)} strokeWidth="2" /><path d="M34 96V44Q34 20 60 20Q86 20 86 44V96Z" fill="none" stroke={tone(8)} strokeWidth="3" /><g stroke={tone(8)} strokeWidth="1.600"><path d="M43 26V96M52 21V96M68 21V96M77 26V96M34 58H52" /></g><R x={30} y={94} w={60} h={7} t={8} /><path d="M52 58L30 74V50Z" fill="none" stroke={tone(8)} strokeWidth="2" />
    <g transform="translate(176 48)"><F t={7} d="M-8 -6Q-40 -44 -70 -36Q-52 -8 -14 8Z" /><F t={6} d="M6 -6Q28 -48 62 -48Q50 -12 14 8Z" /><F t={5} d="M-14 26Q-18 0 0 -14Q20 -20 26 -4Q28 14 8 24Q-20 60 -42 66Q-24 44 -14 26Z" /><F t={2} d="M22 -10Q38 -12 34 4Q28 0 24 2Z" /><circle cx="17" cy="-7" r="4.500" fill="#fff" /><circle cx="18" cy="-7" r="2" fill={tone(9)} /></g>
    <P who="diallo" x={270} y={214} s={1} flip sun={-1} cut="waist" mood="oh" pose={{ lean: 4, near: [50, 104], far: [84, 120] }} more={{ top: 7, skin: 8, hatT: 6 }} /><R x={-60} y={126} w={420} h={30} t={5} />
  </>
);
const Surgir = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={8} /><F t={7} d="M-60 -10H360V60Q180 96 -60 62Z" /><circle cx="78" cy="30" r="14" fill={tone(1)} /><R x={-60} y={118} w={420} h={34} t={9} />
    <P who="mei" x={62} y={208} s={1} cut="waist" mood="oh" pose={{ lean: -8, near: [40, 150], far: [70, 150] }} more={{ top: 4, skin: 2 }} />
    <g transform="translate(200 66) rotate(-12)"><F t={9} d="M-54 14Q-60 -10 -30 -14Q10 -26 44 -8Q62 -4 60 12Q30 24 -20 20Z" /><circle cx="-56" cy="-4" r="17" fill={tone(9)} /><F t={9} d="M-70 -12L-72 -32L-58 -20ZM-54 -20L-46 -34L-42 -14Z" /><path d="M-50 12L-84 34M-34 18L-62 46M36 14L66 34M46 8L82 20" stroke={tone(9)} strokeWidth="9" strokeLinecap="round" /><path d="M58 0Q88 -10 82 -40" stroke={tone(9)} strokeWidth="8" strokeLinecap="round" fill="none" /><g fill={tone(1)}><ellipse cx="-63" cy="-5" rx="4" ry="5" /><ellipse cx="-50" cy="-7" rx="4" ry="5" /></g><g fill={tone(9)}><rect x="-64" y="-9" width="2" height="8" /><rect x="-51" y="-11" width="2" height="8" /></g></g><g stroke={tone(3)} strokeWidth="2.400" strokeLinecap="round"><path d="M286 40h24M280 58h34M292 76h20" /></g>
  </>
);
export const S8: Record<string, ComponentType> = { port: Port, 'd-apporter': Apporter, 'd-amener': Amener, 'b-retour': Retour, 'b-chute': Chute, 'b-perroquet': Perroquet, 'b-surgir': Surgir };
