// 4. Le salon: the little scenes of its exercises.
import { At, bars, C, dots, L, O, P, S, star } from '../kit';
import { BarnabeFigure, GUEST_HEADS, OliveFigure, type Guest } from '../people';
import { Portrait } from '../rooms/salon';
import { Go, Man, type BandArt } from './kit';

/** Barnabé hangs his collection. */
const Hang: BandArt = ({ n, total, all }) => (
  <>
    <S d="M150 88H600V94H150Z" f="x" /><L d="M52 260L74 116M112 260L94 116" s="d" w={5} />{[0, 1, 2, 3].map(i => <L key={i} d={`M${57 + i * 5} ${228 - i * 32}H${107 - i * 4}`} s="d" w={4} />)}
    <At x={84} y={228} s={0.48}><BarnabeFigure mood={all ? 'laugh' : 'smile'} l={[[-54, -192], [-40, -152]]} r={[[56, -224], [92, -252]]} rh="hold"><P d="M88 -286H108V-272H88ZM95 -272H101V-240H95Z" f="n" /></BarnabeFigure></At>
    {['sympathique.b', 'gentil.b', 'large.b', 'celibataire.b', 'mondain.b', 'versatile.b'].slice(0, total).map((k, i) => { const x = 170 + i * 70; return <g key={k}><P d={`M${x + 28} 106h4v6h-4Z`} f="n" /><Go x={x} y={i < n ? 126 : 300} t={0.7}><path d="M10 4L31 -18L52 4" fill="none" stroke={C.x} strokeWidth="1.500" /><At s={0.56}><Portrait of={k} k={i} /></At></Go></g>; })}
  </>
);
/** The sofa: there is always room for one more. */
const Sofa: BandArt = ({ n, total, all }) => {
  const who: Guest[] = ['hibou', 'lune', 'renard', 'citron', 'zebre', 'coq'];
  return (
    <>
      <S d="M120 260V160Q120 132 150 132H450Q480 132 480 160V260Z" f="h" /><P d="M300 132H450Q480 132 480 160V260H300Z" f="n" o={0.12} />{Array.from({ length: 10 }, (_, i) => <O key={i} x={150 + i * 33.4} y={154} r={3} f="w" />)}
      {who.slice(0, total).map((g, i) => { const w = 320 / total, H = GUEST_HEADS[g], x = 140 + i * w + w / 2; return <Go key={g} x={x} y={i < n ? 0 : 160} t={0.6}><S d={`M-30 262V206Q-30 188 -12 186H12Q30 188 30 206V262Z`} f={['d', 'y', 'k', 'i', 'n', 'x'][i]} /><At y={162} s={0.72}><H /></At></Go>; })}
      <S d="M100 260V196Q100 178 122 178Q144 178 144 196V260ZM456 260V196Q456 178 478 178Q500 178 500 196V260Z" f="r" /><S d={`M140 ${all ? 238 : 226}H460V262H140Z`} f="h" sh={-2} />
      <Man x={556} s={0.56} flip skin="c" hair="bun" top="l" skirt="w" look={all ? 'oh' : 'calm'} l={[[-44, -196], [-36, -164]]} r={[[44, -196], [30, -168]]} />
    </>
  );
};
/** One listens at the wall; on the other side, somebody laughs a little louder each time. */
const Wall: BandArt = ({ n, total, all }) => (
  <>
    <S d="M262 70H292V260H262Z" f="k" /><P d={Array.from({ length: 10 }, (_, j) => `M262 ${76 + j * 19}h30v2h-30ZM${j % 2 ? 272 : 282} ${78 + j * 19}h2v17h-2Z`).join('')} f="d" o={0.5} />
    <At x={196} y={260} s={0.6}><OliveFigure mood={all ? 'laugh' : 'doubt'} l={[[-50, -190], [-34, -156]]} r={[[62, -232], [82, -262]]} rh="flat"><P d="M58 -286L108 -296V-262L58 -272Z" f="z" o={0.8} /><P d="M58 -286L108 -296V-291L58 -282Z" f="i" /></OliveFigure></At>
    {Array.from({ length: total }, (_, i) => { const on = i < n; return <Man key={i} x={344 + i * (220 / total)} s={0.54} skin={(['d', 'a', 'b', 'c'] as const)[i % 4]} hair={(['bun', 'crop', 'long', 'curly', 'short', 'tail'] as const)[i % 6]} hc={['n', 'x', 'w', 'n', 'd', 'l'][i % 6]} top={['h', 'y', 'l', 'm', 'r', 'z'][i % 6]} skirt={i % 2 ? undefined : 'w'} look={on ? 'smile' : 'shut'} l={on ? [[-40, -200], [-20, -222]] : [[-38, -188], [-30, -150]]} r={on ? [[42, -200], [24, -176]] : [[38, -188], [30, -150]]} />; })}
    <P d={Array.from({ length: n }, (_, i) => star(330 + i * (220 / total), 84, 5, 4, 0.3)).join('')} f="l" />
  </>
);
/** The armchair that is too wide for the door. */
const Door: BandArt = ({ n, total, all }) => {
  const x = all ? 470 : 150 + (n / total) * 118;
  return (
    <>
      <S d="M330 74H346V260H330Z" f="d" /><P d="M346 74H600V260H346Z" f="#f6e3ea" /><S d="M322 66H600V82H322Z" f="d" /><P d={bars(360, 82, 190, 178, 32, 14)} f="#f0d3de" />
      <Go x={x} y={260} t={0.9}>
        <S d="M-54 -14V-92Q-54 -124 -22 -124H34Q66 -124 66 -92V-14Z" f="y" /><P d="M6 -124H34Q66 -124 66 -92V-14H6Z" f="n" o={0.17} /><P d={dots(-40, -110, 92, 40, 24, 2.600)} f="l" /><S d="M-70 -12V-58Q-70 -74 -55 -74Q-40 -74 -40 -58V-12ZM52 -12V-58Q52 -74 67 -74Q82 -74 82 -58V-12Z" f="p" /><S d="M-42 -14V-44H54V-14Z" f="z" /><P d="M-60 -12H-52V0H-60ZM64 -12H72V0H64Z" f="d" />
        <Man x={-104} y={0} s={0.56} skin="d" hair="crop" top="h" low="n" low2="n" look={all ? 'smile' : 'shut'} l={[[-4, -206], [36, -190]]} r={[[60, -204], [70, -180]]} lh="flat" rh="flat" tilt={8} />
      </Go>
      {all && <P d={star(300, 96, 7, 4, 0.3) + star(318, 118, 5, 4, 0.3)} f="l" />}
    </>
  );
};
/** A decent man goes to meet a lion. */
const Lion: BandArt = ({ n, total, all }) => (
  <>
    <S d="M392 236H560V260H392Z" f="r" /><P d={bars(396, 236, 125, 24, 26, 12)} f="i" /><P d="M392 236H560V239H392Z" f="l" />
    <g transform="translate(476 236)">
      <path d="M54 -16Q90 -20 84 -58" fill="none" stroke={C.x} strokeWidth="7" strokeLinecap="round" /><O x={84} y={-62} r={9} f="d" /><S d="M-30 0V-40Q-26 -70 10 -72Q56 -70 58 -20V0Z" f="x" /><P d="M20 -72Q56 -70 58 -20V0H26Q40 -30 20 -72Z" f="d" o={0.35} /><S d="M-34 0V-10H-8V0ZM30 0V-10H60V0Z" f="l" sh={1} />
      <P d={star(-16, -84, 46, 14, 0.78)} f="d" /><O x={-16} y={-84} r={27} f="x" sh={1} /><O x={-36} y={-108} r={7} f="x" /><O x={4} y={-108} r={7} f="x" /><O x={-26} y={-89} r={3.200} f="n" /><O x={-6} y={-89} r={3.200} f="n" /><P d="M-22 -81H-10L-16 -74Z" f="n" />{all ? <path d="M-28 -72Q-22 -64 -16 -72Q-10 -64 -4 -72" fill="none" stroke={C.n} strokeWidth="2.600" strokeLinecap="round" /> : <><P d="M-30 -72Q-16 -64 -2 -72Q-4 -54 -16 -54Q-28 -54 -30 -72Z" f="n" /><P d="M-26 -71L-23 -64L-20 -70ZM-12 -70L-9 -64L-6 -71Z" f="i" /></>}
      {all && <><S d="M-16 -44l-20 -9v18ZM-16 -44l20 -9v18Z" f="h" sh={1} /><O x={-16} y={-44} r={5} f="r" /></>}
    </g>
    <Go x={70 + (n / total) * 280} y={260} t={0.9}><Man x={0} y={0} s={0.58} skin="b" hair="bald" hc="j" top="md" low="d" low2="n" look="smile" l={[[-42, -188], [-34, -150]]} r={[[46, -196], [66, -166]]} rh="hold"><S d="M62 -154L72 -154L96 -196L84 -200Z" f="#e8b458" /><P d="M-22 -290Q-20 -312 0 -312Q20 -312 22 -290L30 -286H-22Z" f="x" /></Man></Go>
    <P d={Array.from({ length: total }, (_, i) => star(100 + i * (280 / total), 252, 3.500, 5)).join('')} f="k" />
  </>
);
export const BANDS4: Record<string, BandArt> = { hang: Hang, sofa: Sofa, wall: Wall, door: Door, lion: Lion };
