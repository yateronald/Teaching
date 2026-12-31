// The drawings inside the chapters 1 to 3.
import { Away, Counter } from './away';
import { CarSide } from './car';
import { C, dark } from './ink';
import { Cloud, Sun, Tree } from './kit';
import { Person } from './people';
import { Board, PICS } from './signs';

/** The wall of the school: the sea in general, on a poster, and this beach, on a postcard. */
export function Mur() {
  return (
    <>
      <path d="M0 0H300V130H0Z" fill="#dfeef4" /><path d="M0 112H300V130H0Z" fill="#b9cdd6" /><path d="M0 109H300V113H0Z" fill="#fff" />
      {/* the poster: any sea */}
      <path d="M17 13H129V101H17Z" fill="#a9bfc9" /><path d="M14 10H126V98H14Z" fill="#fff" /><path d="M18 14H122V94H18Z" fill="#ffd98a" /><circle cx="70" cy="52" r="20" fill="#fff4d6" /><path d="M18 56H122V94H18Z" fill={C.sea} /><path d="M50 60H90V63H50ZM42 69H78V72H42ZM60 78H104V81H60Z" fill="#fff4d6" /><path d="M96 56L96 34L112 56Z" fill="#fff" /><path d="M90 57H116L111 63H95Z" fill={C.red} />
      {/* the postcard: this one */}
      <g transform="translate(232 47) rotate(5)"><path d="M-40 -29H42V31H-40Z" fill="#a9bfc9" /><path d="M-42 -31H40V29H-42Z" fill="#fff" /><path d="M-39 -28H37V26H-39Z" fill={C.sky} /><path d="M-39 -6H37V10H-39Z" fill="#1f86a8" /><path d="M-39 10Q-6 2 37 8V26H-39Z" fill="#f3d596" /><path d="M-39 -28H-26Q-14 -14 -20 0Q-22 8 -39 12Z" fill="#c98a5a" /><path d="M6 20L14 4L22 20Z" fill={C.red} /><path d="M12 20L14 4L16.500 20Z" fill="#fff" /><circle cx="-1" cy="-30" r="4" fill={C.red} /></g>
      <Person who="solange" x={166} y={216} s={0.94} mood="smile" left={[-60, -108]} right={[62, 118]} legs="none" />
    </>
  );
}
/** In front of the school: the car, and those who are going to get into it. */
export function Trottoir() {
  return (
    <>
      <path d="M0 0H300V190H0Z" fill="#ffe3a6" /><Sun x={40} y={60} r={[70, 44, 24]} inks={['#ffd98a', '#ffcf6b', '#fff4d6']} />
      <path d="M0 74H104V156H0Z" fill="#d97f52" /><path d="M0 67H104V76H0Z" fill={C.brick} /><path d="M12 88H28V112H12ZM46 88H62V112H46ZM80 88H96V112H80Z" fill="#39465c" />
      <path d="M104 24H300V156H104Z" fill="#f4f1e8" /><path d="M104 16H300V25H104Z" fill="#5d6a7a" />
      <path d="M116 48H288V74H116Z" fill={C.car} /><path d="M116 70H288V74H116Z" fill={dark(C.car)} /><text x="124" y="66" fontSize="15" className="cg-sign-t" fill="#fff" textLength="156" lengthAdjust="spacingAndGlyphs">AUTO-ÉCOLE</text>
      <path d="M116 82H188V146H116Z" fill="#33485e" /><path d="M120 86H184V142H120Z" fill="#ffe9b0" /><path d="M234 82H270V156H234Z" fill="#33485e" /><path d="M238 86H266V130H238Z" fill="#ffe9b0" />
      {(['deux', 'bang'] as const).map((p, i) => { const P = PICS[p]; return <g key={p} transform={`translate(${136 + i * 32} 104) scale(.28)`}><Board k="danger"><P /></Board></g>; })}
      <path d="M0 154H300V166H0Z" fill="#dcd6c6" /><path d="M0 166H300V170H0Z" fill="#a9a695" /><path d="M0 170H300V190H0Z" fill={C.tar} />
      <Person who="farid" x={72} y={164} s={0.5} mood="worry" left={[-16, -4]} right={[14, 0]} /><path d="M48 147H63V161H48Z" fill={C.wheat} /><path d="M51 147Q55.500 139 60 147" fill="none" stroke={C.wood} strokeWidth="2" />
      <Person who="solange" x={218} y={164} s={0.5} mood="smile" left={[-52, -30]} right={[14, 6]} />
      <CarSide x={152} y={183} s={0.76} /><Person who="ines" x={30} y={185} s={0.55} mood="smile" left={[-14, -6]} right={[42, 130]} /><Person who="nils" x={262} y={186} s={0.55} mood="worry" left={[-30, 60]} right={[16, 4]} />
    </>
  );
}
export const Cafe1 = () => <Counter who={['ines', 'nils']} board={['Café', '1,50 €']} left="calm" />;
export const Fin1 = () => (
  <Away sky="#ffe9b4" land="#a8c06a" turn={20} sun={<Sun x={96} y={62} r={[62, 40, 22]} inks={['#ffdf94', '#ffd06a', '#fff7e0']} />} near={<><Tree x={36} y={118} s={0.7} /><Tree x={268} y={112} s={0.62} c="#5fa552" /></>}>
    <path d="M0 70Q40 48 92 58T210 54T300 62V80H0Z" fill="#86ad5e" /><g fill="#d98a63"><path d="M206 56V44H218V56ZM222 58V40H232V58ZM236 58V46H252V58Z" /></g><path d="M204 45L212 37L220 45ZM220 41L227 32L234 41ZM234 47L244 38L254 47Z" fill={C.brick} /><path d="M225 34L227 18L229 34Z" fill={C.brick} /><Cloud x={250} y={30} s={0.4} fill="#fffaf0" />
  </Away>
);

/** Chapter 2. At the till: Farid, and what they call bread. */
export function Boutique() {
  const shelf = (y: number) => <path d={`M0 ${y}H300V${y + 5}H0Z`} fill="#b98a55" />;
  return (
    <>
      <path d="M0 0H300V170H0Z" fill="#fdf1d6" /><path d="M0 0H300V20H0Z" fill={C.green} /><text x="150" y="14.500" textAnchor="middle" fontSize="11" className="cg-sign-t" fill="#fff">La boutique</text>
      {shelf(58)}{shelf(98)}
      {([[8, '#cf1f2b'], [24, '#f2661a'], [40, '#0b4ea2'], [208, '#4c9a4c'], [224, '#ffc400'], [240, '#cf1f2b'], [262, '#5b2d8f'], [278, '#0b4ea2']] as const).map(([x, c], i) => <g key={x}><path d={`M${x} 34H${x + 13}V58H${x}Z`} fill={c} /><path d={`M${x + 3} 40H${x + 10}V48H${x + 3}Z`} fill="#fff" />{i % 2 === 0 && <path d={`M${x} 34H${x + 13}L${x + 10} 29H${x + 3}Z`} fill={dark(c)} />}</g>)}
      {[4, 20, 36, 216, 232, 248, 266, 282].map((x, i) => <g key={x}><path d={`M${x} 82Q${x} 78 ${x + 3} 78V73H${x + 9}V78Q${x + 12} 78 ${x + 12} 82V98H${x}Z`} fill={i % 3 ? '#c9713f' : '#cf1f2b'} /><path d={`M${x} 84H${x + 12}V92H${x}Z`} fill="#fff" /></g>)}
      <path d="M106 26H192V98H106Z" fill="#dff0f8" /><path d="M106 26H192V30H106ZM146 26H152V98H146Z" fill="#9fb4c2" /><g fill="#fff"><path d="M112 44H120V60H112ZM123 44H131V60H123ZM134 44H142V60H134ZM112 74H142V90H112Z" /></g><path d="M156 46H186V60H156ZM156 76H186V90H156Z" fill={C.wheat} /><path d="M110 60H190V63H110ZM110 90H190V93H110Z" fill="#9fb4c2" />
      <Person who="mado" x={222} y={214} s={0.86} mood="calm" left={[-34, 58]} right={[24, -8]} legs="none" />
      <Person who="ines" x={34} y={226} s={0.84} mood="smile" left={[-20, 60]} right={[14, 4]} legs="none" /><Person who="farid" x={104} y={224} s={0.9} mood="stern" left={[-22, 30]} right={[62, 112]} legs="none" />
      <path d="M0 138H300V146H0Z" fill="#d9a562" /><path d="M0 146H300V170H0Z" fill="#9b6a38" />
      {/* the thing itself, in its bag */}
      <g transform="translate(160 137) rotate(-3)"><path d="M-20 0V-24Q-20 -31 -13 -31H21Q28 -31 28 -24V0Z" fill={C.wheat} /><path d="M-20 0V-24Q-20 -31 -13 -31H-7Q-1 -31 -1 -24V0Z" fill="#fff3d3" /><path d="M-24 1V-27Q-24 -35 -15 -35H22L38 -40L34 -30L38 -22L31 -24V1Z" fill="#bfe0f4" opacity=".55" /><path d="M2 -24H26V-8H2Z" fill={C.red} /><path d="M6 -19H22V-17H6ZM6 -14H18V-12H6Z" fill="#fff" /></g>
      <g transform="translate(258 138)"><path d="M-14 0V-20H14V0Z" fill="#4a4f57" /><path d="M-11 -17H11V-9H-11Z" fill="#bfe8c8" /><path d="M-18 0H18V3H-18Z" fill={C.ink} /></g>
    </>
  );
}
/** One cup, some coffee, all the coffee in the world. */
export function Tasses() {
  const cup = (x: number, y: number, s: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-22 0Q-22 5 -16 5H16Q22 5 22 0Z" fill={C.kerb} /><path d="M-14 -22H14V-10Q14 0 4 0H-4Q-14 0 -14 -10Z" fill="#fff" /><path d="M4 -22H14V-10Q14 0 4 0Q8 -4 8 -10Z" fill="#dfe3e6" /><path d="M14 -19H20Q25 -19 25 -13T19 -7H13V-10H18Q21 -10 21 -13T18 -16H14Z" fill="#fff" /><path d="M-11 -22H11V-18.500H-11Z" fill="#5a3419" /></g>;
  return (
    <>
      <path d="M0 0H100V104H0Z" fill="#ffc400" /><path d="M100 0H200V104H100Z" fill="#f2661a" /><path d="M200 0H300V104H200Z" fill="#0b4ea2" />
      {cup(50, 74, 1.5)}
      <g transform="translate(146 80)"><path d="M-22 0L-18 -46H18L22 0Z" fill="#e8f3f8" /><path d="M-20.300 -20H20.300L22 0H-22Z" fill="#5a3419" /><path d="M20 -40H30Q38 -40 37 -30L34 -10H28L31 -30Q31 -34 27 -34H19Z" fill={C.tar} /><path d="M-19 -46H19V-52H-19Z" fill={C.tar} /><path d="M-18 -46L-28 -50L-19 -36Z" fill="#e8f3f8" /><path d="M-26 0H26V4H-26Z" fill={C.tar0} /></g>
      <clipPath id="cg-third"><path d="M200 0H300V104H200Z" /></clipPath><g clipPath="url(#cg-third)">{Array.from({ length: 20 }, (_, i) => { const x = 206 + (i % 5) * 23 + (Math.floor(i / 5) % 2 ? 10 : 0), y = 14 + Math.floor(i / 5) * 26; return <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 47) % 180})`}><ellipse rx="8.500" ry="6" fill="#7a4a2a" /><path d="M-8 1Q-2 -3 1 0T8 -1" fill="none" stroke="#3f220f" strokeWidth="1.600" /></g>; })}</g>
    </>
  );
}
export const Cafe2 = () => <Counter wall="#bfe0f4" cloth={C.green} who={['farid', 'solange']} board={['Croissants', 'épuisés']} />;
export const Fin2 = () => (
  <Away sky="#d8eef8" land="#d9c86a" turn={-22} sun={<Sun x={226} y={60} r={[60, 38, 20]} inks={['#e8f3ea', '#fdf0c0', '#fffbe6']} />} near={<><path d="M0 104L58 84L78 92L0 128Z" fill="#c4b154" /><Tree x={252} y={116} s={0.66} /></>}>
    <path d="M0 70Q70 50 140 62T300 54V80H0Z" fill="#a9c26a" /><g><path d="M52 60V44H96V60Z" fill="#fff" /><path d="M46 40H102V46H46Z" fill={C.yellow} /><path d="M108 60V32H118V60Z" fill={C.blue} /><path d="M110 36H116V40H110ZM110 44H116V48H110Z" fill="#fff" /></g><Cloud x={150} y={30} s={0.44} />
  </Away>
);
