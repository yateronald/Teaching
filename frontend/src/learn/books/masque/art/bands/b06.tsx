// 6. La salle des verbes: the little scenes of its exercises.
import { C, L, O, P, S, star } from '../kit';
import { Tag } from '../letters';
import { BarnabeFigure } from '../people';
import { Go, Man, type BandArt } from './kit';

const SKINS = ['c', 'a', 'd', 'b'] as const, HAIR = ['curly', 'tail', 'crop', 'long', 'bun', 'short'] as const;
/** Everybody takes the hand of the one in front. */
const Conga: BandArt = ({ n, total, all }) => (
  <>
    <P d={Array.from({ length: 24 }, (_, i) => star(-10 + i * 27, 88 + ((i * 37) % 22), i % 3 ? 3 : 5, i % 2 ? 4 : 5)).join('')} f="b" o={0.6} />
    <Go x={96 + (n / total) * 330} y={260} t={0.9}><g transform="scale(.57)"><BarnabeFigure mood={all ? 'laugh' : 'smile'} l={[[-52, -214], [-78, -206]]} lh="open" r={[[56, -232], [70, -276]]} rh="open" /></g></Go>
    {Array.from({ length: total }, (_, i) => <Go key={i} x={i < n ? 96 + (n / total) * 330 - (i + 1) * 58 : -90 - i * 14} y={260 - (i < n && i % 2 && !all ? 5 : 0)} t={0.9}><Man x={0} y={0} s={i % 2 ? 0.52 : 0.55} skin={SKINS[i % 4]} hair={HAIR[i % 6]} hc={['n', 'x', 'n', 'w', 'k', 'd'][i % 6]} top={['h', 'l', 'm', 'z', 'r', 'y'][i % 6]} skirt={i % 2 ? undefined : ['w', 'r', 'md'][(i / 2) % 3]} look="smile" l={[[-40, -196], [-28, -156]]} r={[[44, -222], [82, -224]]} rh="flat" /></Go>)}
  </>
);
/** Lights, camera… */
const Film: BandArt = ({ n, total, all }) => (
  <>
    {Array.from({ length: total }, (_, i) => { const x = 330 + (i * 220) / Math.max(total - 1, 1); return <g key={i}>{i < n && <P d={`M${x} 98L${x - 44} 260H${x + 30}Z`} f="l" o={0.32} />}<P d={`M${x - 1.500} 60h3v26h-3Z`} f="d" /><g transform={`translate(${x} 90) rotate(12)`}><S d="M-10 -10H10L13 10H-13Z" f="n" /><P d="M-13 10H13V13H-13Z" f={i < n ? 'l' : 'q'} /></g></g>; })}
    <Man x={396} s={0.56} skin="d" hair="bun" top="r" skirt="w" look={all ? 'smile' : 'calm'} l={[[-46, -206], [-70, -236]]} lh="open" r={[[42, -196], [30, -154]]} /><Man x={474} s={0.58} skin="a" hair="short" hc="x" top="y" coat look={all ? 'smile' : 'calm'} l={[[-44, -200], [-64, -222]]} lh="open" r={[[42, -190], [36, -150]]} />
    <L d="M210 186L184 260M210 186V260M210 186L238 260" s="d" w={4.500} /><S d="M176 142H242V184H176Z" f="n" /><O x={192} y={132} r={15} f="n" sh={1} /><O x={222} y={130} r={17} f="n" sh={1} /><O x={192} y={132} r={5} f="k" /><O x={222} y={130} r={6} f="k" /><S d="M242 150L262 144V182L242 176Z" f="q" sh={1} /><O x={184} y={176} r={3} f={n ? 'h' : 'q'} />
    <Man x={104} s={0.57} skin="b" hair="long" hc="n" top="m" scarf="l" look={all ? 'smile' : 'calm'} l={[[-42, -190], [-20, -160]]} r={[[48, -214], [84, -222]]} rh="point" />
  </>
);
/** Louder and louder. */
const Shout: BandArt = ({ n, total, all }) => (
  <>
    <Man x={92} s={0.58} skin="c" hair="tail" top="h" skirt="w" look={n ? 'oh' : 'calm'} l={[[-34, -206], [6, -238]]} r={[[46, -222], [30, -250]]} lh="hold" rh="hold"><g transform="translate(14 -262) rotate(-8)"><S d="M0 -7H16L58 -28V28L16 7H0Z" f="l" /><P d="M58 -28H64V28H58Z" f="x" /></g></Man>
    {Array.from({ length: total }, (_, i) => <Go key={i} x={i < n ? 190 + i * (230 / total) : 150} y={122} s={i < n ? 1 : 0.01} t={0.5}><path d={`M0 ${-13 - i * 5}q${14 + i * 3} ${13 + i * 5} 0 ${26 + i * 10}`} fill="none" stroke={C.r} strokeWidth="6" strokeLinecap="round" /></Go>)}
    <Man x={506} s={0.58} skin="a" hair="crop" hc="k" top="y" look={all ? 'sad' : n ? 'oh' : 'shut'} l={n >= total / 2 ? [[-50, -238], [-22, -268]] : [[-42, -188], [-36, -150]]} r={n >= total / 2 ? [[50, -238], [22, -268]] : [[42, -188], [36, -150]]} />
  </>
);
/** The last call: he has already left. */
const Leave: BandArt = ({ n, total, all }) => (
  <>
    <S d="M24 82H168V260H24Z" f="i" sh={0} /><P d="M24 82H168V92H24Z" f="r" /><P d="M52 128H118V260H52Z" f="n" /><P d={all ? 'M52 128H118V260H52Z' : 'M52 128L78 138V268L52 260Z'} f="md" /><O x={all ? 108 : 72} y={200} r={3} f="l" /><Tag t="BUREAU" x={96} y={102} h={15} f={C.w} />
    <Go x={142 + (n / total) * 330} y={260} t={1}><g transform="scale(.58)"><Man x={0} y={0} s={1} skin="b" hair="short" top="x" coat scarf="h" look="smile" l={[[-44, -196], [-34, -152]]} r={[[42, -190], [44, -142]]} rh="hold" /><S d="M22 -140H70V-96H22Z" f="d" /><P d="M42 -148H50V-140H42Z" f="d" /></g></Go>
    <P d="M556 260V96H562V260Z" f="n" /><S d="M530 84H588V118H530Z" f="y" /><Tag t="GARE" x={559} y={92} h={17} f={C.i} />{all && <P d={star(505, 100, 8, 4, 0.3)} f="x" />}
  </>
);
/** The last bricks. */
const Bricks: BandArt = ({ n, total, all }) => {
  const put = Math.round((n / total) * 24);
  return (
    <>
      {Array.from({ length: 24 }, (_, i) => { const row = Math.floor(i / 6), x = 226 + (i % 6) * 50 + (row % 2 ? 25 : 0) - 12; return <Go key={i} x={x} y={i < put ? 260 - row * 24 : 20} t={0.4 + (i % 6) * 0.07}><S d="M0 -22H47V-1H0Z" f={['r', 'h', 'w'][(i * 5 + row) % 3]} sh={1} /></Go>; })}
      <Man x={138} s={0.58} skin="c" hair="crop" top="m" low="y" low2="p" look={all ? 'smile' : 'calm'} l={[[-42, -192], [-30, -152]]} r={[[48, -210], [82, -222]]} rh="hold"><P d="M-22 -288Q-20 -308 0 -308Q20 -308 22 -288ZM-26 -288H28V-283H-26Z" f="l" /><P d="M78 -232L112 -240L118 -226L84 -218Z" f="k" /></Man>
      <S d="M44 260V226H104V260Z" f="d" /><P d="M48 230H100V236H48Z" f="k" />{all && <g transform="translate(372 164)"><S d="M-34 0H34V-6H-34Z" f="md" sh={0} />{[-24, -8, 8, 24].map((x, i) => <g key={x}><path d={`M${x} -6V-22`} stroke={C.md} strokeWidth="2.500" /><O x={x} y={-26} r={7} f={['h', 'l', 'b', 'x'][i]} /></g>)}</g>}
    </>
  );
};
/** Shoes after a ball. Every answer mends one. */
const Shoes: BandArt = ({ n, total, all }) => (
  <>
    <Man x={74} s={0.58} skin="d" hair="bald" hc="i" top="y" look={all ? 'smile' : 'calm'} l={[[-42, -190], [-10, -170]]} r={[[46, -200], [66, -178]]} rh="hold"><S d="M-24 -196H24L30 -92H-30Z" f="d" /><P d="M60 -186H100V-174H60Z" f="k" /><P d="M96 -192H110V-168H96Z" f="q" /></Man>
    <P d="M150 196H576V204H150Z" f="x" /><P d="M162 204H170V260H162ZM556 204H564V260H556Z" f="d" />
    {Array.from({ length: total }, (_, i) => { const x = 188 + i * (350 / total), ok = i < n; return <g key={i} transform={`translate(${x} 196)`}><S d="M0 -40H22Q24 -24 40 -20Q60 -16 60 -6V-4H0Z" f={ok ? ['h', 'm', 'z', 'l', 'r', 'y'][i % 6] : 'k'} sh={1} /><P d={ok ? 'M0 -4H60V2H0Z' : 'M0 -4H60V2H42L38 -2L32 2H0Z'} f="d" />{!ok && <><P d="M40 -16Q50 -18 52 -10Q46 -6 38 -9Z" f="n" /><P d="M42 2L60 1L56 8L46 8Z" f="d" /></>}{ok && <P d={star(12, -52, 6, 4, 0.3)} f="x" />}</g>; })}
  </>
);
export const BANDS6: Record<string, BandArt> = { conga: Conga, film: Film, shout: Shout, leave: Leave, bricks: Bricks, shoes: Shoes };
