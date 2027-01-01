// 5. Le bureau: the little scenes of its exercises.
import { At, C, L, O, P, S, star } from '../kit';
import { Tag } from '../letters';
import { GuestFigure } from '../people';
import { Go, Man, type BandArt } from './kit';

/** The trainee carries the files. Nobody will see their face any more. */
const Pile: BandArt = ({ n, total, all }) => (
  <>
    <Man x={210} s={0.58} skin="c" hair="curly" top="m" low="p" low2="n" look={all ? 'oh' : 'smile'} l={[[-8, -192], [40, -190]]} r={[[46, -186], [84, -184]]} lh="flat" rh="flat" />
    {Array.from({ length: total }, (_, i) => <Go key={i} x={i < n ? 246 + (i % 2) * 4 - 2 : 470 + (i % 3) * 14 - 10} y={i < n ? 146 - i * (76 / total) : 250 - (total - 1 - i) * 12} r={i < n && all && i > total - 3 ? 5 : 0} t={0.6}><S d="M-32 0V-8H-12L-9 -11H8L10 -8H32V0Z" f={['l', 'h', 'z', 'x', 'i', 'r', 'y', 'b'][i % 8]} sh={1.200} /><P d="M-24 -5H-4V-3H-24Z" f="n" o={0.4} /></Go>)}
    <S d="M400 252H560V260H400Z" f="d" />
    <At x={84} y={260}><S d="M-26 0V-92H26V0Z" f="x" /><P d="M0 -92H26V0H0Z" f="n" o={0.14} />{[-84, -55, -26].map(y => <g key={y}><P d={`M-20 ${y}h40v22h-40Z`} f="d" /><P d={`M-7 ${y + 9}h14v4h-14Z`} f="l" /></g>)}<P d="M0 -92Q-14 -112 -24 -114Q-8 -120 0 -104Q4 -126 18 -128Q10 -112 4 -92Z" f="md" /></At>
  </>
);
/** The train that was late. */
const Train: BandArt = ({ n, total, all }) => (
  <>
    <P d="M-300 252H900V256H-300ZM-300 257H900V260H-300Z" f="d" />
    <Go x={660 - (n / total) * 420} y={252} t={1.2}>
      <S d="M0 0V-86Q0 -98 14 -98H100V0Z" f="r" /><P d="M100 -98H400V0H100Z" f="r" /><P d="M0 -34H400V-24H0Z" f="l" /><P d="M12 -84H62V-52H8V-76Q8 -84 12 -84Z" f="p" /><P d="M22 -84H32L20 -52H10Z" f="#fff" o={0.25} />{[120, 176, 232, 288, 344].map(x => <P key={x} d={`M${x} -80h40v28h-40Z`} f="#ffe9a8" />)}<P d="M75 -90H96V-2H75Z" f="w" /><O x={13} y={-14} r={6} f="l" /><P d="M0 -4H400V0H0Z" f="n" />{[36, 72, 150, 190, 270, 310, 372].map(x => <O key={x} x={x} y={0} r={9} f="n" />)}
    </Go>
    <P d="M116 260V84H122V260Z" f="n" /><O x={119} y={98} r={25} f="n" sh={2} /><O x={119} y={98} r={20} f="i" /><g transform={`rotate(${n * 24} 119 98)`}><P d="M118 98H120V82H118Z" f="r" /></g><P d="M119 97H132V99.500H119Z" f="n" /><O x={119} y={98} r={2.500} f="n" />
    <Man x={58} s={0.56} skin="b" hair="short" top="y" coat look={all ? 'smile' : n > total / 2 ? 'calm' : 'sad'} l={[[-40, -190], [-30, -152]]} r={[[44, -196], [10, -184]]} rh="flat" />
  </>
);
/** The scales of justice: each right answer weighs. */
const Scales: BandArt = ({ n, total, all }) => {
  const a = 14 - (n / total) * 28;
  return (
    <>
      <S d="M276 260V246H344V260Z" f="x" /><P d="M306 246V92H314V246Z" f="x" /><O x={310} y={90} r={8} f="l" sh={1.500} />
      <g style={{ transform: `translate(310px, 104px) rotate(${-a}deg)` }} className="mq-go"><P d="M-130 -3H130V3H-130Z" f="x" /></g>
      {[-1, 1].map(k => <Go key={k} x={310 + k * 128} y={104 - k * a * 2.2} t={0.8}><L d="M0 0L-34 62M0 0L34 62" s="d" w={1.600} /><S d="M-40 62H40Q34 80 0 80Q-34 80 -40 62Z" f="l" />{k < 0 ? <g transform="translate(0 62)"><S d="M-22 0V-26H22V0Z" f="h" sh={0} /><Tag t="NON" x={0} y={-20} h={13} f={C.i} /></g> : <g transform="translate(0 62)">{Array.from({ length: n }, (_, i) => <P key={i} d={`M${-24 + (i % 3) * 17} ${-(Math.floor(i / 3) * 12)}v-10h14v10Z`} f={i % 2 ? 'md' : 'm'} />)}</g>}</Go>)}
      <Man x={92} s={0.57} skin="d" hair="bun" hc="k" top="n" coat low="n" low2="n" look={all ? 'smile' : 'calm'} scarf="i" l={[[-40, -190], [-30, -150]]} r={all ? [[56, -214], [78, -250]] : [[42, -190], [32, -152]]} rh={all ? 'point' : 'rest'} /><At x={536} y={260} s={0.55} flip><GuestFigure who="renard" /></At>
    </>
  );
};
/** A photograph of the whole office. */
const Camera: BandArt = ({ n, total, all }) => (
  <>
    <L d="M112 176L84 260M112 176L112 260M112 176L142 260" s="d" w={5} /><S d="M80 120H146V178H80Z" f="n" /><S d="M146 132L166 124V174L146 166Z" f="q" sh={1} /><O x={168} y={149} r={14} f="x" sh={1} /><O x={168} y={149} r={9} f="n" /><O x={165} y={146} r={3} f="z" /><P d="M60 116H120V182Q90 190 56 260H40Q36 180 60 116Z" f="w" />
    {all && <><P d={star(206, 96, 34, 12, 0.5)} f="l" /><P d={star(206, 96, 18, 12, 0.5)} f="#fff" /></>}
    {Array.from({ length: total }, (_, i) => <Go key={i} x={i < n ? 300 + i * (250 / total) : 650} y={260} t={0.8}><Man x={0} y={0} s={i % 2 ? 0.5 : 0.56} skin={(['a', 'd', 'b', 'c'] as const)[i % 4]} hair={(['tail', 'crop', 'bun', 'curly', 'long', 'short'] as const)[i % 6]} hc={['x', 'n', 'k', 'n', 'w', 'd'][i % 6]} top={['y', 'h', 'l', 'm', 'z', 'r'][i % 6]} skirt={i % 3 === 0 ? 'w' : undefined} look={all ? (i === 2 ? 'shut' : 'smile') : 'calm'} l={[[-38, -190], [-30, -152]]} r={[[38, -190], [30, -152]]} /></Go>)}
  </>
);
/** The rack of the post: every letter finds its place. */
const Post: BandArt = ({ n, total, all }) => (
  <>
    <S d="M190 92H540V260H190Z" f="d" />{Array.from({ length: 10 }, (_, i) => { const x = 200 + (i % 5) * 67, y = 102 + Math.floor(i / 5) * 78, on = i < Math.round((n / total) * 10); return <g key={i}><P d={`M${x} ${y}h60v68h-60Z`} f="#2a1c04" />{on && <g transform={`rotate(${(i % 3) * 5 - 5} ${x + 30} ${y + 50})`}><S d={`M${x + 8} ${y + 26}h44v32h-44Z`} f={['i', 'c', 'ml'][i % 3]} sh={1} /><path d={`M${x + 8} ${y + 26}l22 16l22 -16`} fill="none" stroke={C.k} strokeWidth="1.500" /><O x={x + 30} y={y + 42} r={3.500} f="h" /></g>}<P d={`M${x} ${y + 60}h60v8h-60Z`} f="x" /></g>; })}
    <Man x={112} s={0.58} skin="a" hair="crop" hc="x" top="y" look={all ? 'smile' : 'calm'} l={[[-44, -192], [-20, -168]]} r={[[50, -210], [84, -232]]} rh="hold"><P d="M-20 -290H20V-300Q0 -314 -20 -300ZM-24 -290H30V-285H-24Z" f="y" /><S d="M70 -262H106V-238H70Z" f="h" sh={1} /><path d="M70 -262L88 -248L106 -262" fill="none" stroke={C.i} strokeWidth="1.500" /></Man>
  </>
);
/** Hands go up in the classroom. */
const School: BandArt = ({ n, total, all }) => (
  <>
    <S d="M30 84H300V214H30Z" f="md" sh={3} /><P d="M30 84H300V89H30ZM30 209H300V214H30ZM30 84H35V214H30ZM295 84H300V214H295Z" f="x" /><Tag t="6e  5e  4e  3e" x={165} y={104} h={17} f={C.ml} /><P d={Array.from({ length: n }, (_, i) => star(74 + i * (182 / Math.max(total - 1, 1)), 164, 15, 5)).join('')} f="l" />
    {Array.from({ length: Math.max(total, 4) }, (_, i) => { const up = i < n, x = 350 + i * 62; return <g key={i}><Man x={x} y={292} s={0.5} skin={(['b', 'd', 'a', 'c'] as const)[i % 4]} hair={(['tail', 'curly', 'crop', 'long'] as const)[i % 4]} hc={['n', 'n', 'x', 'w'][i % 4]} top={['h', 'm', 'l', 'z'][i % 4]} legs={false} look={up ? 'smile' : 'calm'} l={[[-40, -200], [-24, -170]]} r={up ? [[38, -270], [40, -316]] : [[40, -200], [24, -170]]} rh={up ? 'point' : 'rest'} /><S d={`M${x - 30} 214h60v8h-60Z`} f="x" /><P d={`M${x - 26} 222h4v38h-4ZM${x + 22} 222h4v38h-4Z`} f="d" /></g>; })}
    {all && <P d={star(320, 100, 6, 4, 0.3)} f="l" />}
  </>
);
export const BANDS5: Record<string, BandArt> = { pile: Pile, train: Train, scales: Scales, camera: Camera, rack: Post, school: School };
