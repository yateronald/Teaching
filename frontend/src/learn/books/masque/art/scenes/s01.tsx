// 1. L’invitation: the great staircase, at eight in the evening.
import { At, bars, C, dots, L, Magpie, O, P, S, Sym } from '../kit';
import { BarnabeFigure, FatouFigure, GuestFigure, Legs, Arm, type Guest } from '../people';
import { Tag } from '../letters';
import { Chandelier, FRAME, Glow, Rail, Waltz, type Layer } from '../stage';

/** Olive, seen from behind, and her suitcase: she is staying for three days, it seems. */
export const OliveBack = () => (
  <>
    <Legs f="n" g="p" shoe="r" /><Arm s={[28, -226]} e={[44, -190]} w={[40, -152]} f="d" skin="b" hand="hold" flip cuff="x" />
    <S d="M-14 -240L-32 -230Q-34 -200 -24 -176L-40 -70Q0 -60 40 -70L24 -176Q34 -200 32 -230L14 -240Z" f="x" sh={3} /><P d="M0 -240H14L32 -230Q34 -200 24 -176L40 -70Q20 -65 0 -65Z" f="d" o={0.45} /><P d="M-1.500 -160H1.500V-66H-1.500Z" f="d" /><S d="M-26 -184Q0 -176 26 -184V-172Q0 -164 -26 -172Z" f="d" sh={1.500} /><S d="M-30 -232Q0 -214 30 -232L28 -214Q0 -200 -28 -214Z" f="l" sh={2} />
    <Arm s={[-28, -226]} e={[-46, -188]} w={[-30, -154]} f="x" skin="b" hand="rest" cuff="l" />
    <S d="M-16 -250Q0 -240 16 -250L19 -234Q0 -222 -19 -234Z" f="h" sh={2} /><S d="M4 -236L16 -238L24 -178L12 -174Z" f="h" sh={2} /><P d="M10.500 -186L22 -190L22.600 -186L11 -182Z" f="i" />
    <S d="M0 -304C15 -304 22 -293 21 -278L20 -255Q0 -249 -20 -255L-21 -278C-22 -293 -15 -304 0 -304Z" f="n" sh={2} /><P d="M-12 -298Q-2 -303 8 -300Q-4 -297 -12 -288ZM-3 -294L-4 -258H-2ZM6 -293L8 -258H10ZM-11 -289L-13 -259H-11Z" f="v" />
    {/* The suitcase */}
    <path d="M30 -140Q41 -156 52 -140" fill="none" stroke={C.d} strokeWidth="5" /><S d="M12 -140H76Q80 -140 80 -136V-90Q80 -86 76 -86H12Q8 -86 8 -90V-136Q8 -140 12 -140Z" f="h" sh={3} /><P d="M8 -100H80V-90Q80 -86 76 -86H12Q8 -86 8 -90Z" f="r" /><P d="M20 -140H27V-86H20ZM61 -140H68V-86H61Z" f="w" /><S d="M33 -130L53 -133L55 -116L35 -113Z" f="i" sh={1} /><O x={46} y={-100} r={6} f="l" />
  </>
);
const step = (i: number) => ({ x: 202 - i * 18, y: 200 + i * 17.5 });
/** One flight of the stairs: nine steps, each one a strip of paper. */
const Flight = () => (
  <>
    <P d="M202 200L22 375V520H300V200Z" f="w" />
    {Array.from({ length: 10 }, (_, i) => { const { x, y } = step(9 - i); return <g key={i}><P d={`M${x - 18} ${y}H300V${y + 18}H${x - 18}Z`} f={i % 2 ? 'w' : '#7c144a'} /><P d={`M${x - 20} ${y - 1}H300V${y + 3}H${x - 20}Z`} f="r" /></g>; })}
  </>
);
const GUESTS: [Guest, number, number][][] = [
  [['coq', 1.5, 0.35], ['lune', 3.4, 0.385], ['theiere', 5.4, 0.425], ['citron', 7.5, 0.47]],
  [['hibou', 1.5, 0.35], ['zebre', 3.4, 0.385], ['carpe', 5.4, 0.425], ['renard', 7.5, 0.47]],
];
export const S01: Layer[] = [
  { far: 0, draw: () => (
    <>
      <Glow y={166} r={340} />
      <g transform="translate(300 16)">
        {/* The big window, and the ball behind it */}
        <P d="M-74 200V74A74 74 0 0 1 74 74V200Z" f="#fffdf6" o={0.75} /><Waltz x={-34} y={196} s={0.9} f="b" /><Waltz x={36} y={196} s={0.95} f="b" flip /><Waltz x={-2} y={190} s={0.7} f="c" />
        <Sym><P d="M72 200V74A72 72 0 0 0 0 2V-6A82 82 0 0 1 82 74V200Z" f="b" /><P d="M22 200V6H26V200ZM0 92H76V97H0Z" f="b" /><P d={dots(110, -40, 200, 250, 22, 2.4)} f="b" o={0.9} /></Sym>
      </g>
    </>
  ) },
  { far: 0.25, draw: () => (
    <g transform="translate(300 16)"><Sym>
      {/* The gallery */}
      <Waltz x={150} y={150} s={0.95} f="r" /><Waltz x={222} y={150} s={0.9} f="h" flip /><P d="M100 152H340V172H100Z" f="r" /><P d={`${bars(104, 156, 230, 12, 14, 7)}`} f="h" /><Rail y={152} x={100} w={240} f="r" gap={13} h={24} />
      <S d="M92 -40H118V210H92Z" f="h" sh={0} /><P d="M97 -40H101V200H97ZM109 -40H113V200H109Z" f="r" /><S d="M84 60H126L120 74H90Z" f="b" sh={3} /><S d="M86 176H124V190H86Z" f="b" sh={2} />
      <P d="M100 172H340V420H100Z" f="r" /><P d={bars(130, 172, 200, 200, 17, 7)} f="w" o={0.5} />
    </Sym></g>
  ) },
  { far: 0.35, draw: side => <><Chandelier x={300} y={102} s={0.62} />{!side && <At x={232} y={218} s={0.4}><BarnabeFigure /></At>}</> },
  { far: 0.45, draw: side => (
    <g transform="translate(0 16)">
      <g transform={side ? 'translate(600 0) scale(-1 1)' : undefined}><Flight /></g>
      <g transform="translate(300 0)"><Sym>
        {/* Under the landing: the way to the cloakroom */}
        <S d="M0 200H98V212H0Z" f="h" sh={4} /><P d="M0 212H98V520H0Z" f="q" /><P d={bars(4, 214, 75, 160, 15, 6)} f="p" o={0.7} />
        <P d="M0 366V268A50 48 0 0 1 50 316V366Z" f="n" /><P d="M0 366V276A42 40 0 0 1 42 316V366Z" f="x" /><P d="M0 366V284A34 32 0 0 1 34 316V366Z" f="l" /><P d="M0 306H26V309H0ZM6 309L11 346H2L3 309ZM17 309L23 340H13L15 309Z" f="w" />
        <S d="M88 204H100V366H88Z" f="w" sh={0} /><Rail y={200} x={0} w={98} f="p" gap={14} h={26} />
      </Sym></g>
      {side === 1 && <><L d="M334 212V222M388 212V222" s="x" w={1.600} /><S d="M322 221H399V238H322Z" f="i" sh={2} /><Tag t="VESTIAIRE" x={360.5} y={224.5} h={10} f={C.w} /></>}
    </g>
  ) },
  { far: 0.6, draw: side => (
    <g transform="translate(0 14)">
      <g transform={side ? 'translate(600 0) scale(-1 1)' : undefined}>
        {GUESTS[side].map(([who, i, s]) => { const { x, y } = step(i); return <At key={who} x={x - 6} y={y + 1} s={s} flip={!!side}><GuestFigure who={who} /></At>; })}
      </g>
      {side === 1 && <At x={362} y={362} s={0.39}><FatouFigure mood="doubt" l={[[-46, -196], [-26, -166]]} lh="hold" /></At>}
    </g>
  ) },
  { far: 0.8, draw: side => (
    <g transform="translate(0 14)">
      {!side && <At x={236} y={366} s={0.5}><OliveBack /></At>}
      {side === 1 && <Magpie x={500} y={123} s={0.42} holds={<><L d="M0 0Q-3 8 -8 10" s="r" w={2} /><P d="M-24 8L-2 6L0 24L-22 26Z" f="i" /><P d="M-19 12L-6 11V14L-19 15ZM-18 18L-8 17V20L-18 21Z" f="r" /></>} />}
    </g>
  ) },
  FRAME,
];
