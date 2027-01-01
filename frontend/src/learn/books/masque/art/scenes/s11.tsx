// 11. Minuit, bas les masques: on the roof, under a moon that is also a clock. Two hundred masks fall on the town.
import type { ReactNode } from 'react';
import { At, bars, C, Clip, dots, Magpie, O, P, rows, S, star } from '../kit';
import { BarnabeFigure, FatouFigure, GUEST_HEADS, GuestFigure, OliveFigure } from '../people';
import { frame, type Layer } from '../stage';

const HALF = 'M-24 -4Q-24 -16 -10 -13Q0 -8 10 -13Q24 -16 24 -4Q22 11 9 9Q2 7 0 3Q-2 7 -9 9Q-22 11 -24 -4Z';
const Fall = ({ x, y, r = 0, s = 1, f = 'h', g = 'l', k = 0 }: { x: number; y: number; r?: number; s?: number; f?: string; g?: string; k?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {k === 1 && <P d="M-18 -12Q-26 -30 -14 -36Q-10 -26 -10 -13ZM18 -12Q26 -30 14 -36Q10 -26 10 -13Z" f={g} />}{k === 2 && <P d="M-4 -10Q-12 -34 0 -46Q12 -34 4 -10Z" f={g} />}
    <S d={HALF} f={f} sh={3} e={0.35} /><Clip d={HALF}>{k === 0 && <P d={dots(-26, -18, 52, 30, 9, 1.700)} f={g} />}{k === 3 && <P d={bars(-26, -18, 52, 30, 9, 4)} f={g} />}{k === 2 && <P d={star(0, -8, 6, 5)} f={g} />}</Clip><P d="M-17 -3Q-12 -9 -5 -3Q-11 3 -17 -3ZM17 -3Q12 -9 5 -3Q11 3 17 -3Z" f="#150f3f" /><path d="M-24 -4Q-34 2 -36 14M24 -4Q34 -2 38 8" stroke={C.i} strokeWidth="1.500" fill="none" opacity=".7" />
  </g>
);
const MOON: ReactNode = (
  <>
    <O x={430} y={206} r={152} f="#ffe27a" o={0.1} /><O x={430} y={206} r={132} f="#ffe27a" o={0.14} /><O x={430} y={206} r={112} f="#ffe27a" /><P d="M430 94A112 112 0 0 1 430 318A132 132 0 0 0 430 94Z" f="#f5c94f" />
    <O x={376} y={170} r={14} f="#f5c94f" /><O x={394} y={258} r={20} f="#f5c94f" /><O x={352} y={222} r={8} f="#f5c94f" /><O x={478} y={262} r={10} f="#e9b63a" />
    {Array.from({ length: 12 }, (_, i) => <P key={i} t={`rotate(${i * 30} 430 206)`} d={i % 3 ? 'M428 102h4v10h-4Z' : 'M426 100h8v18h-8Z'} f="#31218a" />)}
    <P d="M426 206L427.500 122L430 114L432.500 122L434 206Z" f="#31218a" /><P d="M424 206L426 150L430 140L434 150L436 206Z" f="#150f3f" /><O x={430} y={206} r={8} f="#150f3f" /><O x={430} y={206} r={3} f="#ffe27a" />
  </>
);
const Carpe = GUEST_HEADS.carpe;
const Pot = ({ x, y, f = '#c0573a' }: { x: number; y: number; f?: string }) => <><S d={`M${x} ${y}L${x + 2} ${y - 20}H${x + 14}L${x + 16} ${y}Z`} f={f} sh={0} /><P d={`M${x} ${y - 23}H${x + 16}V${y - 18}H${x}Z`} f="#8a3a28" /></>;
const Cat = ({ x, y, flip }: { x: number; y: number; flip?: boolean }) => <g transform={`translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}`}><path d="M10 -4Q26 -2 24 -20Q23 -28 29 -30" fill="none" stroke="#0d0a2c" strokeWidth="5" strokeLinecap="round" /><P d="M-12 0Q-16 -24 -4 -30L-8 -44L0 -38Q5 -40 10 -38L16 -45L15 -30Q18 -20 14 0Z" f="#0d0a2c" /><O x={0} y={-32} r={2} f="#ffe27a" /><O x={9} y={-32} r={2} f="#ffe27a" /></g>;
export const S11: Layer[] = [
  { far: 0, draw: side => (
    <>
      <P d="M-20 -60H620V440H-20Z" f="#241769" /><P d="M-20 -60H620V150H-20Z" f="#1c1158" /><P d={dots(0, 70, 610, 180, 44, 1.400)} f="#c9bff5" /><P d={star(40, 104, 7, 4, 0.28) + star(150, 90, 5, 4, 0.28) + star(248, 132, 7, 4, 0.28) + star(80, 196, 5, 4, 0.28) + star(566, 102, 6, 4, 0.28) + star(584, 214, 5, 4, 0.28)} f="#fff" />{side === 1 && MOON}
    </>
  ) },
  { far: 0.14, draw: side => (side ? (
    <><P d="M290 440V300H336V282H372V306H420V322H470V296H516V312H560V286H620V440Z" f="#32229a" /><P d={rows(300, 318, 14, 60, 18, 7) + rows(346, 298, 14, 70, 18, 7) + rows(530, 330, 14, 50, 18, 7) + rows(574, 304, 14, 60, 18, 7)} f="#ffe27a" o={0.8} /></>
  ) : (
    <><P d="M-20 440V292H34V270H76V300H120V280L150 258L180 280V304H232V286H274V300H310V440Z" f="#32229a" /><P d="M146 230H154V262H146Z" f="#32229a" /><P d={rows(46, 288, 14, 70, 18, 7) + rows(4, 310, 14, 60, 18, 7) + rows(246, 304, 14, 60, 18, 7) + rows(144, 292, 12, 50, 18, 7)} f="#ffe27a" o={0.8} /></>
  )) },
  { far: 0.3, draw: side => (side ? (
    <>
      {/* The others, on the roof opposite */}
      <At x={338} y={356} s={0.27}><GuestFigure who="zebre" /></At><At x={374} y={356} s={0.27}><GuestFigure who="citron" /></At><At x={494} y={352} s={0.27}><GuestFigure who="coq" /></At>
      <P d="M300 440V352H600V440Z" f="#5a45b8" /><P d="M290 346H620V356H290Z" f="#8471dc" /><P d={bars(300, 356, 310, 90, 26, 2)} f="#3a2a86" />
    </>
  ) : (
    <>
      <At x={240} y={350} s={0.25}><GuestFigure who="theiere" /></At><At x={266} y={350} s={0.25}><GuestFigure who="renard" /></At><At x={288} y={350} s={0.25}><GuestFigure who="lune" /></At><P d="M160 440V346H310V440Z" f="#5a45b8" /><P d="M150 340H310V350H150Z" f="#8471dc" /><P d={bars(164, 350, 146, 90, 26, 2)} f="#3a2a86" />
    </>
  )) },
  { far: 0.5, draw: side => (side ? <><Fall x={326} y={124} r={-24} f="h" g="i" /><Fall x={300 + 236} y={150} r={20} f="m" g="i" k={3} s={0.9} /><Fall x={344} y={222} r={16} f="i" g="h" k={2} s={0.7} /><Fall x={474} y={126} r={-16} f="r" g="l" k={1} s={0.7} /></> : <><Fall x={92} y={134} r={18} f="ml" g="md" /><Fall x={196} y={116} r={-20} f="b" g="r" k={1} s={0.9} /><Fall x={266} y={182} r={30} f="l" g="r" k={3} s={0.85} /><Fall x={28} y={222} r={-14} f="h" g="i" k={2} s={0.75} /></>) },
  { far: 0.74, draw: side => (side ? (
    <>
      <P d="M290 440L330 386H620V440Z" f="#5d6b8c" /><P d="M290 440L330 386H620V392H334L300 440Z" f="#8d9bbd" /><P d={[364, 404, 444, 484, 524, 564, 604].map(x => `M${x} 392h3l-10 48h-3Z`).join('')} f="#3f4a68" />
      <At x={384} y={402} s={0.62}><OliveFigure mood="oh" l={[[-46, -196], [-22, -222]]} r={[[54, -226], [68, -276]]} lh="open" rh="open" /></At>
      {/* The weathervane has been turning round since eight o'clock */}
      <P d="M520 260H524V392H520Z" f="#0d0a2c" /><path d="M498 300H546M522 288V312" stroke="#0d0a2c" strokeWidth="4" /><P d="M490 295L498 300L490 305ZM554 295L546 300L554 305Z" f="#0d0a2c" /><O x={522} y={262} r={5} f="x" /><g transform="translate(524 232) scale(.6)"><Carpe /></g>
      <P d="M566 392V318H604V392Z" f="#a34a33" /><P d="M585 318H604V392H585Z" f="n" o={0.2} /><P d="M560 312H610V320H560Z" f="#e08a5f" /><Pot x={568} y={312} /><Pot x={587} y={312} /><Cat x={456} y={348} />
    </>
  ) : (
    <>
      <P d="M-20 386H272L310 440H-20Z" f="#5d6b8c" /><P d="M-20 386H272L276 392H-20Z" f="#8d9bbd" /><P d={[10, 50, 90, 130, 170, 210, 250].map(x => `M${x} 392h3l8 48h-3Z`).join('')} f="#3f4a68" />
      <P d="M14 392V286H72V392Z" f="#a34a33" /><P d="M43 286H72V392H43Z" f="n" o={0.2} /><P d="M8 280H78V289H8Z" f="#e08a5f" /><Pot x={16} y={280} /><Pot x={36} y={280} /><Pot x={56} y={280} /><Magpie x={34} y={248} s={0.42} holds={<P d="M-12 -4L2 -7L5 9L-9 12Z" f="i" />} />
      <At x={122} y={402} s={0.62}><BarnabeFigure mood="laugh" l={[[-52, -222], [-62, -274]]} r={[[50, -196], [30, -164]]} lh="open" rh="open" /></At>
      {/* Fatou has come up through the skylight */}
      <At x={190} y={436} s={0.58}><FatouFigure mood="smile" l={[[-46, -192], [-36, -154]]} r={[[50, -222], [58, -274]]} rh="hold"><g transform="translate(66 -292) rotate(18)"><S d={HALF} f="l" sh={3} /><P d="M-17 -3Q-12 -9 -5 -3Q-11 3 -17 -3ZM17 -3Q12 -9 5 -3Q11 3 17 -3Z" f="#150f3f" /></g></FatouFigure></At><P d="M162 352H220L228 440H154Z" f="#ffe27a" /><P d="M166 372H217L219 392H164Z" f="#fff1b8" /><P d="M156 346H226V356H156Z" f="#c9d2e6" />
    </>
  )) },
  frame({ drape: null, cloth: '#150f3f', hem: '#ffe27a', bulb: '#ffe27a', shell: ['#ffe27a', '#31218a'], cut: 'flat' }),
];
export { Fall };
