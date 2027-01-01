// More pictures of scenes: 600 wide, from -60 to 250, the ground at 236; nothing that counts above 34.
import { Row } from '../coats';
import { Folk } from '../folk';
import { Car } from '../bands/kit';
import { At, bars, C, dots, L, O, P, S } from '../kit';
import { Tag } from '../letters';
import { BarnabeFigure, FatouFigure, GuestFigure, OliveFigure } from '../people';
import { Books } from '../rooms/bureau';
import { Paris } from '../rooms/rive';
import { Blonde, Remi } from './s10';
import { InDinner } from '../posters/p09';
import { Dish } from '../rooms/buffet';
import { Portrait, Velvet } from '../rooms/salon';
import { Clock } from '../rooms/temps';
import { VESTIAIRE } from '../rooms/vestiaire';
import { Waltz } from '../stage';

/** At the counter of the cloakroom: Fatou has found what Olive says that she has lost. */
export const Slip = () => {
  const B = VESTIAIRE.things.slip.b;
  return (
    <>
      <P d="M-10 -70H610V260H-10Z" f="#c07a1e" /><P d={bars(-10, -70, 620, 330, 40, 20)} f="#b26f18" /><P d="M210 -70H390L520 260H100Z" f="l" o={0.3} />
      <S d="M-10 48H610V55H-10Z" f="l" sh={3} /><Row x={14} y={52} n={19} gap={32} s={0.84} from={4} />
      <At x={424} y={262} s={0.56}><FatouFigure mood="doubt" l={[[-60, -218], [-92, -252]]} lh="hold" r={[[50, -190], [40, -158]]} rh="flat" /></At>
      {/* What she holds up */}
      <P d="M300 78L372 60L396 134L320 150Z" f="l" o={0.35} /><At x={330} y={88} s={0.8}><B /></At>
      <S d="M262 170H610V262H262Z" f="#6b3a0b" sh={0} />{Array.from({ length: 5 }, (_, i) => <g key={i}><P d={`M${274 + i * 68} 184h56v56h-56Z`} f="d" /><P d={`M${280 + i * 68} 190h44v44h-44Z`} f="#6b3a0b" /></g>)}<S d="M250 158H610V171H250Z" f="x" sh={4} /><P d="M250 158H610V161H250Z" f="l" />
      <S d="M476 156Q476 142 488 142Q500 142 500 156Z" f="l" sh={1} /><O x={488} y={141} r={2.500} f="d" />{[41, 43, 44].map((n, i) => <At key={n} x={534 + i * 22} y={150} r={(i - 1) * 6}><S d="M-9 -12H9V8H-9Z" f="i" sh={1.500} /><Tag t={String(n)} x={0} y={-8} h={10} f={C.r} /></At>)}<L d="M511 150H523" s="r" w={2} />
      <At x={206} y={240} s={0.53}><OliveFigure mood="oh" l={[[-56, -210], [-36, -262]]} lh="open" r={[[54, -200], [66, -168]]} rh="open" /></At>
      <At x={84} y={240} s={0.51}><GuestFigure who="coq" /></At>
      <P d="M-10 236H262V260H-10Z" f="#3b2309" />
    </>
  );
};
/** At the end of the buffet: the jam of Barnabé, and a question that nobody expected. */
export const Jam = () => {
  const jar = (x: number, f: string) => <g transform={`translate(${x} 160)`}><S d="M-13 0V-26Q-13 -31 -9 -31H9Q13 -31 13 -26V0Z" f={f} sh={2} /><P d="M0 -31H9Q13 -31 13 -26V0H0Z" f="n" o={0.17} /><P d="M-13 -20H13V-7H-13Z" f="i" /><P d="M-9 -15H9V-13H-9Z" f="r" /><S d="M-15 -39H15V-30H-15Z" f="i" sh={1} /><P d={bars(-14, -39, 28, 9, 6, 3)} f="h" /></g>;
  return (
    <>
      <P d="M-10 -70H610V260H-10Z" f="#b5370f" /><P d={bars(-10, -70, 620, 330, 44, 22)} f="#a62f0b" />
      {[70, 300, 530].map(x => <g key={x}><P d={`M${x - 58} 240V70Q${x - 58} 14 ${x} 8Q${x + 58} 14 ${x + 58} 70V240Z`} f="#7f2208" /><P d={`M${x - 50} 240V72Q${x - 50} 24 ${x} 16Q${x + 50} 24 ${x + 50} 72V240Z`} f="#f08a4b" /><P d={`M${x - 50} 240V170L${x + 36} 28Q${x + 50} 46 ${x + 50} 72V90L${x - 36} 240Z`} f="#ffb274" /></g>)}
      <At x={168} y={246} s={0.55}><BarnabeFigure mood="laugh" l={[[-54, -192], [-40, -152]]} r={[[60, -206], [96, -206]]} rh="hold"><g transform="translate(108 -214)"><P d="M-2 0L30 -14L31 -11L0 4Z" f="i" /><S d="M28 -20Q40 -26 44 -18Q42 -10 30 -9Z" f="i" sh={1} /><O x={36} y={-19} r={5} f="h" /></g></BarnabeFigure></At>
      <At x={300} y={246} s={0.53}><OliveFigure mood="smile" l={[[-50, -204], [-66, -186]]} lh="open" r={[[48, -190], [38, -152]]} /></At>
      {[[430, 'q'], [480, 'y'], [548, 'q']].map(([x, f], i) => <g key={x as number} transform={`translate(${x} 170)`}><O y={-56} r={12} f={f as string} /><P d="M-17 0V-30Q-16 -42 0 -43Q16 -42 17 -30V0Z" f={f as string} />{i === 1 && <P d="M-8 -66Q0 -78 8 -66Z" f={f as string} />}<O x={i === 2 ? -4 : -4} y={-57} r={2} f="i" /><O x={i === 2 ? 4 : 4} y={-57} r={2} f="i" /></g>)}
      <S d="M340 160H620V262H340Z" f="#fff4e6" sh={0} /><P d="M340 160H620V167H340Z" f="#fff" /><P d={bars(350, 168, 270, 94, 38, 10, 3)} f="j" /><S d={`M340 169${'q35 30 70 0'.repeat(4)}V173${'q-35 38 -70 0'.repeat(4)}Z`} f="r" sh={2} />
      {jar(372, 'r')}{jar(406, 'x')}{jar(440, 'w')}<At x={466} y={61} s={0.66}><Dish of="glace.b" /></At><At x={530} y={61} s={0.66}><Dish of="raisin.b" /></At>
      <P d="M-10 240H340V262H-10Z" f="#5f1805" />
    </>
  );
};
/** In the great room: Barnabé presents his guests, and says only good of them. */
export const Presented = () => (
  <>
    <Velvet y0={-80} y1={200} /><P d="M-10 196H610V262H-10Z" f="#46093c" /><P d="M-10 192H610V197H-10Z" f="l" />
    <At x={16} y={-2} s={0.98}><Portrait of="brave.b" /></At><At x={492} y={-2} s={0.98}><Portrait of="versatile.b" k={1} /></At>
    <P d="M246 196V54Q246 14 300 10Q354 14 354 54V196Z" f="l" /><P d="M252 196V56Q252 22 300 17Q348 22 348 56V196Z" f="#ffe9c0" /><Waltz x={300} y={194} s={1.2} f="#d889b8" />
    <At x={178} y={246} s={0.56}><OliveFigure mood="doubt" l={[[-46, -188], [-38, -150]]} r={[[52, -206], [70, -230]]} rh="open" /></At>
    <At x={300} y={248} s={0.57}><BarnabeFigure mood="laugh" l={[[-54, -192], [-40, -152]]} r={[[62, -210], [98, -226]]} rh="open" /></At>
    <At x={408} y={246} s={0.55}><GuestFigure who="hibou" /></At><At x={478} y={248} s={0.55}><GuestFigure who="renard" /></At>
  </>
);
/** In the study, by the lamp: Olive has opened a diary that is not hers. */
export const Diary = () => (
  <>
    <P d="M-10 -80H610V262H-10Z" f="#4b5014" /><P d="M-10 -80H610V240H-10Z" f="#23280a" />
    {[24, 78, 132, 186].map((y, k) => <g key={y}><Books x={-6} y={y} w={196} h={46} k={k} /><Books x={424} y={y} w={190} h={46} k={k + 4} /><P d={`M-10 ${y}H198v6H-10ZM418 ${y}H610v6H418Z`} f="#6b4a14" /><P d={`M-10 ${y}H198v1.500H-10ZM418 ${y}H610v1.500H418Z`} f="x" /></g>)}
    <P d="M198 -80H418V240H198Z" f="#565a0c" /><P d={bars(202, -80, 206, 320, 24, 10)} f="#4b5014" /><P d="M192 -80H200V240H192ZM416 -80H424V240H416Z" f="#6b4a14" />
    <P d="M-10 236H610V262H-10Z" f="#272b0a" /><P d="M300 60L140 236H460Z" f="l" o={0.2} />
    <At x={236} y={246} s={0.57}><OliveFigure mood="doubt" l={[[-46, -196], [-6, -186]]} lh="flat" r={[[46, -198], [22, -178]]} rh="point"><g transform="translate(8 -196)"><S d="M-24 -16H24V20H-24Z" f="r" sh={2} /><P d="M-20 -12H-2V16H-20ZM2 -12H20V16H2Z" f="i" /><P d="M-17 -7H-5V-5H-17ZM-17 0H-8V2H-17ZM5 -7H17V-5H5ZM5 0H13V2H5Z" f="r" /></g></OliveFigure></At>
    <At x={372} y={246} s={0.58}><BarnabeFigure mood="laugh" l={[[-60, -208], [-88, -190]]} lh="open" r={[[52, -192], [38, -154]]} /></At>
    <S d="M430 186H620V196H430Z" f="x" sh={3} /><P d="M444 196H456V262H444Z" f="#6b4a14" /><g transform="translate(500 186)"><circle cy="-46" r="60" fill="#ffe9a8" opacity=".25" /><P d="M-3 -44H3V0H-3Z" f="l" /><S d="M-20 -5H20V0H-20Z" f="x" sh={0} /><S d="M-38 -40Q-34 -66 0 -68Q34 -66 38 -40Z" f="md" /><P d="M-38 -40H38V-36H-38Z" f="#fff3c4" /></g><g transform="translate(566 186)"><S d="M-22 0V-8H22V0Z" f="r" sh={0} /><S d="M-19 -8V-16H24V-8Z" f="z" sh={0} /></g>
  </>
);
/** The black squares of a floor that goes away from us. */
const floor = (ys: number[], top: number) => ys.slice(1).map((b, k) => { const a = ys[k], X = (u: number, y: number) => Math.round(300 + (u * (y - top)) / 2); return Array.from({ length: 22 }, (_, i) => i - 11).filter(u => (u + k) % 2 === 0).map(u => `M${X(u, a)} ${a}H${X(u + 1, a)}L${X(u + 1, b)} ${b}H${X(u, b)}Z`).join(''); }).join('');
/** By the dance floor: Olive has sore feet, and somebody is crying behind the curtain. */
export const SoreFeet = () => (
  <>
    <P d="M-10 -80H610V262H-10Z" f="#2a1538" /><P d={bars(-10, -80, 620, 300, 44, 3)} f="#3a1f4c" /><P d="M-10 168H610V174H-10Z" f="b" />
    <P d="M-10 174H610V262H-10Z" f="#f3dfe4" /><P d={floor([174, 190, 212, 262], 60)} f="#241031" />
    <Waltz x={70} y={176} s={1.1} f="q" o={0.9} /><Waltz x={330} y={174} s={0.95} f="q" o={0.9} flip />
    <P d="M410 -80H610V252H424Q416 120 410 -80Z" f="w" /><P d="M432 -80H446L456 252H444ZM474 -80H490L496 252H484ZM520 -80H536V252H524ZM566 -80H582V252H568Z" f="#5e0f38" />
    <At x={398} y={246} s={0.58}><g><BarnabeFigure mood="oh" l={[[-46, -196], [-22, -232]]} lh="hold" r={[[46, -190], [40, -150]]}><S d="M-34 -252L-12 -258L-8 -226L-30 -220Z" f="i" sh={1.500} /></BarnabeFigure></g></At><P d="M402 -80H500V252H414Q420 120 402 -80Z" f="r" /><P d="M424 -80H440L446 252H432ZM466 -80H480L482 252H470Z" f="w" />
    <P d="M360 104Q352 116 360 119Q368 116 360 104ZM366 126Q358 138 366 141Q374 138 366 126ZM352 132Q346 142 352 145Q358 142 352 132Z" f="#8cc6d6" />
    <S d="M214 186H282V194H214Z" f="l" sh={1} /><P d="M220 194H226V246H220ZM270 194H276V246H270Z" f="x" />
    <At x={246} y={246} s={0.57}><OliveFigure mood="doubt" l={[[-44, -190], [-30, -150]]} r={[[48, -196], [66, -164]]} rh="hold"><g transform="translate(70 -158) rotate(24)"><S d="M-10 0H8Q10 12 26 16Q34 18 34 26H-10Z" f="r" sh={1.500} /><P d="M12 14Q20 14 22 22L14 24Z" f="n" /></g></OliveFigure></At>
    <At x={146} y={246} s={0.58}><FatouFigure mood="smile" l={[[-44, -190], [-32, -150]]} r={[[50, -208], [80, -224]]} rh="open" /></At>
  </>
);
/** Under the clocks: M. Carpe is going to speak. Possibly. */
export const Waiting = () => (
  <>
    <P d="M-10 -80H610V262H-10Z" f="#5d62b4" /><P d={bars(-10, -80, 620, 300, 50, 20)} f="#565aa8" /><P d="M-10 176H610V262H-10Z" f="#2b2f70" /><P d="M-10 176H610V180H-10ZM-10 236H610V239H-10Z" f="x" /><P d="M-10 239H610V262H-10Z" f="#1f2257" />
    {[[60, 92, 5], [520, 80, 8], [420, 98, 1], [240, 74, 10], [134, 58, 2]].map(([x, y, k], i) => <At key={k} x={x} y={y} s={i % 2 ? 0.72 : 0.84}><g transform="translate(-50 -50)"><Clock k={k}><O x={50} y={56} r={25} f="x" /><O x={50} y={56} r={22} f="i" /><path d="M50 56V39M50 56L42 43" stroke={C.n} strokeWidth="3" strokeLinecap="round" /></Clock></g></At>)}
    <At x={156} y={250} s={0.57}><OliveFigure mood="doubt" l={[[-44, -192], [-24, -160]]} r={[[50, -200], [76, -186]]} rh="point" /></At>
    <At x={268} y={250} s={0.58}><BarnabeFigure mood="smile" l={[[-54, -204], [-78, -188]]} lh="open" r={[[56, -212], [84, -220]]} rh="open" /></At>
    <P d="M436 200H506V207H436ZM440 207H446V250H440ZM496 207H502V250H496ZM500 150H507V207H500Z" f="x" /><At x={468} y={268} s={0.56}><GuestFigure who="carpe" sit /></At>
  </>
);
/** Under the portrait of a dancer, with what put an end to his career. */
export const Dancer = () => (
  <>
    <P d="M-10 -70H610V260H-10Z" f="#4a5b78" /><P d={bars(-10, -70, 620, 330, 34, 1.500)} f="#5d7090" /><P d="M330 -70H470L560 260H250Z" f="#dbe8ff" o={0.16} />
    <S d="M322 34H452V206H322Z" f="x" sh={5} /><P d="M452 34V206H322L332 196H442V44Z" f="d" o={0.5} /><P d="M332 44H442V196H332Z" f="r" /><P d="M332 164H442V196H332Z" f="w" /><P d="M332 44H358Q350 110 332 140ZM442 44H416Q424 110 442 140Z" f="h" />
    <g transform="translate(386 186) scale(.42)"><P d="M-10 -130L-14 -8L-24 0H2L4 -130ZM4 -130L52 -66L-2 -40L4 -52L30 -66L-8 -112Z" f="i" /><Folk legs={false} skin="a" hair="short" hc="d" top="l" look="smile" l={[[-52, -250], [-14, -318]]} r={[[52, -250], [14, -318]]} lh="open" rh="open" /></g>
    <g transform="translate(386 72) scale(.32)"><S d="M0 -8Q12 -20 28 -16Q42 -12 36 4Q30 16 14 12Q4 10 0 4Z" f="h" sh={0} /><P d="M8 -4Q16 -11 26 -4Q18 5 8 -4Z" f="n" /></g><S d="M356 212H418V226H356Z" f="x" sh={1} /><Tag t="ANCIEN DANSEUR" x={387} y={216} h={6} f={C.p} />
    <P d="M-10 236H610V260H-10Z" f="#222c40" /><P d="M-10 236H610V239H-10Z" f="#c9d6e4" />
    <At x={150} y={250} s={0.56}><OliveFigure mood="oh" l={[[-46, -196], [-22, -164]]} r={[[56, -214], [88, -240]]} rh="point" /></At><At x={248} y={250} s={0.54}><FatouFigure mood="smile" l={[[-48, -196], [-62, -160]]} lh="open" r={[[48, -190], [36, -152]]} /></At>
    <g transform="translate(506 246)"><P d="M-34 4Q-18 -14 0 -12Q18 -14 34 4Q18 -4 8 -2L14 10Q2 4 0 -2Q-4 4 -14 9L-8 -2Q-20 -4 -34 4Z" f="n" o={0.35} t="translate(0 4)" /><P d="M-34 4Q-18 -14 0 -12Q18 -14 34 4Q18 -4 8 -2L14 10Q2 4 0 -2Q-4 4 -14 9L-8 -2Q-20 -4 -34 4Z" f="l" /><P d="M-4 -12L-3 -20H4L4 -12Z" f="d" /></g>
  </>
);
/** At the door of the hall of mirrors: it is written, and she does not smoke. */
export const Smoking = () => (
  <>
    <P d="M-10 -70H610V260H-10Z" f="#5aa1bd" /><P d={bars(-10, -70, 620, 330, 36, 18)} f="#64abc6" />
    <S d="M396 20H560V244H396Z" f="i" sh={0} /><P d="M408 30H548V244H408Z" f="#0b3042" /><P d="M420 44H536V244H420Z" f="#cdeaf4" /><P d="M420 244L520 44H536V60L444 244Z" f="#fff" o={0.5} /><At x={484} y={262} s={0.62}><InDinner /></At>
    <S d="M176 36H354V80H176Z" f="i" sh={4} /><Tag t="SMOKING" x={265} y={42} h={17} f={C.r} /><Tag t="OBLIGATOIRE" x={265} y={64} h={10} f={C.p} />
    <P d="M20 66H30V244H20ZM128 66H138V244H128ZM14 60H144V68H14Z" f="x" />{[40, 62, 84, 106].map((x, i) => <g key={x} transform={`translate(${x + 4} 74)`}><P d="M-1 -8H1V4H-1Z" f="d" /><S d="M-6 2L-20 10L-18 92H18L20 10L6 2L0 26Z" f={i % 2 ? 'n' : 'p'} sh={2} /><P d="M-6 2L0 26L6 2L4 0H-4Z" f="#fff" /><P d="M0 8L-7 4V12ZM0 8L7 4V12Z" f="h" /></g>)}
    <P d="M-10 236H610V260H-10Z" f="#0b3042" /><P d="M-10 236H610V239H-10Z" f="b" />
    <At x={222} y={250} s={0.5}><OliveFigure mood="oh" l={[[-52, -208], [-44, -252]]} lh="open" r={[[54, -200], [66, -166]]} rh="open" /></At><At x={336} y={250} s={0.5}><FatouFigure mood="doubt" l={[[-54, -200], [-76, -176]]} lh="open" r={[[48, -190], [36, -152]]} /></At>
  </>
);
/** The ferry from Québec: a small red car, a cousin, and a young lady with dark hair. */
export const Quay = () => (
  <>
    <P d="M-10 -70H610V260H-10Z" f="#10336f" /><P d={dots(0, -60, 610, 200, 46, 1.300)} f="#dbe6fa" /><g transform="translate(-10 116) scale(.62 .62)"><Paris f="#27589f" /></g><P d="M-10 176H610V260H-10Z" f="#184a98" /><path d={[190, 212].map((y, j) => Array.from({ length: 9 }, (_, i) => `M${10 + i * 70 + j * 30} ${y}q8 -5 16 0q8 5 16 0`).join('')).join('')} fill="none" stroke="#4a7fcb" strokeWidth="2.400" strokeLinecap="round" />
    {/* The ferry */}
    <S d="M296 190H640V242H322Z" f="i" sh={0} /><P d="M301 200H640V208H305Z" f="r" /><P d="M500 72H640V190H500Z" f="#dbe6fa" /><P d="M512 88H534V108H512ZM546 88H568V108H546ZM580 88H602V108H580Z" f="l" /><P d="M494 64H640V74H494Z" f="r" />
    <g transform="translate(486 190) scale(.68)"><g transform="translate(-122 0) scale(.94)"><Car f="r" /></g></g><At x={352} y={194} s={0.44}><Remi up /></At><At x={392} y={194} s={0.42}><Blonde /></At>
    <P d="M-10 226H262V260H-10Z" f="#0a1f44" /><P d="M-10 226H262V231H-10Z" f="#ffb454" />
    <At x={96} y={240} s={0.55}><BarnabeFigure mood="laugh" l={[[-50, -194], [-36, -154]]} r={[[56, -224], [70, -270]]} rh="open" /></At><At x={188} y={240} s={0.54}><OliveFigure mood="doubt" l={[[-46, -196], [-22, -164]]} r={[[48, -204], [24, -238]]} rh="open" /></At>
  </>
);
/** Midnight at the bench of the garden: a doctor, a rose, and a diary. */
export const Bench = () => (
  <>
    <P d="M-10 -70H610V260H-10Z" f="#241769" /><P d={dots(0, -60, 610, 190, 46, 1.300)} f="#c9bff5" /><O x={540} y={74} r={44} f="#ffe27a" /><P d="M540 30A44 44 0 0 1 540 118A54 54 0 0 0 540 30Z" f="#f5c94f" /><path d="M540 74V44M540 74V54" stroke="#31218a" strokeWidth="4" strokeLinecap="round" />
    <P d="M-10 150Q40 110 90 146Q140 104 190 142Q250 108 300 146Q360 112 410 148Q470 116 520 146Q570 120 610 144V260H-10Z" f="#1c4a56" /><P d="M-10 172Q50 142 110 170Q180 138 240 170Q310 144 370 170Q440 146 500 170Q560 148 610 168V260H-10Z" f="#0f3440" /><P d="M-10 226H610V260H-10Z" f="#3a2a86" />
    <path d="M300 30V226" stroke="#0d0a2c" strokeWidth="6" /><O x={300} y={22} r={44} f="#ffe27a" o={0.25} /><S d="M286 6H314L309 36H291Z" f="#ffe27a" sh={0} /><P d="M282 0H318V7H282Z" f="#0d0a2c" />
    <S d="M196 186H404V196H196Z" f="d" sh={0} /><P d="M196 160H404V168H196ZM196 173H404V181H196Z" f="d" /><P d="M210 196H218V236H210ZM382 196H390V236H382Z" f="#0d0a2c" />
    <At x={176} y={240} s={0.55}><OliveFigure mood="oh" l={[[-46, -196], [-24, -162]]} r={[[50, -210], [24, -244]]} rh="open" /></At><At x={430} y={240} s={0.55}><FatouFigure mood="laugh" l={[[-52, -206], [-78, -190]]} lh="hold" r={[[44, -190], [34, -152]]}><g transform="rotate(-10 -84 -192)"><S d="M-104 -210H-68V-172H-104Z" f="h" sh={2} /><P d="M-100 -205H-72V-177H-100Z" f="i" /><P d="M-97 -200H-76V-198H-97ZM-97 -194H-80V-192H-97ZM-97 -188H-78V-186H-97Z" f="r" /></g></FatouFigure></At>
  </>
);
/** Five in the morning, in the library: a fish, a very large book, and three people who listen to him. */
export const Confession = () => (
  <>
    <P d="M-10 -70H610V260H-10Z" f="#7a2b48" />{[0, 1, 2].map(j => <g key={j}><P d={`M-10 ${40 + j * 62}H610V${47 + j * 62}H-10Z`} f="#431c33" /><Books x={6} y={40 + j * 62} w={210} h={44} /><Books x={398} y={40 + j * 62} w={200} h={44} /></g>)}
    <S d="M222 -70H392V188H222Z" f="#fff4e6" sh={0} /><P d="M230 -70H384V180H230Z" f="#ffc58f" /><P d="M230 110H384V180H230Z" f="#ffdca6" /><O x={307} y={136} r={34} f="#fff6dc" /><P d="M230 180V150H256V140H280V156H312L322 146L332 156H360V144H384V180Z" f="#c0566b" /><P d="M303 -70H311V180H303Z" f="#fff4e6" />
    <P d="M-10 226H610V260H-10Z" f="#431c33" /><P d="M-10 226H610V230H-10Z" f="#ffbf85" />
    <At x={306} y={240} s={0.56}><GuestFigure who="carpe" /></At>
    <g transform="translate(384 238)"><S d="M-34 -14H34V0H-34Z" f="y" sh={1} /><P d="M-30 -11H36V-3H-30Z" f="i" /><S d="M-30 -28H32V-14H-30Z" f="m" sh={1} /><P d="M-26 -25H34V-17H-26Z" f="i" /><S d="M-34 -42H30V-28H-34Z" f="x" sh={1} /><P d="M-30 -39H32V-31H-30Z" f="i" /></g>
    <At x={112} y={242} s={0.56}><OliveFigure mood="calm" l={[[-46, -194], [-34, -154]]} r={[[50, -204], [24, -238]]} rh="open" /></At><At x={186} y={240} s={0.55}><FatouFigure mood="smile" l={[[-44, -196], [-14, -178]]} r={[[44, -196], [12, -172]]} lh="flat" rh="flat" /></At><At x={496} y={240} s={0.56}><BarnabeFigure mood="oh" l={[[-52, -200], [-82, -186]]} r={[[44, -190], [34, -152]]} lh="open" /></At>
  </>
);
