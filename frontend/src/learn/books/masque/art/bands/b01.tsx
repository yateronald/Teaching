// Chapter 1: the little scenes of its exercises.
import { FolkHead } from '../folk';
import { At, C, checks, Clip, dots, L, Magpie, O, P, S, star } from '../kit';
import { Tag } from '../letters';
import { OliveFigure } from '../people';
import { Go, Man, type BandArt } from './kit';

/** Olive waits for the bus: it comes nearer with every answer. */
const Bus: BandArt = ({ n, total, all }) => (
  <>
    <P d="M20 260V150H78V120H136V176H190V136H236V260ZM430 260V140H486V108H540V168H596V260Z" f="c" o={0.55} /><P d="M34 164h12v14h-12ZM56 164h12v14h-12ZM92 134h12v14h-12ZM112 134h12v14h-12ZM92 160h12v14h-12ZM112 160h12v14h-12ZM446 154h12v14h-12ZM466 154h12v14h-12ZM500 122h12v14h-12ZM520 122h12v14h-12ZM500 150h12v14h-12Z" f="i" />
    <Go x={-560 + (n / total) * 560} t={1.1}>
      <S d="M30 128Q30 112 46 112H318Q334 112 338 128L348 196V240H30Z" f="h" sh={3} /><P d="M30 204H348V240H30Z" f="w" /><P d="M42 126H94V176H42ZM102 126H154V176H102ZM162 126H214V176H162ZM280 126H324L334 176H280Z" f="p" /><P d="M222 126H272V240H222Z" f={all ? 'p' : 'r'} />
      {!all && <P d="M226 130H245V200H226ZM249 130H268V200H249Z" f="p" />}
      {[68, 128, 188].map((x, i) => <g key={x}><O x={x} y={158} r={11} f={['b', 'd', 'c'][i]} /><P d={`M${x - 15} 176Q${x} 162 ${x + 15} 176Z`} f={['y', 'x', 'w'][i]} /><P d={`M${x - 12} 156Q${x - 12} 143 ${x} 143Q${x + 12} 143 ${x + 12} 156Q${x} 149 ${x - 12} 156Z`} f="n" /></g>)}
      <S d="M52 88H170V110H52Z" f="i" /><Tag t="LE BAL" x={111} y={92} h={14} f={C.w} /><P d="M58 110H62V113H58ZM160 110H164V113H160Z" f="n" />
      {[84, 296].map(x => <g key={x}><O x={x} y={240} r={20} f="n" /><O x={x} y={240} r={9} f="k" /><O x={x} y={240} r={3} f="n" /></g>)}<S d="M338 206H350V218H338Z" f="l" sh={1} />
    </Go>
    <S d="M512 74H518V260H512Z" f="n" sh={0} /><O x={515} y={74} r={24} f="h" sh={3} /><O x={515} y={74} r={18} f="i" /><Tag t="BUS" x={515} y={67} h={13} f={C.r} />
    <At x={438} y={260} s={0.6}><OliveFigure mood={all ? 'smile' : n > 2 ? 'calm' : 'doubt'} l={all ? [[-52, -206], [-66, -244]] : [[-50, -190], [-14, -178]]} lh={all ? 'open' : 'hold'} r={[[46, -188], [40, -150]]} rh="hold"><path d="M29 -140Q40 -156 51 -140" fill="none" stroke={C.d} strokeWidth="5" /><S d="M12 -140H76V-86H12Z" f="h" sh={3} /><P d="M22 -140H29V-86H22ZM59 -140H66V-86H59Z" f="w" /></OliveFigure></At>
  </>
);
/** The goalkeeper has hurt his foot: nothing stops the ball any more. */
const Goal: BandArt = ({ n, total, all }) => (
  <>
    <g fill="none" stroke={C.k} strokeWidth="1.500">{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${96 + i * 26} 92V252`} />)}{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M84 ${98 + i * 25}H420`} />)}</g>
    <S d="M74 80H430V260H418V92H86V260H74Z" f="i" sh={3} e={0.6} /><P d="M418 92H430V260H418Z" f="j" />
    <Man x={226} s={0.6} skin="c" hair="crop" hc="n" look={all ? 'oh' : 'sad'} top="l" sleeve="x" low="p" l={[[-52, -200], [-70, -168]]} lh="hold" r={[[52, -204], [70, -240]]} rh="open" shoe="n"><S d="M-76 -170L-70 -172L-62 0H-68Z" f="d" sh={1.500} /><S d="M-82 -176H-60V-168H-82Z" f="d" sh={1} /></Man>
    {/* The bandage */}
    <S d="M228 226H248L256 252Q258 260 250 260H230Z" f="i" /><P d="M230 232H249V235H230ZM230 241H252V244H230Z" f="k" /><P d={star(286, 116, 9, 4, 0.3) + star(172, 108, 7, 4, 0.3)} f="h" />
    <Go x={552 - (n / total) * 196} y={240 - Math.sin((n / total) * Math.PI) * 92} r={-n * 100}><O r={20} f="i" sh={0} /><P d="M0 -9L8.500 -3L5.300 7H-5.300L-8.500 -3Z" f="n" /><L d="M0 -9V-20M8.500 -3L19 -6M5.300 7L12 16M-5.300 7L-12 16M-8.500 -3L-19 -6" s="n" w={2} /><path d="M0 0m-19.500 0a19.500 19.500 0 1 0 39 0a19.500 19.500 0 1 0 -39 0" fill="none" stroke={C.p} strokeWidth="1.500" /></Go>
  </>
);
/** The piggy bank: one coin for each answer, and an umbrella for those who are « raisonnables ». */
const Pig: BandArt = ({ n, total, all }) => (
  <>
    <S d="M70 238H530V260H70Z" f="x" /><P d="M70 238H530V242H70Z" f="l" />
    {/* Books from the library */}
    {[[92, 210, 96, 28, 'w'], [100, 186, 82, 24, 'y'], [90, 158, 92, 28, 'h']].map(([x, y, w, h, f]) => <g key={y}><S d={`M${x} ${y}h${w}v${h}h${-w}Z`} f={f as string} /><P d={`M${+x + 8} ${+y + 5}h5v${+h - 10}h-5ZM${+x + +w - 13} ${+y + 5}h5v${+h - 10}h-5Z`} f="l" /></g>)}<S d="M150 158H162V196L156 189L150 196Z" f="l" sh={1.500} />
    <g transform="translate(330 170)">
      <path d="M84 -8q22 -14 14 8q-8 14 10 10" fill="none" stroke={C.r} strokeWidth="6" strokeLinecap="round" />
      <S d="M-44 44H-22V68H-44ZM30 44H52V68H30Z" f="r" /><S d="M-92 0Q-86 -56 0 -58Q88 -56 90 2Q86 58 0 58Q-60 58 -80 28L-98 26Q-104 12 -98 0Z" f="b" sh={4} /><Clip d="M-92 0Q-86 -56 0 -58Q88 -56 90 2Q86 58 0 58Q-60 58 -80 28L-98 26Q-104 12 -98 0Z"><P d={dots(-40, -60, 130, 120, 26, 5)} f="c" /><P d="M-110 20Q0 74 100 14V70H-110Z" f="h" o={0.4} /></Clip>
      <S d="M-62 -40L-66 -72L-34 -56Z" f="h" /><O x={-58} y={-12} r={5} f="n" /><O x={-56.500} y={-13.500} r={1.600} f="i" /><O x={-94} y={8} r={3} f="w" /><O x={-94} y={17} r={3} f="w" /><P d="M-20 -52H24V-46H-20Z" f="n" /><P d="M-74 26Q-64 34 -54 26L-56 32Q-64 38 -72 32Z" f="w" />
      {Array.from({ length: total }, (_, i) => <Go key={i} x={i < n ? 2 : 126} y={i < n ? -40 : 64 - i * 8} t={0.7}><g transform={i < n ? 'scale(.01)' : undefined}><O r={15} ry={6} f="d" /><O y={-3.500} r={15} ry={6} f="l" /><O y={-3.500} r={9} ry={3.400} f="x" /></g></Go>)}
      {all && <P d={star(-10, -84, 9, 4, 0.3) + star(26, -100, 7, 4, 0.3) + star(6, -118, 6, 4, 0.3)} f="l" />}
    </g>
    {/* The umbrella */}
    <At x={486} y={238} r={7}><S d="M-3 0V-150H3V0Z" f="n" sh={0} /><path d="M0 -2Q0 10 -10 8" fill="none" stroke={C.x} strokeWidth="5" strokeLinecap="round" /><S d="M-16 -34L0 -146L16 -34Q0 -26 -16 -34Z" f="y" /><P d="M0 -146L16 -34Q8 -29 0 -30Z" f="p" /><P d="M-13 -58Q0 -50 13 -58L14 -50Q0 -42 -14 -50Z" f="h" /></At>
  </>
);
/** Olive writes, and throws away what she has written. When the letter is right, somebody takes it. */
const Draft: BandArt = ({ n, all }) => (
  <>
    <S d="M96 212H504V226H96Z" f="x" /><P d="M96 212H504V216H96Z" f="l" /><P d="M124 226H138L134 260H122ZM462 226H476L478 260H466Z" f="d" />
    <At x={300} y={338} s={0.7}><OliveFigure mood={all ? 'laugh' : n > 1 ? 'smile' : 'doubt'} l={[[-56, -214], [-32, -230]]} lh="flat" r={[[56, -208], [30, -224]]} rh="hold" /></At>
    <S d="M96 212H504V226H96Z" f="x" sh={0} /><P d="M96 212H504V216H96Z" f="l" /><P d="M110 226H490V272H110Z" f="p" /><P d={checks(110, 226, 380, 40, 20)} f="#24112f" />
    {!all && <><S d="M262 206L336 202L342 212H258Z" f="i" sh={1} /><L d="M272 208L320 205" s="k" w={1.600} /></>}
    <S d="M392 186H420V212H392Z" f="y" /><P d="M395 180H417V188H395Z" f="n" /><At x={404} y={184} r={24}><S d="M-2 0Q-16 -30 -2 -62Q14 -34 2 0Z" f="h" sh={1.500} /><L d="M0 0L-2 -56" s="w" w={1.400} /></At>
    {/* The first drafts */}
    {[[150, 200, 15], [184, 204, 11], [120, 250, 14], [168, 252, 11]].map(([x, y, r], i) => i < 4 - n && <g key={x}><S d={`M${x - r} ${y}L${x - r * 0.7} ${y - r * 0.8}L${x} ${y - r}L${x + r * 0.8} ${y - r * 0.6}L${x + r} ${y + r * 0.2}L${x + r * 0.5} ${y + r * 0.8}L${x - r * 0.5} ${y + r * 0.7}Z`} f="i" /><P d={`M${x - r * 0.7} ${y - r * 0.8}L${x} ${y}L${x + r * 0.8} ${y - r * 0.6}L${x} ${y - r}ZM${x} ${y}L${x + r * 0.5} ${y + r * 0.8}L${x - r * 0.5} ${y + r * 0.7}Z`} f="k" /></g>)}
    <Magpie x={530} y={128} s={0.9} holds={all && <><S d="M-30 2H6V28H-30Z" f="i" sh={1.500} /><path d="M-30 2L-12 17L6 2" fill="none" stroke={C.r} strokeWidth="2" /></>} /><P d="M472 126H590V132H472Z" f="d" />
  </>
);
/** The people of an evening: eight heads who turn, one after the other, towards the right word. */
const Faces: BandArt = ({ n, total, all }) => (
  <>{Array.from({ length: 6 }, (_, i) => { const on = i < Math.round((n / total) * 6), x = 60 + i * 96; return <At key={i} x={x} y={208} s={1.34}><S d="M-34 40V34Q-34 24 -20 22H20Q34 24 34 34V40Z" f={['y', 'h', 'x', 'w', 'z', 'r'][i]} /><P d="M0 22H20Q34 24 34 34V40H0Z" f="n" o={0.2} /><FolkHead back={!on} skin={(['b', 'a', 'd', 'c', 'a', 'b'] as const)[i]} hair={(['long', 'crop', 'bun', 'curly', 'bald', 'tail'] as const)[i]} hc={['n', 'x', 'n', 'n', 'j', 'w'][i]} look={all ? 'smile' : 'calm'} /></At>; })}</>
);
/** The letter-box of Leeds. */
const Post: BandArt = ({ n, total, all }) => (
  <>
    <S d="M236 96Q236 60 300 60Q364 60 364 96V260H236Z" f="r" sh={4} /><P d="M300 60Q364 60 364 96V260H300Z" f="w" /><S d="M224 92H376V108H224Z" f="h" /><P d="M256 128H344V140H256Z" f="n" /><S d="M262 160H338V208H262Z" f="i" /><P d={[172, 182, 192].map(y => `M272 ${y}h56v4h-56Z`).join('')} f="k" /><P d="M228 246H372V260H228Z" f="n" />
    {Array.from({ length: total }, (_, i) => <Go key={i} x={i < n ? 300 : 96 + (i % 2) * 56} y={i < n ? 134 : 236 - i * 14} r={i < n ? 0 : (i % 2 ? 7 : -6)} s={i < n ? 0.01 : 1} t={0.8}><S d="M-36 -22H36V22H-36Z" f="i" /><path d="M-36 -22L0 6L36 -22" fill="none" stroke={C.k} strokeWidth="2" /><P d="M18 -16H30V-4H18Z" f={['h', 'y', 'x', 'w'][i % 4]} /></Go>)}
    <At x={468} y={260} s={0.6}><OliveFigure mood={all ? 'laugh' : 'smile'} l={all ? [[-52, -206], [-66, -244]] : [[-54, -200], [-66, -168]]} lh="open" /></At>
  </>
);
/** The suitcase of Olive: with every answer, one thing that she will not need comes out of it. */
const THINGS = [
  // To assist: an apron
  <g key="a"><path d="M-9 -44Q0 -56 9 -44" fill="none" stroke={C.w} strokeWidth="3" /><S d="M-10 -46H10L13 -28L24 -24L20 2H-20L-24 -24L-13 -28Z" f="h" /><P d="M-11 -18H11V-6H-11Z" f="w" /></g>,
  // A hotel: a pillow
  <g key="b"><S d="M-32 -30Q0 -38 32 -30Q27 -14 32 2Q0 -5 -32 2Q-27 -14 -32 -30Z" f="c" /><P d="M-20 -26l3 20h3l-3 -20ZM-4 -28l1 21h3l-1 -21ZM14 -27l-2 20h3l2 -20Z" f="h" /></g>,
  // A car: its key
  <g key="c"><S d="M-4 -24H5V0H12V6H5V11H-4Z" f="k" sh={1.5} /><S d="M-15 -50Q0 -57 15 -50L11 -23Q0 -19 -11 -23Z" f="y" /><O x={0} y={-42} r={5} f="l" /></g>,
  // To attend: a file for the meeting
  <g key="d"><S d="M-22 -44H22V2H-22Z" f="x" /><P d="M-16 -37H16V-3H-16Z" f="i" /><P d="M-11 -29H11V-26H-11ZM-11 -21H11V-18H-11ZM-11 -13H4V-10H-11Z" f="k" /><P d="M-8 -48H8V-40H-8Z" f="p" /></g>,
  // A library: the card
  <g key="e"><S d="M-32 -38H32V0H-32Z" f="z" /><P d="M-32 -38H32V-28H-32Z" f="y" /><Tag t="LIBRARY" x={0} y={-22} h={10} f={C.p} /></g>,
  // To rest: her slippers
  <g key="f"><S d="M-32 2Q-34 -18 -18 -20Q-8 -20 -6 -8L-2 2Z" f="r" /><O x={-19} y={-17} r={6} f="c" /><S d="M2 2Q0 -18 16 -20Q26 -20 28 -8L32 2Z" f="r" /><O x={15} y={-17} r={6} f="c" /></g>,
];
const OUT = [[32, 258], [98, 258], [152, 249], [200, 258], [100, 226], [100, 186]], IN = [[272, 186], [334, 176], [306, 168], [384, 184], [352, 200], [296, 204]];
const Unpack: BandArt = ({ n, all }) => (
  <>
    <S d="M240 184L250 104Q251 98 258 98H406Q413 98 414 104L424 184Z" f="w" /><P d="M250 180L258 108H406L414 180Z" f="c" /><P d="M260 120H404V124H259ZM258 142H406V146H257Z" f="b" />
    {THINGS.map((t, i) => { const on = i < n, [x, y] = on ? OUT[i] : IN[i]; return <Go key={i} x={x} y={y} r={on ? 0 : [-9, 6, 12, 8, -5, -14][i]} t={0.8}>{t}</Go>; })}
    <S d="M236 184H428V252Q428 260 420 260H244Q236 260 236 252Z" f="h" sh={3} /><P d="M332 184H428V252Q428 260 420 260H332Z" f="r" /><P d="M236 196H428V202H236Z" f="w" /><S d="M262 192H280V208H262ZM384 192H402V208H384Z" f="l" sh={1.5} /><path d="M308 220V232H356V220" fill="none" stroke={C.p} strokeWidth="6" />
    <At x={500} y={260} s={0.6}><OliveFigure mood={all ? 'laugh' : n ? 'smile' : 'doubt'} l={all ? [[-52, -206], [-66, -244]] : [[-54, -196], [-66, -170]]} lh={all ? 'open' : 'hold'}>{!all && <S d="M-92 -200L-58 -204L-54 -160L-88 -156Z" f="i" sh={1.5} />}</OliveFigure></At>
  </>
);
export const BANDS1: Record<string, BandArt> = { unpack: Unpack, bus: Bus, goal: Goal, pig: Pig, draft: Draft, faces: Faces, post: Post };
