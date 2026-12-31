// The small pictures of chapter 7.
import type { ComponentType } from 'react';
import { Drill, Hammer } from './p07';
import { F, P, tone } from './people';
import { At, Many, R, Tin } from './things';

const Chantier = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={3} /><g stroke={tone(4)} strokeWidth="1.600"><Many n={10} make={(_a, _b, _c, i) => <path key={i} d={`M-60 ${6 + i * 18}H360`} />} /><Many n={60} make={(_a, _b, _c, i) => <path key={i} d={`M${-50 + (i % 15) * 28 + (Math.floor(i / 15) % 2) * 14} ${6 + Math.floor(i / 15) * 36}v18`} />} /></g>
    <F t={8} d="M196 30L214 22L232 28L246 20L262 34L258 56L268 74L250 92L228 86L210 94L198 78L204 58Z" /><F t={2} d="M206 38L230 34L254 40L250 60L256 72L244 82L226 78L212 82L208 70L212 56Z" /><g fill={tone(6)}><R x={216} y={52} w={28} h={12} t={6} /><R x={219} y={46} w={28} h={12} t={7} /></g><circle cx="233" cy="52" r="3.500" fill={tone(2)} />
    <P who="rachid" x={56} y={206} s={0.98} mood="shout" pose={{ lean: 6, near: [-46, 30], far: [14, 60] }} more={{ top: 8, under: 1, skin: 5, hatT: 2 }} /><P who="basile" x={148} y={208} s={0.98} mood="worry" pose={{ tilt: 6, near: [10, 30], far: [20, 64] }} inFar={<g transform="rotate(30)"><Drill /></g>} />
    <R x={-60} y={130} w={420} h={60} t={7} /><R x={-60} y={130} w={420} h={6} t={6} /><At x={270} y={132} s={0.8}><Tin t={5} open /></At>
  </>
);
const Mettre = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={2} /><R x={118} y={22} w={64} h={160} t={7} r={4} /><R x={125} y={29} w={50} h={146} t={1} /><F t={0} d="M130 34H156L130 96Z" /><R x={0} y={182} w={200} h={18} t={5} />
    <P who="ines" x={70} y={190} s={0.92} mood="calm" pose={{ lean: -3, near: [-70, -100], far: [84, 120], legN: [-4, 0], legF: [7, 0] }} more={{ top: 5, skin: 4 }} /><F t={7} d="M44 100Q30 92 34 74L20 78Q18 112 38 164L62 168L66 104Z" /><F t={8} d="M34 74L20 78Q18 112 38 164L44 165Q28 116 34 74Z" />
  </>
);
const Porter = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={2} /><F t={8} d="M0 0H60V200H0ZM140 0H200V200H140Z" />{[[14, 30], [14, 84], [158, 30], [158, 84]].map(([x, y]) => <R key={`${x}${y}`} x={x} y={y} w={26} h={34} t={3} />)}<F t={9} d="M0 178H200V200H0Z" />
    <P who="mei" x={100} y={192} s={0.94} mood="smile" pose={{ lean: 3, near: [-24, 14], far: [10, 22], legN: [24, 4], legF: [-16, -30], foot: [0, 30] }} more={{ wear: 'coat', top: 5, under: 1, skin: 2, legs: 1, hair: 'long' }} />
  </>
);
/** The same chair, twice: botched and perfect. */
const Soin = () => (
  <>
    <R x={-60} y={-10} w={210} h={160} t={3} /><R x={150} y={-10} w={210} h={160} t={6} /><R x={-60} y={126} w={210} h={24} t={5} /><R x={150} y={126} w={210} h={24} t={8} />
    <g stroke={tone(7)} strokeWidth="6" strokeLinecap="round"><path d="M86 128L92 84M122 128L112 86M80 82L126 88M84 82L76 34M112 84L122 40M76 44L122 52" /></g><path d="M100 74l-6 -12M118 34l8 -7" stroke={tone(9)} strokeWidth="2" /><P who="paul" x={34} y={212} s={1.02} cut="waist" mood="meh" pose={{ near: [-46, 40], far: [20, 40] }} more={{ top: 2, skin: 2, ink: 8 }} />
    <g stroke={tone(2)} strokeWidth="6" strokeLinecap="round"><path d="M196 128V84M232 128V84M192 82H238M196 82V30M196 40H214M196 56H214" /></g><g fill={tone(1)}>{[[186, 24], [246, 66]].map(([x, y]) => <path key={x} d={`M${x} ${y - 7}Q${x + 1} ${y - 1} ${x + 7} ${y}Q${x + 1} ${y + 1} ${x} ${y + 7}Q${x - 1} ${y + 1} ${x - 7} ${y}Q${x - 1} ${y - 1} ${x} ${y - 7}Z`} />)}</g><P who="awa" x={274} y={214} s={1.04} flip sun={-1} cut="waist" mood="think" pose={{ lean: 6, near: [50, 100], far: [60, 92] }} more={{ top: 3, skin: 8 }} inNear={<g transform="rotate(-70)"><path d="M0 0V-16" stroke={tone(9)} strokeWidth="3" /><path d="M-2.500 -16h5l-1 -8q-2 -3 -3 0Z" fill={tone(5)} /></g>} />
  </>
);
const MettreBand = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={2} /><R x={-60} y={122} w={420} h={30} t={6} />
    <R x={30} y={26} w={62} h={48} t={7} /><R x={35} y={31} w={52} h={38} t={1} /><F t={5} d="M37 67L54 44L64 56L72 48L85 67Z" /><path d="M46 26L61 14L76 26" stroke={tone(9)} strokeWidth="1.600" fill="none" /><circle cx="61" cy="13" r="2.500" fill={tone(9)} />
    <P who="basile" x={132} y={214} s={1.02} flip sun={-1} cut="waist" mood="smile" pose={{ near: [70, 130], far: [100, 128] }} inNear={<g transform="rotate(20)"><Hammer /></g>} />
    <F t={7} d="M212 128L206 84Q204 76 214 76H262Q272 76 270 84L264 128Z" /><path d="M224 78Q224 58 238 58Q252 58 252 78" stroke={tone(8)} strokeWidth="4" fill="none" /><F t={4} d="M214 78L206 58L222 62L228 78ZM240 78L244 48L256 50L254 78Z" /><path d="M262 78L276 62" stroke={tone(9)} strokeWidth="4" strokeLinecap="round" /><P who="ines" x={286} y={214} s={1} flip sun={-1} cut="waist" mood="cross" pose={{ near: [40, 72], far: [50, 80] }} more={{ top: 5, skin: 4 }} />
  </>
);
/** The postman and the owner. */
const Avoir = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={2} />{[[172, 70, 5], [218, 90, 7], [270, 62, 6]].map(([x, h, t]) => <g key={x} transform={`translate(${x} 122)`}><R x={0} y={-h} w={42} h={h} t={t} /><F t={8} d={`M-5 ${-h}L21 ${-h - 24}L47 ${-h}Z`} /><R x={8} y={-h + 10} w={9} h={12} t={1} /><R x={25} y={-h + 10} w={9} h={12} t={1} /><R x={16} y={-20} w={11} h={20} t={9} /></g>)}
    <R x={-60} y={122} w={420} h={30} t={4} /><R x={86} y={84} w={26} h={20} t={7} r={3} /><R x={97} y={104} w={5} h={22} t={8} /><R x={91} y={91} w={16} h={3} t={2} />
    <P who="diallo" x={42} y={214} s={1.02} cut="waist" mood="joy" pose={{ near: [30, 120], far: [50, 120] }} more={{ top: 6, skin: 8, hatT: 3 }} inNear={<g transform="rotate(-10)"><R x={-6} y={-15} w={28} h={19} t={0} /><path d="M-6 -15L8 -4L22 -15" stroke={tone(6)} strokeWidth="1.500" fill="none" /></g>} />
    <P who="garance" x={150} y={214} s={1} cut="waist" mood="smile" pose={{ near: [-46, 40], far: [90, 100] }} more={{ top: 8, skin: 3 }} />
  </>
);
export const S7: Record<string, ComponentType> = { chantier: Chantier, 'd-mettre': Mettre, 'd-porter': Porter, 'b-soin': Soin, 'b-mettre': MettreBand, 'b-avoir': Avoir };
