// The small pictures of chapter 10.
import type { ComponentType } from 'react';
import { Suitcase } from './p08';
import { Bunch, Cake, Leaves } from './p10';
import { F, P, tone } from './people';
import { At, Many, O, Plate, R } from './things';

const Wisteria = ({ n = 15, x0 = -10 }: { n?: number; x0?: number }) => <><Leaves x0={-40} x1={340} y={-16} deep={24} n={56} t={7} /><Many n={n} make={(a, b, c, i) => <At key={i} x={x0 + i * 22} y={2 + b * 10} s={0.6 + c * 0.3}><Bunch t={[5, 6, 3, 5, 2][i % 5]} n={i} h={36 + a * 18} /></At>} /></>;
const Glycine = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={3} /><circle cx="150" cy="80" r="110" fill={tone(2)} /><Wisteria />
    <P who="garance" x={34} y={212} s={0.96} cut="waist" mood="hush" pose={{ lean: 4, near: [30, 140], far: [8, 14] }} more={{ top: 8, skin: 3 }} /><P who="rosa" x={104} y={212} s={1} cut="waist" mood="cross" pose={{ near: [-46, 28], far: [44, -30] }} more={{ top: 1, under: 7, skin: 5, hatT: 8 }} /><P who="basile" x={264} y={212} s={1} flip sun={-1} cut="waist" mood="calm" pose={{ near: [30, 84], far: [20, 70] }} inNear={<g transform="translate(8 -2) scale(.8)"><Plate t={0} food={0} /></g>} />
    <R x={-60} y={118} w={420} h={70} t={1} /><R x={-60} y={118} w={420} h={5} t={4} /><At x={168} y={121} s={0.9}><Cake t={5} cut /></At>
  </>
);
const AimerBien = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={2} /><R x={0} y={150} w={200} h={50} t={4} /><At x={30} y={-6} s={0.9}><Bunch t={4} /></At><At x={172} y={-8} s={1}><Bunch t={5} n={3} /></At>
    <P who="jeanne" x={70} y={292} s={1.26} cut="waist" mood="smile" pose={{ near: [-6, 10], far: [84, 96] }} more={{ top: 6, skin: 3, ink: 8 }} /><P who="leo" x={138} y={294} s={1.28} flip sun={-1} cut="waist" mood="meh" pose={{ lean: 3, near: [-6, 10], far: [8, 14] }} more={{ top: 4, skin: 3 }} /><R x={0} y={186} w={200} h={14} t={6} />
  </>
);
const Aimer = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={8} /><circle cx="100" cy="62" r="50" fill={tone(1)} /><g fill="#fff"><Many n={26} make={(a, b, c, i) => <circle key={i} cx={a * 200} cy={b * 120} r={0.6 + c * 0.9} />} /></g><Leaves x0={-10} x1={210} y={-14} deep={18} n={50} t={8} /><Many n={14} make={(a, b, c, i) => <At key={i} x={4 + i * 15} y={b * 8} s={0.6 + c * 0.4}><Bunch t={[5, 6, 4][i % 3]} n={i} h={26 + a * 18} /></At>} />
    <P who="mei" x={66} y={292} s={1.26} cut="waist" mood="love" pose={{ lean: 5, near: [20, 76], far: [40, 84] }} more={{ top: 4, skin: 2 }} /><P who="leo" x={136} y={294} s={1.3} flip sun={-1} cut="waist" mood="love" pose={{ lean: 5, near: [20, 76], far: [40, 84] }} more={{ top: 6, skin: 3 }} /><R x={0} y={186} w={200} h={14} t={9} />
  </>
);
/** Up the stairs with a sofa. */
const Aider = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={3} /><F t={5} d="M-60 150V138H70V129H110V120H150V111H190V102H230V93H360V150Z" /><F t={2} d="M70 129H110V132H70ZM110 120H150V123H110ZM150 111H190V114H150ZM190 102H230V105H190ZM230 93H360V96H230Z" />
    <P who="rachid" x={246} y={95} s={0.5} flip sun={-1} mood="tired" pose={{ lean: 10, near: [50, 20], far: [54, 24], legN: [14, -18], legF: [-14, -10] }} more={{ top: 8, under: 2, skin: 5 }} /><P who="basile" x={58} y={139} s={0.58} mood="worry" pose={{ lean: 8, near: [80, 106], far: [86, 110], legN: [22, -20], legF: [-18, -16] }} />
    <g transform="translate(150 88) rotate(-13) scale(.92)"><F t={7} d="M-58 -30Q-58 -40 -48 -40H48Q58 -40 58 -30V0H-58Z" /><F t={6} d="M-50 -12H50V8H-50Z" /><F t={8} d="M-64 -20Q-64 -26 -56 -26Q-48 -26 -48 -20V12H-64ZM48 -20Q48 -26 56 -26Q64 -26 64 -20V12H48Z" /><path d="M0 -38V8" stroke={tone(8)} strokeWidth="1.600" /><path d="M-58 12v6M58 12v6" stroke={tone(9)} strokeWidth="4" /></g>
  </>
);
/** « Des frites ! Des frites ! » */
const Vouloir = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={4} /><g fill={tone(3)}>{[-40, 20, 80, 140, 200, 260, 320].map(x => <rect key={x} x={x} y="-10" width="30" height="130" />)}</g>
    <P who="tom" x={62} y={196} s={1.34} cut="waist" mood="shout" pose={{ near: [10, 90], far: [70, 172] }} more={{ top: 7, skin: 2, ink: 8 }} inFar={<path d="M0 6V-20M-4 -20V-28M0 -20V-28M4 -20V-28M-4 -20H4" stroke={tone(9)} strokeWidth="2" />} /><P who="lou" x={134} y={196} s={1.34} cut="waist" mood="shout" pose={{ near: [10, 90], far: [70, 172] }} more={{ top: 1, skin: 7 }} inFar={<path d="M0 6V-18M-3 -18Q-4 -30 0 -30Q4 -30 3 -18Z" stroke={tone(9)} strokeWidth="2" fill={tone(9)} />} />
    <P who="haddad" x={262} y={214} s={1.02} flip sun={-1} cut="waist" mood="cross" pose={{ near: [-46, 28], far: [80, 150] }} more={{ wear: 'coat', top: 8, skin: 3 }} /><R x={-60} y={112} w={420} h={40} t={1} /><R x={-60} y={112} w={420} h={5} t={5} /><O x={98} y={116} rx={26} ry={5} t={5} /><O x={98} y={114} rx={26} ry={5} t={0} />
  </>
);
const Supplier = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={6} /><R x={206} y={-10} w={70} h={136} t={9} /><R x={214} y={-4} w={54} h={130} t={2} /><circle cx="242" cy="30" r="12" fill="#fff" /><R x={-60} y={124} w={420} h={30} t={8} /><O x={110} y={130} rx={88} ry={6} t={5} />
    <P who="paul" x={96} y={130} s={0.7} hips={42} mood="cry" pose={{ lean: 6, tilt: -8, near: [60, 120], far: [70, 126], legN: [0, -90], legF: [80, -80], foot: [70, 0] }} more={{ top: 2, skin: 2, ink: 8, legs: 9 }} />
    <P who="rosa" x={186} y={131} s={0.62} mood="meh" pose={{ near: [-46, 28], far: [8, 14] }} more={{ wear: 'coat', top: 4, under: 1, skin: 5 }} /><At x={214} y={108} s={0.8}><Suitcase t={7} /></At>
  </>
);
export const S10: Record<string, ComponentType> = { glycine: Glycine, 'd-aimer-bien': AimerBien, 'd-aimer': Aimer, 'b-aider': Aider, 'b-vouloir': Vouloir, 'b-supplier': Supplier };
