// 2. Le vestiaire: ten things on a rail. In front, what the English eye sees; behind, what the word says. 110 by 190.
import { bars, C, checks, Clip, dots, L, O, P, S, scallop, star, At } from '../kit';
import type { RoomArt } from './kit';

/** The hanger; its hook on 55 3. */
const Hook = ({ s = 30 }: { s?: number }) => <><path d="M55 14Q55 9 59 7Q62 3 57 1Q52 0 51 4" fill="none" stroke={C.d} strokeWidth="2.600" strokeLinecap="round" /><S d={`M55 12L${55 + s} 27Q${58 + s} 31 ${53 + s} 32H${57 - s}Q${52 - s} 31 ${55 - s} 27Z`} f="d" sh={1.500} /></>;
/** The shade on the right half. */
const Half = ({ d }: { d: string }) => <Clip d={d}><P d="M55 -10H130V200H55Z" f="n" o={0.17} /></Clip>;

const PUFF = 'M41 24L24 32Q20 60 22 126H88Q90 60 86 32L69 24Q55 36 41 24Z';
const GiletA = () => <><Hook /><S d={PUFF} f="y" sh={3} /><Clip d={PUFF}><P d={Array.from({ length: 6 }, (_, i) => `M16 ${48 + i * 15}Q38 ${54 + i * 15} 55 ${48 + i * 15}Q74 ${54 + i * 15} 94 ${48 + i * 15}V${51 + i * 15}Q74 ${57 + i * 15} 55 ${51 + i * 15}Q38 ${57 + i * 15} 16 ${51 + i * 15}Z`).join('')} f="p" o={0.55} /></Clip><Half d={PUFF} /><P d="M53 34H57V126H53Z" f="l" /><S d="M41 24Q55 36 69 24L73 17Q55 30 37 17Z" f="z" /></>;
const VEST = 'M42 22L28 28Q38 56 24 74L22 126L45 142L55 130L65 142L88 126L86 74Q72 56 82 28L68 22L55 84Z';
const GiletB = () => <><Hook /><P d="M42 22Q55 34 68 22L78 60L55 90L32 60Z" f="d" /><S d={VEST} f="h" sh={3} /><Clip d={VEST}><P d={bars(20, 20, 74, 130, 8, 1.6)} f="w" o={0.6} /></Clip><Half d={VEST} /><S d="M42 22L30 40L50 74L55 84L48 50Z" f="w" sh={1.500} /><S d="M68 22L80 40L60 74L55 84L62 50Z" f="w" sh={1.500} />{[92, 104, 116, 127].map(y => <O key={y} x={55} y={y} r={2.500} f="l" sh={1} />)}<P d="M30 98H46V103H30ZM64 98H80V103H64Z" f="w" /></>;

const GOWN = 'M40 22L20 32L6 98L25 104L31 74L26 170H84L79 74L85 104L104 98L90 32L70 22L55 72Z';
const RobeA = () => <><Hook /><S d={GOWN} f="z" sh={3} /><Clip d={GOWN}><P d={dots(4, 24, 106, 150, 12, 1.700)} f="i" o={0.5} /></Clip><Half d={GOWN} /><S d="M40 22L32 30Q36 66 50 92L55 86Q46 56 48 30ZM70 22L78 30Q74 66 60 92L55 86Q64 56 62 30Z" f="y" sh={1.500} /><S d="M28 90H82V101H28Z" f="y" sh={1.500} /><S d="M50 92H60L66 140L58 142L54 104L50 134L43 132Z" f="y" sh={1.500} /><S d="M66 118H78V134H66Z" f="y" sh={1} /></>;
const DRESS = 'M43 20L38 44Q34 62 40 80L12 160Q33 172 55 166Q77 172 98 160L70 80Q76 62 72 44L67 20L62 40Q55 47 48 40Z';
const RobeB = () => <><Hook s={20} /><S d={DRESS} f="h" sh={3} /><Clip d={DRESS}><P d={dots(6, 24, 104, 150, 15, 3)} f="i" /><P d="M46 82L30 176H38ZM55 82L53 176H62ZM64 82L78 176H88Z" f="w" o={0.35} /></Clip><Half d={DRESS} /><S d="M38 76Q55 84 72 76L73 86Q55 94 37 86Z" f="n" /><S d="M55 84L44 76V92ZM55 84L66 76V92Z" f="n" sh={1.500} /><O x={55} y={84} r={3} f="l" /></>;

const PETTI = 'M36 46Q46 40 55 54Q64 40 74 46L78 80L90 146Q55 156 20 146L32 80Z';
const SlipA = () => <><Hook s={22} /><L d="M38 48L42 26M72 48L68 26" s="b" w={2.200} /><S d={PETTI} f="c" sh={3} /><Half d={PETTI} /><P d="M34 62Q55 70 76 62L77 68Q55 76 33 68Z" f="b" /><S d={scallop(19, 143, 9, 8, 6, 136)} f="i" sh={1.500} /><P d={dots(24, 140, 64, 2, 9, 1.300)} f="b" /><S d="M55 62L48 57V67ZM55 62L62 57V67Z" f="h" sh={1} /></>;
const BRIEF = 'M20 62H90L88 86Q68 90 63 112Q55 116 47 112Q42 90 22 86Z';
const SlipB = () => <><Hook s={26} /><L d="M30 32V60M80 32V60" s="x" w={2.200} /><S d={BRIEF} f="i" sh={3} /><Clip d={BRIEF}><P d={star(38, 78, 7) + star(72, 78, 7) + star(55, 98, 7)} f="h" /></Clip><Half d={BRIEF} /><P d="M20 62H90L89.500 70H20.500Z" f="y" /><P d="M22 86Q42 90 47 112L43 111Q38 93 22 89ZM88 86Q68 90 63 112L67 111Q72 93 88 89Z" f="y" /><S d="M25 54H35V66H25ZM75 54H85V66H75Z" f="x" sh={1.500} /></>;

const BASKET = 'M12 84H98L88 142Q55 150 22 142Z';
const BasketsA = () => <><Hook s={14} /><path d="M20 88Q26 30 55 28Q84 30 90 88" fill="none" stroke={C.n} strokeWidth="6" opacity=".25" transform="translate(0 3)" /><path d="M20 88Q26 30 55 28Q84 30 90 88" fill="none" stroke={C.d} strokeWidth="6" /><path d="M20 88Q26 30 55 28Q84 30 90 88" fill="none" stroke={C.x} strokeWidth="6" strokeDasharray="6 5" /><S d={BASKET} f="k" sh={3} /><Clip d={BASKET}><P d={checks(8, 86, 96, 64, 10)} f="d" o={0.45} /><P d={checks(13, 91, 96, 64, 10)} f="i" o={0.35} /></Clip><Half d={BASKET} /><S d="M8 80H102V90H8Z" f="x" sh={2} /><P d={bars(10, 80, 88, 10, 8, 3, 3)} f="d" /></>;
const Shoe = ({ f, g }: { f: string; g: string }) => <><S d="M-20 -30Q-12 -26 -2 -32L4 -18Q22 -12 28 -6Q32 0 30 6H-20Q-24 -10 -20 -30Z" f={f} sh={2} /><P d="M-20 -30Q-12 -26 -2 -32L1 -25Q-10 -20 -21 -23Z" f={g} /><P d="M-16 -8L6 -14L10 -10L-14 -3Z" f={g} /><S d="M-23 3H31Q34 12 28 13H-22Q-26 10 -23 3Z" f="i" sh={1.500} /><P d="M-23 9H32V11H-23Z" f={g} /><L d="M2 -20L10 -26M7 -17L15 -22M13 -14L20 -18" s="i" w={2.200} cap="round" /></>;
const BasketsB = () => <><Hook s={14} /><path d="M52 30Q40 60 38 82M58 30Q74 66 72 104" fill="none" stroke={C.i} strokeWidth="2.600" /><At x={36} y={104} r={-8}><Shoe f="h" g="w" /></At><At x={68} y={138} r={6}><Shoe f="h" g="w" /></At></>;

const SILK = 'M42 22L26 28Q4 50 10 92Q20 100 30 92L32 66L30 128Q55 136 80 128L78 66L80 92Q90 100 100 92Q106 50 84 28L68 22Q55 32 42 22Z';
const BlouseA = () => <><Hook /><S d={SILK} f="b" sh={3} /><Clip d={SILK}><P d={dots(4, 24, 104, 110, 13, 1.800)} f="i" /></Clip><Half d={SILK} /><L d="M55 46V130" s="r" w={1.400} /><S d="M9 88Q20 97 31 89L30 98Q20 104 9 97ZM101 88Q90 97 79 89L80 98Q90 104 101 97Z" f="i" sh={1.500} /><S d="M55 36L34 26L36 48ZM55 36L76 26L74 48Z" f="h" sh={2} /><S d="M52 38L44 74L52 78L55 44ZM58 38L66 74L58 78L55 44Z" f="r" sh={1.500} /><O x={55} y={37} r={5} f="r" sh={1} /></>;
const LAB = 'M42 22L22 30Q12 60 10 112L25 115L30 76L27 158H83L80 76L85 115L100 112Q98 60 88 30L68 22L55 70Z';
const BlouseB = () => <><Hook /><P d="M42 22L55 70L68 22Q55 32 42 22Z" f="z" /><S d={LAB} f="i" sh={3} /><Half d={LAB} /><S d="M42 22L34 38L42 44L55 72L48 36ZM68 22L76 38L68 44L55 72L62 36Z" f="j" sh={1.500} /><L d="M55 72V158" s="k" w={1.600} />{[88, 106, 124].map(y => <O key={y} x={60} y={y} r={2.200} f="k" />)}<S d="M66 66H82V84H66Z" f="j" sh={1} /><P d="M69 58H72V72H69ZM75 60H78V72H75Z" f="h" /><S d="M33 108H49V126H33ZM62 108H78V126H62Z" f="j" sh={1} /><path d="M40 30Q36 60 44 70Q50 78 46 86" fill="none" stroke={C.p} strokeWidth="2.400" /><O x={46} y={90} r={5} f="x" sh={1} /></>;

const CLOWN = 'M42 26L20 34L4 92L22 98L32 70L26 116L20 168H48L55 128L62 168H90L84 116L78 70L88 98L106 92L90 34L68 26Z';
const CostumeA = () => <><Hook /><S d={CLOWN} f="l" sh={3} /><Clip d={CLOWN}><P d={Array.from({ length: 7 }, (_, j) => Array.from({ length: 6 }, (_, i) => `M${i * 22 + (j % 2 ? 11 : 0)} ${26 + j * 22}l11 11l-11 11l-11 -11Z`).join('')).join('')} f="r" /><P d={Array.from({ length: 6 }, (_, j) => Array.from({ length: 6 }, (_, i) => `M${i * 22 + (j % 2 ? 0 : 11)} ${26 + j * 22}l11 11l-11 11l-11 -11Z`).join('')).join('')} f="y" o={0.85} /></Clip><Half d={CLOWN} /><S d={star(55, 32, 26, 14, 0.76)} f="i" sh={2} /><O x={55} y={32} r={8} f="k" />{[60, 82, 104].map(y => <O key={y} x={55} y={y} r={5.500} f="h" sh={1.500} />)}</>;
const SUIT = 'M42 22L22 30Q12 60 13 104L27 107L31 76L29 116H81L79 76L83 107L97 104Q98 60 88 30L68 22L55 80Z';
const CostumeB = () => <><Hook /><S d="M32 112H78L82 176H60L55 128L50 176H28Z" f="p" sh={3} /><P d="M55 112H78L82 176H60L55 128Z" f="n" /><P d="M42 22L55 80L68 22Q55 32 42 22Z" f="i" /><S d="M51 32H59L61 66L55 76L49 66Z" f="h" sh={1} /><S d={SUIT} f="q" sh={3} /><Clip d={SUIT}><P d={bars(12, 20, 90, 110, 9, 1.2)} f="z" o={0.55} /></Clip><Half d={SUIT} /><S d="M42 22L30 40L38 46L34 50L55 82L49 44ZM68 22L80 40L72 46L76 50L55 82L61 44Z" f="p" sh={1.500} /><O x={52} y={92} r={2.200} f="l" /><O x={52} y={103} r={2.200} f="l" /><P d="M70 58L80 54L82 62L70 64Z" f="i" /></>;

const CravateA = () => <><Hook s={18} /><S d="M30 36Q55 26 80 36L78 54Q55 46 32 54Z" f="i" /><P d="M30 42Q55 33 80 42L79.500 45Q55 36 30.500 45Z" f="k" />{[[116, 30], [98, 26], [80, 21], [62, 15]].map(([y, w], i) => <S key={y} d={`M${55 - w} ${y - 14}Q55 ${y - 24} ${55 + w} ${y - 14}L${55 + w + 5} ${y + 9}${Array.from({ length: 4 }, () => `q${-(w + 5) / 4} 9 ${-(w + 5) / 2} 0`).join('')}Z`} f={i % 2 ? 'j' : 'i'} sh={2} />)}<O x={55} y={50} r={6} f="h" sh={1.500} /><O x={53.500} y={48} r={1.800} f="i" /></>;
const TIE = 'M47 34H63L60 48L70 128L55 148L40 128L50 48Z';
const CravateB = () => <><Hook s={18} /><path d="M46 36Q34 30 42 22M64 36Q76 30 68 22" fill="none" stroke={C.w} strokeWidth="7" /><S d={TIE} f="h" sh={3} /><Clip d={TIE}><P d={Array.from({ length: 8 }, (_, i) => `M30 ${58 + i * 16}L80 ${38 + i * 16}V${45 + i * 16}L30 ${65 + i * 16}Z`).join('')} f="l" /></Clip><Half d={TIE} /><S d="M45 30H65L60 48H50Z" f="r" sh={1.500} /></>;

const BonnetA = () => <><Hook s={12} /><S d="M22 82Q14 40 55 36Q96 40 88 82Q80 96 72 92Q70 62 55 62Q40 62 38 92Q30 96 22 82Z" f="z" sh={3} /><Clip d="M22 82Q14 40 55 36Q96 40 88 82Q80 96 72 92Q70 62 55 62Q40 62 38 92Q30 96 22 82Z"><P d={dots(16, 38, 84, 60, 10, 1.700)} f="i" /></Clip><path d="M36 94Q36 58 55 58Q74 58 74 94" fill="none" stroke={C.i} strokeWidth="9" strokeDasharray="6 2" /><S d="M37 92Q34 116 52 122L55 116Q42 110 43 92ZM73 92Q76 116 58 122L55 116Q68 110 67 92Z" f="h" sh={1.500} /><S d="M55 120L38 112L40 132ZM55 120L72 112L70 132Z" f="h" sh={2} /><S d="M52 122L46 154L55 150ZM58 122L64 154L55 150Z" f="r" sh={1.500} /><O x={55} y={121} r={5} f="r" /><O x={30} y={50} r={7} f="h" sh={1} /><O x={30} y={50} r={2.500} f="l" /></>;
const KNIT = 'M22 106Q18 50 55 48Q92 50 88 106Z';
const BonnetB = () => <><Hook s={12} /><O x={55} y={44} r={13} f="l" sh={2} /><P d={star(55, 44, 13, 12, 0.62)} f="x" /><S d={KNIT} f="r" sh={3} /><Clip d={KNIT}><P d={bars(18, 46, 78, 64, 9, 3)} f="w" o={0.55} /><P d="M10 74L20 66L30 74L40 66L50 74L60 66L70 74L80 66L90 74L100 66V76L90 84L80 76L70 84L60 76L50 84L40 76L30 84L20 76L10 84Z" f="i" /></Clip><Half d={KNIT} /><S d="M16 100Q55 90 94 100V120Q55 110 16 120Z" f="h" sh={2} /><P d={bars(20, 98, 74, 18, 7, 2)} f="w" o={0.6} /></>;

const COFFIN = 'M38 30H72L88 66L74 156H36L22 66Z';
const CasquetteA = () => <><Hook s={10} /><S d={COFFIN} f="d" sh={3} /><P d="M43 38H67L80 67L68 148H42L30 67Z" f="x" /><Half d={COFFIN} /><P d="M51 50H59V64H71V72H59V104H51V72H39V64H51Z" f="l" />{/* Somebody is in, and looks out */}<S d="M36 116H74V130H36Z" f="n" sh={0} /><O x={48} y={123} r={5} f="i" /><O x={62} y={123} r={5} f="i" /><O x={49} y={123.500} r={2.200} f="n" /><O x={63} y={123.500} r={2.200} f="n" /></>;
const CasquetteB = () => <><Hook s={12} /><L d="M55 26V52" s="x" w={2} /><S d="M22 98Q18 54 54 52Q88 54 86 98Z" f="y" sh={3} /><P d="M54 52Q36 66 36 98H22Q18 54 54 52Z" f="z" /><P d="M54 52Q88 54 86 98H70Q72 66 54 52Z" f="p" o={0.6} /><O x={54} y={52} r={4.500} f="h" sh={1} /><S d="M20 94Q54 86 88 94Q108 100 106 110Q104 116 94 112Q56 98 20 104Z" f="h" sh={2.500} /><P d="M20 101Q56 94 94 109L94 112Q56 98 20 104Z" f="w" /><S d={star(54, 78, 10)} f="l" sh={1.500} /></>;

const BagueA = () => <><Hook s={10} /><path d="M34 82Q34 34 55 32Q76 34 76 82" fill="none" stroke={C.d} strokeWidth="5" /><S d="M18 80H92L102 144H8Z" f="h" sh={3} /><P d="M55 80H92L102 144H55Z" f="r" /><S d="M18 80H92L94 98Q55 122 16 98Z" f="r" sh={2} /><S d="M46 102H64V116H46Z" f="l" sh={1.500} /><P d="M52 107H58V112H52Z" f="d" /></>;
const BagueB = () => <><Hook s={10} /><L d="M55 26V78" s="h" w={1.800} /><circle cx="55" cy="118" r="29" fill="none" stroke={C.n} strokeWidth="10" opacity=".25" transform="translate(0 3)" /><circle cx="55" cy="118" r="29" fill="none" stroke={C.x} strokeWidth="10" /><path d="M29 106A29 29 0 0 1 55 89" fill="none" stroke={C.l} strokeWidth="10" /><S d="M36 72L46 60H64L74 72L55 94Z" f="h" sh={2} /><P d="M36 72H74L55 94Z" f="r" /><P d="M46 60L48 72L55 94L62 72L64 60L55 72Z" f="b" /><P d={star(82, 60, 8, 4, 0.25) + star(28, 56, 5, 4, 0.25)} f="i" /></>;

/** The wall of the cloakroom: planks, a shelf with its boxes, and the rail. */
const Wall = ({ side }: { side: number }) => (
  <>
    <P d="M0 0H600V340H0Z" f="#c07a1e" /><P d={bars(0, 0, 600, 340, 50, 25)} f="#b26f18" /><P d={bars(24, 0, 600, 340, 25, 1.200)} f="d" o={0.6} />
    <P d="M0 0H600L460 340H140Z" f="l" o={0.18} /><P d="M150 0H450L380 340H220Z" f="l" o={0.18} />
    <S d="M0 290H600V340H0Z" f="d" sh={0} /><P d="M0 290H600V296H0Z" f="x" />
    {/* The rail, and its rings */}
    <P d="M0 77H600V84H0Z" f="n" o={0.28} /><S d="M-4 70H604V78H-4Z" f="l" sh={0} e={0.5} /><P d="M0 75H600V78H0Z" f="x" />{(side ? [40, 584] : [16, 560]).map(x => <S key={x} d={`M${x - 6} 40H${x + 6}V66Q${x + 10} 74 ${x} 82Q${x - 10} 74 ${x - 6} 66Z`} f="x" />)}
    {!side ? <><S d="M10 300H64V336H10Z" f="h" /><P d="M10 312H64V318H10Z" f="i" /><S d="M4 292H70V303H4Z" f="r" /></> : <g transform="translate(548 334)"><path d="M0 0L-6 -44M8 0L18 -44" stroke={C.p} strokeWidth="3" /><path d="M-14 -44Q-20 -58 -10 -60M22 -44Q30 -56 22 -60" fill="none" stroke={C.p} strokeWidth="4" /></g>}
  </>
);
export const VESTIAIRE: RoomArt = {
  box: [600, 340], view: '0 0 110 190', back: side => <Wall side={side} />,
  at: [0, 1].map(s => Array.from({ length: 5 }, (_, i) => [(s ? 26 : 22) + i * 111, 70, 112, 194] as [number, number, number, number])),
  things: {
    gilet: { a: GiletA, b: GiletB }, robe: { a: RobeA, b: RobeB }, slip: { a: SlipA, b: SlipB }, baskets: { a: BasketsA, b: BasketsB }, blouse: { a: BlouseA, b: BlouseB },
    costume: { a: CostumeA, b: CostumeB }, cravate: { a: CravateA, b: CravateB }, bonnet: { a: BonnetA, b: BonnetB }, casquette: { a: CasquetteA, b: CasquetteB }, bague: { a: BagueA, b: BagueB },
  },
};

