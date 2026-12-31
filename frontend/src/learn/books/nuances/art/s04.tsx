// The small pictures of chapter 4.
import type { ComponentType } from 'react';
import { F, P, tone } from './people';
import { Counter, FanCards, Lamp, Shelves } from './shop';
import { At, Many, O, Plant, R, Tin } from './things';

const Tombola = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={3} /><F t={2} d="M100 -10H360V190H0Z" /><Shelves x0={130} x1={360} rows={[30, 72, 114]} n={6} /><Lamp x={96} len={2} t={7} />
    <P who="tom" x={70} y={136} s={1.18} mood="joy" pose={{ lean: -4, near: [-130, -150], far: [128, 150], legN: [40, -60], legF: [-24, -46] }} more={{ top: 7, skin: 2 }} inFar={<g transform="rotate(20)"><R x={-8} y={-18} w={20} h={13} t={0} r={1} /><path d="M-4 -13h12M-4 -9h8" stroke={tone(6)} strokeWidth="1.500" /></g>} />
    <P who="basile" x={156} y={206} s={0.96} flip sun={-1} mood="calm" pose={{ near: [10, 80], far: [16, 60] }} /><P who="garance" x={236} y={205} s={0.92} flip sun={-1} mood="joy" pose={{ near: [16, 90], far: [30, 96] }} more={{ top: 8, skin: 3 }} />
    <Counter y={116}><At x={196} y={115} s={0.6}><FanCards /></At><At x={284} y={114} s={0.62}><Tin t={5} open /></At></Counter>
  </>
);
const Contre = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={6} /><circle cx="150" cy="52" r="26" fill={tone(1)} /><path d="M150 52V34M150 52L163 60" stroke={tone(9)} strokeWidth="4" strokeLinecap="round" /><circle cx="150" cy="52" r="26" fill="none" stroke={tone(8)} strokeWidth="4" />
    <P who="leo" x={62} y={292} s={1.36} cut="waist" mood="cross" pose={{ lean: 5, near: [-50, 60], far: [80, 110] }} more={{ top: 8, skin: 2 }} /><P who="jeanne" x={150} y={294} s={1.26} flip cut="waist" sun={-1} mood="worry" pose={{ lean: -4, near: [50, 140], far: [50, 130] }} more={{ top: 3, skin: 3, ink: 9 }} />
  </>
);
const Avec = () => (
  <>
    <R x={0} y={0} w={100} h={200} t={3} /><R x={100} y={0} w={100} h={200} t={8} />
    <P who="awa" x={44} y={288} s={1.3} flip cut="waist" mood="meh" pose={{ near: [26, 100], far: [30, 104] }} more={{ top: 6, skin: 8 }} /><P who="rachid" x={156} y={288} s={1.3} cut="waist" mood="meh" pose={{ near: [26, 100], far: [30, 104] }} more={{ top: 4, under: 2, skin: 7, hatT: 3 }} />
    <F t={1} d="M104 0L94 26L106 50L92 84L107 112L95 142L105 172L98 200H102L110 170L100 142L112 112L97 84L111 50L99 26L108 0Z" />
  </>
);
/** From the tap that drips to the storm. */
const Colere = () => (
  <>
    <R x={-60} y={-10} w={160} h={160} t={2} /><R x={100} y={-10} w={100} h={160} t={5} /><R x={200} y={-10} w={160} h={160} t={8} />
    <P who="garance" x={48} y={232} s={1.12} cut="waist" mood="cross" pose={{ near: [26, 100], far: [30, 104] }} more={{ top: 6, skin: 3 }} /><path d="M10 22H26V30M18 22V14M12 14H24" stroke={tone(7)} strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M26 40q-5 8 0 12q5 -4 0 -12Z" fill={tone(6)} />
    <P who="paul" x={148} y={232} s={1.12} cut="waist" mood="cross" pose={{ near: [-46, 40], far: [70, 150] }} more={{ top: 2, skin: 2, ink: 8 }} /><g stroke={tone(8)} strokeWidth="3" strokeLinecap="round"><path d="M116 26l-6 -8M126 16l-3 -9" /></g>
    <P who="rachid" x={252} y={230} s={1.12} cut="waist" mood="fury" pose={{ lean: 5, near: [-150, -170], far: [140, 160] }} more={{ top: 5, under: 2, skin: 5, hatT: 4 }} /><F t={4} d="M212 40L230 8H222L236 -10H214L204 16H212Z" /><F t={4} d="M296 46L308 18H300L310 0H292L286 24H294Z" />
  </>
);
const Cafard = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={7} /><g transform="translate(0 -14)"><R x={152} y={12} w={120} h={86} t={4} /><g stroke="#fff" strokeWidth="1.500" strokeLinecap="round" opacity=".75"><Many n={26} make={(a, b, c, i) => <path key={i} d={`M${158 + a * 104} ${18 + b * 58}l${-3 - c * 2} ${10 + c * 6}`} />} /></g><path d="M212 12V98M152 54H272" stroke={tone(8)} strokeWidth="5" /><R x={146} y={6} w={132} h={7} t={8} /><R x={146} y={97} w={132} h={8} t={8} />
    <P who="mei" x={92} y={158} s={1.08} hips={44} flip mood="sad" pose={{ lean: 6, tilt: 12, near: [40, 150], far: [30, 90], legN: [86, -60], legF: [88, -70] }} more={{ top: 4, skin: 2, legs: 2 }} />
    <F t={5} d="M66 150V96Q64 84 78 84H124Q136 84 134 96V150Z" o={0} /><R x={-60} y={126} w={420} h={26} t={8} /><At x={292} y={128} s={0.8}><Plant t={5} p={3} /></At>
    <g transform="translate(190 130)"><O x={0} y={-4} rx={9} ry={4.500} t={3} /><path d="M-8 -5L-14 -12M-9 -4L-17 -7M-4 0l-3 4M0 0v5M4 0l3 4" stroke={tone(3)} strokeWidth="1.300" strokeLinecap="round" /><path d="M0 -8.400V.4" stroke={tone(8)} strokeWidth=".8" /></g><R x={-60} y={150} w={420} h={20} t={8} /></g>
  </>
);
/** After the marathon. */
const Epuise = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={3} /><F t={2} d="M-60 -10H360V40Q200 74 -60 50Z" /><R x={-60} y={96} w={420} h={60} t={5} /><path d="M-60 122H360" stroke="#fff" strokeWidth="3" strokeDasharray="24 14" />
    <path d="M214 98V14H290V98" fill="none" stroke={tone(8)} strokeWidth="6" /><R x={208} y={8} w={88} h={22} t={8} /><text x="252" y="25" textAnchor="middle" fontSize="15" fill="#fff" style={{ fontFamily: 'var(--bk-display)' }}>Arrivée</text>
    <g transform="translate(206 118) rotate(-90)"><P who="leo" x={0} y={0} s={0.86} mood="tired" pose={{ near: [-60, -30], far: [70, 60], legN: [-14, -10], legF: [22, 8] }} more={{ top: 7, skin: 4, legs: 8, ink: 9, wear: 'tee' }} /></g>
    <P who="jeanne" x={252} y={112} s={0.44} flip mood="smile" pose={{ near: [-150, -168], far: [140, 156] }} more={{ top: 6, skin: 3, legs: 8 }} /><g fill={tone(6)}><path d="M36 74q-5 8 0 12q5 -4 0 -12ZM52 62q-5 8 0 12q5 -4 0 -12ZM20 66q-5 8 0 12q5 -4 0 -12Z" /></g>
  </>
);
export const S4: Record<string, ComponentType> = { tombola: Tombola, 'd-contre': Contre, 'd-avec': Avec, 'b-colere': Colere, 'b-cafard': Cafard, 'b-epuise': Epuise };
