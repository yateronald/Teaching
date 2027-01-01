// 11. Minuit: the little scenes of its exercises.
import { At, C, dots, O, P, S, star } from '../kit';
import { FolkHead } from '../folk';
import { Tag } from '../letters';
import { Go, If, Man, Sheet, type BandArt } from './kit';

const JARS = ['h', 'm', 'l', 'z', 'r', 'b'];
/** The night chemist: one bottle more on the shelf for every good answer. */
const Chemist: BandArt = ({ n, total, all }) => (
  <>
    <S d="M300 84H590V262H300Z" f="i" sh={0} /><P d="M300 84H590V104H300Z" f="md" /><Tag t="PHARMACIE" x={420} y={88} h={12} f={C.i} /><P d="M312 152H578V158H312ZM312 206H578V212H312Z" f="d" />
    {Array.from({ length: total }, (_, i) => { const x = 336 + (i % 3) * 84, y = i < 3 ? 152 : 206; return i < n ? <g key={i}><S d={`M${x - 12} ${y}V${y - 24}Q${x - 12} ${y - 30} ${x - 6} ${y - 31}V${y - 36}H${x + 6}V${y - 31}Q${x + 12} ${y - 30} ${x + 12} ${y - 24}V${y}Z`} f={JARS[i % 6]} sh={0} /><P d={`M${x - 8} ${y - 41}H${x + 8}V${y - 35}H${x - 8}Z`} f="d" /><P d={`M${x - 8} ${y - 20}H${x + 8}V${y - 8}H${x - 8}Z`} f="i" /></g> : <P key={i} d={`M${x - 12} ${y - 2}H${x + 12}V${y}H${x - 12}Z`} f="n" o={0.18} />; })}
    <g transform="translate(560 128)">{all && <O x={0} y={0} r={30} f="ml" o={0.5} />}<P d="M-6 -18H6V-6H18V6H6V18H-6V6H-18V-6H-6Z" f={all ? 'm' : '#a9c9bd'} /></g>
    <Man x={240} s={0.58} skin="c" hair="bun" hc="n" top="#fff" coat look="smile" l={[[-46, -196], [-62, -160]]} r={[[44, -190], [36, -150]]} lh="open" /><Man x={132} s={0.56} skin="a" hair="curly" hc="r" top="y" low="n" scarf="l" look={all ? 'smile' : 'sad'} l={[[-44, -192], [-34, -152]]} r={[[46, -204], [66, -178]]} rh="hold"><g transform="rotate(8 74 -176)"><P d="M62 -196H88V-160H62Z" f="#fff" /><P d="M66 -190H80V-187H66ZM66 -182H84V-180H66ZM66 -175H82V-173H66Z" f="q" /></g></Man>
  </>
);
/** A balcony, somebody under it, and a letter that gets clearer. */
const Balcony: BandArt = ({ n, total, all }) => (
  <>
    <P d="M392 74H600V262H392Z" f="#5a45b8" /><P d="M392 74H398V262H392Z" f="#3a2a86" /><S d="M448 84H540V176H448Z" f="#ffe27a" sh={0} /><At x={494} y={236} s={0.44}><g><P d="M-34 -150Q-34 -236 0 -240Q34 -236 34 -150Z" f="h" /><g transform="translate(0 -272)"><FolkHead skin="d" hair="long" hc="n" look={all ? 'smile' : n ? 'calm' : 'sad'} /></g></g></At><S d="M424 172H564V180H424Z" f="i" sh={0} /><path d={Array.from({ length: 13 }, (_, i) => `M${430 + i * 10.700} 172V146`).join('')} stroke="#1f154d" strokeWidth="2.500" /><path d="M426 145H562" stroke="#1f154d" strokeWidth="4" /><P d="M432 180H444L440 196H432ZM544 180H556V196H548Z" f="i" />
    <Man x={150} s={0.6} skin="a" hair="short" hc="d" top="m" low="n" look={all ? 'smile' : 'oh'} l={[[-44, -194], [-30, -156]]} r={[[54, -222], [78, -258]]} rh="hold"><g transform="rotate(16 86 -270)"><S d="M66 -296H112V-262H66Z" f="i" sh={2} /><path d="M66 -296L89 -276L112 -296" fill="none" stroke={C.k} strokeWidth="2" /><O x={89} y={-276} r={6} f="h" /></g></Man>
    {Array.from({ length: total }, (_, i) => { const t = (i + 1) / (total + 1), x = 226 + t * 190, y = 128 - Math.sin(t * Math.PI) * 30; return <P key={i} d={`M${x} ${y + 8}Q${x - 10} ${y} ${x - 6} ${y - 6}Q${x - 2} ${y - 9} ${x} ${y - 4}Q${x + 2} ${y - 9} ${x + 6} ${y - 6}Q${x + 10} ${y} ${x} ${y + 8}Z`} f={i < n ? 'h' : '#d6cfee'} />; })}
    <S d="M260 234Q262 214 276 214Q292 214 292 234L288 260H264Z" f="d" sh={0} /><path d="M268 216Q262 196 270 188M280 214Q284 196 278 186M288 220Q298 204 294 196" stroke={C.md} strokeWidth="3" fill="none" /><O x={270} y={186} r={6} f="h" /><O x={279} y={184} r={5} f="l" /><O x={294} y={194} r={5} f="b" />
  </>
);
/** Late at the office. The heap of letters goes down, and somebody can go home. */
const Office: BandArt = ({ n, total, all }) => (
  <>
    <P d="M336 78H572V196H336Z" f="#241769" /><P d={dots(346, 92, 220, 60, 26, 1.300)} f="#c9bff5" /><P d="M336 196V164H362V150H392V170H430V142H460V166H500V152H530V172H572V196Z" f="#4a37a3" /><O x={532} y={104} r={13} f="#ffe27a" /><path d="M336 78H572V196H336ZM454 78V196" fill="none" stroke={C.i} strokeWidth="6" />
    <P d="M96 208H420V217H96Z" f="d" /><P d="M108 217H118V262H108ZM398 217H408V262H398Z" f="d" />
    <Man x={all ? 480 : 196} s={0.56} skin="b" hair="tail" hc="n" top={all ? 'h' : 'm'} coat={all} low="n" look={all ? 'smile' : n * 2 > total ? 'calm' : 'sad'} l={[[-46, -186], [-30, -150]]} r={[[46, -186], [30, -150]]} />
    <S d="M96 208H420V217H96Z" f="d" sh={0} /><S d="M216 160H292V206H216Z" f="#3f4a68" sh={0} /><P d="M221 165H287V200H221Z" f={all ? '#241769' : '#d6e6ff'} />{!all && <P d="M227 171H264V174H227ZM227 178H278V181H227ZM227 185H272V188H227Z" f="q" />}<P d="M246 206H262V210H246Z" f="n" />
    {Array.from({ length: total - n }, (_, i) => <Sheet key={i} x={344 + (i % 2) * 5} y={204 - i * 7} />)}<O x={128} y={176} r={34} f="#ffe27a" o={all ? 0 : 0.25} /><path d="M128 206V176L144 160" fill="none" stroke={C.n} strokeWidth="4" /><P d="M132 150L160 166L148 180L126 166Z" f={all ? 'q' : 'l'} />
  </>
);
/** Somebody looks at the stars; the words appear in the sky, one by one. */
const Stars: BandArt = ({ n, total, all }) => {
  const at: [number, number][] = [[286, 176], [324, 128], [384, 112], [430, 150], [488, 104], [548, 136], [574, 188], [520, 200]].slice(0, total) as [number, number][];
  return (
    <>
      <path d="M0 250H600V262H0Z" fill="#5d6b8c" /><path d={at.slice(0, Math.max(n, 1)).map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')} fill="none" stroke="#8471dc" strokeWidth="2.500" strokeDasharray="1 6" strokeLinecap="round" />{all && <path d={`${at.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')}Z`} fill="#ffe27a" opacity=".4" />}
      {at.map(([x, y], i) => <P key={x} d={star(x, y, i < n ? 13 : 5, 4, 0.32)} f={i < n ? '#d99a2b' : '#b7abe6'} />)}
      <Man x={122} y={252} s={0.58} skin="d" hair="crop" top="z" low="p" look={all ? 'smile' : 'oh'} l={[[-44, -192], [-32, -152]]} r={[[46, -212], [40, -250]]} rh="hold" /><g transform="translate(196 118) rotate(-28)"><S d="M-52 -10H14V10H-52Z" f="r" sh={0} /><S d="M14 -13H50V13H14Z" f="h" sh={0} /><P d="M46 -15H54V15H46ZM-58 -7H-52V7H-58Z" f="x" /></g><path d="M198 124L176 252M198 124L200 252M198 124L224 252" stroke={C.d} strokeWidth="5" strokeLinecap="round" />
    </>
  );
};
const CAT = 'M-12 0Q-16 -24 -4 -30L-8 -44L0 -38Q5 -40 10 -38L16 -45L15 -30Q18 -20 14 0Z';
/** The cats of the roof: they sit down in order. */
const Cats: BandArt = ({ n, total, all }) => (
  <>
    <P d="M0 262V226H600V262Z" f="#5d6b8c" /><P d="M0 222H600V230H0Z" f="#8d9bbd" /><P d={Array.from({ length: 15 }, (_, i) => `M${10 + i * 42} 230h3v32h-3Z`).join('')} f="#3f4a68" /><O x={520} y={118} r={34} f="#ffe27a" /><P d="M520 84A34 34 0 0 1 520 152A42 42 0 0 0 520 84Z" f="#f5c94f" />
    <P d="M30 222V152H88V222Z" f="#a34a33" /><P d="M59 152H88V222H59Z" f="n" o={0.2} /><P d="M24 146H94V155H24Z" f="#e08a5f" />
    {Array.from({ length: total }, (_, i) => { const on = i < n, k = total < 4 ? 118 : 80; return <Go key={i} x={on ? 164 + i * k : 176 + i * k} y={on ? 222 : 240} t={0.6}><g transform={on ? undefined : 'rotate(20) scale(.95)'}><path d={on ? 'M10 -4Q26 -2 24 -20Q23 -28 29 -30' : 'M10 -4Q28 -8 34 6'} fill="none" stroke={['#0d0a2c', '#c0573a', '#8b9ab5'][i % 3]} strokeWidth="5" strokeLinecap="round" /><P d={CAT} f={['#0d0a2c', '#c0573a', '#8b9ab5'][i % 3]} /><O x={0} y={-32} r={2.200} f="#ffe27a" /><O x={9} y={-32} r={2.200} f="#ffe27a" /></g></Go>; })}
    <If on={all}><P d={star(486, 82, 7, 4, 0.3) + star(566, 96, 6, 4, 0.3) + star(462, 130, 5, 4, 0.3)} f="#d99a2b" /></If>
  </>
);
/** What was said, and what was heard. */
const Heard: BandArt = () => (
  <>
    <Man x={172} s={0.58} skin="b" hair="bun" hc="n" top="y" skirt="n" look="smile" l={[[-44, -194], [-32, -154]]} r={[[52, -210], [84, -212]]} rh="open" /><Man x={440} s={0.58} skin="a" hair="bald" hc="d" top="m" low="n" look="oh" l={[[-48, -212], [-24, -246]]} lh="open" r={[[44, -190], [34, -150]]} />
    <g transform="translate(262 122)"><S d="M-24 -4Q-24 -16 -10 -13Q0 -8 10 -13Q24 -16 24 -4Q22 11 9 9Q2 7 0 3Q-2 7 -9 9Q-22 11 -24 -4Z" f="h" sh={3} /><P d="M-17 -3Q-12 -9 -5 -3Q-11 3 -17 -3ZM17 -3Q12 -9 5 -3Q11 3 17 -3Z" f="i" /></g><path d="M296 122H352M344 114L354 122L344 130" fill="none" stroke={C.p} strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="7 7" />
  </>
);
export const BANDS11: Record<string, BandArt> = { chemist: Chemist, balcony: Balcony, office: Office, stars: Stars, cats: Cats, heard: Heard };
