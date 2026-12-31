// The small pictures of chapter 9.
import type { ComponentType } from 'react';
import { Bino, Fern, Pivert, Trunk } from './oiseaux';
import { F, P, tone } from './people';
import { At, Cloud, L, Many, O, R } from './things';

const Foret = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={3} /><circle cx="110" cy="20" r="80" fill={tone(2)} /><g fill={tone(4)}><Many n={22} make={(a, _b, c, i) => <rect key={i} x={-50 + i * 17 + a * 6} y={-10} width={3 + c * 6} height={160} />} /></g><F t={5} d="M-60 104Q60 88 180 104T360 98V190H-60Z" />
    <Trunk x={268} y={170} w={44} t={8} moss={6} /><At x={240} y={50} s={0.62} flip><Pivert /></At>
    <P who="basile" x={48} y={212} s={1} flip sun={-1} cut="waist" mood="calm" pose={{ near: [58, 150], far: [70, 146] }} inNear={<g transform="translate(3 -5) rotate(-14)"><Bino /></g>} /><P who="mei" x={122} y={212} s={1} cut="waist" mood="hush" pose={{ lean: 3, near: [28, 142], far: [8, 14] }} more={{ wear: 'coat', top: 7, under: 2, skin: 2 }} /><P who="lou" x={180} y={196} s={1.24} cut="waist" mood="joy" pose={{ near: [-20, 10], far: [116, 126] }} more={{ top: 2, skin: 7 }} />
    <Fern x={8} y={186} s={0.9} t={7} /><Fern x={92} y={190} s={0.8} t={7} /><Fern x={218} y={188} s={0.84} t={7} /><Fern x={300} y={186} s={0.9} t={8} />
  </>
);
/** A map, and the pin where she lives. */
const Savoir = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={2} /><R x={84} y={18} w={104} h={112} t={0} /><g fill={tone(3)}>{[[90, 24, 30, 22], [126, 24, 24, 34], [156, 24, 26, 20], [90, 52, 20, 30], [116, 64, 34, 20], [156, 50, 26, 34], [90, 90, 34, 34], [130, 90, 22, 18], [130, 112, 22, 12], [158, 92, 24, 32]].map(([x, y, w, h]) => <rect key={`${x}${y}`} x={x} y={y} width={w} height={h} />)}</g><F t={5} d="M84 104Q120 78 152 88T188 78V84Q170 94 152 94T84 112Z" /><path d="M96 86V50H122V60H153V46" stroke={tone(8)} strokeWidth="2.600" strokeDasharray="4 4" fill="none" />
    <path d="M153 46Q142 32 146 24Q153 14 160 24Q164 32 153 46Z" fill={tone(8)} /><circle cx="153" cy="27" r="3.600" fill="#fff" />
    <P who="leo" x={56} y={294} s={1.34} cut="waist" mood="smile" pose={{ near: [-8, 20], far: [88, 118] }} more={{ top: 6, skin: 3 }} /><R x={0} y={184} w={200} h={16} t={5} />
  </>
);
/** Everybody at the window knows him. */
const Connaitre = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={8} /><R x={0} y={0} w={94} h={184} t={6} /><R x={104} y={14} w={96} h={170} t={7} /><F t={9} d="M0 184H200V200H0Z" />
    {([[24, 58, 'rosa', 'joy'], [70, 58, 'paul', 'smile'], [134, 66, 'jeanne', 'joy'], [178, 66, 'awa', 'smile']] as const).map(([x, y, who, mood]) => <g key={x}><R x={x - 17} y={y - 46} w={34} h={62} t={9} /><g transform={`translate(${x} ${y}) scale(.54)`}><P who={who} x={-2} y={120} s={1} cut="waist" mood={mood} pose={{ near: [-140, -170], far: [8, 20] }} more={who === 'awa' ? { skin: 7, top: 2 } : { top: 2 }} /></g><R x={x - 19} y={y + 14} w={38} h={5} t={3} /></g>)}
    <R x={60} y={96} w={26} h={88} t={9} /><P who="diallo" x={110} y={192} s={0.64} mood="joy" pose={{ near: [-20, 10], far: [140, 164], legN: [18, 4], legF: [-14, -22] }} more={{ top: 3, skin: 8, hatT: 1, legs: 4 }} />
  </>
);
const Souvenir = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={4} /><circle cx="212" cy="60" r="92" fill={tone(3)} />
    <P who="garance" x={48} y={228} s={1.1} cut="waist" mood="love" pose={{ lean: 5, near: [20, 96], far: [40, 100] }} more={{ top: 7, skin: 3 }} />
    <F t={8} d="M112 26L206 20L300 26V126L206 120L112 126Z" /><F t={0} d="M118 28Q162 14 206 28V116Q162 104 118 118Z" /><F t={1} d="M294 28Q250 14 206 28V116Q250 104 294 118Z" />
    <g transform="translate(140 62) rotate(-4)"><R x={-15} y={-26} w={42} h={52} t={2} /><R x={-11} y={-22} w={34} h={36} t={5} /><F t={8} d="M-11 14V6Q4 -4 23 8V14Z" /><circle cx="14" cy="-12" r="5" fill="#fff" /></g>
    <g transform="translate(184 66) rotate(5)"><R x={-14} y={-20} w={32} h={42} t={2} /><svg x="-11" y="-17" width="26" height="28" viewBox="-26 -30 52 56"><rect x="-30" y="-34" width="60" height="70" fill={tone(6)} /><P who="lou" x={-2} y={106} s={1} cut="waist" mood="joy" more={{ top: 2, skin: 7 }} /></svg></g>
    <g transform="translate(248 64) rotate(3)"><R x={-32} y={-28} w={66} h={52} t={2} /><svg x="-28" y="-24" width="58" height="38" viewBox="-42 -26 84 56"><rect x="-44" y="-30" width="90" height="64" fill={tone(4)} /><P who="garance" x={-16} y={176} s={1} cut="waist" mood="joy" more={{ ink: 7, old: undefined, glasses: undefined, top: 2 }} /><P who="diallo" x={20} y={178} s={1} flip cut="waist" mood="joy" more={{ ink: 9, old: undefined, glasses: undefined, top: 8, hatT: 2 }} /></svg></g>
    <R x={-60} y={126} w={420} h={24} t={7} />
  </>
);
/** Blue sky: three of them have no umbrella. */
const Pluie = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={2} /><circle cx="150" cy="30" r="17" fill="#fff" /><At x={286} y={44} s={0.8}><Cloud t={4} /></At><R x={-60} y={124} w={420} h={30} t={5} />
    <P who="ines" x={34} y={216} s={1} cut="waist" mood="calm" pose={{ near: [-8, 10], far: [70, 110] }} more={{ top: 5, skin: 4 }} /><P who="awa" x={104} y={216} s={1} cut="waist" mood="think" pose={{ near: [20, 148], far: [8, 16] }} more={{ top: 7, skin: 8 }} />
    <P who="haddad" x={184} y={216} s={1} cut="waist" mood="cross" pose={{ near: [-46, 28], far: [44, -30] }} more={{ top: 8, skin: 3 }} /><P who="paul" x={252} y={218} s={1} cut="waist" mood="smile" pose={{ near: [-6, 10], far: [40, 150] }} more={{ wear: 'coat', hat: 'hood', hatT: 6, top: 6, under: 2, skin: 2 }} />
    <L d="M270 126V22" t={9} w={2.4} /><F t={8} d="M212 40Q218 -2 270 -6Q322 -2 328 40Q314 32 299 40Q284 32 270 40Q256 32 241 40Q226 32 212 40Z" />
  </>
);
/** What can it be? */
const Deviner = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={5} /><F t={4} d="M-60 -10H360V20Q160 60 -60 40Z" /><R x={-60} y={118} w={420} h={34} t={7} />
    <P who="tom" x={62} y={196} s={1.36} cut="waist" mood="joy" pose={{ lean: 4, near: [30, 130], far: [44, 134] }} more={{ top: 2, skin: 2, ink: 8 }} />
    <g transform="translate(200 78) rotate(72)"><F t={2} d="M-6 -44Q-30 -46 -30 -20Q-30 -6 -20 -2Q-38 8 -36 32Q-32 54 0 54Q32 54 36 32Q38 8 20 -2Q30 -6 30 -20Q30 -46 6 -44L7 -96H16V-116H-16V-96H-7Z" /><F t={3} d="M-6 -44Q-30 -46 -30 -20Q-30 -6 -20 -2Q-38 8 -36 32Q-32 54 -10 54Q-22 30 -10 4Q-18 -20 -4 -44L-5 -96H-16V-116H-10V-96H-7Z" /><path d="M-35 22Q0 30 36 22M-1 -44V54" stroke={tone(8)} strokeWidth="5" fill="none" /><g transform="translate(0 24)"><F t={8} d="M0 0L-18 -14Q-24 0 -16 10ZM0 0L18 -14Q24 0 16 10Z" /><circle r="5" fill={tone(9)} /></g></g>
    <P who="rosa" x={278} y={222} s={1.04} flip sun={-1} cut="waist" mood="smile" pose={{ near: [22, 96], far: [30, 100] }} more={{ top: 1, under: 7, skin: 5 }} />
  </>
);
const Tete = () => (
  <>
    <R x={-60} y={-10} w={160} h={160} t={2} /><R x={100} y={-10} w={100} h={160} t={4} /><R x={200} y={-10} w={160} h={160} t={7} /><R x={-60} y={122} w={160} h={30} t={4} /><R x={100} y={122} w={100} h={30} t={6} /><R x={200} y={122} w={160} h={30} t={9} />
    <At x={72} y={34} s={0.6}><Cloud t={0} /></At><At x={34} y={18} s={0.36}><Cloud t={0} /></At><P who="ines" x={42} y={212} s={1} cut="waist" mood="bliss" pose={{ tilt: -8, near: [20, 140], far: [8, 14] }} more={{ top: 6, skin: 4 }} />
    <P who="leo" x={148} y={214} s={1} cut="waist" mood="think" pose={{ near: [22, 146], far: [8, 16] }} more={{ top: 8, skin: 3 }} />
    <P who="paul" x={248} y={212} s={1} cut="waist" mood="worry" pose={{ lean: 5, tilt: 6, near: [215, 120], far: [145, 240] }} more={{ top: 3, skin: 2, ink: 5 }} /><g fill={tone(2)}><path d="M286 118l6 -8l9 2l2 8l-8 4ZM212 120l5 -6l7 3l-1 6l-8 1Z" /></g><O x={296} y={125} rx={12} ry={2} t={8} />
  </>
);
export const S9: Record<string, ComponentType> = { foret: Foret, 'd-savoir': Savoir, 'd-connaitre': Connaitre, 'b-souvenir': Souvenir, 'b-pluie': Pluie, 'b-deviner': Deviner, 'b-tete': Tete };
