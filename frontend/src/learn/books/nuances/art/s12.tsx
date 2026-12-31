// The small pictures of chapter 12.
import type { ComponentType } from 'react';
import { Rain } from './p02';
import { F, P, tone } from './people';
import { LampOld } from './puces';
import { At, Cloud, L, Many, O, R } from './things';
import { Cat, Chimney, Umbrella, Zinc } from './toits';

const Toits = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={2} /><At x={60} y={34} s={1.3}><Cloud t={3} /></At><At x={236} y={26} s={1.4}><Cloud t={3} /></At><Zinc x0={-50} x1={90} y={78} h={24} t={3} u={3} /><Zinc x0={96} x1={230} y={84} h={24} t={4} u={3} /><Zinc x0={222} x1={360} y={74} h={26} t={3} u={3} /><At x={46} y={80} s={0.7}><Chimney n={3} t={3} pot={5} /></At><At x={290} y={76} s={0.7}><Chimney n={4} t={3} pot={5} /></At>
    <P who="basile" x={96} y={210} s={0.98} cut="waist" mood="smile" pose={{ near: [30, 104], far: [50, 104] }} inFar={<g transform="rotate(8)"><R x={-10} y={-24} w={26} h={32} t={0} /><path d="M-6 -18h18M-6 -12h18M-6 -6h12" stroke={tone(6)} strokeWidth="1.600" /></g>} /><P who="garance" x={206} y={210} s={0.96} flip sun={-1} cut="waist" mood="cross" pose={{ near: [44, 146], far: [30, 100] }} more={{ top: 8, skin: 2, ink: 0 }} /><At x={184} y={84} s={0.86}><Umbrella t={7} len={106} /></At>
    <R x={-60} y={114} w={420} h={76} t={6} /><R x={-60} y={112} w={420} h={5} t={8} /><At x={40} y={113} s={0.9}><Cat /></At><Rain n={60} t={1} o={0.8} />
  </>
);
const Grace = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={2} /><circle cx="112" cy="70" r="66" fill={tone(1)} /><P who="tom" x={132} y={228} s={1.62} flip sun={-1} cut="waist" mood="joy" pose={{ near: [30, 90], far: [130, 160] }} more={{ top: 6, skin: 2, ink: 8 }} /><P who="ines" x={56} y={284} s={1.2} cut="waist" mood="smile" pose={{ lean: 4, near: [20, 80], far: [50, 90] }} more={{ top: 4, skin: 4, phones: undefined }} />
    <R x={0} y={166} w={200} h={34} t={7} /><R x={0} y={164} w={200} h={5} t={5} /><F t={0} d="M66 164Q88 154 104 164Q120 154 142 164V170H66Z" /><path d="M74 163q14 -6 26 0M110 163q12 -6 26 0" stroke={tone(5)} strokeWidth="1.500" fill="none" /><At x={180} y={165} s={1.1}><LampOld t={4} /></At>
  </>
);
const Cause = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={7} /><F t={8} d="M0 0H200V44L0 30Z" /><g><R x={-20} y={62} w={132} h={70} t={3} r={8} /><R x={-20} y={104} w={132} h={12} t={5} />{[4, 34, 64].map(x => <R key={x} x={x} y={74} w={22} h={22} t={8} r={2} />)}<R x={-20} y={132} w={126} h={6} t={9} /></g><g stroke={tone(3)} strokeWidth="2.400" strokeLinecap="round"><path d="M118 76h26M120 92h38M118 110h20" /></g><R x={0} y={140} w={200} h={60} t={5} /><R x={0} y={140} w={200} h={5} t={1} />
    <P who="leo" x={92} y={286} s={1.2} cut="waist" mood="fury" pose={{ lean: 6, near: [-46, 28], far: [84, 100] }} more={{ top: 2, skin: 3 }} /><P who="jeanne" x={162} y={288} s={1.16} flip sun={-1} cut="waist" mood="worry" pose={{ near: [30, 140], far: [20, 40] }} more={{ top: 8, skin: 2, ink: 4 }} inNear={<g><F t={4} d="M-4 -4H6L1 12Z" /><circle cx="1" cy="-10" r="8" fill="#fff" /></g>} /><R x={0} y={180} w={200} h={20} t={6} />
  </>
);
const Raison = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={6} /><g fill={tone(5)}>{[0, 1, 2, 3, 4].map(i => <rect key={i} x="-60" y={4 + i * 26} width="420" height="2" />)}</g><R x={112} y={-10} w={76} h={140} t={8} /><R x={119} y={-4} w={62} h={134} t={7} /><path d="M150 -4V130" stroke={tone(8)} strokeWidth="2.400" /><path d="M136 22L150 12L164 22" stroke={tone(9)} strokeWidth="1.500" fill="none" /><R x={122} y={22} w={56} h={34} t={0} /><text x="150" y="38" textAnchor="middle" fontSize="13" fill={tone(9)} style={{ fontFamily: 'var(--bk-display)' }}>Fermé</text><path d="M130 45h40M136 50h28" stroke={tone(4)} strokeWidth="1.600" />
    <P who="haddad" x={48} y={214} s={1} cut="waist" mood="oh" pose={{ near: [-46, 28], far: [8, 14] }} more={{ wear: 'coat', top: 8, under: 1, skin: 3, scarf: 2 }} /><P who="lou" x={236} y={196} s={1.3} flip sun={-1} cut="waist" mood="joy" pose={{ near: [-140, -156], far: [128, 144] }} more={{ wear: 'coat', top: 3, skin: 7, hat: 'beanie', hatT: 1 }} />
    <F t={0} d="M-60 124Q-10 108 60 120T190 116T360 112V150H-60Z" /><g fill="#fff"><Many n={60} make={(a, b, c, i) => <circle key={i} cx={-20 + a * 340} cy={b * 120} r={1 + c * 1.8} />} /></g>
  </>
);
const Mais = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={4} /><At x={70} y={30} s={1.5}><Cloud t={3} /></At><At x={230} y={26} s={1.6}><Cloud t={3} /></At><R x={-60} y={112} w={420} h={40} t={6} /><O x={110} y={128} rx={84} ry={10} t={2} /><O x={100} y={126} rx={44} ry={4} t={1} />
    <P who="lou" x={84} y={118} s={0.92} mood="joy" pose={{ near: [-140, -156], far: [128, 144], legN: [50, -74], legF: [-30, -56], foot: [10, 50] }} more={{ wear: 'coat', top: 8, skin: 7, hat: 'hood', hatT: 8 }} /><P who="tom" x={146} y={126} s={0.92} flip sun={-1} mood="joy" pose={{ near: [-100, -120], far: [100, 120], legN: [-14, 0], legF: [16, 0] }} more={{ wear: 'coat', top: 1, skin: 2, hat: 'hood', hatT: 1 }} />
    <g fill="#fff"><path d="M112 122q-10 -14 -20 -12q12 2 14 12ZM126 122q4 -18 16 -18q-10 6 -10 18ZM60 124q-8 -10 -16 -8q10 2 12 8Z" /></g><P who="diallo" x={254} y={218} s={1.02} flip sun={-1} cut="waist" mood="meh" pose={{ near: [40, 150], far: [8, 14] }} more={{ top: 8, skin: 8, hatT: 6 }} /><At x={230} y={86} s={1}><Umbrella t={9} len={100} /></At><Rain n={56} t={1} o={0.85} />
  </>
);
const Donc = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={3} /><g fill={tone(2)}>{[[-30, 50], [20, 80], [66, 60], [110, 90], [168, 64], [220, 84], [270, 56]].map(([x, h]) => <rect key={x} x={x} y={106 - h} width="42" height={h} />)}</g><R x={-60} y={106} w={420} h={46} t={6} /><path d="M-60 128H360" stroke={tone(3)} strokeWidth="2.400" strokeDasharray="16 12" />
    <g transform="translate(222 110)"><R x={-52} y={-62} w={124} h={56} t={7} r={7} /><R x={-52} y={-22} w={124} h={6} t={2} />{[-44, -20, 4, 28].map(x => <R key={x} x={x} y={-54} w={19} h={20} t={1} r={2} />)}<circle cx="-24" cy="-5" r="9" fill={tone(9)} /><circle cx="44" cy="-5" r="9" fill={tone(9)} /><circle cx="-24" cy="-5" r="3.500" fill={tone(3)} /><circle cx="44" cy="-5" r="3.500" fill={tone(3)} /></g><g fill={tone(1)}><circle cx="158" cy="100" r="6" /><circle cx="146" cy="95" r="8" /><circle cx="132" cy="88" r="9" /></g>
    <L d="M112 122V52" t={9} w={3} /><circle cx="112" cy="46" r="10" fill={tone(8)} /><text x="112" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">B</text><P who="basile" x={64} y={126} s={0.62} mood="oh" pose={{ lean: 14, near: [-52, 38], far: [84, 116], legN: [62, -18], legF: [-26, -84], foot: [-6, 60] }} />
  </>
);
export const S12: Record<string, ComponentType> = { toits: Toits, 'd-grace': Grace, 'd-cause': Cause, 'b-raison': Raison, 'b-mais': Mais, 'b-donc': Donc };
