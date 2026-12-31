// Clémentine, the car of the driving school: small, round, orange and older than two of the
// people inside. Invented from one end to the other. Seen from the side, from behind, from the
// front and from above.
import { C, dark, lit } from './ink';
import { Chest, Head, type Mood, type Who } from './people';

const O = C.car, OD = dark(O, 0.24), OL = lit(O, 0.28), GLASS = '#cfe7f2', GLASS2 = '#a9cfe2', IRON = '#d5d9dd';
export const PLATE = 'LE-012-LA';
export interface Rider { who: Who; mood?: Mood; look?: number }

const Roof = ({ x, y, w = 40, text = 'ÉCOLE', back, turned }: { x: number; y: number; w?: number; text?: string; back?: boolean; turned?: boolean }) => (
  <g transform={`translate(${x} ${y})`}><path d={`M${-w / 2 + 4} 0V-3H${w / 2 - 4}V0Z`} fill={C.tar} /><path d={`M${-w / 2} -3L${-w / 2 + 2} -15H${w / 2 - 2}L${w / 2} -3Z`} fill={back ? dark(C.yellow, 0.08) : C.yellow} /><text transform={turned ? 'scale(-1 1)' : undefined} y="-5.600" textAnchor="middle" fontSize="8.600" className="cg-sign-t" fill={C.ink} textLength={w - 10} lengthAdjust="spacingAndGlyphs">{text}</text></g>
);
const Wheel = ({ x, y = 0, r = 17 }: { x: number; y?: number; r?: number }) => <g transform={`translate(${x} ${y - r})`}><circle r={r} fill={C.tar0} /><circle r={r * 0.56} fill={C.cream} /><path d={`M0 ${-r * 0.56}A${r * 0.56} ${r * 0.56} 0 0 1 0 ${r * 0.56}Z`} fill={dark(C.cream, 0.14)} /><circle r={r * 0.2} fill={OD} /></g>;

/** From the side, going to the right. 0 0: the ground under its middle; 190 long, 112 high. `riders`: at the back, then at the front. */
export function CarSide({ x = 0, y = 0, s = 1, flip, riders = [], lamp }: { x?: number; y?: number; s?: number; flip?: boolean; riders?: Rider[]; lamp?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-84 -1H84V3H-84Z" fill="#000" opacity=".22" />
      <Roof x={-10} y={-107} w={46} turned={flip} />
      <path d="M-76 -56L-68 -96Q-65 -107 -52 -107H18Q31 -107 37 -97L60 -56Z" fill={C.cream} />
      <path d="M-67 -56L-60.500 -90Q-58 -97 -51 -97H-17V-56ZM-10 -56V-97H16Q24 -97 28 -90L47 -56Z" fill={GLASS} />
      {riders.map((r, i) => <g key={r.who} transform={`translate(${i ? 9 : -41} -72) scale(${flip ? -0.58 : 0.58} .58)`}><Head {...r} /></g>)}
      <path d="M-44 -97H-34L-52 -56H-62ZM8 -97H14L-4 -56H-10V-58Z" fill="#fff" opacity=".32" />
      <path d="M-82 -14V-44Q-81 -57 -68 -57H52Q74 -55 80 -39Q83 -29 81 -14Z" fill={O} /><path d="M-82 -31H82Q82.500 -22 81 -14H-82Z" fill={OD} /><path d="M-79 -51Q-76 -57 -68 -57H52Q63 -56 70 -51Z" fill={OL} />
      <path d="M-13.500 -57V-16M-69 -57Q-72 -40 -56 -16" stroke={OD} strokeWidth="1.800" fill="none" /><path d="M-6 -47H6V-43.500H-6ZM-60 -47H-48V-43.500H-60Z" fill={C.cream} />
      <path d="M-88 -20H-72V-13H-85Q-88 -13 -88 -16ZM87 -20H70V-13H84Q87 -13 87 -16Z" fill={IRON} />
      <circle cx="73" cy="-39" r="8.500" fill={lamp ? C.yellow : C.cream} stroke={IRON} strokeWidth="2.600" /><path d="M-82 -45H-76V-33H-82Z" fill={C.red} />
      <path d="M-73 -13A22.500 22.500 0 0 1 -28 -13ZM26 -13A22.500 22.500 0 0 1 71 -13Z" fill={C.tar0} /><Wheel x={-50.500} r={18} /><Wheel x={48.500} r={18} />
    </g>
  );
}

/** Seen from behind, driving away. 0 0: the ground under its middle; 124 wide, 118 high. */
export function CarBack({ x = 0, y = 0, s = 1, riders = true, lit: on }: { x?: number; y?: number; s?: number; riders?: boolean; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-64 -3H64L58 5H-58Z" fill="#000" opacity=".24" />
      <path d="M-55 -20H-35V0H-51Q-55 0 -55 -4ZM55 -20H35V0H51Q55 0 55 -4Z" fill={C.tar0} />
      <Roof x={0} y={-102} w={50} back />
      <path d="M-50 -58L-41 -92Q-38 -102 -28 -102H28Q38 -102 41 -92L50 -58Z" fill={C.cream} /><path d="M20 -102H28Q38 -102 41 -92L50 -58H36Z" fill={dark(C.cream, 0.12)} />
      <path d="M-40 -58L-33 -87Q-32 -92 -26 -92H26Q32 -92 33 -87L40 -58Z" fill={on ? '#33506b' : GLASS2} />
      {riders && <g fill={on ? '#0f1c30' : '#2f4a5c'}><path d="M-29 -58V-70A9 10 0 0 1 -11 -70V-58ZM11 -58V-70A9 10 0 0 1 29 -70V-58Z" /></g>}
      <path d="M-62 -16V-42Q-61 -58 -46 -59H46Q61 -58 62 -42V-16Z" fill={O} /><path d="M46 -59Q61 -58 62 -42V-16H47V-44Q47 -54 40 -59Z" fill={OD} /><path d="M-54 -55Q-51 -59 -46 -59H40L36 -55Z" fill={OL} />
      <path d="M-58 -46H-46V-28H-58ZM46 -46H58V-28H46Z" fill={on ? '#ff5148' : C.red} /><path d="M-58 -33H-46V-28H-58ZM46 -33H58V-28H46Z" fill={C.amber} />
      <path d="M-66 -19H66V-10Q66 -8 64 -8H-64Q-66 -8 -66 -10Z" fill={IRON} /><path d="M20 -19H66V-10Q66 -8 64 -8H20Z" fill="#aeb4bb" />
      <path d="M-24 -40H24V-26H-24Z" fill="#fff" /><path d="M-24 -40H-19.500V-26H-24ZM19.500 -40H24V-26H19.500Z" fill={C.blue} /><text y="-29.400" textAnchor="middle" fontSize="9" className="cg-sign-t" fill={C.ink} textLength="35" lengthAdjust="spacingAndGlyphs">{PLATE}</text>
    </g>
  );
}

/** Seen from the front, with the people behind the glass: at the back left and right, then in front left and right (as we see them). 170 wide. */
export function CarFront({ x = 0, y = 0, s = 1, back = [], front = [], lamp }: { x?: number; y?: number; s?: number; back?: Rider[]; front?: Rider[]; lamp?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-92 -3H92L84 5H-84Z" fill="#000" opacity=".22" /><path d="M-80 -26H-54V0H-76Q-80 0 -80 -4ZM80 -26H54V0H76Q80 0 80 -4Z" fill={C.tar0} />
      <Roof x={0} y={-163} w={70} />
      <path d="M-74 -78L-62 -146Q-59 -163 -42 -163H42Q59 -163 62 -146L74 -78Z" fill={C.cream} /><path d="M34 -163H42Q59 -163 62 -146L74 -78H56Z" fill={dark(C.cream, 0.12)} />
      <clipPath id="cg-glass"><path d="M-62 -78L-52 -141Q-50 -151 -40 -151H40Q50 -151 52 -141L62 -78Z" /></clipPath>
      <g clipPath="url(#cg-glass)"><path d="M-70 -160H70V-70H-70Z" fill="#5f8296" />
        {back.map((r, i) => <g key={r.who} transform={`translate(${[-12, 13][i]} -122) scale(.38)`}><Chest who={r.who} /><Head {...r} /></g>)}
        {front.map((r, i) => <g key={r.who} transform={`translate(${[-34, 34][i]} -108) scale(.56)`}><Chest who={r.who} /><Head {...r} /></g>)}
        <path d="M13 -79A21 21 0 0 1 55 -79" fill="none" stroke={C.ink} strokeWidth="4.500" />
        <path d="M-30 -160H-14L-46 -70H-66ZM6 -160H12L-20 -70H-27Z" fill="#fff" opacity=".22" />
      </g>
      <path d="M-86 -24V-54Q-84 -78 -64 -80H64Q84 -78 86 -54V-24Z" fill={O} /><path d="M64 -80Q84 -78 86 -54V-24H66V-56Q66 -72 54 -80Z" fill={OD} /><path d="M-76 -75Q-71 -80 -64 -80H54L48 -75Z" fill={OL} />
      <path d="M-24 -62H24Q21 -36 0 -34Q-21 -36 -24 -62Z" fill={OD} /><path d="M-18 -57H18M-15 -50H15M-10 -43H10" stroke={C.cream} strokeWidth="2.400" />
      {[-55, 55].map(c => <g key={c}><circle cx={c} cy="-52" r="15.500" fill={IRON} /><circle cx={c} cy="-52" r="12" fill={lamp ? '#fff2b0' : C.cream} /><path d={`M${c} -64A12 12 0 0 1 ${c} -40Z`} fill={lamp ? C.yellow : dark(C.cream, 0.14)} /></g>)}
      <path d="M-92 -28H92V-16Q92 -13 89 -13H-89Q-92 -13 -92 -16Z" fill={IRON} /><path d="M40 -28H92V-16Q92 -13 89 -13H40Z" fill="#aeb4bb" />
      <path d="M-29 -29H29V-13H-29Z" fill="#fff" /><path d="M-29 -29H-24V-13H-29ZM24 -29H29V-13H24Z" fill={C.blue} /><text y="-17" textAnchor="middle" fontSize="10.500" className="cg-sign-t" fill={C.ink} textLength="42" lengthAdjust="spacingAndGlyphs">{PLATE}</text>
    </g>
  );
}

/** From above, going up. 0 0 at its middle; 46 wide, 88 long. */
export const CarTop = ({ x = 0, y = 0, s = 1, a = 0, paint = O }: { x?: number; y?: number; s?: number; a?: number; paint?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M-18 -44H22V48H-14Z" fill="#000" opacity=".18" /><path d="M-25 -30H-19V-14H-25ZM19 -30H25V-14H19ZM-25 16H-19V32H-25ZM19 16H25V32H19Z" fill={C.tar0} />
    <path d="M-22 -30Q-22 -45 -8 -45H8Q22 -45 22 -30V34Q22 45 10 45H-10Q-22 45 -22 34Z" fill={paint} /><path d="M10 -45Q22 -44 22 -30V34Q22 45 10 45Z" fill={dark(paint, 0.2)} />
    <path d="M-17 -18Q0 -26 17 -18L14 -8H-14ZM-14 26H14L16 34Q0 39 -16 34Z" fill={GLASS2} /><path d="M-15 -8H15V26H-15Z" fill={C.cream} /><path d="M6 -8H15V26H6Z" fill={dark(C.cream, 0.1)} />
    <path d="M-12 4H12V12H-12Z" fill={C.yellow} /><path d="M-19 -42H-11V-38H-19ZM11 -42H19V-38H11Z" fill="#fff" />
  </g>
);
