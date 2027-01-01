// 7. Le cabinet des temps: the little scenes of its exercises.
import { Folk } from '../folk';
import { At, C, L, O, P, S, star } from '../kit';
import { Tag } from '../letters';
import { OliveFigure } from '../people';
import { Clock, Twin } from '../rooms/temps';
import { Go, If, Man, type BandArt } from './kit';

const Face = ({ x, y, r, h, m }: { x: number; y: number; r: number; h: number; m: number }) => <g transform={`translate(${x} ${y})`}><O r={r} f="x" sh={2} /><O r={r * 0.88} f="i" />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M0 ${-r * 0.8}V${-r * 0.66}`} stroke={C.d} strokeWidth={i % 3 ? r * 0.04 : r * 0.08} />)}<g className="mq-go" style={{ transform: `rotate(${h}deg)` }}><path d={`M0 ${r * 0.08}V${-r * 0.42}`} stroke={C.n} strokeWidth={r * 0.1} strokeLinecap="round" /></g><g className="mq-go" style={{ transform: `rotate(${m}deg)` }}><path d={`M0 ${r * 0.08}V${-r * 0.64}`} stroke={C.r} strokeWidth={r * 0.07} strokeLinecap="round" /></g><O r={r * 0.08} f="n" /></g>;
/** Every answer opens a clock. */
const Cuckoo: BandArt = ({ n, total, all }) => {
  const out = ['chat', 'pain', 'lit', 'dent', 'main', 'or', 'four', 'coin'];
  return <>{Array.from({ length: total }, (_, i) => { const x = 46 + i * (508 / Math.max(total - 1, 1)), s = Math.min(1, 7.4 / total) * 0.94, open = i < n; return <g key={i} transform={`translate(${x} ${260 - 44 * s - (i % 2 ? 60 * s : 6)}) scale(${s}) translate(-50 -56)`}><Clock k={(i * 5) % 12}><O x={50} y={56} r={25} f="x" /><O x={50} y={56} r={22} f={open ? 'n' : 'i'} />{!open && <><path d="M50 56V41M50 56L42 48" stroke={C.n} strokeWidth="3" strokeLinecap="round" /></>}</Clock><Go x={50} y={open ? 48 : 56} s={open ? 0.95 : 0.01} t={0.5}><O r={25} f="ml" /><g transform="scale(.68)"><Twin of={out[i % 8]} /></g></Go></g>; })}<If on={all}><P d={star(300, 92, 7, 4, 0.3)} f="x" /></If></>;
};
/** An island where nobody lives; then somebody comes, and somebody else. */
const Island: BandArt = ({ n, total, all }) => (
  <>
    <P d="M-300 240Q-280 234 -260 240T-220 240T-180 240T-140 240T-100 240T-60 240T-20 240T20 240T60 240T100 240T140 240T180 240T220 240T260 240T300 240T340 240T380 240T420 240T460 240T500 240T540 240T580 240T620 240T660 240T700 240T740 240T780 240T820 240T860 240T900 240V262H-300Z" f="#8cc6d6" />
    <P d="M70 244Q110 206 200 212Q300 192 400 210Q500 206 540 244Z" f="l" /><P d="M70 244Q110 206 200 212Q240 204 300 203Q200 222 130 244Z" f="x" o={0.4} />
    <path d="M470 214Q478 170 462 132" fill="none" stroke={C.d} strokeWidth="9" strokeLinecap="round" /><P d="M462 134Q430 112 404 138Q432 128 460 138ZM462 134Q440 96 408 104Q440 108 462 138ZM462 134Q476 94 512 100Q480 108 464 138ZM462 134Q500 116 520 146Q494 130 462 138Z" f="md" /><O x={456} y={140} r={5} f="d" /><O x={467} y={142} r={5} f="d" />
    {Array.from({ length: total }, (_, i) => <Go key={i} x={i < n ? 160 + i * (270 / total) : 960} y={i < n ? 216 - Math.sin((i / total) * 3) * 8 : 240} t={0.8}>{i === 0 ? <g transform="translate(-20 0)"><S d="M-26 4V-34H26V4Z" f="i" /><P d="M-34 -34L0 -62L34 -34Z" f="r" /><P d="M-7 -20H7V4H-7Z" f="md" /><P d="M12 -26H21V-15H12Z" f="p" /></g> : <At s={0.4}><Folk skin={(['a', 'd', 'b', 'c'] as const)[i % 4]} hair={(['bun', 'crop', 'curly', 'long'] as const)[i % 4]} hc={['x', 'n', 'n', 'w'][i % 4]} top={['h', 'm', 'z', 'r'][i % 4]} skirt={i % 2 ? undefined : 'y'} look="smile" r={[[44, -214], [60, -256]]} rh="open" l={[[-40, -190], [-32, -152]]} /></At>}</Go>)}
    {!n && <Tag t="?" x={300} y={150} h={36} f={C.x} />}{all && <P d={star(140, 110, 8, 5)} f="x" />}
  </>
);
/** One floor for every answer. */
const Stairs: BandArt = ({ n, total, all }) => {
  const w = 300 / total, h = 66 / total;
  return (
    <>
      {Array.from({ length: total }, (_, i) => <S key={i} d={`M${150 + i * w} 260V${260 - (i + 1) * h}H470V260Z`} f={i % 2 ? 'x' : 'l'} sh={0} />)}<S d="M450 194H560V260H450Z" f="z" sh={0} /><S d="M476 134H536V194H476Z" f="i" sh={0} /><P d="M488 142H524V194H488Z" f={all ? 'l' : 'md'} /><O x={517} y={170} r={2.500} f="l" /><P d="M466 134L506 108L546 134Z" f="r" />
      <Go x={n ? 150 + (n - 0.5) * w : 96} y={260 - n * h} t={0.7}><g transform="scale(.36)"><Man x={0} y={0} s={1} skin="b" hair="tail" hc="n" top="h" low="y" low2="p" look="smile" l={[[-40, -190], [-34, -146]]} r={[[42, -188], [44, -140]]} rh="hold" /><S d="M28 -138H60V-90H28Z" f="x" /></g></Go>
    </>
  );
};
/** Through the town, up to the right door. */
const Walk: BandArt = ({ n, total, all }) => (
  <>
    <P d="M-300 252H900V260H-300Z" f="k" />
    <path d="M40 252V150Q40 118 66 122M116 252V150Q116 118 90 122" fill="none" stroke={C.md} strokeWidth="6" strokeLinecap="round" /><S d="M42 144H114V164H42Z" f="l" /><Tag t="METRO" x={78} y={148} h={13} f={C.w} />
    <S d="M208 252V128H330V252Z" f="i" sh={0} /><P d="M200 128L214 110H324L338 128Z" f="y" /><Tag t="MAIRIE" x={269} y={134} h={13} f={C.w} /><P d="M220 158h16v24h-16ZM246 158h16v24h-16ZM276 158h16v24h-16ZM302 158h16v24h-16ZM220 196h16v24h-16ZM302 196h16v24h-16Z" f="z" /><P d="M254 202H284V252H254Z" f="w" />
    <S d="M400 252V150H470V252Z" f="b" sh={0} /><P d="M394 172H476L468 188H402Z" f="r" /><Tag t="PAIN" x={435} y={155} h={12} f={C.w} /><P d="M408 194H440V230H408Z" f="#fff3c4" /><P d="M447 198H464V252H447Z" f="d" />
    <S d="M474 252V104H566V252Z" f="i" sh={0} /><P d="M468 104L482 88H558L572 104Z" f="r" /><P d="M486 118h18v24h-18ZM536 118h18v24h-18Z" f="z" /><P d="M474 150H566V198H474Z" f={all ? 'l' : 'i'} /><P d="M486 160h18v26h-18ZM536 160h18v26h-18Z" f={all ? '#fffaf0' : 'z'} /><P d="M509 206H531V252H509Z" f="md" />
    <Go x={86 + (n / total) * 424} y={258} t={1}><g transform="scale(.42)"><OliveFigure mood={all ? 'laugh' : 'calm'} l={[[-46, -194], [-34, -156]]} r={[[48, -206], [66, -238]]} rh={all ? 'open' : 'point'} /></g></Go>
  </>
);
/** From eleven to midnight. */
const Midnight: BandArt = ({ n, total, all }) => (
  <>
    <S d="M236 260V150Q236 74 300 74Q364 74 364 150V260Z" f="y" /><P d="M300 74Q364 74 364 150V260H300Z" f="n" o={0.18} /><P d="M226 250H374V260H226Z" f="x" /><Face x={300} y={146} r={56} h={330 + (n / total) * 30} m={(n / total) * 360} />
    <L d="M286 214L300 236L314 214" s="l" w={3} />
    <At x={120} y={260} s={0.57}><OliveFigure mood={all ? 'oh' : 'calm'} l={[[-46, -194], [-34, -156]]} r={[[50, -214], [74, -238]]} rh="point" /></At><Man x={486} s={0.57} skin="c" hair="long" hc="n" top="l" skirt="w" look={all ? 'oh' : n > total / 2 ? 'smile' : 'shut'} l={all ? [[-52, -220], [-66, -262]] : [[-40, -190], [-30, -152]]} lh={all ? 'open' : 'rest'} r={[[40, -190], [30, -152]]} />
    {all && <P d={star(222, 96, 8, 4, 0.3) + star(384, 100, 9, 4, 0.3) + star(398, 140, 6, 4, 0.3) + star(206, 138, 6, 4, 0.3)} f="x" />}
  </>
);
export const BANDS7: Record<string, BandArt> = { cuckoo: Cuckoo, island: Island, stairs: Stairs, walk: Walk, midnight: Midnight };
