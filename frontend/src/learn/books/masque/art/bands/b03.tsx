// 3. Le buffet: the little scenes of its exercises.
import { At, bars, C, Clip, O, P, S, star } from '../kit';
import { Tag } from '../letters';
import { GuestFigure, OliveFigure } from '../people';
import { Cloche, Dish } from '../rooms/buffet';
import { Go, Man, type BandArt } from './kit';

/** One cloche for each question: the right answer lifts it. */
const Cloches: BandArt = ({ n, total, all }) => (
  <>
    <S d="M130 240H600V260H130Z" f="#fff" sh={0} /><P d="M130 240H600V244H130Z" f="k" /><P d={bars(140, 244, 450, 20, 30, 8)} f="j" />
    {Array.from({ length: total }, (_, i) => { const w = 440 / total, x = 140 + i * w + w / 2; return <At key={i} x={x - 42} y={118} s={0.78}><Dish of={['raisin.b', 'glace.b', 'entree.b', 'lard.b', 'prune.b', 'chips.b'][i % 6]} /><Go y={i < n ? -190 : 0} t={0.7}><Cloche /></Go></At>; })}
    <At x={74} y={260} s={0.6}><OliveFigure mood={all ? 'laugh' : 'smile'} l={[[-48, -192], [-34, -158]]} r={[[54, -204], [80, -236]]} rh="hold"><g transform="translate(82 -250)"><P d="M-1.500 0H1.500V-24H-1.500ZM-7 -50H-5V-34H-1.500V-50H1.500V-34H5V-50H7V-32Q7 -24 0 -24Q-7 -24 -7 -32Z" f="n" /></g></OliveFigure></At>
  </>
);
/** The cellar: a bottle on the rack for each answer, and a mouse with a glass. */
const Cellar: BandArt = ({ n, total, all }) => (
  <>
    <S d="M150 96H520V104H150Z" f="d" /><S d="M150 172H520V180H150Z" f="d" /><S d="M150 250H520V258H150Z" f="d" /><P d="M152 96H160V260H152ZM510 96H518V260H510Z" f="d" />
    {Array.from({ length: 14 }, (_, i) => { const x = 188 + (i % 7) * 49, y = i < 7 ? 140 : 218, on = i < Math.round((n / total) * 14); return <g key={i}><P d={`M${x - 21} ${y}a21 21 0 1 0 42 0a21 21 0 1 0 -42 0Z`} f="j" />{on && <><O x={x} y={y} r={17} f={['md', 'w', 'q'][i % 3]} sh={2} /><O x={x} y={y} r={9} f={['l', 'h', 'x'][i % 3]} /><O x={x} y={y} r={4} f="d" /></>}</g>; })}
    <Go x={all ? 566 : 640} y={260} t={1}><S d="M-14 0Q-20 -30 2 -34Q20 -28 16 0Z" f="z" sh={1} /><O x={-10} y={-40} r={8} f="z" /><O x={12} y={-40} r={8} f="z" /><O x={-10} y={-40} r={4.500} f="b" /><O x={12} y={-40} r={4.500} f="b" /><S d="M-14 -30Q0 -46 16 -30Q12 -16 0 -14Q-10 -16 -14 -30Z" f="z" sh={0} /><O x={-5} y={-29} r={2} f="n" /><O x={7} y={-29} r={2} f="n" /><O x={0} y={-19} r={2.600} f="h" /><P d="M-26 -22H-14Q-14 -12 -18 -11V-4H-15V-2H-25V-4H-22V-11Q-26 -12 -26 -22Z" f="r" /></Go>
    <S d="M40 260Q28 222 44 184H112Q128 222 116 260Z" f="x" /><Clip d="M40 260Q28 222 44 184H112Q128 222 116 260Z"><P d={bars(40, 180, 90, 90, 13, 1.500)} f="d" /><P d="M20 194H140V201H20ZM20 242H140V249H20Z" f="q" /><P d="M78 170H140V270H78Z" f="n" o={0.15} /></Clip><O x={78} y={222} r={5} f="d" /><P d="M76 224H80V232H76Z" f="d" />
  </>
);
/** The bill, which gets longer with every answer. */
const Bill: BandArt = ({ n, total }) => {
  const w = 60 + (n / total) * 300;
  return (
    <>
      <S d="M40 214H176V260H40Z" f="w" /><S d="M52 158H164L172 214H44Z" f="r" /><S d="M70 128H146V160H70Z" f="n" /><P d="M76 134H140V154H76Z" f="ml" /><Tag t={String((n * 12.5).toFixed(n % 2 ? 1 : 0)).replace('.', ',')} x={108} y={137} h={14} f={C.md} />
      {Array.from({ length: 9 }, (_, i) => <O key={i} x={76 + (i % 3) * 18} y={172 + Math.floor(i / 3) * 14} r={5} f="i" sh={1} />)}<S d="M134 168H152V202H134Z" f="l" sh={1} /><P d="M46 230H170V233H46Z" f="h" /><O x={108} y={244} r={4} f="l" />
      <g style={{ transform: `translate(${w - 360}px, 0)` }} className="mq-go"><Clip d={`M${176 + 360 - w} 90H700V260H${176 + 360 - w}Z`}><S d={`M100 234H536l6 5l-6 5l6 5l-6 5l6 6H100Z`} f="#fff" sh={0} /><P d={Array.from({ length: 13 }, (_, i) => `M${148 + i * 30} 240h18v3h-18ZM${148 + i * 30} 247h${i % 2 ? 12 : 21}v3h${i % 2 ? -12 : -21}Z`).join('')} f="k" /><P d="M100 233H540V235H100Z" f="k" /></Clip></g>
      <At x={566} y={260} s={0.54} flip><GuestFigure who="renard" /></At>
    </>
  );
};
/** The pancake: a little higher each time, and the last one comes down in the wrong place. */
const Pancake: BandArt = ({ n, total, all }) => (
  <>
    <S d="M330 214H560V260H330Z" f="#6b2413" /><S d="M322 206H568V216H322Z" f="n" /><O x={360} y={236} r={7} f="l" /><O x={392} y={236} r={7} f="l" /><P d="M424 226H546V252H424Z" f="n" /><P d="M430 232H540V246H430Z" f="x" />
    <Man x={220} s={0.6} top="i" sleeve="i" low="z" low2="y" hair="crop" hc="d" skin="a" look={all ? 'oh' : 'smile'} r={[[54, -196], [92, -190]]} rh="hold" l={[[-48, -190], [-34, -156]]} scarf="h" />
    <At x={220} y={98}>{!all && <S d="M-13 6V-6Q-24 -10 -18 -20Q-8 -26 0 -22Q10 -26 18 -20Q24 -10 13 -6V6Z" f="#fff" sh={1} />}</At>
    <P d="M276 144H300V149H276Z" f="d" /><S d="M298 138H372L364 150H306Z" f="n" sh={2} />
    <Go x={all ? 220 : 335} y={all ? 86 : 134 - (n / total) * 44} r={all ? 4 : n * 40} t={0.6}><S d="M-30 0Q-24 -7 0 -7Q24 -7 30 0Q24 6 0 6Q-24 6 -30 0Z" f="l" sh={2} /><path d="M-20 -1Q-8 -5 2 -2M6 2Q14 0 20 1" fill="none" stroke={C.x} strokeWidth="2.200" />{all && <><P d="M-30 0Q-31 10 -24 13Q-20 6 -14 14Q-8 6 0 13Q8 6 14 14Q20 6 25 13Q31 10 30 0Q24 6 0 6Q-24 6 -30 0Z" f="l" /></>}</Go>
    {Array.from({ length: 4 }, (_, i) => <P key={i} d={star(120 - i * 26, 130 + (i % 2) * 40, i < n ? 7 : 3, 4, 0.35)} f={i < n ? 'l' : 'j'} />)}
  </>
);
/** The table of the dinner: one more dish for each line that is in its place. */
const Dinner: BandArt = ({ n, total, all }) => {
  const at = [96, 168, 240, 312, 384, 456, 520], what = ['digestif.b', 'crudites.b', 'entree.a', '', 'glace.b', '', ''];
  return (
    <>
      <S d="M50 226H556V260H50Z" f="#fff" sh={0} /><P d="M50 226H556V231H50Z" f="k" /><S d={`M50 232${'q42 22 84.400 0'.repeat(6)}V236${'q-42 28 -84.400 0'.repeat(6)}Z`} f="r" sh={1} />
      {at.slice(0, total).map((x, i) => <Go key={x} x={x - 34} y={i < n ? 122 : -80} t={0.6}><g transform="scale(.66)">{what[i] ? <Dish of={what[i]} /> : i === 3 ? <><S d="M8 149H102L92 158H18Z" f="d" /><S d="M18 148V126L84 112Q94 128 92 148Z" f="l" /><P d="M18 126L84 112L88 120L18 134Z" f="i" /><O x={40} y={140} r={4} f="x" /><O x={62} y={134} r={5.500} f="x" /><O x={76} y={143} r={3} f="x" /></> : i === 5 ? <><S d="M22 148H88L80 156H30Z" f="i" /><path d="M76 120Q92 118 90 130Q88 140 72 140" fill="none" stroke={C.i} strokeWidth="5" /><S d="M32 112H78Q78 146 62 147H48Q32 146 32 112Z" f="i" /><P d="M55 112H78Q78 146 62 147H55Z" f="n" o={0.13} /><P d="M34 114H76L75.500 119H34.500Z" f="d" /><path d="M48 104q-5 -7 0 -14M62 104q-5 -7 0 -14" fill="none" stroke={C.k} strokeWidth="3" strokeLinecap="round" /></> : <><S d="M20 148H90L84 156H26Z" f="x" /><S d="M36 148V92L41 96L46 92L51 96L56 92L61 96L66 92L71 96L74 92V148Z" f="#fff" /><P d="M42 106H60V109H42ZM42 114H66V117H42ZM42 122H56V125H42ZM42 134H68V138H42Z" f="k" /></>}</g></Go>)}
      <Man x={26} s={0.57} skin="d" hair="curly" top="y" look={all ? 'smile' : 'calm'} l={[[-40, -188], [-30, -150]]} r={[[40, -190], [52, -160]]} /><Man x={578} s={0.55} flip skin="a" hair="bun" hc="d" top="h" skirt="w" look={all ? 'smile' : 'calm'} l={[[-40, -188], [-30, -150]]} r={[[40, -190], [52, -160]]} />
    </>
  );
};
export const BANDS3: Record<string, BandArt> = { cloches: Cloches, cellar: Cellar, bill: Bill, pancake: Pancake, dinner: Dinner };
