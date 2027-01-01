// 8. La galerie des demi-masques, à 23 h 15: moonlight on the masterpieces, and one of them is breathing.
import type { ReactNode } from 'react';
import { At, C, Clip, dots, Magpie, O, P, S, SKIN, star } from '../kit';
import { Tag } from '../letters';
import { FatouFigure, GUEST_HEADS, GuestFigure, OliveFigure } from '../people';
import { frame, type Layer } from '../stage';

/** A frame, `w` by `h`, its picture inside. */
const Frame = ({ x, y, w, h, f = 'x', g = 'd', bg = 'q', children }: { x: number; y: number; w: number; h: number; f?: string; g?: string; bg?: string; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <S d={`M-12 -12H${w + 12}V${h + 12}H-12Z`} f={f} sh={5} /><P d={`M${w + 12} -12V${h + 12}H-12L0 ${h}H${w}V0Z`} f={g} o={0.55} /><P d={dots(-8, -7, w + 12, 1, 10, 1.6) + dots(-8, h + 6, w + 12, 1, 10, 1.6)} f="l" /><P d={`M-3 -3H${w + 3}V${h + 3}H-3Z`} f={g} /><P d={`M0 0H${w}V${h}H0Z`} f={bg} />
    <Clip d={`M0 0H${w}V${h}H0Z`}>{children}<P d={`M0 0H${w}V5H0Z`} f="n" o={0.3} /></Clip>
  </g>
);
const HALF = 'M0 -8Q12 -19 28 -15Q42 -11 36 4Q30 16 14 12Q4 10 0 5Z';
/** Everybody knows this smile; nobody had seen the mask. */
const Joconde = () => (
  <>
    <P d="M0 0H104V136H0Z" f="#8fa88a" /><P d="M0 0H104V44H0Z" f="#c8d2a8" /><P d="M0 52L16 34L28 46L40 30L52 48V74H0ZM104 50L88 30L76 44L64 34L52 48V74H104Z" f="#5f8579" /><path d="M10 78Q28 70 18 60Q12 52 24 48M96 82Q80 74 90 64" fill="none" stroke="#dfe3b8" strokeWidth="4" /><P d="M0 78H104V136H0Z" f="#5d4a2c" />
    <g transform="translate(52 56)"><P d="M-25 -8Q-26 -40 0 -40Q26 -40 25 -8Q26 20 34 32H-34Q-26 20 -25 -8Z" f="#2f1a0d" /><P d="M-46 82Q-46 34 -16 28H16Q46 34 46 82Z" f="#3f3a1f" /><P d="M0 28H16Q46 34 46 82H0Z" f="n" o={0.25} /><P d="M-16 28Q0 50 16 28L12 16H-12Z" f={SKIN.a[1]} /><P d="M-17 -10Q-17 -32 0 -32Q17 -32 17 -10Q17 12 0 22Q-17 12 -17 -10Z" f={SKIN.a[0]} /><P d="M2 -32Q17 -31 17 -10Q17 12 0 22L4 6L1 -4Z" f={SKIN.a[1]} /><path d="M-6 9Q1 13 8 7" fill="none" stroke={C.w} strokeWidth="2" strokeLinecap="round" /><O x={-7} y={-8} r={2} f="n" /><path d="M-24 -6Q-26 -38 0 -38Q26 -38 24 -6Q18 -30 0 -31Q-18 -30 -24 -6Z" fill="#2f1a0d" /><g transform="translate(0 -7) scale(.56)"><path d={HALF} fill={C.h} /><P d="M8 -4Q16 -11 26 -4Q18 5 8 -4Z" f="n" /></g><P d="M-30 66Q-12 52 6 58Q22 52 32 64Q20 74 0 68Q-18 76 -30 66Z" f={SKIN.a[0]} /><path d="M-4 60L-16 67M2 61L-8 68" stroke={SKIN.a[2]} strokeWidth="1.200" /></g>
  </>
);
const Statue = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <S d="M-34 0H34V-10H-34ZM-28 -10H28V-66H-28ZM-32 -66H32V-74H-32Z" f="#aebccf" sh={0} /><P d="M0 -10H28V-66H0ZM0 0H34V-10H0ZM0 -66H32V-74H0Z" f="#7e8ea8" /><P d="M-16 -46H16V-32H-16Z" f="x" /><Tag t="VÉNUS" x={0} y={-43} h={8} f={C.p} />
    <g transform="translate(0 -74)"><S d="M-20 0L-17 -44Q-22 -60 -12 -74L-20 -96Q-22 -110 -8 -112H8Q22 -110 20 -96L12 -74Q22 -60 17 -44L20 0Z" f="#f2f7fb" sh={0} /><P d="M2 -112H8Q22 -110 20 -96L12 -74Q22 -60 17 -44L20 0H4L0 -50Z" f="#b9c7da" /><path d="M-18 -44Q0 -30 18 -46M-16 -34Q4 -18 18 -34M-14 0L-6 -34M8 0L6 -28" fill="none" stroke="#8c9cb6" strokeWidth="2" /><S d="M-20 -96L-29 -84L-22 -78L-14 -86Z" f="#dfe8f2" sh={0} /><S d="M20 -96L27 -90L22 -82L15 -88Z" f="#b9c7da" sh={0} /><g transform="translate(0 -132)"><P d="M-5 8H5V24H-5Z" f="#b9c7da" /><O x={0} y={-6} r={16} f="#dfe8f2" /><P d="M-13 -4Q-13 -20 0 -20Q13 -20 13 -4Q13 10 0 16Q-13 10 -13 -4Z" f="#f2f7fb" /><P d="M1 -20Q13 -19 13 -4Q13 10 0 16Z" f="#b9c7da" /><O x={9} y={-20} r={7} f="#b9c7da" /><g transform="translate(0 -4) scale(.44)"><path d={HALF} fill={C.h} /><P d="M8 -4Q16 -11 26 -4Q18 5 8 -4Z" f="n" /></g></g></g>
  </g>
);
const Post = ({ x }: { x: number }) => <><S d={`M${x - 2.5} 352h5v52h-5Z`} f="x" sh={0} /><O x={x} y={350} r={5.500} f="l" /><S d={`M${x - 13} 404h26v5h-26Z`} f="d" sh={1} /></>;
const Carpe = GUEST_HEADS.carpe;
export const S08: Layer[] = [
  { far: 0, draw: () => (
    <>
      <P d="M-20 -60H620V440H-20Z" f="#4a5b78" /><P d={dots(-10, 60, 640, 250, 30, 2)} f="#56698a" />
      {/* The suite of rooms, and the night at the end */}
      <P d="M214 336V132Q214 74 300 74Q386 74 386 132V336Z" f="#c9d6e4" /><P d="M222 336V134Q222 82 300 82Q378 82 378 134V336Z" f="#35435d" /><P d="M222 336L252 306H348L378 336Z" f="#6f82a3" />
      <P d="M244 310V150Q244 108 300 108Q356 108 356 150V310Z" f="#9fb1c9" /><P d="M250 310V152Q250 114 300 114Q350 114 350 152V310Z" f="#293650" /><P d="M250 310L270 292H330L350 310Z" f="#5b6e8f" />
      <P d="M264 294V166Q264 136 300 136Q336 136 336 166V294Z" f="#dfe8f2" /><Clip d="M269 294V168Q269 141 300 141Q331 141 331 168V294Z"><P d="M260 130H340V300H260Z" f="#1c2742" /><O x={312} y={176} r={14} f="#fffaf0" /><O x={306} y={172} r={13} f="#1c2742" /><P d={star(282, 166, 3, 4) + star(292, 196, 2, 4) + star(322, 214, 2.500, 4)} f="i" /><P d="M260 262Q280 244 296 258Q318 246 340 262V300H260Z" f="#3a4d70" /></Clip>
      <P d="M228 178h12v26h-12ZM360 178h12v26h-12Z" f="x" /><P d="M230 180h8v22h-8ZM362 180h8v22h-8Z" f="r" />
      <P d="M-20 336H620V440H-20Z" f="#2a3650" />{Array.from({ length: 9 }, (_, i) => <P key={i} d={`M${300 + (i - 4.5) * 62} 336h31l${(i - 4) * 34 + 16} 104h-62Z`} f="#33415f" />)}<P d="M-20 336H620V339H-20Z" f="#c9d6e4" />
      {/* The moon comes in by the roof */}
      <P d="M20 -60H150L260 440H60Z" f="#dbe8ff" o={0.16} /><P d="M580 -60H470L350 440H520Z" f="#dbe8ff" o={0.12} />
    </>
  ) },
  { far: 0.2, draw: side => (side ? (
    <>
      {/* The hero of the family, in his great frame */}
      <Frame x={432} y={98} w={124} h={186} f="x" bg="#2f6f7f">
        <P d="M0 0H124V90H0Z" f="#e59a5a" /><P d="M0 92Q30 66 62 84Q92 62 124 84V186H0Z" f="#5b7a55" /><P d="M0 116Q40 98 124 112V186H0Z" f="#3f5c42" /><P d="M0 34Q20 24 34 34T70 32T124 36V46Q90 40 60 46T0 46Z" f="#f3bd84" />
      </Frame>
      <S d="M466 321H522V335H466Z" f="x" sh={2} /><Tag t="ANONYME" x={494} y={324.500} h={7} f={C.p} />
      <Frame x={576} y={150} w={60} h={80} f="#c9d6e4" g="#7e93ab" bg="#8a1650"><O x={30} y={42} r={20} f="l" /></Frame>
    </>
  ) : (
    <>
      <Frame x={98} y={108} w={104} h={136}><Joconde /></Frame>
      <Frame x={8} y={122} w={52} h={66} f="#c9d6e4" g="#7e93ab" bg="#ffc9cf"><P d="M0 40Q26 24 52 40V66H0Z" f="#5a4fa8" /><O x={38} y={16} r={7} f="h" /></Frame><Frame x={14} y={222} w={40} h={40} f="x" bg="#35435d"><P d={star(20, 20, 14, 8, 0.5)} f="l" /></Frame>
    </>
  )) },
  { far: 0.42, draw: side => (side ? (
    <>
      {/* He thinks that nobody can tell the difference */}
      <g transform="translate(494 296)"><P d="M-20 -40H-4V8H-20ZM4 -40H20V0H4Z" f="i" /><S d="M-24 -2H-3V16H-30Q-32 8 -24 6Z" f="n" /><S d="M3 -4H22V6Q34 8 32 16H3Z" f="n" t="translate(4 -6)" /><P d="M-24 -4H-3V2H-24ZM6 -12H26V-6H6Z" f="x" /><S d="M-34 -128Q-40 -80 -32 -30H-16L-10 -100H10L16 -30H32Q40 -80 34 -128L14 -138H-14Z" f="y" sh={3} /><P d="M-14 -136H14L18 -36H-18Z" f="i" /><P d="M0 -136H14L18 -36H0Z" f="k" /><P d="M14 -138L34 -128Q40 -80 32 -30H16Z" f="n" o={0.22} /><P d="M-14 -136L-6 -100L-16 -92L-24 -132ZM14 -136L6 -100L16 -92L24 -132Z" f="r" /><path d="M34 -122Q50 -96 34 -82L6 -84" fill="none" stroke={C.y} strokeWidth="15" strokeLinejoin="round" /><P d="M8 -92H16V-76H8Z" f="r" /><path d="M-34 -122Q-52 -92 -40 -64" fill="none" stroke={C.y} strokeWidth="15" strokeLinecap="round" /><O x={-40} y={-56} r={7.500} f="b" /><P d="M-38 -130H-20V-124H-38ZM20 -130H38V-124H20Z" f="l" />{[-88, -72, -56].map(y => <O key={y} x={-6} y={y} r={2} f="x" />)}<O x={-24} y={-104} r={6} f="l" /><P d={star(-24, -104, 5, 5)} f="r" /></g>
      <At x={490} y={150} s={0.74}><Carpe /></At><g transform="translate(496 116) rotate(5)"><S d="M-52 6Q-34 -34 0 -34Q34 -34 52 6Q24 -4 0 -4Q-24 -4 -52 6Z" f="n" sh={3} /><P d="M-52 6Q-34 -34 0 -34Q34 -34 52 6L46 5Q30 -26 0 -27Q-30 -26 -46 5Z" f="x" /><O x={10} y={-16} r={6} f="i" /><O x={10} y={-16} r={3.500} f="h" /></g>
    </>
  ) : <><Statue x={42} y={372} /><Magpie x={222} y={112} s={0.42} holds={<P d="M-12 -4L2 -7L5 9L-9 12Z" f="i" />} /></>) },
  { far: 0.7, draw: side => (side ? (
    <>
      {/* The torch of Fatou */}
      <P d="M414 262L452 90H560V300H470Z" f="#fff3c4" o={0.24} />
      <Post x={452} /><Post x={572} /><path d="M452 354Q512 396 572 354" fill="none" stroke={C.r} strokeWidth="6" />
      <At x={366} y={412} s={0.67}><FatouFigure mood="doubt" l={[[-44, -190], [-30, -152]]} r={[[50, -210], [62, -222]]} rh="hold"><g transform="translate(66 -224) rotate(-16)"><S d="M-16 -5H10V5H-16Z" f="z" /><S d="M10 -9H22V9H10Z" f="y" sh={1} /><P d="M22 -9H26V9H22Z" f="l" /></g></FatouFigure></At>
    </>
  ) : (
    <>
      <Post x={104} /><Post x={196} /><path d="M104 354Q150 392 196 354" fill="none" stroke={C.r} strokeWidth="6" />
      <At x={166} y={414} s={0.67}><OliveFigure mood="doubt" l={[[-56, -216], [-44, -262]]} lh="hold" r={[[52, -194], [38, -158]]} rh="flat"><path d="M-46 -290a17 17 0 1 0 .1 0" fill="#dbe8ff" fillOpacity=".55" stroke={C.x} strokeWidth="5" /><P d="M-48 -258L-42 -258L-40 -238L-46 -238Z" f="d" /></OliveFigure></At>
      <At x={262} y={410} s={0.62}><GuestFigure who="hibou" /></At>
    </>
  )) },
  { far: 0.92, draw: side => (side ? <><P d="M470 440V404H616V440Z" f="#131b2c" /><P d="M462 392H620V406H462Z" f="#1b2539" /><P d={`M462 392H620V395H462Z`} f="#c9d6e4" /></> : null) },
  frame({ drape: null, cloth: '#1f2a40', hem: '#c9d6e4', bulb: '#7e93ab', shell: ['#c9d6e4', '#4a5b78'], cut: 'flat' }),
];
