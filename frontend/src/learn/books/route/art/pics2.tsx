// The drawings inside the chapters 3 to 6.
import type { ReactNode } from 'react';
import { Away, Counter } from './away';
import { CarFront, CarSide } from './car';
import { C, dark } from './ink';
import { Cloud, Sun, Tree } from './kit';
import { Person } from './people';
import { Board, PICS } from './signs';
import { Caravan, Viaduct } from './tow';

/** Chapter 3. Through the windscreen, from in front: the third time round. */
export function Giratoire() {
  const Turn = PICS.giratoire;
  return (
    <>
      <path d="M0 0H300V170H0Z" fill="#cfe9f5" /><Cloud x={58} y={40} s={0.7} /><Cloud x={250} y={58} s={0.5} flip /><path d="M0 98Q60 72 130 90T300 78V130H0Z" fill="#9cc177" /><path d="M0 108Q90 96 170 104T300 98V170H0Z" fill="#7fb35c" />
      <path d="M0 126Q150 100 300 126V170H0Z" fill={C.tar} /><path d="M0 131Q150 105 300 131" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="14 10" />
      <g transform="translate(42 62) scale(.42)"><path d="M-5 50H5V190H-5Z" fill="#8a919a" /><Board k="must"><Turn /></Board></g>
      {/* the gentleman who is in a hurry */}
      <g transform="translate(252 146)"><path d="M-44 0V-22Q-44 -30 -36 -31L-26 -52Q-24 -57 -18 -57H18Q24 -57 26 -52L36 -31Q44 -30 44 -22V0Z" fill={C.blue2} /><path d="M-30 -32L-22 -50H22L30 -32Z" fill="#cfe6f3" /><path d="M18 -57Q24 -57 26 -52L36 -31Q44 -30 44 -22V0H26V-30Z" fill={dark(C.blue2)} /><path d="M-40 -23H-28V-14H-40ZM28 -23H40V-14H28Z" fill={C.cream} /><path d="M-46 -8H46V0H-46Z" fill="#d5d9dd" /><path d="M-40 0H-26V6H-40ZM26 0H40V6H26Z" fill={C.tar0} /><circle cx="2" cy="-40" r="7" fill="#e6b48f" /><path d="M-5 -42Q-4 -48 2 -48T9 -42Z" fill={C.ink} /><path d="M-30 -42L-44 -58L-50 -52" fill="none" stroke="#e6b48f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
      <path d="M196 86L188 80M194 96H184M198 76L193 67" stroke={C.red} strokeWidth="3" strokeLinecap="round" />
      <CarFront x={130} y={164} s={0.86} front={[{ who: 'solange', mood: 'calm' }, { who: 'nils', mood: 'oh' }]} back={[{ who: 'ines', mood: 'smile' }, { who: 'farid', mood: 'smile' }]} />
    </>
  );
}
/** Three orders, and one sandwich. */
export function Sandwich() {
  const it = (x: number, y: number, s = 1, r = 0) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-26 -3Q-26 -13 -14 -13H14Q26 -13 26 -3Z" fill="#d9964a" /><path d="M-27 -4H27V1H-27Z" fill="#7cb84e" /><path d="M-25 0H25V4H-25Z" fill={C.red} /><path d="M-26 3H26Q26 10 16 10H-16Q-26 10 -26 3Z" fill="#c9823a" /><path d="M-12 -11L-8 -7M-2 -12L2 -8M8 -12L12 -8" stroke="#f3cf96" strokeWidth="2" /></g>;
  return (
    <>
      <path d="M0 0H100V104H0Z" fill="#bfe0f4" /><path d="M100 0H200V104H100Z" fill="#ffc400" /><path d="M200 0H300V104H200Z" fill="#f4aa9b" />
      <clipPath id="cg-san1"><path d="M0 0H100V104H0Z" /></clipPath><g clipPath="url(#cg-san1)"><Person who="farid" x={38} y={174} s={0.72} mood="proud" left={[-34, 62]} right={[42, 150]} legs="none" />{it(80, 70, 0.62, -8)}</g>
      <clipPath id="cg-san2"><path d="M100 0H200V104H100Z" /></clipPath><g clipPath="url(#cg-san2)"><Person who="ines" x={132} y={174} s={0.72} mood="talk" left={[-20, 20]} right={[70, 100]} legs="none" />{it(182, 64, 0.8, 6)}</g>
      <clipPath id="cg-san3"><path d="M200 0H300V104H200Z" /></clipPath><g clipPath="url(#cg-san3)"><Person who="solange" x={250} y={174} s={0.72} mood="stern" left={[-50, 150]} right={[24, 8]} legs="none" />{it(282, 84, 0.72)}</g>
    </>
  );
}
export const Cafe3 = () => <Counter wall="#f4c8a8" cloth={C.blue} who={['solange', 'nils']} board={['Menu', '12,50 €']} mood="calm" left="worry" />;
export const Fin3 = () => (
  <Away sky="#d5ecf7" land="#8fbd63" turn={30} sun={<Sun x={60} y={36} r={[30, 18]} inks={['#fbf3cf', '#ffe08a']} />} near={<><Tree x={30} y={122} s={0.74} /><path d="M176 72L300 62V74L190 80Z" fill="#c8d873" /><Tree x={226} y={84} s={0.3} /></>}>
    <path d="M0 70Q60 46 130 60T300 50V80H0Z" fill="#a9cf82" /><Cloud x={210} y={34} s={0.6} /><g transform="translate(118 62)"><path d="M-7 0L-5 -26H5L7 0Z" fill="#fff" /><path d="M-6 -25Q0 -34 6 -25Z" fill={C.brick} /><path d="M-1 -24L-20 -36L-18 -39L1 -26ZM1 -26L16 -44L19 -42L2 -23ZM1 -23L20 -12L18 -9L-1 -21ZM-1 -21L-16 -4L-19 -6L-2 -24Z" fill="#b98a55" /></g>
  </Away>
);

/** A cep; `red`: the one that nobody eats. */
const Cep = ({ x, y, s = 1, red, r = 0 }: { x: number; y: number; s?: number; red?: boolean; r?: number }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-5 0Q-8 -9 -4 -16H4Q8 -9 5 0Q0 2 -5 0Z" fill="#f3e6c8" /><path d="M1 -16H4Q8 -9 5 0Q3 1.500 0 1Q3 -8 1 -16Z" fill="#dcc9a0" /><path d="M-14 -14Q-14 -28 0 -28T14 -14Q0 -9 -14 -14Z" fill={red ? C.red : '#9a5a2c'} /><path d="M3 -27.700Q14 -26 14 -14Q9 -12.500 4 -11.800Q9 -20 3 -27.700Z" fill={dark(red ? C.red : '#9a5a2c')} />{red && <g fill="#fff"><circle cx="-7" cy="-18" r="2" /><circle cx="0" cy="-23" r="2.200" /><circle cx="1" cy="-15" r="1.800" /><circle cx="8" cy="-18" r="1.900" /></g>}</g>;
const Basket = ({ x, y, s = 1, children }: { x: number; y: number; s?: number; children?: ReactNode }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-24 -20Q-24 -48 0 -48T24 -20" fill="none" stroke="#8a5a2c" strokeWidth="3.500" />{children}<path d="M-30 -22H30L24 0H-24Z" fill="#c9904a" /><path d="M8 -22H30L24 0H6Z" fill="#a97334" /><path d="M-29 -16H28M-27.500 -9H27" stroke="#8a5a2c" strokeWidth="2" /><path d="M-32 -25H32V-20H-32Z" fill="#dba864" /></g>;
/** Chapter 4. Under the oaks. */
export function Cepes() {
  return (
    <>
      <path d="M0 0H300V170H0Z" fill="#c9dc7c" /><circle cx="196" cy="60" r="72" fill="#dbe88d" /><circle cx="196" cy="60" r="44" fill="#eef3b4" />
      {[[20, 20], [66, 12], [112, 16], [168, 9], [236, 14], [284, 22]].map(([x, w], i) => <g key={x}><path d={`M${x - w / 2} 122L${x - w * 0.4} -4H${x + w * 0.4}L${x + w / 2} 122Z`} fill={i % 2 ? '#7d8a4a' : '#5d5b38'} /><path d={`M${x + w * 0.1} -4H${x + w * 0.4}L${x + w / 2} 122H${x + w * 0.16}Z`} fill={i % 2 ? '#66733c' : '#46452a'} /></g>)}
      <path d="M0 0H300V20Q270 38 238 20Q206 42 174 20Q140 40 108 18Q70 40 36 20Q16 32 0 22Z" fill="#2f6b3d" /><path d="M0 114Q70 100 150 110T300 104V170H0Z" fill="#6d9f4e" /><path d="M0 132Q90 120 170 130T300 124V170H0Z" fill="#5a8b40" />
      <Cep x={150} y={126} s={0.6} /><Cep x={162} y={130} s={0.44} /><Cep x={36} y={134} s={0.56} /><Cep x={286} y={136} s={0.6} /><Cep x={196} y={124} s={0.4} />
      <Person who="nils" x={246} y={164} s={0.68} mood="smile" left={[-58, -136]} right={[16, 4]} /><Cep x={196} y={76} s={1.1} red r={-6} />
      <Person who="ines" x={42} y={166} s={0.66} mood="worry" left={[-16, 10]} right={[36, 80]} /><Person who="farid" x={118} y={168} s={0.68} mood="proud" left={[-20, 30]} right={[40, 20]} /><Basket x={160} y={150} s={0.66}><Cep x={-12} y={-16} s={0.8} r={-14} /><Cep x={12} y={-16} s={0.8} r={12} /><Cep x={0} y={-18} s={0.9} /></Basket>
    </>
  );
}
/** One, a lot, none left. */
export const Paniers = () => (
  <>
    <path d="M0 0H100V104H0Z" fill="#a8c84c" /><path d="M100 0H200V104H100Z" fill="#f0c65a" /><path d="M200 0H300V104H200Z" fill="#bfe0f4" /><path d="M0 84H100V104H0Z" fill="#8fae3a" /><path d="M100 84H200V104H100Z" fill="#dcae3c" /><path d="M200 84H300V104H200Z" fill="#9fcbe6" />
    <Basket x={50} y={92} s={1.24}><Cep x={0} y={-17} s={1.05} /></Basket>
    <Basket x={150} y={92} s={1.24}><Cep x={-19} y={-17} s={0.9} r={-18} /><Cep x={19} y={-17} s={0.9} r={18} /><Cep x={-8} y={-26} s={0.95} r={-6} /><Cep x={10} y={-26} s={0.95} r={8} /><Cep x={0} y={-16} s={1.05} /></Basket>
    <Basket x={250} y={92} s={1.24} /><path d="M250 58Q262 50 258 40T270 26" fill="none" stroke={C.ink} strokeWidth="1.500" strokeDasharray="3 3" /><path d="M270 26Q264 18 258 21Q262 27 270 26Q276 16 282 20Q279 27 270 26Z" fill={C.car} />
  </>
);
export const Cafe4 = () => <Counter wall="#cfe0a0" cloth="#7a4a2a" who={['farid', 'ines']} board={['Omelette', 'aux cèpes']} mood="proud" />;
export const Fin4 = () => (
  <Away sky="#d9ecc4" land="#6d9f4e" turn={-26} near={<><path d="M8 150L12 -4H38L44 150Z" fill="#3a3a24" /><path d="M26 -4H38L44 150H30Z" fill="#2b2b1a" /><path d="M262 150L266 -4H284L290 150Z" fill="#4b4a2c" /><path d="M0 0H300V14Q276 34 246 16Q214 36 182 16Q148 34 112 14Q76 36 40 16Q18 30 0 18Z" fill="#1f5230" /></>}>
    <circle cx="150" cy="60" r="60" fill="#e6f2c8" /><circle cx="150" cy="60" r="34" fill="#f6f8dc" />{[64, 86, 104, 122, 184, 204, 226, 244].map((x, i) => <path key={x} d={`M${x - 3 + (i % 2)} 72L${x - 2} 0H${x + 2}L${x + 3 - (i % 2)} 72Z`} fill={i % 2 ? '#a9c27a' : '#8fae5a'} />)}
  </Away>
);

/** Chapter 5. The toll: one ticket, one barrier, and twenty cars. */
export function Peage() {
  const car = (x: number, y: number, s: number, c: string) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-44 0V-22Q-44 -30 -36 -31L-26 -52Q-24 -57 -18 -57H18Q24 -57 26 -52L36 -31Q44 -30 44 -22V0Z" fill={c} /><path d="M-30 -32L-22 -50H22L30 -32Z" fill="#cfe6f3" /><path d="M18 -57Q24 -57 26 -52L36 -31Q44 -30 44 -22V0H26V-30Z" fill={dark(c)} /><path d="M-40 -23H-28V-14H-40ZM28 -23H40V-14H28Z" fill={C.cream} /><path d="M-46 -8H46V0H-46Z" fill="#d5d9dd" /></g>;
  return (
    <>
      <path d="M0 0H300V170H0Z" fill="#a9dbf2" /><Cloud x={150} y={62} s={0.5} /><path d="M0 100Q90 78 160 92T300 84V130H0Z" fill="#8fbd63" /><path d="M0 104H300V170H0Z" fill={C.tar} /><path d="M112 170L136 104H138L118 170ZM282 170L212 104H214L292 170Z" fill="#fff" />
      {car(190, 112, 0.34, C.blue2)}{car(214, 110, 0.3, C.red)}{car(66, 122, 0.5, '#e9ecee')}{car(40, 112, 0.34, C.violet)}
      {/* the roof and its lanes */}
      <path d="M8 34H22V150H8ZM274 34H290V150H274Z" fill="#e9ecee" /><path d="M17 34H22V150H17ZM284 34H290V150H284Z" fill="#c3c9ce" /><path d="M0 12H300V40H0Z" fill="#fff" /><path d="M0 34H300V40H0Z" fill={C.blue} />
      {[60, 150, 240].map((x, i) => <g key={x} transform={`translate(${x} 24)`}><path d="M-13 -9H13V9H-13Z" fill={C.ink} />{i === 2 ? <path d="M-5 -5L5 5M5 -5L-5 5" stroke="#ff8d80" strokeWidth="3" /> : <path d="M0 7L-6 0H-2V-7H2V0H6Z" fill="#8be0a4" />}</g>)}
      {/* the machine */}
      <g transform="translate(196 0)"><path d="M22 152H84V160H22Z" fill={C.kerb} /><path d="M32 62H78V154H32Z" fill={C.yellow} /><path d="M66 62H78V154H66Z" fill={dark(C.yellow, 0.16)} /><path d="M36 68H62V90H36Z" fill={C.ink} /><text x="49" y="78" textAnchor="middle" fontSize="6.800" className="cg-sign-t" fill="#ffd34d">Ticket</text><text x="49" y="87" textAnchor="middle" fontSize="6.800" className="cg-sign-t" fill="#ffd34d">S.V.P.</text><path d="M40 98H58V102H40Z" fill={C.ink} /><path d="M40 110H58V122H40Z" fill={C.ink} /><circle cx="49" cy="132" r="4.500" fill={C.red} /></g>
      <CarFront x={116} y={160} s={0.74} front={[{ who: 'solange', mood: 'stern' }, { who: 'nils', mood: 'worry' }]} back={[{ who: 'ines', mood: 'smile' }, { who: 'farid', mood: 'oh' }]} />
      {/* the arm of Nils, and what is left of the ticket */}
      <path d="M166 90L190 83" stroke="#1c7a55" strokeWidth="9" strokeLinecap="round" /><circle cx="195" cy="81" r="5" fill="#f2c8a6" /><g transform="translate(206 75) rotate(14)"><path d="M-7 -11H9V7H-7Z" fill="#fff" /><path d="M-3 -7H6M-3 -3H6" stroke={C.tar3} strokeWidth="1.500" /><path d="M-10 1L8 -4L9 9H-9Z" fill="#ffd34d" /><circle cx="-3" cy="4" r="1.600" fill="#d9a21c" /><circle cx="4" cy="2" r="1.300" fill="#d9a21c" /></g><path d="M200 58Q196 53 200 48T200 40M210 58Q206 52 210 47T210 40" fill="none" stroke="#8a9a3a" strokeWidth="2" strokeLinecap="round" />
      {/* the barrier */}
      <path d="M8 112H28V160H8Z" fill={C.tar2} /><path d="M16 124H204V132H16Z" fill="#fff" /><path d={[0, 1, 2, 3, 4].map(i => `M${20 + i * 38} 124h19v8h-19Z`).join('')} fill={C.red} />
    </>
  );
}
/** A place, a moment. */
export const Ou = () => (
  <>
    <path d="M0 0H150V104H0Z" fill="#a8c84c" /><path d="M150 0H300V104H150Z" fill="#10213f" />
    <path d="M0 78Q40 66 80 74T150 68V104H0Z" fill="#7daf4a" /><g>{[[18, 60, 20, '#fff'], [42, 54, 22, C.cream], [84, 56, 20, '#fff'], [108, 62, 20, C.cream]].map(([x, y, w, c]) => <g key={x as number}><path d={`M${x} 86V${y}h${w}V86Z`} fill={c as string} /><path d={`M${(x as number) - 3} ${y}l${(w as number) / 2 + 3} -13l${(w as number) / 2 + 3} 13Z`} fill={C.brick} /><path d={`M${(x as number) + 5} ${(y as number) + 7}h5v7h-5Z`} fill={C.night2} /></g>)}</g>
    <path d="M75 84C75 84 54 60 54 40A21 21 0 0 1 96 40C96 60 75 84 75 84Z" fill={C.red} /><path d="M75 84C75 84 96 60 96 40A21 21 0 0 0 82 20Q92 44 75 84Z" fill={dark(C.red)} /><circle cx="75" cy="40" r="8.500" fill="#fff" />
    {[[164, 16], [186, 40], [176, 80], [284, 22], [272, 88], [288, 62]].map(([x, y]) => <path key={x} d={`M${x} ${y - 3}l1 2l2 1l-2 1l-1 2l-1 -2l-2 -1l2 -1Z`} fill="#ffe08a" />)}
    <circle cx="227" cy="52" r="39" fill="#fff" /><circle cx="227" cy="52" r="34" fill="none" stroke={C.ink} strokeWidth="3" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M-1.200 -30H1.200V-24H-1.200Z" transform={`translate(227 52) rotate(${i * 30})`} fill={C.ink} />)}<path d="M227 52V29" stroke={C.ink} strokeWidth="4" strokeLinecap="round" /><path d="M227 52L242 61" stroke={C.red} strokeWidth="4.500" strokeLinecap="round" /><circle cx="227" cy="52" r="4" fill={C.ink} />
  </>
);
const valley = (x: number) => 88 - Math.abs(x - 150) ** 1.6 * 0.024;
/** The bridge one drives on. */
export const Pont = () => (
  <>
    <path d="M0 0H300V104H0Z" fill="#a9dbf2" /><Cloud x={232} y={26} s={0.4} /><path d="M0 60L60 40L130 58L200 38L300 56V104H0Z" fill="#8fc0a8" /><path d="M0 44Q70 60 110 84Q150 96 190 84Q230 60 300 40V104H0Z" fill="#6ea450" /><path d="M112 104Q130 90 150 90T188 104Z" fill="#5aa9d6" />
    <Viaduct x0={30} x1={270} y={38} step={48} w={9} deck={5} foot={valley} /><CarSide x={150} y={38} s={0.24} riders={[]} />
  </>
);
export const Cafe5 = () => <Counter wall="#bfe0f4" cloth={C.green} who={['nils', 'farid']} board={['Vue', 'imprenable']} mood="talk" />;
export const Fin5 = () => (
  <Away sky="#8fd0ee" land="#8fbd63" turn={12} near={<><path d="M0 92L70 84L30 122L0 126Z" fill="#c8d873" /><Tree x={252} y={104} s={0.5} /><Tree x={278} y={112} s={0.66} /></>}>
    <Cloud x={70} y={30} s={0.5} /><path d="M0 52L50 38L110 54L180 34L240 52L300 40V80H0Z" fill="#8fc0a8" /><Viaduct x0={10} x1={290} y={36} step={28} w={5} deck={3} foot={() => 70} /><Caravan x={188} y={36} s={0.13} /><CarSide x={211} y={36} s={0.12} />
  </Away>
);
