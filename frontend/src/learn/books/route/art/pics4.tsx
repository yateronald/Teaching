// The drawings of the chapters 9 to 11.
import { Away, Counter } from './away';
import { CarBack, CarFront, CarSide } from './car';
import { Beam, Cow, Veil } from './fog';
import { C, dark } from './ink';
import { Cone, Fir, Tree } from './kit';
import { Person } from './people';
import { Word } from './signs';
import { Heavy, Rain } from './storm';
import { Facade, Statue, Tower } from './town';
import { Digger, Halt, Puddle, Stand } from './works';

/** Chapter 9. The road is closed, and there are two sandwiches left. */
export function Chantier() {
  return (
    <>
      <path d="M0 0H300V170H0Z" fill="#7b8496" /><path d="M0 60H300V120H0Z" fill="#a5adb9" /><Heavy x={60} y={38} s={0.7} c="#4d5569" /><Heavy x={236} y={32} s={0.8} c="#474e61" flip />
      <path d="M0 96Q80 84 160 94T300 88V170H0Z" fill="#5f7f52" /><Fir x={18} y={112} s={0.4} c="#33554a" /><Fir x={286} y={108} s={0.4} c="#33554a" /><Fir x={264} y={106} s={0.3} c="#33554a" /><path d="M0 116H300V170H0Z" fill="#464b57" />
      <Digger x={216} y={122} s={0.66} up={10} /><path d="M186 122Q196 108 208 112T232 122Z" fill="#8a6a45" />
      <CarFront x={92} y={158} s={0.74} front={[{ who: 'solange', mood: 'smile' }, { who: 'nils', mood: 'worry' }]} back={[{ who: 'farid', mood: 'oh' }, { who: 'ines', mood: 'worry' }]} lamp />
      <Person who="chef" x={196} y={166} s={0.66} mood="stern" left={[-20, 20]} right={[40, 160]} /><Halt x={228} y={84} s={0.62} /><Stand x={262} y={162} s={0.7} w={88} /><Cone x={176} y={166} s={0.44} /><Puddle x={24} y={164} s={0.6} />
      <Rain x={0} y={0} w={310} h={166} step={20} o={0.45} />
    </>
  );
}
/** The verb, between its two barriers. */
export const Deux = () => (
  <>
    <path d="M0 0H300V84H0Z" fill="#a5adb9" /><path d="M0 40Q90 30 170 38T300 34V84H0Z" fill="#6f915c" /><path d="M0 52H300V84H0Z" fill="#464b57" /><path d="M8 68H30V70H8ZM56 68H78V70H56ZM222 68H244V70H222ZM270 68H292V70H270Z" fill="#fff" />
    <CarSide x={150} y={76} s={0.44} riders={[{ who: 'nils', mood: 'worry' }]} />
    {[[62, 'ne'], [238, 'pas']].map(([x, w]) => <g key={w} transform={`translate(${x} 76)`}><path d="M-34 0V-52h5V0ZM29 0V-52h5V0Z" fill={C.tar2} /><path d="M-42 -58H42V-28H-42Z" fill="#fff" /><path d="M-42 -58H42V-52H-42ZM-42 -34H42V-28H-42Z" fill={C.red} /><Word y={-43} size={17}>{w as string}</Word></g>)}
  </>
);
/** Four lanes: three are closed. */
export const Que = () => (
  <>
    <path d="M0 0H300V84H0Z" fill="#a5adb9" /><path d="M0 26Q90 16 170 24T300 18V84H0Z" fill="#6f915c" /><path d="M118 22H182L286 84H14Z" fill={C.tar} /><path d="M134 22H135.500L84 84H78ZM149.300 22H150.700L153 84H147ZM164.500 22H166L222 84H216Z" fill="#fff" />
    <path d="M150.700 22H164.500L216 84H153Z" fill={dark(C.green, 0.1)} /><path d="M176 70L186 60L196 70H190V78H182V70ZM165 44L171 38L177 44H173.500V49H168.500V44Z" fill="#fff" />
    <Stand x={70} y={70} s={0.6} w={64} /><Stand x={118} y={70} s={0.6} w={54} /><Stand x={234} y={70} s={0.6} w={64} /><Cone x={36} y={74} s={0.4} /><Cone x={266} y={74} s={0.4} />
  </>
);
export const Cafe9 = () => <Counter wall="#c9b89a" cloth={C.amber} who={['ines', 'nils']} board={['Soupe et', 'rien d’autre']} mood="worry" left="smile" />;
export const Fin9 = () => (
  <Away sky="#a5adb9" land="#5f7f52" turn={22} near={<><Digger x={52} y={112} s={0.5} flip /><Cone x={96} y={126} s={0.4} /><Cone x={86} y={138} s={0.5} /><Fir x={280} y={116} s={0.6} c="#33554a" /></>}>
    <path d="M0 52H300V80H0Z" fill="#d9d3c0" /><Heavy x={70} y={42} s={0.66} c="#5b6275" /><Heavy x={238} y={30} s={0.7} c="#6a7287" flip /><path d="M0 68Q60 56 140 66T300 58V80H0Z" fill="#6f8f7a" />
  </Away>
);

/** Chapter 10. It was not a wolf. */
export const Loup = () => (
  <>
    <path d="M0 0H300V170H0Z" fill="#b9c8d1" />{[[14, 0.7], [44, 0.56], [250, 0.6], [286, 0.74]].map(([x, s]) => <Fir key={x} x={x} y={104} s={s} c="#9db1bc" />)}<Veil y={66} to={170} o={0.6} /><path d="M0 104Q80 96 160 104T300 98V170H0Z" fill="#8fa79a" /><path d="M0 118H300V170H0Z" fill="#5d6873" /><path d="M20 140H50V143H20ZM120 140H150V143H120Z" fill="#e9eef0" />
    <Beam x={150} y={124} len={150} o={0.55} /><Cow x={52} y={152} s={0.78} /><Cow x={14} y={122} s={0.4} /><Veil y={104} to={128} o={0.34} k={0.3} />
    <CarSide x={222} y={160} s={0.92} flip riders={[{ who: 'farid', mood: 'smile', look: 1 }, { who: 'nils', mood: 'oh', look: 1 }]} /><circle cx="140" cy="122" r="15" fill="#fff6d2" opacity=".5" /><Veil y={146} to={170} o={0.36} k={-0.2} />
  </>
);
/** The road one sees, and the road one guesses. */
export const Phares = () => {
  const road = (x: number, a: string, b: string, c: string) => <><path d={`M${x} 46Q${x + 70} 34 ${x + 148} 44V92H${x}Z`} fill={a} /><path d={`M${x + 70} 42H${x + 78}L${x + 128} 92H${x + 20}Z`} fill={b} /><path d={`M${x + 73.4} 48h1.200l.6 7h-2.400ZM${x + 72.6} 60h2.800l1 10h-4.800ZM${x + 71} 76h6l1.500 16h-9Z`} fill={c} /></>;
  return (
    <>
      <path d="M0 0H300V92H0Z" fill="#fff" /><clipPath id="cg-ph1"><path d="M0 0H148V92H0Z" /></clipPath><clipPath id="cg-ph2"><path d="M152 0H300V92H152Z" /></clipPath>
      <g clipPath="url(#cg-ph1)"><path d="M0 0H148V92H0Z" fill="#8fd0ee" /><circle cx="28" cy="20" r="10" fill={C.yellow} /><path d="M80 46L104 20L130 46Z" fill="#8a9fb4" /><path d="M104 20L112 28L106 27L100 30L96 28Z" fill="#fff" />{road(0, '#8fbd63', C.tar, '#fff')}<Fir x={22} y={60} s={0.34} /><Fir x={132} y={64} s={0.4} /><CarBack x={86} y={82} s={0.2} /></g>
      <g clipPath="url(#cg-ph2)"><path d="M152 0H300V92H152Z" fill="#b9c8d1" />{road(152, '#a9bab8', '#8c98a2', '#dfe6ea')}<Fir x={174} y={60} s={0.34} c="#94aab2" /><Fir x={284} y={64} s={0.4} c="#94aab2" /><g transform="translate(142 0)"><Veil y={36} to={92} w={170} o={0.55} /><Veil y={60} to={92} w={170} o={0.4} k={0.3} /></g><circle cx="225" cy="60" r="3" fill="#ff8d80" /><circle cx="238" cy="60" r="3" fill="#ff8d80" /></g>
    </>
  );
};
export const Cafe10 = () => <Counter wall="#b9c8d1" cloth={C.blue} who={['nils', 'farid']} board={['Ouvert', '(cherchez)']} mood="oh" left="smile" />;
export const Fin10 = () => (
  <Away sky="#d9e3e6" land="#8fa79a" turn={-20} near={<><Cow x={52} y={136} s={0.46} /><Fir x={266} y={118} s={0.7} c="#5f7f7c" /><Veil y={118} to={150} o={0.4} /></>}>
    <circle cx="220" cy="34" r="20" fill="#f3ecd2" /><Veil y={44} to={80} o={0.8} c="#c5d2d8" />{[[20, 0.4], [46, 0.5], [206, 0.44], [240, 0.5], [286, 0.42]].map(([x, s]) => <Fir key={x} x={x} y={72} s={s} c="#9db1bc" />)}<Veil y={58} to={76} o={0.6} />
  </Away>
);

/** Chapter 11. The great man, and the car that comes too near. */
export const Place = () => (
  <>
    <path d="M0 0H300V170H0Z" fill="#ffd9a0" /><circle cx="34" cy="52" r="46" fill="#ffe9bd" /><circle cx="34" cy="52" r="24" fill="#fff6dc" /><Tower x={92} y={118} s={0.7} />
    <Facade x={-10} y={120} w={48} h={70} c="#e8b04e" roof="#8f4030" door="#4f7a6a" floors={2} /><Facade x={118} y={120} w={96} h={84} c="#f4e6c4" roof="#4d6480" door="#4d6480" floors={2} cols={4} /><path d="M140 18H192V31H140Z" fill="#fff" /><text x="166" y="28" textAnchor="middle" fontSize="9.500" className="cg-sign-t" fill={C.ink}>MAIRIE</text><Facade x={222} y={120} w={58} h={92} c="#d98a63" roof="#6f2f22" door="#f4e6c4" gable lit={[1]} />
    <path d="M0 118H300V170H0Z" fill="#e9cf9f" /><path d="M0 146H300V170H0Z" fill="#7d6f66" /><path d="M0 146H300V148.500H0Z" fill="#fff" /><path d="M60 124L150 146H196L100 124Z" fill="#c79f66" opacity=".6" />
    <Statue x={62} y={148} s={0.84} /><CarSide x={194} y={162} s={0.86} riders={[{ who: 'farid', mood: 'oh', look: -1 }, { who: 'nils', mood: 'worry' }]} /><g stroke={C.red} strokeWidth="3" strokeLinecap="round"><path d="M104 132L96 127M102 142H93M104 152L96 157" /></g>
  </>
);
/** Three bays, seen from above: the noun in the middle. */
export const Places = () => (
  <>
    <path d="M0 0H300V66H0Z" fill="#7d6f66" /><path d="M0 0H300V7H0Z" fill="#e9cf9f" /><path d="M100 7H102V58H100ZM199 7H201V58H199Z" fill="#fff" />
    {([[50, C.yellow, 'petite', C.ink], [150, C.blue, 'voiture', '#fff'], [250, C.car, 'orange', C.ink]] as const).map(([x, c, w, t]) => <g key={w}><g transform={`translate(${x} 33) rotate(90) scale(.9)`}><path d="M-18 -46H22V46H-14Z" fill="#000" opacity=".18" /><path d="M-24 -31H-19V-17H-24ZM19 -31H24V-17H19ZM-24 17H-19V31H-24ZM19 17H24V31H19Z" fill={C.tar0} /><path d="M-22 -32Q-22 -45 -8 -45H8Q22 -45 22 -32V34Q22 45 10 45H-10Q-22 45 -22 34Z" fill={c} /></g><text x={x} y="37.500" textAnchor="middle" fontSize="13.500" className="cg-sign-t" fill={t}>{w}</text></g>)}
  </>
);
/** Great, or tall. */
export const Grandhomme = () => (
  <>
    <path d="M0 0H150V96H0Z" fill="#ffd9a0" /><path d="M150 0H300V96H150Z" fill="#8fd0ee" /><path d="M0 80H150V96H0Z" fill="#e9cf9f" /><path d="M150 80H300V96H150Z" fill="#8fbd63" />
    <Facade x={6} y={82} w={34} h={46} c="#f4e6c4" roof="#8f4030" floors={2} /><Facade x={108} y={82} w={36} h={54} c="#d98a63" roof="#6f2f22" door="#f4e6c4" floors={2} /><Statue x={74} y={92} s={0.58} />
    <Tree x={172} y={84} s={0.5} /><Person who="nils" x={226} y={93} s={0.45} mood="calm" /><Person who="ines" x={196} y={93} s={0.35} mood="smile" look={1} /><Person who="farid" x={256} y={93} s={0.36} mood="smile" look={-1} /><path d="M280 5V93M276 5H284M276 27H282M276 49H284M276 71H282M276 93H284" stroke={C.ink} strokeWidth="1.600" />
  </>
);
export const Cafe11 = () => <Counter wall="#ffd9a0" cloth={C.red} who={['ines', 'farid']} board={['Bon café,', 'bon prix']} mood="talk" left="smile" />;
export const Fin11 = () => (
  <Away sky="#ffd9a0" land="#b8a04a" turn={24} near={<><Tree x={36} y={126} s={0.6} c="#8a9a3c" /><Tree x={274} y={112} s={0.5} c="#8a9a3c" /></>}>
    <circle cx="238" cy="52" r="40" fill="#ffe9bd" /><circle cx="238" cy="52" r="22" fill="#fff6dc" /><Tower x={62} y={72} s={0.36} /><Facade x={24} y={72} w={18} h={18} c="#f4e6c4" floors={2} /><Facade x={72} y={72} w={22} h={22} c="#d98a63" floors={2} gable /><Facade x={98} y={72} w={18} h={16} c="#f4e6c4" floors={2} /><path d="M130 72Q200 50 300 66V80H130Z" fill="#c9b35c" />
  </Away>
);
