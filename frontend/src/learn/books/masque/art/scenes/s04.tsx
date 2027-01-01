// 4. Le grand salon, à 21 h 30. The room is full of people, and one of the lamps is not a lamp.
import { At, bars, C, Clip, L, Magpie, O, P, S, scallop, star } from '../kit';
import { BarnabeFigure, GuestFigure, OliveFigure } from '../people';
import { Portrait, Velvet } from '../rooms/salon';
import { Chandelier, frame, type Layer, Waltz } from '../stage';

/** The hall behind: two tall doors open on the light. */
const Doors = () => (
  <>
    <P d="M196 336V118Q196 66 300 58Q404 66 404 118V336Z" f="l" /><P d="M206 336V122Q206 76 300 68Q394 76 394 122V336Z" f="#ffe9c0" /><P d="M300 68Q394 76 394 122V336H300Z" f="#ffd890" /><P d="M206 336L300 120L394 336Z" f="#fff6dc" />
    <Waltz x={262} y={334} s={1.3} f="#d889b8" /><Waltz x={344} y={334} s={1.2} f="#c96aa6" flip /><Waltz x={306} y={326} s={0.8} f="#e9b1ce" />
    <S d="M196 336V118Q200 100 214 92V336Z" f="#5c1250" /><S d="M404 336V118Q400 100 386 92V336Z" f="#46093c" />
  </>
);
const Shade = 'M-50 0L-30 -58H30L50 0Z';
export const S04: Layer[] = [
  { far: 0, draw: () => (
    <>
      <Velvet y0={-60} y1={300} /><Doors />
      <P d="M-20 300H196V340H-20ZM404 300H620V340H404Z" f="#5c1250" /><P d="M-20 300H196V303H-20ZM404 300H620V303H404Z" f="l" />
      <P d="M-20 334H620V430H-20Z" f="#46093c" /><P d={Array.from({ length: 16 }, (_, i) => `M${300 + (i - 8) * 44} 334H${300 + (i - 8) * 44 + 22}L${300 + (i - 8) * 90 + 45} 430H${300 + (i - 8) * 90}Z`).join('')} f="#5c1250" /><P d="M206 334H394L470 430H130Z" f="l" o={0.32} />
    </>
  ) },
  { far: 0.25, draw: side => (
    <>
      {side ? <><At x={424} y={112} s={0.62}><Portrait of="mondain.b" k={1} /></At><At x={504} y={96} s={0.86}><Portrait of="formidable.a" /></At></> : <><At x={18} y={100} s={0.82}><Portrait of="celibataire.b" /></At><At x={116} y={120} s={0.62}><Portrait of="gentil.b" k={1} /></At></>}
      <Chandelier x={300} y={150} s={0.86} f="l" g="x" halo={0.3} />
    </>
  ) },
  { far: 0.5, draw: side => (side ? (
    <>
      {/* The piano, and somebody who has dressed to match it */}
      <S d="M440 236L590 150Q640 130 660 150V250H440Z" f="p" /><P d="M452 236L592 158Q632 140 650 156V244H452Z" f="q" /><L d="M600 250L618 160" s="x" w={3} />
      <P d="M470 300H480V384H470ZM620 300H630V384H620Z" f="n" /><At x={414} y={394} s={0.6}><GuestFigure who="zebre" /></At>
      <S d="M430 246H660V296Q560 310 452 300H430Z" f="n" sh={3} /><P d="M430 246H660V251H430Z" f="q" /><S d="M428 262H470V280H428Z" f="i" sh={1} /><P d="M434 262h2v11h-2ZM440 262h2v11h-2ZM449 262h2v11h-2ZM455 262h2v11h-2ZM461 262h2v11h-2Z" f="n" />
      <P d="M500 246V216L520 212V246ZM524 246V212L544 208V246Z" f="i" /><P d="M503 222L517 219V221L503 224ZM503 229L517 226V228L503 231ZM527 218L541 215V217L527 220ZM527 225L541 222V224L527 227Z" f="n" />
      <Magpie x={600} y={247} s={0.7} holds={<path d="M-3 -8V8a4 3.500 0 1 1 -3 -3" fill="none" stroke={C.n} strokeWidth="2.500" />} />
    </>
  ) : (
    <>
      {/* The sofa */}
      <S d="M10 340V262Q10 244 34 244H150Q174 244 174 262V340Z" f="h" sh={3} /><P d="M92 244H150Q174 244 174 262V340H92Z" f="n" o={0.13} />{[42, 72, 112, 142].map((x, i) => <O key={x} x={x} y={i % 3 ? 270 : 262} r={2.600} f="w" />)}
      <At x={92} y={416} s={0.6}><GuestFigure who="theiere" /></At>
      <S d="M-6 366V288Q-6 276 8 276Q22 276 22 288V366ZM162 366V288Q162 276 176 276Q190 276 190 288V366Z" f="r" /><P d="M4 366H12V376H4ZM172 366H180V376H172Z" f="l" />
      {/* A standing lamp. Its fringe has whiskers */}
      <At x={238} y={404} s={0.66}><GuestFigure who="carpe" /><circle cy="-262" r="92" fill="#ffe9a8" opacity=".3" /><At y={-262} s={1.18}><S d={Shade} f="l" sh={3} /><Clip d={Shade}><P d={bars(-50, -60, 100, 64, 14, 6)} f="x" /><P d="M0 -60H60V4H0Z" f="n" o={0.1} /></Clip><S d={scallop(-51, -1, 11.300, 9, 7, -5)} f="i" sh={1.500} /><P d="M-6 -58H6V-66H-6Z" f="d" /><O y={-69} r={5} f="x" /></At></At>
    </>
  )) },
  { far: 0.8, draw: side => (side ? <At x={352} y={408} s={0.63}><OliveFigure mood="doubt" l={[[-50, -204], [-62, -178]]} lh="open" r={[[46, -188], [36, -150]]} /></At> : (
    <><At x={156} y={410} s={0.64}><BarnabeFigure mood="laugh" l={[[-60, -204], [-92, -224]]} lh="open" r={[[60, -206], [94, -224]]} rh="open" /></At>{/* What a host says of everybody */}<P d={star(124, 232, 5, 4, 0.3) + star(190, 226, 4, 4, 0.3)} f="l" /></>
  )) },
  frame({ drape: ['#8a1c73', '#2a0b27'], cloth: '#2a0b27', hem: '#ffb0da', bulb: 'l', shell: ['#ffb0da', '#8a1c73'] }),
];
