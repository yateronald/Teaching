// 10. L'autre rive, à 23 h 45: one river, two banks, the same language. Somebody is having a swim.
import { At, C, dots, Magpie, O, P, S, star } from '../kit';
import { Folk } from '../folk';
import { Tag } from '../letters';
import { BarnabeFigure, FatouFigure, GUEST_HEADS, OliveFigure } from '../people';
import { Paris, Quebec } from '../rooms/rive';
import { frame, type Layer } from '../stage';

const Lamp = ({ x, y, h = 120 }: { x: number; y: number; h?: number }) => <><O x={x} y={y - h - 12} r={26} f="#ffb454" o={0.28} /><P d={`M${x - 2.5} ${y - h}h5v${h}h-5ZM${x - 9} ${y - 6}h18v6h-18Z`} f="n" /><S d={`M${x - 9} ${y - h}L${x - 12} ${y - h - 22}H${x + 12}L${x + 9} ${y - h}Z`} f="#ffcf7d" sh={0} /><P d={`M${x - 14} ${y - h - 22}L${x} ${y - h - 33}L${x + 14} ${y - h - 22}Z`} f="n" /></>;
const Glow = ({ x, y, n = 4 }: { x: number; y: number; n?: number }) => <P d={Array.from({ length: n }, (_, i) => { const w = 44 - i * 9; return `M${x - w / 2} ${y + i * 9}h${w}v3.500h${-w}Z`; }).join('')} f="#ffb454" o={0.8} />;
const Carpe = GUEST_HEADS.carpe;
const OCTO = 'M-9 -22H9L22 -9V9L9 22H-9L-22 9V-9Z';
const Flake = ({ x, y, r = 5 }: { x: number; y: number; r?: number }) => <P d={star(x, y, r, 6, 0.3)} f="#fff" />;
/** For the cold: a tuque, a scarf, mittens. */
const Tuque = ({ f = 'h', g = 'i' }: { f?: string; g?: string }) => <g transform="translate(0 -272)"><S d="M-20 -14Q-22 -42 0 -43Q22 -42 20 -14Z" f={f} sh={1} /><P d="M-22 -20H22V-10H-22Z" f={g} /><O x={0} y={-46} r={7} f={g} sh={1} /></g>;
export const Remi = ({ up }: { up?: boolean }) => <Folk skin="a" hair="short" hc="d" top="y" coat low="n" low2="n" scarf="l" look="smile" l={[[-44, -192], [-34, -154]]} r={up ? [[52, -224], [66, -272]] : [[44, -192], [34, -154]]} rh="open"><Tuque f="r" g="l" /></Folk>;
export const Blonde = ({ up }: { up?: boolean }) => <Folk skin="c" hair="long" hc="n" top="h" coat low="p" low2="n" scarf="i" look="smile" l={up ? [[-52, -224], [-66, -272]] : [[-44, -192], [-34, -154]]} lh={up ? 'open' : 'rest'} r={[[44, -192], [34, -154]]}><Tuque f="i" g="h" /></Folk>;
export const S10: Layer[] = [
  { far: 0, draw: () => (
    <>
      <P d="M-20 -60H620V440H-20Z" f="#10336f" /><P d="M-20 -60H620V120H-20Z" f="#0c2658" /><P d={dots(0, 66, 610, 110, 52, 1.500)} f="#dbe6fa" /><P d={star(66, 92, 5, 4, 0.3) + star(262, 118, 6, 4, 0.3) + star(410, 88, 5, 4, 0.3) + star(566, 110, 6, 4, 0.3)} f="#fff" />
      {/* The northern lights, over there */}
      <P d="M340 60Q400 130 470 96T620 120V60H560Q520 78 470 62T380 40Z" f="#7a5ed0" o={0.35} /><P d="M380 60Q440 104 500 84T620 92V60Z" f="#ee3f7f" o={0.18} />
      <P d="M-20 250H620V440H-20Z" f="#184a98" />
    </>
  ) },
  { far: 0.14, draw: side => (side ? <g transform="translate(300 152) scale(.56 1)"><Quebec f="#27589f" /></g> : <g transform="translate(-10 152) scale(.56 1)"><Paris f="#27589f" /></g>) },
  { far: 0.3, draw: side => (
    <>
      <path d={[266, 290, 316, 344].map((y, j) => Array.from({ length: 6 }, (_, i) => `M${(side ? 304 : -6) + i * 56 + (j % 2) * 26} ${y}q8 -5 16 0q8 5 16 0`).join('')).join('')} fill="none" stroke="#4a7fcb" strokeWidth="2.400" strokeLinecap="round" />
      {side ? <><Glow x={420} y={262} /><Glow x={510} y={270} n={3} /><P d="M330 244Q350 226 384 236T440 238V256H330Z" f="#dbe6fa" /><P d="M340 246Q360 236 384 242T440 246V256H340Z" f="#9db8e4" /></> : <><Glow x={60} y={264} n={3} /><Glow x={190} y={260} /><P d="M-20 238H110V256H-20Z" f="#27589f" /><P d="M-14 256V246Q-4 238 6 246V256ZM30 256V246Q40 238 50 246V256ZM74 256V246Q84 238 94 246V256Z" f="#0c2658" /></>}
    </>
  ) },
  { far: 0.55, draw: side => (side ? (
    <>
      {/* His evening swim */}
      <At x={344} y={306} s={0.72} r={-8}><Carpe /></At><P d="M292 324Q318 312 344 324T396 324V360H292Z" f="#184a98" /><path d="M286 326Q316 312 344 326T402 326M300 338Q322 330 344 338T388 338" fill="none" stroke="#8fb4ea" strokeWidth="3" strokeLinecap="round" /><O x={302} y={282} r={4} f="#8fb4ea" /><O x={292} y={268} r={2.600} f="#8fb4ea" />
    </>
  ) : (
    <>
      {/* The boat: one of them rows, and the other holds the light */}
      <At x={176} y={398} s={0.6}><BarnabeFigure mood="smile" l={[[-48, -196], [-20, -170]]} r={[[50, -196], [26, -168]]} lh="hold" rh="hold"><P d="M-2 -178H4L-86 -66H-96Z" f="d" /><P d="M-96 -70L-82 -66L-104 -32L-122 -44Z" f="k" /></BarnabeFigure></At>
      <At x={246} y={396} s={0.6}><OliveFigure mood="oh" l={[[-46, -194], [-28, -162]]} r={[[56, -220], [70, -264]]} rh="hold"><O x={73} y={-250} r={36} f="#ffb454" o={0.35} /><path d="M66 -266Q74 -284 82 -266" fill="none" stroke={C.x} strokeWidth="4" /><S d="M62 -266H86L82 -230H66Z" f="#ffcf7d" sh={0} /><P d="M60 -270H88V-264H60ZM64 -232H84V-226H64Z" f="d" /></OliveFigure></At>
      <S d="M116 330Q130 338 210 338T296 324Q290 372 262 378H156Q124 372 116 330Z" f="r" sh={0} /><P d="M116 330Q130 338 210 338T296 324L294 336Q250 348 208 348T119 342Z" f="l" /><P d="M210 348Q250 348 294 336Q288 372 262 378H210Z" f="n" o={0.18} /><Tag t="ENTENTE" x={204} y={354} h={12} f={C.i} /><path d="M104 380Q130 370 156 380T208 380T260 380T310 380" fill="none" stroke="#8fb4ea" strokeWidth="3" strokeLinecap="round" />
    </>
  )) },
  { far: 0.76, draw: side => (side ? (
    <>
      <P d="M420 440Q440 382 500 374Q560 362 620 370V440Z" f="#fff" /><P d="M440 440Q470 400 530 394Q580 388 620 394V440Z" f="#c8d8f2" />
      <P d="M567 212H572V384H567Z" f="n" /><g transform="translate(569.5 206)"><S d={OCTO} f="r" sh={2} /><path d={OCTO} fill="none" stroke="#fff" strokeWidth="2.400" transform="scale(.86)" /><Tag t="ARRÊT" x={0} y={-5} h={10.500} f="#fff" /></g>
      <At x={452} y={398} s={0.6}><Remi up /></At><At x={516} y={400} s={0.58}><Blonde up /></At>
      <Flake x={330} y={110} /><Flake x={384} y={176} r={4} /><Flake x={440} y={126} r={6} /><Flake x={520} y={150} r={4} /><Flake x={560} y={96} r={5} /><Flake x={428} y={216} r={5} /><Flake x={604} y={150} r={6} /><Flake x={512} y={204} r={4} />
    </>
  ) : (
    <>
      <P d="M-20 372H104Q116 376 112 390L104 440H-20Z" f="#0a1f44" /><P d="M-20 372H104Q112 374 112 382H-20Z" f="#3f69ab" /><P d="M-10 392H20V404H-10ZM28 392H62V404H28ZM70 392H100V404H70ZM8 410H42V422H8ZM50 410H86V422H50Z" f="#1d427f" />
      <Lamp x={98} y={374} h={130} /><Magpie x={84} y={207} s={0.38} holds={<P d="M-12 -4L2 -7L5 9L-9 12Z" f="i" />} />
      <P d="M25 210H30V374H25Z" f="n" /><g transform="translate(27.5 206)"><S d={OCTO} f="r" sh={2} /><path d={OCTO} fill="none" stroke="#fff" strokeWidth="2.400" transform="scale(.86)" /><Tag t="STOP" x={0} y={-5.500} h={12} f="#fff" /></g>
      <At x={64} y={398} s={0.6}><FatouFigure mood="smile" l={[[-46, -192], [-36, -154]]} r={[[52, -222], [70, -264]]} rh="open" /></At>
    </>
  )) },
  frame({ drape: null, cloth: '#0a1f44', hem: '#ffb454', bulb: '#ffcf7d', shell: ['#ffb454', '#143f88'], cut: 'scallop' }),
];
