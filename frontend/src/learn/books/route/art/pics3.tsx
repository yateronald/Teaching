// The drawings inside the chapters 6 to 8.
import type { ReactNode } from 'react';
import { Away, Counter } from './away';
import { CarSide } from './car';
import { C, dark } from './ink';
import { Cloud, Cypress, Fir, Sun, Tree } from './kit';
import { Bike, Marmot, Peak, Poteau, Sheep } from './mount';
import { Person } from './people';
import { Heavy, Rain, Sock, Valise } from './storm';
import { Barrier, Cross, Train } from './train';

/** Chapter 6. Twenty minutes: there is time for lunch. */
export function Repas() {
  return (
    <>
      <path d="M0 0H300V170H0Z" fill="#bfe3f4" /><Cloud x={226} y={34} s={0.5} /><path d="M0 72Q80 56 160 66T300 58V170H0Z" fill="#c9d06a" /><path d="M0 84H300V170H0Z" fill="#f0c65a" />
      {[14, 34, 268, 288].map((x, i) => <Cypress key={x} x={x} y={82} s={0.44 + (i % 2) * 0.1} c="#3f7a4d" />)}
      <Train x={286} y={94} s={0.62} n={4} /><path d="M0 94H300V97H0Z" fill="#6b7078" /><path d="M0 97H300V104H0Z" fill="#b5aa92" />
      <path d="M0 104H300V170H0Z" fill="#9cc65e" /><path d="M110 104H196L212 170H94Z" fill={C.tar} /><Cross x={22} y={150} s={0.7} /><Barrier x={44} y={152} s={0.86} len={260} />
      <Person who="farid" x={98} y={194} s={0.7} mood="proud" left={[-30, 60]} right={[46, 100]} legs="none" /><Person who="solange" x={150} y={192} s={0.7} mood="smile" left={[-34, 46]} right={[34, -46]} legs="none" /><Person who="ines" x={202} y={194} s={0.68} mood="worry" left={[-24, 44]} right={[30, 128]} legs="none" /><Person who="nils" x={254} y={192} s={0.7} mood="oh" left={[-40, -10]} right={[40, 160]} legs="none" />
      {/* the table */}
      <path d="M66 140H286V146H66Z" fill="#fff" /><path d="M66 146H286V170H66Z" fill={C.red} /><path d={Array.from({ length: 11 }, (_, i) => `M${66 + i * 20} 146h10v24h-10Z`).join('')} fill="#fff" />
      <g transform="translate(128 108) rotate(-16)"><path d="M-22 -4Q-22 -9 -14 -9H26Q34 -9 34 -4T26 1H-14Q-22 1 -22 -4Z" fill="#d9964a" /><path d="M-12 -8L-7 0M0 -8L5 0M12 -8L17 0" stroke="#f3cf96" strokeWidth="2" /></g>
      <path d="M168 140V124Q168 121 171 119V113H177V119Q180 121 180 124V140Z" fill="#2f6b3d" /><path d="M168 126H180V135H168Z" fill={C.cream} /><path d="M108 140Q108 128 122 128T136 140Z" fill="#ffd34d" /><circle cx="118" cy="135" r="2" fill="#d9a21c" /><circle cx="127" cy="133" r="1.600" fill="#d9a21c" /><g fill={C.red}><circle cx="222" cy="136" r="5" /><circle cx="231" cy="136" r="5" /><circle cx="226" cy="129" r="5" /></g><path d="M196 130H206L204 140H198Z" fill="#cfe7f2" /><path d="M88 130H98L96 140H90Z" fill="#cfe7f2" />
    </>
  );
}

/* ── Time is a road: the car is now ───────────────────────────────────────── */
const flag = (x: number, c: string = C.red) => <g key={`${x}${c}`}><path d={`M${x - 1.2} 74V34H${x + 1.2}V74Z`} fill={C.ink} /><path d={`M${x + 1} 34H${x + 19}L${x + 14} 40L${x + 19} 46H${x + 1}Z`} fill={c} /></g>;
const Way = ({ sky, land, children, car, hills = dark(land, 0.08) }: { sky: string; land: string; hills?: string; children: ReactNode; car: number }) => (
  <><path d="M0 0H300V96H0Z" fill={sky} /><path d="M0 48Q60 36 130 44T300 36V96H0Z" fill={hills} /><path d="M0 58H300V96H0Z" fill={land} /><path d="M0 66H300V90H0Z" fill={C.tar} /><path d={Array.from({ length: 13 }, (_, i) => `M${6 + i * 24} 77h11v2h-11Z`).join('')} fill="#fff" />{children}<CarSide x={car} y={86} s={0.36} riders={[]} /></>
);
const band = (a: number, b: number) => `M${a} 71H${b}V85H${a}Z`;
/** Still running: the paint goes from the flag to the car, and nobody has closed it. */
export const TDepuis = () => <Way sky="#bfe3f4" land="#c8d873" car={222}><path d={band(58, 196)} fill={C.yellow} />{flag(58)}<g fill={C.ink}>{[84, 108, 132, 156].map(x => <path key={x} d={`M${x} 73l7 5l-7 5h-5l7 -5l-7 -5Z`} />)}</g><path d="M262 78h10M278 78h6" stroke={C.yellow} strokeWidth="5" /></Way>;
/** Two ends. */
export const TPendant = () => <Way sky="#fbeed2" land="#f0c65a" car={250}><path d={band(52, 176)} fill={C.yellow} />{flag(52)}{flag(176)}<path d="M62 78H166M70 73L62 78L70 83M158 73L166 78L158 83" fill="none" stroke={C.ink} strokeWidth="2.600" /></Way>;
/** Two points, on both sides of now. */
export const TAgo = () => <Way sky="#cfe9f5" land="#9cc65e" car={150}>{flag(46)}{flag(252, C.blue)}<g fill="none" stroke={C.ink} strokeWidth="2.800"><path d="M130 48Q92 14 56 28" /><path d="M66 18L55 28L69 33" /><path d="M170 48Q208 14 242 28" /><path d="M232 18L243 28L229 33" /></g></Way>;
/** From the start to the finish, on the stopwatch. */
export const TEn = () => <Way sky="#f7c9bd" land="#d98a6f" car={132}><path d={band(48, 236)} fill={C.yellow} />{flag(48, C.green)}<g><path d="M234.800 74V24H237.200V74Z" fill={C.ink} /><path d="M237 24H261V42H237Z" fill="#fff" /><path d="M237 24h6v6h-6ZM249 24h6v6h-6ZM243 30h6v6h-6ZM255 30h6v6h-6ZM237 36h6v6h-6ZM249 36h6v6h-6Z" fill={C.ink} /></g><g transform="translate(186 34)"><path d="M-3 -27H3V-20H-3ZM13 -21L18 -16L15 -13L10 -18Z" fill={C.ink} /><circle r="21" fill={C.ink} /><circle r="17" fill="#fff" /><path d="M0 0V-17A17 17 0 0 1 14.700 8.500Z" fill={C.car} /><path d="M0 0L14 8" stroke={C.ink} strokeWidth="2.800" strokeLinecap="round" /><circle r="2.600" fill={C.ink} /></g></Way>;

export const Cafe6 = () => <Counter wall="#f6d9a0" cloth="#c23a2b" who={['nils', 'ines']} board={['Ouvert', 'depuis 1962']} mood="smile" left="calm" />;
export const Fin6 = () => (
  <Away sky="#bfe3f4" land="#f0c65a" turn={-20} sun={<Sun x={222} y={26} r={[22, 14]} inks={['#fbf3cf', '#ffe08a']} />} near={<>{[[22, 134], [36, 122], [14, 116], [270, 128], [284, 112], [258, 140], [48, 140]].map(([x, y]) => <g key={x}><path d={`M${x} ${y}V${y + 12}`} stroke="#5a8b40" strokeWidth="1.500" /><circle cx={x} cy={y} r="4" fill={C.red} /><circle cx={x} cy={y} r="1.300" fill={C.ink} /></g>)}</>}>
    <path d="M0 56Q80 44 160 54T300 46V80H0Z" fill="#c9d06a" /><Tree x={40} y={62} s={0.24} /><Tree x={54} y={62} s={0.18} /><Train x={236} y={66} s={0.26} n={4} /><path d="M0 65.500H300V68H0Z" fill="#8a7d5c" />
  </Away>
);

/** Chapter 7. At the pass: four people, and the four corners of the world. */
export function Col() {
  return (
    <>
      <path d="M0 0H300V170H0Z" fill="#8fd0ee" /><Cloud x={34} y={36} s={0.44} /><Peak x={70} y={112} w={150} h={84} /><Peak x={236} y={112} w={170} h={98} lean={-0.06} /><Peak x={160} y={114} w={110} h={56} c="#9db0c2" />
      <path d="M0 104Q80 88 160 102T300 96V170H0Z" fill="#8fbd63" /><path d="M0 128Q110 112 300 130V170H0Z" fill="#7aa94f" /><Sheep x={36} y={116} s={0.44} /><Sheep x={58} y={112} s={0.36} flip /><Sheep x={262} y={114} s={0.4} />
      <Poteau x={150} y={150} s={0.9} h={160} arms={[{ t: 'en', to: -1 }, { t: 'à', to: 1, c: C.red }, { t: 'chez', to: -1, c: C.yellow }, { t: 'au', to: 1 }]} />
      <Person who="farid" x={36} y={168} s={0.54} mood="proud" left={[-14, 6]} right={[30, 110]} /><Person who="nils" x={98} y={170} s={0.56} mood="smile" left={[-24, 24]} right={[18, 4]} /><Person who="solange" x={206} y={170} s={0.56} mood="smile" left={[-22, 30]} right={[14, 4]} /><Person who="ines" x={260} y={168} s={0.54} mood="calm" left={[-16, 4]} right={[50, 100]} /><Marmot x={152} y={168} s={0.6} flip />
    </>
  );
}
/** Three stamps: Canada, Egypt, the Netherlands. */
export function Timbres() {
  const teeth = Array.from({ length: 10 }, (_, i) => 5 + i * 8.6), stamp = (x: number, r: number, bg: string, inside: ReactNode) => <g transform={`translate(${x} 52) rotate(${r})`}><path d="M-44 -44H44V44H-44Z" fill="#fff" /><g fill="#dfe6ea">{teeth.map(t => <g key={t}><circle cx={t - 44} cy="-44" r="2.500" /><circle cx={t - 44} cy="44" r="2.500" /><circle cx="-44" cy={t - 44} r="2.500" /><circle cx="44" cy={t - 44} r="2.500" /></g>)}</g><path d="M-37 -37H37V37H-37Z" fill={bg} />{inside}</g>;
  return (
    <>
      <path d="M0 0H300V104H0Z" fill="#dfe6ea" />
      {stamp(50, -4, '#bfe3f4', <><path d="M-37 14Q-10 2 12 10T37 6V37H-37Z" fill="#fff" /><Fir x={-24} y={22} s={0.34} /><Fir x={26} y={20} s={0.28} /><path d="M0 -28L4 -20L9 -23L8 -13L15 -18L16 -13L23 -14L20 -7L24 -4L12 5L13 9L2 7V18H-2V7L-13 9L-12 5L-24 -4L-20 -7L-23 -14L-16 -13L-15 -18L-8 -13L-9 -23L-4 -20Z" fill={C.red} /></>)}
      {stamp(150, 3, '#ffd98a', <><circle cx="20" cy="-18" r="9" fill="#fff3cf" /><path d="M-30 24L-6 -16L18 24Z" fill="#e0a13e" /><path d="M-6 -16L18 24H0Z" fill="#b87a26" /><path d="M6 24L21 0L36 24Z" fill="#e0a13e" /><path d="M21 0L36 24H25Z" fill="#b87a26" /><path d="M-37 24H37V37H-37Z" fill="#f0c65a" /><Cypress x={-29} y={30} s={0.2} /></>)}
      {stamp(250, -3, '#cfe9f5', <><path d="M-37 16H37V37H-37Z" fill="#7daf60" /><path d="M-12 18L-8 -10H8L12 18Z" fill={C.brick} /><path d="M-9 -10Q0 -20 9 -10Z" fill={C.wood} /><g transform="translate(0 -12) rotate(20)"><path d="M-2 -26H8V-3H-2ZM-8 3H2V26H-8ZM3 -2H26V8H3ZM-26 -8H-3V2H-26Z" fill="#fff" stroke={C.ink} strokeWidth="1.200" /><circle r="3" fill={C.ink} /></g><g>{[-30, -20, -10, 10, 20, 30].map((x, i) => <g key={x}><path d={`M${x} 34V26`} stroke="#2f6b3d" strokeWidth="1.600" /><path d={`M${x - 4} 27V18L${x - 1.5} 21L${x} 17L${x + 1.5} 21L${x + 4} 18V27Q${x} 31 ${x - 4} 27Z`} fill={i % 2 ? C.yellow : C.red} /></g>)}</g></>)}
    </>
  );
}
/** The bakery, and the baker. */
export const Chez = () => (
  <>
    <path d="M0 0H150V104H0Z" fill="#bfe3f4" /><path d="M150 0H300V104H150Z" fill="#ffd34d" />
    <path d="M12 12H138V104H12Z" fill={C.cream} /><path d="M20 20H130V38H20Z" fill={C.blue} /><text x="75" y="33.500" textAnchor="middle" fontSize="12.500" className="cg-sign-t" fill="#fff">Boulangerie</text><path d="M22 46H94V88H22Z" fill="#ffe9a8" /><path d="M100 46H128V104H100Z" fill={C.blue} /><path d="M104 50H124V84H104Z" fill="#ffe9a8" /><path d="M22 72H94V75H22Z" fill={C.wood} />
    <g fill="#d9964a"><path d="M28 71V52Q28 48 31 48T34 52V71ZM38 71V52Q38 48 41 48T44 52V71ZM48 71V52Q48 48 51 48T54 52V71Z" /><path d="M60 71Q60 60 68 60T76 71ZM78 71Q78 62 84 62T91 71ZM28 87Q28 79 35 79T42 87ZM46 87Q46 79 53 79T60 87ZM64 87Q64 79 71 79T78 87Z" /></g><path d="M12 88H98V104H12Z" fill={dark(C.cream, 0.14)} />
    <clipPath id="cg-chez"><path d="M150 0H300V104H150Z" /></clipPath><g clipPath="url(#cg-chez)"><Person who="farid" x={214} y={182} s={0.86} mood="smile" left={[-46, 60]} right={[60, 150]} legs="none" /><path d="M198 82H230L236 104H192Z" fill="#fff" /><path d="M200 66V84M228 66V84" stroke="#fff" strokeWidth="4" /><g transform="translate(272 46) rotate(-62)"><path d="M-26 -5Q-26 -10 -18 -10H22Q30 -10 30 -5T22 0H-18Q-26 0 -26 -5Z" fill="#d9964a" /><path d="M-12 -9L-8 -1M0 -9L4 -1M12 -9L16 -1" stroke="#f3cf96" strokeWidth="2" /></g></g>
  </>
);
/** Inside, or on top. */
export const Moyens = () => (
  <>
    <path d="M0 0H150V104H0Z" fill="#bfe3f4" /><path d="M150 0H300V104H150Z" fill="#a8c84c" /><path d="M0 44H150V50H0Z" fill="#8a919a" /><path d="M0 50H150V60H0Z" fill="#b5aa92" /><path d="M0 60H150V104H0Z" fill={C.tar} /><clipPath id="cg-moy"><path d="M0 0H150V104H0Z" /></clipPath><g clipPath="url(#cg-moy)"><Train x={132} y={44} s={0.5} n={3} /></g><path d="M8 97H26V99H8ZM44 97H62V99H44ZM80 97H98V99H80ZM116 97H134V99H116Z" fill="#fff" /><CarSide x={76} y={94} s={0.36} riders={[{ who: 'solange' }, { who: 'nils', mood: 'smile' }]} />
    <path d="M150 74H300V104H150Z" fill="#8fae3a" /><Bike x={202} y={92} s={1} /><g fill={C.ink} transform="translate(272 58)">{[[0, 34, -12], [16, 18, 12], [-2, 0, -12], [14, -18, 12], [-4, -36, -12]].map(([x, y, r]) => <g key={y} transform={`translate(${x - 6} ${y}) rotate(${r}) scale(.78)`}><path d="M-5 -8Q-5 -14 0 -14T5 -7Q5 -1 3 2H-3Q-5 -3 -5 -8Z" /><path d="M-3 4H3V8Q3 11 0 11T-3 8Z" /></g>)}</g>
  </>
);
export const Cafe7 = () => <Counter wall="#d8e6ee" cloth={C.green} who={['solange', 'ines']} board={['Tarte aux', 'myrtilles']} mood="smile" left="talk" />;
export const Fin7 = () => (
  <Away sky="#9fd8f0" land="#8fbd63" turn={26} near={<><Sheep x={36} y={122} s={0.8} /><Sheep x={64} y={108} s={0.56} flip /><Marmot x={262} y={104} s={0.6} flip /></>}>
    <Cloud x={250} y={22} s={0.4} /><Peak x={52} y={72} w={130} h={52} /><Peak x={236} y={72} w={150} h={62} lean={0.05} /><Peak x={146} y={72} w={100} h={36} c="#9db0c2" />
  </Away>
);

/** Chapter 8. Seventh hairpin: something has gone past the window. */
export function Bagage() {
  return (
    <>
      <path d="M0 0H300V170H0Z" fill="#8f9ab3" /><path d="M0 70H300V120H0Z" fill="#c3c8d4" /><Heavy x={70} y={42} s={0.72} /><Heavy x={236} y={34} s={0.8} c="#59657f" flip /><Peak x={36} y={120} w={140} h={62} c="#7d89a3" snow={0.24} />
      <path d="M0 108Q60 96 120 112T300 100V170H0Z" fill="#7fa94c" /><path d="M300 92Q250 96 210 112Q120 128 0 126V170H300Z" fill="#658f42" /><path d="M300 126Q200 132 96 170H300Z" fill={C.tar} /><path d="M300 126Q200 132 96 170" fill="none" stroke="#dfe3e6" strokeWidth="3" />
      <Fir x={16} y={126} s={0.44} c="#2f5a3a" /><Fir x={40} y={134} s={0.54} c="#2f5a3a" />
      <Rain x={150} y={36} w={150} h={70} o={0.5} />
      <path d="M176 60Q136 26 98 58" fill="none" stroke="#fff" strokeWidth="2.400" strokeDasharray="5 5" strokeLinecap="round" />
      <Valise x={78} y={86} s={1} r={-22} open /><Sock x={42} y={42} r={-24} /><Sock x={120} y={32} r={30} c={C.blue} /><Sock x={26} y={92} r={-60} c={C.yellow} />
      <g transform="translate(76 34) rotate(16)"><path d="M-19 -4Q0 -14 19 -4L16 5H-16Z" fill="#d9964a" /><path d="M-17 -4Q0 -12 17 -4Q0 2 -17 -4Z" fill="#f0c65a" /><path d="M-11 -4l4 -3l3 3M-1 -3l4 -4l3 4" stroke="#c9713f" strokeWidth="1.600" fill="none" /></g>
      <CarSide x={214} y={160} s={0.94} riders={[{ who: 'farid', mood: 'oh', look: -1 }, { who: 'nils', mood: 'worry' }]} /><Valise x={170} y={47} s={0.5} c="#2f80d2" />
    </>
  );
}
/** The object ahead, on the road; the object behind, in the mirror. */
export function Retro() {
  const road = (x: number) => <><path d={`M${x} 0h148v104h-148Z`} fill="#bfe3f4" /><path d={`M${x} 44Q${x + 70} 34 ${x + 148} 44V104H${x}Z`} fill="#9cc65e" /><path d={`M${x + 70} 42H${x + 78}L${x + 128} 104H${x + 20}Z`} fill={C.tar} /><path d={`M${x + 73.4} 48h1.200l.6 8h-2.400ZM${x + 72.600} 62h2.800l1 12h-4.800ZM${x + 71} 82h6l1.500 22h-9Z`} fill="#fff" /></>;
  return (
    <>
      <path d="M0 0H300V104H0Z" fill="#fff" /><clipPath id="cg-re1"><path d="M0 0H148V104H0Z" /></clipPath><clipPath id="cg-re2"><path d="M152 0H300V104H152Z" /></clipPath><clipPath id="cg-re3"><rect x="170" y="14" width="112" height="46" rx="12" /></clipPath>
      <g clipPath="url(#cg-re1)">{road(0)}<Valise x={74} y={58} s={0.62} /><path d="M0 104V92Q74 74 148 92V104Z" fill={C.tar0} /><path d="M26 104A30 30 0 0 1 86 104" fill="none" stroke="#565a63" strokeWidth="7" /></g>
      <g clipPath="url(#cg-re2)">{road(152)}<path d="M223 0H229V16H223Z" fill={C.tar0} /><rect x="164" y="8" width="124" height="58" rx="16" fill={C.tar0} /><g clipPath="url(#cg-re3)"><path d="M160 0H300V70H160Z" fill="#cfe9f5" /><path d="M160 34Q226 26 300 34V70H160Z" fill="#b1cf7c" /><path d="M222 33H230L272 70H180Z" fill={C.tar2} /><Valise x={226} y={43} s={0.7} /><path d="M176 14H196L176 60H156ZM206 14H212L192 60H186Z" fill="#fff" opacity=".3" /></g><path d="M152 104V92Q226 74 300 92V104Z" fill={C.tar0} /><path d="M178 104A30 30 0 0 1 238 104" fill="none" stroke="#565a63" strokeWidth="7" /></g>
    </>
  );
}
export const Cafe8 = () => <Counter wall="#c3c8d4" cloth={C.violet} who={['farid', 'nils']} board={['Parapluies', 'oubliés']} mood="smile" left="worry" />;
export const Fin8 = () => (
  <Away sky="#8f9ab3" land="#6d9546" turn={-24} near={<><Fir x={26} y={124} s={0.76} c="#2f5a3a" /><Fir x={270} y={112} s={0.6} c="#2f5a3a" /><Rain x={0} y={16} w={310} h={124} o={0.4} step={20} /></>}>
    <path d="M0 46H300V80H0Z" fill="#c3c8d4" /><Peak x={230} y={72} w={170} h={50} c="#7d89a3" snow={0.26} /><Heavy x={76} y={36} s={0.7} /><Heavy x={210} y={26} s={0.6} c="#59657f" flip />
  </Away>
);
