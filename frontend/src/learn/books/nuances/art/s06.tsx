// The small pictures of chapter 6.
import type { ComponentType } from 'react';

import { F, P, tone } from './people';
import { At, Many, O, R } from './things';

/** Three seats in the dark. */
const Theatre = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={7} /><F t={6} d="M-60 -10H360L300 70H0Z" /><Many n={10} make={(_a, _b, _c, i) => <g key={i}><R x={-50 + i * 42} y={56} w={36} h={60} t={8} r={9} /><circle cx={-32 + i * 42} cy={48} r="11" fill={tone(8)} /></g>} />
    {[36, 126, 216].map(x => <R key={x} x={x} y={74} w={76} h={70} t={5} r={14} />)}
    <P who="awa" x={76} y={206} s={1.02} cut="waist" mood="hush" pose={{ lean: 7, near: [20, 128], far: [40, 100] }} more={{ top: 3, skin: 8 }} /><P who="basile" x={160} y={207} s={1.04} cut="waist" flip sun={-1} mood="calm" pose={{ near: [16, 100], far: [20, 104] }} /><P who="diallo" x={254} y={208} s={1.02} cut="waist" flip sun={-1} mood="cross" pose={{ lean: 5, near: [20, 140], far: [30, 100] }} more={{ top: 4, skin: 8, hatT: 2, under: 1 }} />
    {[8, 98, 188, 278].map(x => <R key={x} x={x} y={112} w={14} h={50} t={9} r={6} />)}<R x={-60} y={140} w={420} h={50} t={9} />
  </>
);
const Affirmer = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={2} /><F t={3} d="M0 0H200V40L0 120Z" /><R x={120} y={60} w={56} h={110} t={6} /><F t={8} d="M120 60H164L150 74V184L120 170Z" /><circle cx="146" cy="122" r="3" fill={tone(2)} />
    <P who="haddad" x={70} y={296} s={1.36} cut="waist" mood="talk" pose={{ near: [-8, 20], far: [80, 88] }} more={{ top: 7, skin: 3 }} /><R x={0} y={182} w={200} h={18} t={5} />
  </>
);
const Pretendre = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={8} /><circle cx="70" cy="86" r="78" fill={tone(7)} />
    <P who="paul" x={62} y={290} s={1.32} cut="waist" mood="smile" pose={{ lean: -5, near: [-46, 40], far: [60, 140] }} more={{ top: 3, skin: 2, ink: 6 }} /><P who="jeanne" x={156} y={294} s={1.2} flip sun={-1} cut="waist" mood="meh" pose={{ near: [24, 98], far: [30, 102] }} more={{ top: 5, skin: 3, ink: 4 }} />
    <g fill="#fff" style={{ fontFamily: 'var(--bk-display)' }}><text x="78" y="26" fontSize="17">Hola !</text><text x="126" y="48" fontSize="14">Ciao !</text><text x="20" y="22" fontSize="13">Hej !</text></g>
  </>
);
const Roman = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={3} /><circle cx="150" cy="66" r="78" fill={tone(2)} />
    <path d="M150 116Q110 88 40 98V26Q110 16 150 44Q190 16 260 26V98Q190 88 150 116Z" fill={tone(0)} /><path d="M150 116V44Q110 16 40 26V34Q110 24 142 50Z" fill={tone(2)} /><path d="M34 104Q110 94 150 122Q190 94 266 104V112Q190 102 150 130Q110 102 34 112Z" fill={tone(7)} />
    <g stroke={tone(3)} strokeWidth="2.400" strokeLinecap="round"><path d="M58 46Q94 42 128 56M58 58Q94 54 128 68M58 70Q94 66 128 80M58 82Q86 78 108 84" /><path d="M176 84Q206 74 242 82" /></g>
    <At x={186} y={78} s={0.34}><P who="mei" x={0} y={0} s={1} mood="shout" pose={{ near: [-150, -168], far: [130, 150] }} more={{ top: 6, skin: 2 }} /></At><At x={226} y={79} s={0.34}><P who="leo" x={0} y={0} s={1} flip mood="sad" pose={{ lean: 8, near: [20, 130], far: [30, 100] }} more={{ wear: 'robe', top: 8, skin: 3 }} /></At>
  </>
);
/** News: at the window, at the door, on the front page. */
const Info = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={4} /><F t={3} d="M-60 -10H120L20 150H-60Z" />
    <P who="lou" x={52} y={214} s={1.4} cut="waist" mood="joy" pose={{ near: [-60, 40], far: [120, 150] }} more={{ top: 7, skin: 7 }} /><P who="rosa" x={128} y={226} s={1.1} cut="waist" flip sun={-1} mood="oh" pose={{ near: [30, 150], far: [30, 100] }} more={{ top: 1, under: 6, skin: 5 }} />
    <g transform="translate(236 72) rotate(4)"><R x={-46} y={-54} w={92} h={122} t={1} /><R x={-38} y={-46} w={76} h={12} t={8} /><R x={-38} y={-28} w={42} h={36} t={5} /><circle cx="-17" cy="-12" r="9" fill={tone(2)} /><g stroke={tone(6)} strokeWidth="2.400"><path d="M10 -26H38M10 -18H38M10 -10H38M10 -2H38M10 6H30M-38 18H38M-38 26H38M-38 34H38M-38 42H20" /></g></g><O x={236} y={146} rx={50} ry={5} t={6} />
  </>
);
/** « Non, ce n'est pas moi. » */
const Miettes = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={5} /><F t={4} d="M-60 -10H190L110 150H-60Z" />
    <P who="tom" x={112} y={196} s={1.34} cut="waist" mood="worry" pose={{ near: [-20, 110], far: [60, 140] }} more={{ top: 2, skin: 2, ink: 8 }} /><g fill={tone(9)}><circle cx="120" cy="66" r="2.400" /><circle cx="128" cy="71" r="1.800" /><circle cx="114" cy="72" r="1.700" /><circle cx="108" cy="92" r="2" /><circle cx="124" cy="96" r="1.600" /></g>
    <R x={-60} y={114} w={420} h={36} t={8} /><R x={-60} y={114} w={420} h={5} t={6} /><O x={206} y={117} rx={52} ry={7} t={1} /><O x={206} y={115} rx={40} ry={4.500} t={3} /><F t={9} d="M188 114Q190 104 202 106L206 114Z" /><g fill={tone(9)}><circle cx="218" cy="115" r="2" /><circle cx="228" cy="113" r="1.500" /><circle cx="180" cy="116" r="1.700" /><circle cx="150" cy="110" r="1.800" /><circle cx="140" cy="112" r="1.400" /></g>
    <P who="rosa" x={272} y={226} s={1.1} flip sun={-1} cut="waist" mood="cross" pose={{ near: [-46, 36], far: [44, -30] }} more={{ top: 1, under: 3, skin: 5 }} /><R x={222} y={114} w={140} h={36} t={8} /><R x={222} y={114} w={140} h={5} t={6} />
  </>
);
/** Over the hedge. */
const Dispute = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={2} /><circle cx="60" cy="24" r="14" fill="#fff" />
    <P who="paul" x={84} y={204} s={1.02} cut="waist" mood="shout" pose={{ lean: 6, near: [-46, 30], far: [96, 100] }} more={{ top: 5, skin: 2, ink: 8 }} /><P who="awa" x={214} y={204} s={1.02} flip sun={-1} cut="waist" mood="fury" pose={{ lean: 6, near: [-46, 30], far: [120, 150] }} more={{ top: 7, skin: 8 }} />
    <g fill={tone(6)}><Many n={26} make={(a, b, _c, i) => <circle key={i} cx={-50 + i * 16} cy={122 - b * 8} r={14 + a * 6} />} /></g><R x={-60} y={122} w={420} h={30} t={6} /><g fill={tone(7)}><Many n={40} make={(a, b, _c, i) => <circle key={i} cx={-50 + a * 400} cy={116 + b * 34} r="3.400" />} /></g><path d="M140 40l14 10l-14 8l14 10" stroke={tone(7)} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
);
export const S6: Record<string, ComponentType> = { theatre: Theatre, 'd-affirmer': Affirmer, 'd-pretendre': Pretendre, 'b-roman': Roman, 'b-info': Info, 'b-miettes': Miettes, 'b-dispute': Dispute };
