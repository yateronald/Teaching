// 6. La salle des verbes, à 22 h 30: the great waltz, seen from the ceiling.
import { Alone, Couple, Flying, wheel } from '../above';
import { C, checks, O, P, star } from '../kit';
import { frame, type Layer } from '../stage';

/** The slice of a lemon makes a good skirt. */
const Slice = () => <><O r={56} f="i" />{Array.from({ length: 9 }, (_, i) => <path key={i} transform={`rotate(${i * 40})`} d="M0 -5Q14 -20 16 -44Q8 -52 0 -52Q-8 -52 -16 -44Q-14 -20 0 -5Z" fill={C.l} />)}</>;
const Stars = ({ f = 'y' }: { f?: string }) => <P d={Array.from({ length: 10 }, (_, i) => star(44 * Math.cos((i / 10) * 6.283), 44 * Math.sin((i / 10) * 6.283), 6, 5) + star(26 * Math.cos((i / 10) * 6.283 + 0.3), 26 * Math.sin((i / 10) * 6.283 + 0.3), 4, 5)).join('')} f={f} />;
/** What M. Carpe has found to dance with. */
const Mop = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d={wheel(34, 15)} f="n" o={0.3} t="translate(5 8)" />{Array.from({ length: 22 }, (_, i) => <path key={i} transform={`rotate(${i * 16.360})`} d={`M0 0Q${i % 2 ? 7 : -5} -18 ${i % 3 ? 2 : -3} ${-30 - (i % 4) * 3}`} fill="none" stroke={i % 2 ? '#d3c3dc' : C.i} strokeWidth="6" strokeLinecap="round" />)}<O r={9} f="x" /><O r={4} f="d" /></g>;
const Light = ({ x, y, r = 78 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.5} fill="#ffe9f4" opacity=".16" /><g transform="translate(16 26)" opacity=".15"><path d={`M0 ${-r}A${r} ${r} 0 1 1 -.1 ${-r}ZM0 ${12 - r}A${r - 12} ${r - 12} 0 1 0 .1 ${12 - r}Z`} fill={C.n} fillRule="evenodd" /></g>
    {Array.from({ length: 6 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M-2.500 ${-r}H2.500V${r}H-2.500Z`} fill={C.d} />)}
    <circle r={r - 5} fill="none" stroke={C.x} strokeWidth="9" /><circle r={r - 8} fill="none" stroke={C.l} strokeWidth="2.500" /><circle r={r * 0.5} fill="none" stroke={C.x} strokeWidth="6" />
    {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`rotate(${i * 30}) translate(0 ${5 - r})`}><circle r="17" fill="#ffe9a8" opacity=".38" /><O r={8} f="x" /><O r={6} f="i" /><O r={3.200} f="#fff6d8" /></g>)}
    {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`rotate(${i * 60 + 30}) translate(0 ${-r * 0.5})`}><circle r="13" fill="#ffe9a8" opacity=".38" /><O r={6.500} f="x" /><O r={4.500} f="i" /></g>)}
    <O r={15} f="d" sh={2} /><O r={12} f="x" /><P d={star(0, 0, 11, 8, 0.5)} f="l" />
  </g>
);
export const S06: Layer[] = [
  { far: 0, draw: () => (
    <>
      <P d="M-20 -80H620V460H-20Z" f="#f3dfe4" /><g transform="rotate(45 300 220)"><P d={checks(-60, -140, 720, 720, 60)} f="#241031" /></g>
      <circle cx="300" cy="222" r="150" fill={C.b} opacity=".2" /><circle cx="300" cy="222" r="102" fill={C.b} opacity=".2" />
    </>
  ) },
  { far: 0.25, draw: side => (side ? (
    <>
      <Couple x={556} y={136} s={0.92} r={112} f="z" g="y" h="i" hair="x" hat="d" skin="a" skin2="c" twist={0.5} n={24} />
      <Couple x={406} y={166} s={1.05} r={34} her="citron" him="renard" f="x" g="l" h="i" bodice="l" coat="#c9b491" coat2="#a8916c" n={18} pat={<Slice />} />
      <Couple x={516} y={292} s={1.06} r={-62} her="theiere" him="coq" f="i" g="#dcd5ef" h="y" bodice="i" coat="y" coat2="p" n={26} twist={0.2} pat={<Stars />} />
    </>
  ) : (
    <>
      <Couple x={206} y={128} s={0.94} r={204} f="m" g="md" h="ml" hair="n" hat="x" skin="d" skin2="b" n={16} twist={0.6} />
      <Couple x={82} y={196} s={1.08} r={-28} her="lune" him="hibou" f="p" g="y" h="z" bodice="p" coat="w" coat2="p" n={22} pat={<Stars f="l" />} />
      <Couple x={34} y={352} s={0.98} r={150} f="l" g="x" h="i" hair="r" hat="n" skin="c" skin2="d" n={20} />
    </>
  )) },
  { far: 0.5, draw: side => (side ? (
    <><Mop x={408} y={278} s={0.95} /><Alone x={402} y={324} s={0.98} r={8} who="carpe" f="w" g="r" l={[[-32, -20], [-10, -36]]} h={[[32, -20], [14, -36]]} glove="m" /></>
  ) : (
    <Couple x={206} y={284} s={1.1} r={24} her="olive" him="barnabe" f="x" g="d" h="l" bodice="x" skin="b" skin2="a" coat="h" coat2="r" n={14} twist={0.22} />
  )) },
  { far: 0.75, draw: side => <><Light x={300} y={150} r={66} />{side === 1 && <Flying x={341} y={244} s={0.6} r={-24} />}</> },
  frame({ drape: null, cloth: '#160c1f', hem: '#ff9bbd', bulb: '#fff3df', shell: ['#ffc8cf', '#c2245f'], cut: 'scallop' }),
];
