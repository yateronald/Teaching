// The big picture that opens each chapter. Filou is hidden in every one of them, with
// the balloon he has run off with; once he is found he comes out of his hiding place.
// 300 by 420; on a narrow phone only the middle (about 240) is seen, and the sky at the
// top is for the title.
import type { ComponentType, ReactNode } from 'react';
import { CatPeek, CatSit } from './cat';
import { Balloon, C, Cloud, Cut, Flower, Star, Sun, Tree } from './kit';
import { Baby, Doll, type Look, PEOPLE } from './people';
import { PicAt } from './pics';

interface Scene { found?: boolean }
/** Filou behind something: `up` is how far he comes out when he is found. His balloon: `high` for a long string, `low` when there is text above. */
function Hidden({ x, y, s = 1, up = 34, turn = 0, found, high = 0, low = 0, side, hat, paws = false }: { x: number; y: number; s?: number; up?: number; turn?: number; found?: boolean; high?: number; low?: number; side?: 1 | -1; hat?: boolean; paws?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <g className={`kd-hide${found ? ' is-found' : ''}`} style={found ? { transform: `translateY(${-up}px)` } : undefined}>
        <Balloon x={found ? 46 * (side ?? (x > 180 ? -1 : 1)) : 20} y={found ? low - 10 : -8} s={0.8} string={found ? (high ? high - 45 : 30 - low * 0.6) : high || 54 - low * 0.8} />
        {found ? <g transform="translate(0 44)"><CatSit mood="happy" hat={hat} /></g> : <CatPeek paws={paws} />}
      </g>
    </g>
  );
}
const Hill = ({ y, fill, up = 16 }: { y: number; fill: string; up?: number }) => <path d={`M-20 ${y}Q70 ${y - up} 160 ${y}T320 ${y - up / 2}V440H-20Z`} fill={fill} />;
const Bird = ({ x, y, s = 1, fill = C.blue }: { x: number; y: number; s?: number; fill?: string }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-10 0Q-4 -10 6 -7L12 -4L6 -2Q2 6 -8 4L-16 7Z" fill={fill} /><path d="M-5 -1Q0 -10 -9 -13Q-13 -6 -5 -1Z" fill={C.ink} opacity=".35" className="kd-flap" style={{ transformOrigin: '-5px -1px' }} /><circle cx="6" cy="-4" r="1.1" fill={C.ink} /></g>;
const Bush = ({ x, y, s = 1, fill = C.green }: { x: number; y: number; s?: number; fill?: string }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-44 0Q-52 -22 -34 -28Q-28 -46 -8 -40Q8 -52 22 -38Q42 -38 42 -20Q52 -8 44 0Z" fill={fill} /><path d="M42 -20Q52 -8 44 0H4Q30 -4 32 -22Q38 -28 42 -20Z" fill="#1f5732" opacity=".28" /><circle cx="-22" cy="-16" r="3" fill={C.red} /><circle cx="2" cy="-26" r="3" fill={C.red} /><circle cx="20" cy="-14" r="3" fill={C.red} /></g>;

const Bonjour = ({ found }: Scene) => (
  <>
    <rect width="300" height="420" fill={C.sky} /><Sun x={226} y={150} r={22} /><Cloud x={70} y={142} className="kd-drift" /><Cloud x={250} y={196} s={0.7} className="kd-drift" />
    <Hill y={286} fill={C.leaf} up={30} />
    <g transform="translate(38 180)"><path d="M0 40H86V150H0Z" fill={C.cream} /><path d="M-10 44L43 4L96 44Z" fill={C.red} /><path d="M43 4L96 44H76L38 8Z" fill="#b93520" /><path d="M28 92H58V150H28Z" fill={C.teal} /><circle cx="52" cy="122" r="2.4" fill={C.yellow} /><path d="M10 58H30V78H10ZM56 58H76V78H56Z" fill={C.blue} /><path d="M8 78H32V84H8ZM54 78H78V84H54Z" fill={C.orange} /></g>
    <path d="M60 330Q90 330 96 420H176Q140 340 98 330Z" fill={C.sand} /><Hill y={342} fill={C.green} up={8} />
    <path d="M70 336Q104 344 118 420H190Q150 348 98 334Z" fill={C.sand} />
    <Hidden x={236} y={336} s={0.9} up={40} found={found} /><Bush x={238} y={368} s={1.05} fill="#2c7f49" />
    <Doll who="amina" x={94} y={400} s={0.98} left={[128, 170]} wave="left" right={[20, 6]} /><Doll who="sam" x={172} y={406} s={0.92} left={[124, 166]} wave="left" right={[18, 4]} />
    <Flower x={44} y={410} /><Flower x={240} y={404} fill={C.white} /><Flower x={258} y={413} s={0.8} fill={C.rose} />
  </>
);

const Nombres = ({ found }: Scene) => (
  <>
    <rect width="300" height="420" fill="#fbd9a0" /><Sun x={68} y={156} r={18} /><Bird x={140} y={150} /><Bird x={164} y={164} s={0.8} fill={C.red} /><Bird x={120} y={170} s={0.7} fill={C.violet} />
    <Hill y={282} fill="#a9cf7c" up={22} /><Hill y={318} fill={C.leaf} up={10} />
    <Tree x={62} y={352} s={1.42} />
    <Hidden x={232} y={222} s={0.86} up={42} found={found} />
    <Cut text="1" x={122} y={226} size={84} inks={[C.red]} thick={28} seed={3} /><Cut text="2" x={156} y={220} size={92} inks={[C.blue]} thick={28} seed={9} /><Cut text="3" x={204} y={210} size={102} inks={[C.violet]} thick={28} seed={17} />
    <Hill y={360} fill={C.green} up={5} />
    <g transform="translate(0 0)"><Doll who="amina" x={84} y={404} s={0.95} left={[50, 150]} right={[50, 150]} mood="happy" hat={<g><path d="M-34 32L-14 4M34 32L14 4" stroke="#85553a" strokeWidth="10" strokeLinecap="round" /><path d="M-22 -4Q-20 -12 -11 -11Q-2 -10 -3 -1Q-5 9 -13 8Q-22 6 -22 -4ZM22 -4Q20 -12 11 -11Q2 -10 3 -1Q5 9 13 8Q22 6 22 -4Z" fill="#85553a" /><path d="M-16 -9V-3M-11 -10V-3M-6 -8V-2M16 -9V-3M11 -10V-3M6 -8V-2" stroke="#6f4429" strokeWidth="1.3" strokeLinecap="round" /></g>} /></g>
    <Doll who="sam" x={206} y={412} s={0.8} legs="walk" left={[70, 130]} right={[60, 20]} mood="wow" />
    {[0, 1, 2, 3, 4].map(i => <Flower key={i} x={130 + i * 11} y={414 - (i % 2) * 6} s={0.75} fill={[C.red, C.white, C.rose, C.yellow, C.white][i]} eye={i === 3 ? C.orange : C.yellow} />)}
  </>
);

const Couleurs = ({ found }: Scene) => (
  <>
    <rect width="300" height="420" fill="#f7efe0" /><path d="M0 330H300V420H0Z" fill={C.tan} /><path d="M0 330H300V337H0Z" fill="#c08a4c" />
    {[[52, 160, 22, C.yellow], [250, 176, 17, C.rose], [236, 282, 14, C.leaf], [34, 268, 15, C.blue], [150, 132, 9, C.red]].map(([x, y, r, f]) => <path key={`${x}`} d="M0 -10Q5 -12 6 -7Q12 -8 11 -2Q15 3 9 5Q9 11 3 9Q-3 14 -6 8Q-13 9 -11 2Q-15 -4 -8 -6Q-7 -13 0 -10Z" transform={`translate(${x} ${y}) scale(${Number(r) / 11})`} fill={String(f)} />)}
    <Hidden x={196} y={188} s={0.88} up={42} found={found} low={26} />
    <path d="M174 188L150 394H160L186 188ZM206 188L236 394H226L196 188Z" fill={C.brown} />
    <path d="M136 186H254V300H136Z" fill={C.white} /><path d="M136 186H254V300H136Z" fill="none" stroke="#e2d9c4" strokeWidth="3" />
    <path d="M136 296H258V304H136Z" fill={C.brown} />
    <g fill="none" strokeWidth="8"><path d="M150 288A46 46 0 0 1 242 288" stroke={C.red} /><path d="M158 288A38 38 0 0 1 234 288" stroke={C.orange} /><path d="M166 288A30 30 0 0 1 226 288" stroke={C.yellow} /><path d="M174 288A22 22 0 0 1 218 288" stroke={C.green} /><path d="M182 288A14 14 0 0 1 210 288" stroke={C.blue} /></g>
    <Sun x={226} y={208} r={7} />
    <Doll who="amina" x={96} y={402} s={1.06} right={[82, 128]} left={[30, 52]} hold={<g transform="rotate(40)"><path d="M-2 14L-2 -22H2V14Z" fill={C.brown} /><path d="M-4 -22H4L0 -38Z" fill={C.red} /></g>} holdLeft={<g transform="translate(-6 2)"><path d="M-20 2Q-24 -14 -4 -16Q18 -16 16 0Q12 10 2 5Q-2 12 -12 10Q-19 9 -20 2Z" fill={C.sand} /><circle cx="-12" cy="-4" r="3.6" fill={C.red} /><circle cx="-3" cy="-10" r="3.6" fill={C.blue} /><circle cx="7" cy="-8" r="3.6" fill={C.green} /></g>} />
    <PicAt id="pot-bleu" x={176} y={362} size={42} /><PicAt id="pot-jaune" x={212} y={368} size={42} />
  </>
);

const Famille = ({ found }: Scene) => (
  <>
    <rect width="300" height="420" fill="#f4cdb0" /><g fill="#eebb98">{Array.from({ length: 30 }, (_, i) => <path key={i} d="M0 -5L4 0L0 5L-4 0Z" transform={`translate(${18 + (i % 6) * 53 + (Math.floor(i / 6) % 2) * 26} ${128 + Math.floor(i / 6) * 42})`} />)}</g>
    <path d="M0 336H300V420H0Z" fill="#b98144" /><path d="M0 330H300V338H0Z" fill={C.white} />
    <PicAt id="fleur" x={42} y={122} size={44} /><path d="M38 118H90V172H38Z" fill="none" stroke={C.gold} strokeWidth="5" /><path d="M204 116H262V176H204Z" fill={C.sky} /><path d="M206 176L226 150L238 164L246 154L262 176Z" fill={C.green} /><Hidden x={233} y={174} s={0.74} up={20} found={found} paws /><path d="M204 116H262V176H204Z" fill="none" stroke={C.gold} strokeWidth="5" />
    <ellipse cx="150" cy="384" rx="136" ry="26" fill={C.teal} /><ellipse cx="150" cy="384" rx="118" ry="19" fill="none" stroke={C.yellow} strokeWidth="3" />
    <path d="M44 268Q150 250 256 268V350H44Z" fill="#a83428" /><path d="M28 292Q38 282 46 294V366H254V294Q262 282 272 292V372H28Z" fill={C.red} />
    <Doll who="papi" x={74} y={372} s={0.86} left={[16, 4]} right={[20, 10]} /><Doll who="mamie" x={226} y={374} s={0.84} /><Doll who="papa" x={122} y={378} s={0.9} left={[18, 8]} right={[26, 12]} />
    <Doll who="maman" x={176} y={380} s={0.88} left={[30, -70]} right={[30, -70]} over={<Baby x={0} y={-88} s={0.62} />} />
    <Doll who="frere" x={96} y={404} s={0.72} /><Doll who="amina" x={150} y={408} s={0.88} left={[62, 30]} right={[62, 30]} />
  </>
);

const Room = ({ x, y, w, h, wall, floor, children }: { x: number; y: number; w: number; h: number; wall: string; floor: string; children: ReactNode }) => <g transform={`translate(${x} ${y})`}><path d={`M0 0H${w}V${h}H0Z`} fill={wall} /><path d={`M0 ${h - 10}H${w}V${h}H0Z`} fill={floor} />{children}</g>;
const Maison = ({ found }: Scene) => (
  <>
    <rect width="300" height="420" fill="#274b73" />{[[30, 130], [252, 128], [276, 170], [214, 118], [96, 122]].map(([x, y], i) => <Star key={x} x={x} y={y} r={i % 2 ? 4 : 6} />)}
    <path d="M66 138A17 17 0 1 0 84 160A14 14 0 1 1 66 138Z" fill={C.yellow} /><Hill y={372} fill="#2f6b47" up={8} />
    <path d="M150 122L276 210H24Z" fill={C.red} /><path d="M150 122L276 210H244L142 128Z" fill="#b93520" /><path d="M206 128H226V176L206 162Z" fill={C.brown} />
    <circle cx="150" cy="180" r="21" fill={C.ink} /><svg x="129" y="159" width="42" height="42" viewBox="-21 -21 42 42"><circle r="21" fill="#141c33" /><g transform="translate(0 20)">{!found && <g transform="scale(.7)"><CatPeek /></g>}</g></svg><circle cx="150" cy="180" r="21" fill="none" stroke={C.cream} strokeWidth="5" />
    <path d="M38 208H262V380H38Z" fill={C.cream} />
    <Room x={46} y={216} w={100} h={74} wall="#bcd7ea" floor={C.brown}><PicAt id="lit" x={8} y={16} size={56} /><PicAt id="lampe" x={66} y={30} size={34} /></Room>
    <Room x={154} y={216} w={100} h={74} wall="#d3e8c2" floor={C.brown}><path d="M10 40H62Q62 62 52 64H20Q10 62 10 40Z" fill={C.white} /><g className="kd-bob"><circle cx="24" cy="36" r="6" fill={C.white} /><circle cx="36" cy="33" r="7" fill={C.white} /><circle cx="49" cy="36" r="6" fill={C.white} /></g><path d="M62 42V28Q62 22 70 22H74" stroke={C.grey} strokeWidth="3" fill="none" /><path d="M78 14H94V44H78Z" fill={C.sky} stroke={C.gold} strokeWidth="3" /></Room>
    <Room x={46} y={298} w={100} h={74} wall="#f8d7a6" floor={C.tan}><PicAt id="canape" x={6} y={18} size={52} /><PicAt id="fenetre" x={58} y={6} size={38} /></Room>
    <Room x={154} y={298} w={100} h={74} wall="#f6c3c0" floor={C.tan}><PicAt id="table" x={4} y={22} size={46} /><path d="M58 26H94V64H58Z" fill={C.white} /><circle cx="68" cy="34" r="4" fill={C.ink} /><circle cx="84" cy="34" r="4" fill={C.ink} /><path d="M64 44H88V60H64Z" fill={C.slate} /></Room>
    {found ? <g transform="translate(150 164)"><Hidden x={0} y={-8} s={0.72} up={8} found low={28} side={-1} /></g> : <Balloon x={190} y={180} s={0.6} string={50} />}
    <Doll who="amina" x={92} y={414} s={0.62} right={[132, 160]} mood="wow" /><Bush x={228} y={408} s={0.8} fill="#2c7f49" />
  </>
);

const Animaux = ({ found }: Scene) => (
  <>
    <rect width="300" height="420" fill={C.sky} /><Cloud x={64} y={136} className="kd-drift" /><Cloud x={232} y={154} s={0.8} className="kd-drift" /><Hill y={262} fill="#a9cf7c" up={26} />
    <g transform="translate(148 156)"><path d="M0 56L20 22L58 4L96 22L116 56V134H0Z" fill={C.red} /><path d="M-6 58L16 18L58 -2L100 18L122 58L114 60L94 24L58 8L22 24L2 60Z" fill={C.white} /><path d="M34 74H82V134H34Z" fill="#7c2f3c" /><path d="M34 74L82 134M82 74L34 134M34 74H82V134H34Z" stroke={C.white} strokeWidth="4" fill="none" /><circle cx="58" cy="42" r="11" fill={C.ink} stroke={C.white} strokeWidth="4" /></g>
    <Hill y={300} fill={C.leaf} up={10} />
    <PicAt id="cheval" x={26} y={212} size={98} /><PicAt id="vache" x={98} y={252} size={70} />
    <path d="M-4 318H172M-4 336H172" stroke={C.brown} strokeWidth="6" /><path d="M14 302V352M50 302V352M86 302V352M122 302V352M158 302V352" stroke="#6b4230" strokeWidth="8" strokeLinecap="round" />
    <Hidden x={214} y={300} s={0.8} up={44} found={found} high={200} />
    <PicAt id="mouton" x={172} y={280} size={84} /><Hill y={376} fill={C.green} up={8} />
    <g><path d="M96 366Q100 344 134 346Q166 348 164 376Q160 392 128 390Q98 390 96 366Z" fill={C.pink} /><path d="M112 386V404M126 388V404M146 386V404M156 382V402" stroke="#e58c97" strokeWidth="8" /><path d="M98 362Q86 366 88 356Q92 350 96 358" fill="none" stroke="#e58c97" strokeWidth="3" strokeLinecap="round" /><PicAt id="cochon" x={134} y={330} size={50} /></g>
    <PicAt id="canard" x={206} y={364} size={54} /><Flower x={60} y={410} fill={C.yellow} eye={C.orange} /><Flower x={78} y={414} s={0.8} fill={C.white} />
  </>
);

const Corps = ({ found }: Scene) => (
  <>
    <rect width="300" height="420" fill="#bfe0dc" /><g stroke="#a8d1cc" strokeWidth="2">{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${128 + i * 26}H300M${8 + i * 36} 102V340`} />)}</g><path d="M0 338H300V420H0Z" fill="#8fb9c9" /><path d="M0 334H300V340H0Z" fill={C.white} />
    <path d="M58 128Q58 118 70 118H150Q162 118 162 128V282H58Z" fill={C.gold} /><path d="M67 134Q67 127 74 127H146Q153 127 153 134V273H67Z" fill="#e8f5f7" />
    <svg x="67" y="127" width="86" height="146" viewBox="67 127 86 146"><g opacity=".92"><Doll who="amina" x={110} y={308} s={0.9} left={[24, -120]} right={[20, 4]} holdLeft={<path d="M-2 -3L22 -12" stroke={C.blue} strokeWidth="4" />} /></g><path d="M74 250L128 128M88 262L146 136" stroke="#fff" strokeWidth="7" opacity=".4" /></svg>
    <path d="M44 288H176V304H44Z" fill={C.white} /><path d="M58 304H162L150 344H70Z" fill="#dfe9ee" /><path d="M110 288V270Q110 262 120 262H126" fill="none" stroke={C.grey} strokeWidth="6" /><g transform="translate(150 288)"><path d="M-8 -20H8L6 0H-6Z" fill={C.rose} /><path d="M-3 -20L-6 -38M3 -20L7 -36" stroke={C.yellow} strokeWidth="3.4" /></g>
    <Hidden x={232} y={318} s={0.95} up={30} found={found} />
    <path d="M180 324H296V384Q286 396 268 396H206Q186 394 180 370Z" fill={C.white} /><path d="M174 318H300V330H174Z" fill="#dfe9ee" /><g className="kd-bob" fill={C.white}><circle cx="190" cy="314" r="10" /><circle cx="206" cy="308" r="12" /><circle cx="262" cy="308" r="13" /><circle cx="280" cy="314" r="10" /><circle cx="226" cy="316" r="8" /><circle cx="242" cy="318" r="8" /></g><path d="M196 396L190 408M276 396L282 408" stroke={C.gold} strokeWidth="7" strokeLinecap="round" />
    <g fill="none" stroke="#fff" strokeWidth="1.8" className="kd-float"><circle cx="196" cy="250" r="8" /><circle cx="274" cy="226" r="11" /><circle cx="216" cy="206" r="6" /></g>
    <path d="M40 392Q100 376 166 392L172 412H34Z" fill={C.orange} /><path d="M48 398H160" stroke={C.cream} strokeWidth="3" />
  </>
);

/** Amina, dressed for the snow. */
const COAT: Look = { ...PEOPLE.amina, top: C.red, bottom: C.red, trim: C.white, shoes: C.yellow };
const Habits = ({ found }: Scene) => (
  <>
    <rect width="300" height="420" fill="#8fb4d6" /><Hill y={272} fill="#c5dbee" up={30} /><Hill y={312} fill="#e4eef7" up={14} />
    {[[52, 300, 0.8], [252, 292, 0.9], [22, 322, 1]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-4 0H4V-12H-4Z" fill={C.brown} /><path d="M0 -92L22 -52H12L30 -12H-30L-12 -52H-22Z" fill="#2c7f49" /><path d="M0 -92L22 -52Q10 -60 2 -54Q-8 -46 -22 -52Z" fill={C.white} /></g>)}
    <Hidden x={196} y={242} s={0.82} up={34} found={found} />
    <g transform="translate(196 396)"><path d="M-46 -34Q-46 -78 0 -78Q46 -78 46 -34Q46 4 0 4Q-46 4 -46 -34Z" fill={C.white} /><path d="M-34 -98Q-34 -134 0 -134Q34 -134 34 -98Q34 -68 0 -68Q-34 -68 -34 -98Z" fill={C.white} /><path d="M46 -34Q46 4 0 4Q26 -8 28 -40Q30 -62 20 -74Q46 -64 46 -34Z" fill="#d6e3ef" /><path d="M-28 -124Q0 -112 28 -124L30 -132H-30Z" fill={C.ink} /><path d="M-20 -128L-18 -166H18L20 -128Z" fill={C.ink} /><path d="M-19 -142H19L20 -130H-20Z" fill={C.red} /><circle cx="-12" cy="-104" r="3.6" fill={C.ink} /><circle cx="12" cy="-104" r="3.600" fill={C.ink} /><path d="M-2 -98L26 -92L-2 -89Z" fill={C.orange} /><path d="M-12 -84Q0 -76 12 -84" fill="none" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" /><path d="M-34 -78Q0 -60 34 -78L36 -66Q0 -48 -36 -66Z" fill={C.green} /><path d="M14 -62L22 -28L34 -32L28 -66Z" fill="#2a7343" /><circle cy="-44" r="4" fill={C.ink} /><circle cy="-26" r="4" fill={C.ink} /><path d="M44 -48L78 -82M64 -68L78 -64" stroke={C.brown} strokeWidth="5" strokeLinecap="round" /></g>
    <Hill y={392} fill={C.white} up={6} />
    <Doll who={COAT} x={96} y={404} s={1.08} right={[96, 110]} left={[130, 168]} wave="left" mood="happy" hat={<><path d="M-30 -8Q-32 -38 0 -39Q32 -38 30 -8Z" fill={C.blue} /><path d="M-32 -14H32V-3H-32Z" fill={C.white} /><circle cy="-41" r="7" fill={C.white} /></>} over={<path d="M-15 -96Q0 -84 15 -96L17 -86Q8 -80 4 -80L8 -54H-3L-4 -80Q-12 -82 -17 -87Z" fill={C.orange} />} />
    <g className="kd-snow" fill={C.white}>{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 67) % 300} cy={110 + ((i * 47) % 270)} r={2 + (i % 3)} />)}</g>
  </>
);

const Manger = ({ found }: Scene) => (
  <>
    <rect width="300" height="420" fill="#fbe3b0" /><path d="M0 220H46V180H78V216H112V170H150V220H196V186H232V220H262V174H300V340H0Z" fill="#f3cf8c" /><path d="M0 338H300V420H0Z" fill="#d6b98c" />
    <path d="M44 172H52V350H44ZM248 172H256V350H248Z" fill={C.brown} />
    <Doll who="seller" x={186} y={392} s={0.98} right={[34, 60]} left={[30, -10]} over={<path d="M-15 -122H15L20 -70H-20Z" fill={C.green} />} />
    <g>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${30 + i * 30} 146H${60 + i * 30}V188Q${45 + i * 30} 204 ${30 + i * 30} 188Z`} fill={i % 2 ? C.white : C.red} />)}<path d="M38 128H262L270 150H30Z" fill="#b93520" /></g>
    <Hidden x={92} y={270} s={0.8} up={30} found={found} />
    <path d="M52 268H132V318H52Z" fill={C.tan} /><path d="M52 268H132V277H52ZM52 290H132V294H52Z" fill="#b98144" />{[62, 78, 106, 122].map((x, i) => <PicAt key={x} id="pomme" x={x - 11} y={i % 3 ? 252 : 256} size={22} />)}
    <path d="M140 284H250V318H140Z" fill={C.tan} /><path d="M140 284H250V292H140Z" fill="#b98144" /><PicAt id="fromage" x={144} y={256} size={34} /><PicAt id="pain" x={178} y={248} size={42} /><PicAt id="fraise" x={222} y={264} size={24} />
    <path d="M40 316H260V376H40Z" fill={C.teal} /><path d="M40 316H260V326H40Z" fill="#15686b" /><path d="M70 340H112V362H70ZM132 340H174V362H132ZM194 340H236V362H194Z" fill={C.cream} /><Cut text="2" x={91} y={344} size={14} middle inks={[C.red]} shade={null} /><Cut text="3" x={153} y={344} size={14} middle inks={[C.red]} shade={null} /><Cut text="4" x={215} y={344} size={14} middle inks={[C.red]} shade={null} />
    <Doll who="amina" x={70} y={416} s={0.76} right={[120, 150]} left={[14, 4]} holdLeft={<g><path d="M-14 2H14L10 26H-10Z" fill={C.orange} /><path d="M-10 2Q0 -16 10 2" fill="none" stroke={C.brown} strokeWidth="3" /></g>} />
  </>
);

const Ecole = ({ found }: Scene) => (
  <>
    <rect width="300" height="420" fill="#f3e3bd" /><path d="M0 330H300V420H0Z" fill="#c99257" /><path d="M0 325H300V332H0Z" fill={C.white} />
    <path d="M36 138H222V256H36Z" fill={C.brown} /><path d="M44 146H214V248H44Z" fill="#2c5f4a" /><Cut text="A B C" x={128} y={162} size={30} middle inks={['#fff', C.yellow, C.pink]} shade={null} thick={11} /><path d="M66 232Q74 212 90 218Q104 206 116 220Q132 222 128 234Z" fill="none" stroke="#fff" strokeWidth="2.4" />
    <Doll who="teacher" x={240} y={354} s={0.98} left={[86, 110]} right={[14, 6]} holdLeft={<path d="M0 2L-34 -30" stroke={C.brown} strokeWidth="3.6" strokeLinecap="round" />} />
    <g transform="translate(0 -4)">
      <Doll who="amina" x={90} y={402} s={0.94} right={[166, 178]} left={[34, -40]} legs="none" /><Doll who="sam" x={172} y={402} s={0.92} left={[34, -40]} right={[34, -40]} legs="none" />
      <path d="M52 352H214V364H52Z" fill={C.orange} /><path d="M60 364H70V420H60ZM196 364H206V420H196Z" fill="#c86a10" /><PicAt id="livre" x={78} y={332} size={26} /><PicAt id="crayon" x={118} y={332} size={24} /><PicAt id="cahier" x={164} y={334} size={22} />
    </g>
    <Hidden x={246} y={382} s={0.7} up={36} found={found} /><g transform="translate(214 352)"><PicAt id="sac" x={0} y={0} size={64} /></g>
  </>
);

const Jouer = ({ found }: Scene) => (
  <>
    <rect width="300" height="420" fill={C.sky} /><Sun x={64} y={148} r={18} /><Cloud x={196} y={140} className="kd-drift" /><Hill y={284} fill="#a9cf7c" up={26} /><Hill y={330} fill={C.leaf} up={8} />
    <Hidden x={222} y={178} s={0.84} up={26} found={found} low={26} />
    <Tree x={222} y={352} s={1.6} />
    <path d="M40 366L66 226H74L48 366ZM150 366L124 226H132L158 366ZM62 226H136V234H62Z" fill={C.orange} />
    <g className="kd-swing" style={{ transformOrigin: '99px 230px' }}><path d="M84 230V338M114 230V338" stroke={C.ink} strokeWidth="2" /><Doll who="amina" x={99} y={372} s={0.72} left={[128, 176]} right={[128, 176]} legs="jump" /><path d="M80 336H118V343H80Z" fill={C.brown} /></g>
    <Hill y={378} fill={C.green} up={5} />
    <Doll who="sam" x={188} y={408} s={0.88} legs="walk" right={[70, 110]} left={[60, 20]} /><g transform="translate(246 396)"><g className="kd-roll"><circle r="13" fill={C.red} /><path d="M-13 0Q0 -7 13 0Q0 7 -13 0Z" fill={C.yellow} /></g></g><Flower x={52} y={410} fill={C.white} /><Flower x={138} y={412} fill={C.rose} />
  </>
);

const Fete = ({ found }: Scene) => (
  <>
    <rect width="300" height="420" fill="#2f4d86" />{[[34, 128], [268, 130], [150, 124], [92, 142], [216, 138]].map(([x, y], i) => <Star key={x} x={x} y={y} r={i % 2 ? 3.4 : 5} />)}
    <Hill y={300} fill="#2f7a4c" up={14} />
    <path d="M-10 150Q70 206 150 176T310 156" fill="none" stroke={C.cream} strokeWidth="2" /><g className="kd-sway" style={{ transformOrigin: '150px 150px' }}>{[[26, 172, C.red], [66, 187, C.yellow], [106, 189, C.green], [146, 180, C.rose], [188, 171, C.blue], [230, 166, C.orange], [270, 163, C.violet]].map(([x, y, f]) => <path key={x} d={`M${Number(x) - 11} ${y}H${Number(x) + 11}L${x} ${Number(y) + 24}Z`} fill={String(f)} />)}</g>
    <Balloon x={42} y={262} s={0.8} fill={C.yellow} string={20} /><Balloon x={258} y={262} s={0.8} fill={C.leaf} string={20} /><Doll who="papi" x={54} y={368} s={0.74} /><Doll who="papa" x={102} y={366} s={0.78} /><Doll who="maman" x={200} y={366} s={0.78} /><Doll who="mamie" x={248} y={368} s={0.74} />
    <Doll who="amina" x={150} y={362} s={0.94} left={[120, 160]} right={[120, 160]} legs="jump" hat={<g transform="translate(0 -26)"><path d="M-12 1L0 -30L12 1Q0 5 -12 1Z" fill={C.rose} /><circle cy="-30" r="4.4" fill={C.yellow} /></g>} />
    <path d="M56 336H244L252 398H48Z" fill={C.white} /><path d="M56 336H244L246 350Q230 362 214 350Q198 362 182 350Q166 362 150 350Q134 362 118 350Q102 362 86 350Q70 362 54 350Z" fill={C.pink} />
    <PicAt id="anniversaire" x={120} y={292} size={62} /><PicAt id="eau" x={186} y={314} size={24} />
    <Hidden x={214} y={366} s={0.76} up={40} found={found} hat /><g transform="translate(182 350)"><path d="M4 18H60V62H4Z" fill={C.blue} /><path d="M46 18H60V62H46Z" fill="#2a669f" /><path d="M26 18H38V62H26Z" fill={C.yellow} />{!found && <><path d="M0 8H64V22H0Z" fill="#5a9ed8" /><path d="M26 8H38V22H26Z" fill={C.yellow} /></>}</g>
    <Doll who="sam" x={92} y={414} s={0.7} right={[110, 150]} /><Doll who="frere" x={50} y={418} s={0.58} />
  </>
);

/** By the name of the chapter. */
export const PLATES: Record<string, ComponentType<Scene>> = Object.fromEntries(Object.entries({ bonjour: Bonjour, nombres: Nombres, couleurs: Couleurs, famille: Famille, maison: Maison, animaux: Animaux, corps: Corps, habits: Habits, manger: Manger, ecole: Ecole, jouer: Jouer, fete: Fete })
  .map(([id, S]) => [id, ({ found }: Scene) => <svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><S found={found} /></svg>]));
