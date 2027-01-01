// 7. Le cabinet des temps, à 23 h: we are behind the great clock of the house, among all the others.
import { At, bars, C, Clip, Magpie, O, P, S, star } from '../kit';
import { Tag } from '../letters';
import { BarnabeFigure, GUEST_HEADS, GuestFigure, OliveFigure } from '../people';
import { Clock } from '../rooms/temps';
import { frame, type Layer } from '../stage';

const Gear = ({ x, y, r, n = 14, f, g, hole = 0.34, turn = 0 }: { x: number; y: number; r: number; n?: number; f: string; g?: string; hole?: number; turn?: number }) => <g transform={`translate(${x} ${y}) rotate(${turn})`}>{Array.from({ length: n }, (_, i) => <path key={i} transform={`rotate(${(i / n) * 360})`} d={`M${-r * 0.13} ${-r * 0.8}L${-r * 0.09} ${-r}H${r * 0.09}L${r * 0.13} ${-r * 0.8}Z`} fill={f in C ? C[f as 'x'] : f} />)}<path d={`M0 ${-r * 0.86}A${r * 0.86} ${r * 0.86} 0 1 1 -.1 ${-r * 0.86}ZM0 ${-r * hole}A${r * hole} ${r * hole} 0 1 0 .1 ${-r * hole}Z`} fill={f in C ? C[f as 'x'] : f} fillRule="evenodd" />{g && <circle r={r * 0.6} fill="none" stroke={C[g as 'x'] ?? g} strokeWidth={r * 0.05} />}</g>;
const HOURS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
const RIM = 'M300 82A122 122 0 1 1 299.900 82Z';
const Hands = ({ c = C.n }: { c?: string }) => <><g transform="rotate(-30 300 204)"><path d="M296 212L293 160L300 128L307 160L304 212Z" fill={c} /></g><path d="M297 214L296 140L300 98L304 140L303 214Z" fill={c} /><O x={300} y={204} r={9} f="x" sh={1.500} /><O x={300} y={204} r={3.500} f="n" /></>;
const Brass = ({ x, y, k, s = 0.6 }: { x: number; y: number; k: number; s?: number }) => <At x={x} y={y} s={s}><g transform="translate(-50 -56)"><Clock k={k}><O x={50} y={56} r={25} f="x" /><O x={50} y={56} r={22} f="i" />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30} 50 56)`} d="M50 35V40" stroke={C.d} strokeWidth={i % 3 ? 1 : 2.4} />)}<path d="M50 56L42.500 43M50 56V38" stroke={C.n} strokeWidth="2.800" strokeLinecap="round" /></Clock></g></At>;
export const S07: Layer[] = [
  { far: 0, draw: () => (
    <>
      <P d="M-20 -60H620V440H-20Z" f="#4c50a0" /><P d={bars(-20, -60, 640, 420, 44, 22)} f="#454998" />
      <Gear x={92} y={150} r={74} n={16} f="#3b3f8d" /><Gear x={508} y={286} r={84} n={18} f="#3b3f8d" /><Gear x={186} y={96} r={46} n={12} f="#3f4392" /><Gear x={438} y={104} r={40} n={11} f="#3f4392" turn={10} />
      <circle cx="300" cy="212" r="132" fill="#1f2257" opacity=".5" /><O x={300} y={204} r={132} f="x" /><O x={300} y={204} r={127} f="d" />
      <Clip d={RIM}><P d="M170 70H430V340H170Z" f="#cfd6ff" /><P d="M170 70H430V190H170Z" f="#dfe4ff" /><O x={362} y={150} r={30} f="#fffaf0" /><P d="M170 262L192 246L214 258V240H226V256L250 238L272 254H286V222L292 206L298 222V254L330 236L352 250V234H364V250L392 240L430 262V340H170Z" f="#9aa3e6" /><P d="M170 288L200 270L224 284V268H238V282L262 268L284 284H314L338 268L356 280H380L402 268L430 284V340H170Z" f="#6f77cb" /><P d="M206 292h6v8h-6ZM268 290h6v8h-6ZM330 288h6v8h-6ZM372 292h6v8h-6Z" f="l" /></Clip>
      <circle cx="300" cy="204" r="122" fill="none" stroke={C.l} strokeWidth="3" /><circle cx="300" cy="204" r="78" fill="none" stroke={C.d} strokeWidth="2" opacity=".6" />
      {HOURS.map((t, i) => { const a = (i / 12) * 6.2832 - 1.5708; return <Tag key={t} t={t} x={300 + 101 * Math.cos(a)} y={204 + 101 * Math.sin(a) - 9} h={18} f={C.p} />; })}
      <Hands /><P d="M-20 336H620V440H-20Z" f="#272a63" /><P d="M-20 336H620V340H-20Z" f="x" /><P d={Array.from({ length: 14 }, (_, i) => `M${i * 48 - 30} 340h22l-16 100h-34Z`).join('')} f="#1f2257" />
    </>
  ) },
  { far: 0.22, draw: side => (side ? (
    <>
      <Brass x={404} y={108} k={2} s={0.5} /><Brass x={572} y={330} k={4} s={0.78} />
      {/* The great cuckoo clock, and what comes out of it at eleven */}
      <S d="M452 156H568V292H452Z" f="#8a5a14" sh={4} /><P d="M510 156H568V292H510Z" f="n" o={0.16} /><S d="M428 168L510 98L592 168L584 180L510 118L436 180Z" f="r" sh={3} /><P d={star(510, 128, 8, 5)} f="l" /><S d="M446 292H574V302H446Z" f="x" />
      <P d="M462 212H474V284H462ZM546 212H558V284H546Z" f="x" /><O x={510} y={254} r={30} f="x" sh={2} /><O x={510} y={254} r={26} f="i" />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30} 510 254)`} d="M510 230V235" stroke={C.d} strokeWidth={i % 3 ? 1.200 : 2.600} />)}<path d="M510 254L501 238M510 254V233" stroke={C.n} strokeWidth="3" strokeLinecap="round" />
      <P d="M480 302L483 340H488L486 302ZM534 302L532 330H537L540 302Z" f="k" /><S d="M479 340H492L488 366H483Z" f="md" /><S d="M528 330H541L537 356H532Z" f="md" />
    </>
  ) : (
    <>
      <Brass x={196} y={112} k={1} s={0.46} />
      <S d="M34 128Q34 92 78 92Q122 92 122 128V372H34Z" f="w" sh={4} /><P d="M78 92Q122 92 122 128V372H78Z" f="n" o={0.18} /><P d="M26 366H130V384H26Z" f="#5e0f38" /><S d="M26 128Q26 80 78 78Q130 80 130 128H118Q116 96 78 94Q40 96 38 128Z" f="x" /><O x={78} y={134} r={33} f="x" sh={2} /><O x={78} y={134} r={29} f="i" />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30} 78 134)`} d="M78 108V113" stroke={C.d} strokeWidth={i % 3 ? 1.200 : 2.800} />)}<path d="M78 134L69 118M78 134V112" stroke={C.n} strokeWidth="3" strokeLinecap="round" />
      <P d="M52 186H104V352H52Z" f="#3a0a24" /><path d="M78 186L90 300" stroke={C.l} strokeWidth="3.500" /><O x={91} y={306} r={16} f="x" sh={2} /><O x={91} y={306} r={10} f="l" /><path d="M52 186H104V352H52Z" fill="none" stroke={C.x} strokeWidth="3" />
    </>
  )) },
  { far: 0.45, draw: side => { const Carpe = GUEST_HEADS.carpe; return side ? (
    <>
      <S d="M478 162H542V218H478Z" f="n" sh={0} /><S d="M478 162L460 170V226L478 218Z" f="x" /><S d="M542 162L560 170V226L542 218Z" f="d" />
      <path d="M512 206L494 188L482 208L468 190L458 206" fill="none" stroke={C.k} strokeWidth="5" strokeLinejoin="round" /><At x={438} y={190} s={0.74} r={-6}><Carpe /></At>
    </>
  ) : <Magpie x={264} y={146} s={0.42} holds={<P d="M-12 -4L2 -7L5 9L-9 12Z" f="i" />} />; } },
  { far: 0.72, draw: side => (side ? (
    <At x={372} y={412} s={0.68}><OliveFigure mood="oh" l={[[-50, -196], [-34, -164]]} r={[[54, -222], [66, -266]]} rh="point" /></At>
  ) : (
    <>
      <At x={170} y={412} s={0.66}><BarnabeFigure mood="smile" l={[[-54, -204], [-86, -218]]} lh="hold" r={[[52, -192], [38, -154]]}><g transform="translate(-92 -218)"><P d="M-34 -3H2V3H-34Z" f="l" /><P d="M-34 3H-28V14H-34ZM-24 3H-19V11H-24Z" f="l" /><path d="M10 -14a14 14 0 1 0 .1 0M10 -7a7 7 0 1 1 -.1 0" fill={C.l} fillRule="evenodd" /></g></BarnabeFigure></At>
      <At x={256} y={408} s={0.62}><GuestFigure who="lune" /></At>
    </>
  )) },
  { far: 0.92, draw: side => (side ? <><Gear x={596} y={392} r={70} n={14} f="#14163f" g="#2b2f70" /><Gear x={510} y={420} r={46} n={12} f="#14163f" turn={8} /></> : <><Gear x={6} y={398} r={62} n={14} f="#14163f" g="#2b2f70" /><Gear x={84} y={424} r={42} n={11} f="#14163f" turn={12} /></>) },
  frame({ drape: null, cloth: '#1f2257', hem: '#f6c964', bulb: '#d99a2b', shell: ['#f6c964', '#3b3f8d'], cut: 'zig' }),
];
