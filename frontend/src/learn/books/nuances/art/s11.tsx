// The small pictures of chapter 11, and the six places of its game.
import type { ComponentType } from 'react';
import type { Place } from '../types';
import { F, P, tone } from './people';
import { Awning, Car, Clock, Frame, Globe, LampOld, Phono, Teapot } from './puces';
import { At, Brush, Cloud, L, Many, O, Pan, Pot, R } from './things';

const Puces = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={2} /><circle cx="250" cy="30" r="24" fill="#fff" /><Awning x0={-30} x1={160} y={-8} t={7} h={26} /><R x={-14} y={16} w={5} h={110} t={8} /><R x={146} y={16} w={5} h={110} t={8} />
    <P who="paul" x={66} y={212} s={0.98} cut="waist" mood="meh" pose={{ near: [-46, 28], far: [44, -30] }} more={{ top: 3, skin: 2, ink: 8 }} /><P who="basile" x={218} y={212} s={1} flip sun={-1} cut="waist" mood="think" pose={{ near: [40, 150], far: [84, 130] }} />
    <R x={-60} y={116} w={420} h={70} t={6} /><R x={-60} y={114} w={420} h={6} t={8} /><At x={18} y={116} s={0.82}><Phono /></At><At x={116} y={116} s={0.86}><Globe t={5} /></At><At x={148} y={116} s={0.86}><LampOld t={1} /></At><At x={262} y={116} s={0.9}><Teapot t={3} /></At><g transform="translate(168 112) rotate(82)"><Brush t={9} h={8} /></g>
  </>
);
const An = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={2} /><R x={0} y={176} w={200} h={24} t={5} /><R x={0} y={170} w={200} h={6} t={6} /><At x={62} y={178} s={1.42}><Clock t={7} /></At>
    <P who="paul" x={146} y={290} s={1.24} flip sun={-1} cut="waist" mood="smile" pose={{ near: [-6, 10], far: [80, 108] }} more={{ top: 4, skin: 2, ink: 8 }} /><R x={0} y={182} w={200} h={18} t={5} />
  </>
);
/** One tree, four seasons. */
const Annee = () => (
  <>
    {([[0, 3], [50, 5], [100, 7], [150, 8]] as const).map(([x, t]) => <R key={x} x={x} y={0} w={50} h={200} t={t} />)}<F t={9} d="M0 168Q100 150 200 168V200H0Z" /><F t={9} d="M92 170Q98 120 90 96L64 66L70 62L94 84L96 50H104L106 84L130 60L136 65L110 98Q104 124 110 170Z" />
    <path d="M78 72L58 40M74 66L52 62M122 74L148 48M126 70L156 72M150 66L166 44M148 72L172 80" stroke={tone(9)} strokeWidth="4" strokeLinecap="round" /><g fill="#fff"><Many n={22} make={(a, b, c, i) => <circle key={i} cx={30 + a * 42} cy={26 + b * 50} r={3.5 + c * 4} />} /></g><g fill={tone(3)}><Many n={22} make={(a, b, c, i) => <circle key={i} cx={68 + a * 30} cy={16 + b * 46} r={6 + c * 6} />} /></g><g fill={tone(4)}><Many n={18} make={(a, b, c, i) => <circle key={i} cx={104 + a * 34} cy={20 + b * 44} r={5 + c * 5} />} /><Many n={9} make={(a, b, c, i) => <path key={i} d="M0 0Q-4 -5 0 -11Q4 -5 0 0Z" transform={`translate(${108 + a * 34} ${86 + b * 66}) rotate(${c * 300})`} />} /></g><g fill="#fff"><Many n={18} make={(a, b, c, i) => <circle key={i} cx={154 + a * 44} cy={8 + b * 150} r={1.2 + c * 1.6} />} /></g>
    <circle cx="26" cy="30" r="11" fill="#fff" /><P who="jeanne" x={36} y={178} s={0.44} mood="joy" more={{ top: 7, skin: 2 }} /><P who="lou" x={164} y={180} s={0.56} mood="joy" pose={{ near: [-140, -156], far: [128, 144] }} more={{ wear: 'coat', top: 3, skin: 7, hat: 'beanie', hatT: 2 }} />
  </>
);
/** Four people at work. */
const Travail = () => (
  <>
    {([[-60, 2], [75, 4], [150, 6], [225, 8]] as const).map(([x, t]) => <R key={x} x={x} y={-10} w={140} h={160} t={t} />)}
    <P who="tom" x={36} y={216} s={1} cut="waist" mood="tired" pose={{ near: [20, 80], far: [30, 90] }} more={{ kid: undefined, tall: 1, hat: 'cap', hatT: 7, top: 6, skin: 2, ink: 7 }} /><R x={44} y={76} w={34} h={26} t={5} /><path d="M61 76V102" stroke={tone(2)} strokeWidth="4" />
    <P who="ines" x={108} y={216} s={1} cut="waist" mood="calm" pose={{ near: [30, 90], far: [40, 94] }} more={{ wear: 'shirt', phones: undefined, top: 1, skin: 4 }} /><F t={8} d="M116 100L122 78H146L140 100Z" /><P who="paul" x={184} y={216} s={1} cut="waist" mood="smile" pose={{ near: [20, 70], far: [40, 80] }} more={{ wear: 'apron', hat: 'chef', top: 1, under: 3, skin: 2, ink: 8 }} /><F t={3} d="M184 100Q184 88 200 86H214Q226 90 224 100Z" /><path d="M192 97l5 -7M202 97l5 -8M212 97l4 -7" stroke={tone(1)} strokeWidth="2" />
    <P who="awa" x={262} y={216} s={1} cut="waist" mood="love" pose={{ lean: 4, near: [20, 130], far: [40, 130] }} more={{ wear: 'coat', top: 1, under: 5, skin: 7 }} /><path d="M252 62Q262 82 272 62M262 74V84" stroke={tone(4)} strokeWidth="2" fill="none" /><circle cx="262" cy="86" r="3.500" fill={tone(4)} />
    <R x={-60} y={100} w={135} h={50} t={4} /><R x={75} y={100} w={75} h={50} t={6} /><R x={150} y={100} w={75} h={50} t={8} /><R x={225} y={100} w={135} h={50} t={9} />
  </>
);
/** Nearer and nearer. */
const Gens = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={2} /><circle cx="236" cy="66" r="66" fill={tone(1)} /><R x={-60} y={122} w={420} h={30} t={5} />
    <P who="paul" x={34} y={218} s={1} cut="waist" mood="calm" pose={{ near: [-6, 10], far: [70, 150] }} more={{ top: 3, skin: 2, ink: 6 }} />
    <P who="leo" x={118} y={218} s={1} cut="waist" mood="joy" pose={{ near: [-6, 10], far: [60, 120] }} more={{ top: 6, skin: 3 }} /><P who="awa" x={150} y={218} s={1} flip sun={-1} cut="waist" mood="joy" pose={{ near: [-6, 10], far: [60, 120] }} more={{ top: 7, skin: 8 }} />
    <P who="ines" x={262} y={222} s={1} flip sun={-1} cut="waist" mood="love" pose={{ near: [40, 96], far: [60, 80] }} more={{ top: 7, skin: 4, phones: undefined }} /><P who="rosa" x={228} y={222} s={1.04} cut="waist" mood="love" pose={{ near: [40, 90], far: [70, 100] }} more={{ top: 1, under: 5, skin: 5 }} />
  </>
);
/** After the cows. */
const Probleme = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={4} /><At x={40} y={40} s={0.9}><Cloud t={2} /></At><At x={250} y={34} s={1.1}><Cloud t={2} /></At><F t={6} d="M-60 86Q80 62 200 84T360 78V150H-60Z" />
    <P who="basile" x={46} y={214} s={1} cut="waist" mood="oh" pose={{ near: [-20, 10], far: [10, 20] }} />
    <g transform="translate(168 122)"><R x={-34} y={-34} w={7} h={34} t={2} /><R x={-20} y={-32} w={7} h={34} t={1} /><R x={16} y={-32} w={7} h={34} t={1} /><R x={30} y={-34} w={7} h={34} t={2} /><F t={1} d="M-40 -66Q0 -76 38 -66Q48 -50 40 -28Q0 -20 -38 -28Q-46 -50 -40 -66Z" /><F t={8} d="M-22 -68Q-4 -72 0 -58Q-8 -44 -24 -50ZM10 -44Q28 -50 32 -36Q22 -26 10 -30Z" /><F t={1} d="M36 -72Q54 -84 66 -70L74 -50Q72 -42 62 -42Q50 -44 40 -56Z" /><F t={5} d="M62 -56Q74 -56 74 -48Q72 -42 62 -42Q56 -46 62 -56Z" /><F t={8} d="M40 -74L32 -86L46 -80ZM60 -76L70 -86L66 -72Z" /><circle cx="56" cy="-64" r="2" fill={tone(9)} /><path d="M-40 -60Q-54 -44 -48 -24" stroke={tone(2)} strokeWidth="3" fill="none" /><F t={3} d="M60 -46L56 -26L74 -10L84 -20L72 -44Z" /><path d="M58 -34L78 -28M62 -44L72 -14M70 -44L80 -20" stroke={tone(7)} strokeWidth="1.600" /></g>
    <F t={2} d="M206 122L286 116L300 134L198 138Z" /><path d="M222 121L218 137M244 119L246 136M266 118L274 135M203 128L294 124" stroke={tone(6)} strokeWidth="1.600" /><O x={262} y={125} rx={12} ry={3} t={0} /><F t={7} d="M224 128L238 126L240 116H226Z" />
  </>
);
export const S11: Record<string, ComponentType> = { puces: Puces, 'd-an': An, 'd-annee': Annee, 'b-travail': Travail, 'b-gens-puces': Gens, 'b-probleme': Probleme };

/** The places of the game, 300 by 120. */
export const PLACES: Record<Place, ComponentType> = {
  garage: () => <><R x={-60} y={-60} w={420} h={260} t={4} /><g fill={tone(6)}>{[190, 214, 238, 262].map((x, i) => <path key={x} d={i % 2 ? `M${x} 10h5v34h-5ZM${x - 4} 6h13v8h-13Z` : `M${x} 14h5v30h-5ZM${x - 3} 10h4v8h-4ZM${x + 4} 10h4v8h-4Z`} />)}</g><At x={150} y={74} s={1}><Car t={7} /></At><R x={88} y={76} w={124} h={6} t={9} /><R x={144} y={82} w={12} h={40} t={8} /><P who="leo" x={48} y={208} s={1} cut="waist" mood="shout" pose={{ near: [-46, 28], far: [70, 140] }} more={{ top: 2, skin: 3 }} /><R x={-60} y={114} w={420} h={90} t={8} /></>,
  tribunal: () => <><R x={-60} y={-60} w={420} h={260} t={7} />{[-20, 50, 230, 300].map(x => <R key={x} x={x} y={-60} w={18} h={190} t={6} />)}<path d="M150 -6V30M126 6H174M126 6L116 26H136ZM174 6L164 26H184Z" stroke={tone(3)} strokeWidth="2.400" fill="none" strokeLinejoin="round" /><P who="haddad" x={146} y={206} s={0.96} cut="waist" mood="cross" pose={{ near: [30, 96], far: [50, 100] }} more={{ top: 9, skin: 3 }} /><R x={70} y={100} w={160} h={100} t={5} /><R x={62} y={94} w={176} h={8} t={3} /><R x={164} y={84} w={26} h={10} t={1} /><P who="basile" x={24} y={226} s={0.9} cut="waist" mood="worry" /></>,
  musee: () => <><R x={-60} y={-60} w={420} h={260} t={2} /><R x={-60} y={-60} w={420} h={64} t={3} /><At x={44} y={70} s={1}><Frame w={56} h={54} t={7}><F t={5} d="M-24 -4V-16Q0 -36 24 -14V-4Z" /></Frame></At><P who="garance" x={126} y={206} s={0.98} cut="waist" mood="smile" pose={{ near: [-6, 10], far: [84, 110] }} more={{ top: 7, skin: 3 }} /><R x={190} y={78} w={64} h={90} t={6} /><R x={186} y={72} w={72} h={7} t={8} /><At x={222} y={73} s={1.1}><Teapot t={5} /></At><rect x="192" y="22" width="60" height="50" fill="#fff" opacity=".35" stroke={tone(5)} strokeWidth="1.500" /><R x={-60} y={116} w={420} h={90} t={5} /><R x={190} y={116} w={64} h={60} t={6} /></>,
  bar: () => <><R x={-60} y={-60} w={420} h={260} t={8} /><R x={-60} y={34} w={420} h={4} t={5} />{[190, 206, 224, 240, 258, 276].map((x, i) => <F key={x} t={2 + (i % 4)} d={`M${x} 34V14Q${x} 8 ${x + 3} 6V-4H${x + 7}V6Q${x + 10} 8 ${x + 10} 14V34Z`} />)}<circle cx="150" cy="-4" r="30" fill={tone(1)} opacity=".3" /><path d="M150 -60V-14" stroke={tone(3)} strokeWidth="1.600" /><F t={3} d="M136 -2Q138 -14 150 -14Q162 -14 164 -2Z" /><P who="leo" x={96} y={206} s={1} cut="waist" mood="joy" pose={{ near: [-140, -160], far: [130, 156] }} more={{ top: 5, skin: 3, ink: 9 }} /><P who="awa" x={196} y={208} s={0.98} flip sun={-1} cut="waist" mood="joy" pose={{ near: [40, 150], far: [30, 90] }} more={{ top: 3, skin: 7 }} /><R x={-60} y={106} w={420} h={90} t={7} /><R x={-60} y={102} w={420} h={7} t={4} /></>,
  cuisine: () => <><R x={-60} y={-60} w={420} h={260} t={3} /><R x={-60} y={12} w={420} h={5} t={7} />{[30, 66, 214, 250].map((x, i) => <At key={x} x={x} y={16} s={0.62}><Pan t={5 + (i % 2)} /></At>)}<P who="rosa" x={136} y={208} s={1} cut="waist" mood="think" pose={{ near: [30, 90], far: [16, 148] }} more={{ hat: 'chef', hair: 'crop', top: 1, under: 5, skin: 5 }} /><R x={-60} y={104} w={420} h={96} t={6} /><R x={-60} y={100} w={420} h={6} t={2} /><At x={240} y={101} s={0.9}><Pot t={8} /></At><F t={8} d="M110 104H196L206 120H100Z" /><path d="M118 110h20M146 108v8M160 110h24" stroke={tone(2)} strokeWidth="3" strokeLinecap="round" /></>,
  caisse: () => <><R x={-60} y={-60} w={420} h={260} t={5} />{[0, 34].map(y => <g key={y}><R x={-60} y={y + 24} w={420} h={4} t={8} />{Array.from({ length: 16 }, (_, i) => <R key={i} x={-20 + i * 21} y={y + 6 + (i % 3) * 3} w={14} h={18 - (i % 3) * 3} t={2 + ((i + y) % 5)} />)}</g>)}<P who="ines" x={196} y={206} s={0.98} flip sun={-1} cut="waist" mood="smile" pose={{ near: [40, 90], far: [60, 96] }} more={{ wear: 'apron', top: 8, under: 2, skin: 4, phones: undefined }} /><P who="basile" x={92} y={206} s={0.98} cut="waist" mood="calm" pose={{ near: [30, 84], far: [40, 90] }} /><g fill={tone(1)}><circle cx="146" cy="68" r="4" /><circle cx="152" cy="76" r="4" /><circle cx="143" cy="80" r="4" /></g><R x={-60} y={104} w={420} h={96} t={8} /><R x={-60} y={100} w={420} h={7} t={2} /><F t={7} d="M228 100V74L240 62H272V100Z" /><R x={244} y={68} w={24} h={12} t={2} /><L d="M236 88H266" t={3} w={3} /></>,
};
