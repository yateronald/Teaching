// 9. Le miroir: the little scenes of its exercises.
import { C, L, O, P, S, star } from '../kit';
import { FolkHead } from '../folk';
import { Tag } from '../letters';
import { GUEST_HEADS } from '../people';
import { Car, Go, If, Man, type BandArt } from './kit';

const Talkie = ({ x, y, f = 'x' }: { x: number; y: number; f?: string }) => <><P d={`M${x + 3} ${y - 44}h4v20h-4Z`} f="n" /><S d={`M${x - 9} ${y - 26}h18v36h-18Z`} f={f} sh={1} /><P d={`M${x - 6} ${y - 21}h12v8h-12Z`} f="n" /></>;
/** Do you hear me? */
const Radio: BandArt = ({ n, total, all }) => (
  <>
    <P d="M0 262Q90 224 196 262ZM404 262Q510 224 600 262Z" f="m" /><P d="M90 262Q140 236 196 262ZM510 262Q560 236 600 262Z" f="md" />
    <Man x={96} y={246} s={0.55} skin="d" hair="bun" top="h" skirt="w" look={all ? 'smile' : n ? 'oh' : 'calm'} l={[[-42, -190], [-34, -150]]} r={[[46, -218], [30, -256]]} rh="hold"><Talkie x={34} y={-262} /></Man>
    <Man x={506} y={246} s={0.55} skin="a" hair="crop" hc="d" top="y" look={all ? 'smile' : n ? 'oh' : 'calm'} l={[[-46, -218], [-30, -256]]} lh="hold" r={all ? [[50, -226], [66, -270]] : [[42, -190], [34, -150]]} rh={all ? 'open' : 'rest'}><Talkie x={-34} y={-262} f="m" /></Man>
    {Array.from({ length: total }, (_, i) => { const x = 150 + i * (300 / Math.max(total - 1, 1)); return <Go key={i} x={x} y={122 - Math.sin((i / Math.max(total - 1, 1)) * 3.14) * 16} s={i < n ? 1 : 0.01} t={0.4}><path d="M-6 -17Q6 0 -6 17M4 -25Q21 0 4 25" fill="none" stroke={i % 2 ? C.h : C.r} strokeWidth="5" strokeLinecap="round" /></Go>; })}
  </>
);
const Carpe = GUEST_HEADS.carpe;
/** To let: three garages, sold with what is in them. */
const Garage: BandArt = ({ n, total }) => (
  <>
    <S d="M20 96H580V260H20Z" f="#b2d7e4" sh={0} /><P d="M12 86H588V98H12Z" f="#115e82" />
    {Array.from({ length: total }, (_, i) => { const w = 540 / total, x = 30 + i * w + 14, ww = w - 28, on = i < n; return <g key={i}><P d={`M${x} 126h${ww}v134h${-ww}Z`} f="#0b3042" /><g transform={`translate(${x + ww / 2} 260)`}>{i === 0 ? <g transform="translate(-58 0) scale(.64)"><Car f="h" /></g> : i === 1 ? <><S d="M-52 0V-34H-8V0ZM-2 0V-44H46V0ZM-40 -34V-64H0V-34Z" f="#c98f4f" sh={0} /><P d="M-34 -34h8v12h-8ZM18 -44h8v14h-8ZM-24 -64h8v10h-8Z" f="#f3d9ad" /></> : <g transform="translate(0 -52) scale(.62)"><S d="M-44 90Q-46 78 -26 76H26Q46 78 44 90Z" f="w" sh={0} /><Carpe /></g>}</g><g className="mq-go" style={{ transform: `translateY(${on ? -104 : 0}px)` }}>{!on && <><P d={`M${x} 126h${ww}v134h${-ww}Z`} f="b" /><P d={Array.from({ length: 6 }, (_, k) => `M${x} ${145 + k * 20}h${ww}v3h${-ww}Z`).join('')} f="#e2708f" /><P d={`M${x + ww / 2 - 9} 244h18v5h-18Z`} f="p" /></>}</g>{on && <P d={`M${x} 126h${ww}v12h${-ww}Z`} f="b" />}<S d={`M${x + ww / 2 - 16} 102h32v18h-32Z`} f="i" sh={1} /><Tag t={String(12 + i)} x={x + ww / 2} y={105} h={12} f={C.p} /></g>; })}
  </>
);
/** The more one answers, the more hair there is. */
const Blow: BandArt = ({ n, total, all }) => {
  const k = 1 + (n / total) * 1.5;
  return (
    <>
      <S d="M352 78H486V206H352Z" f="p" sh={2} /><P d="M364 90H474V194H364Z" f="#cdeaf4" /><P d="M364 194L450 90H466L380 194Z" f="#fff" o={0.6} />{[88, 108, 128, 148, 168, 188].map(y => <g key={y}><O x={358} y={y} r={3.600} f="l" /><O x={480} y={y} r={3.600} f="l" /></g>)}<P d="M330 218H510V226H330ZM346 226H354V262H346ZM486 226H494V262H486Z" f="b" />
      <P d="M262 260V214H270V260Z" f="n" /><P d="M236 256H296V262H236Z" f="n" /><S d="M232 204H300V216H232Z" f="h" sh={1} />
      <g transform="translate(266 148)"><P d="M-34 62Q-36 24 0 22Q36 24 34 62Z" f="z" /><g className="mq-go" style={{ transform: `scale(${k}, ${1 + (k - 1) * 0.72})` }}><path d="M0 -37C30 -39 36 -12 31 6Q28 20 14 20H-14Q-28 20 -31 6C-36 -12 -30 -39 0 -37Z" fill={C.x} /><path d="M0 -37C30 -39 36 -12 31 6Q28 20 14 20H0Z" fill={C.d} opacity=".4" /></g><FolkHead skin="b" hair="bald" hc="x" look={all ? 'oh' : 'calm'} /><P d="M-19 -8Q-20 -31 0 -31Q20 -31 19 -8Q14 -20 0 -21Q-14 -20 -19 -8Z" f="x" /></g>
      <Man x={150} s={0.6} skin="c" hair="crop" top="m" low="p" look={all ? 'smile' : 'calm'} l={[[-44, -194], [-30, -158]]} r={[[50, -224], [82, -236]]} rh="hold"><g transform="translate(92 -246) rotate(-6)"><S d="M-8 -11L24 -13Q32 -10 32 0Q32 10 24 13L-8 9Z" f="h" /><P d="M-2 8H9L6 30H-4Z" f="r" /></g><path d="M130 -254L146 -258M132 -246H150M130 -238L146 -234" stroke={C.l} strokeWidth="4" strokeLinecap="round" /></Man>
      <If on={all}><P d={star(350, 104, 9, 4, 0.3) + star(204, 88, 7, 4, 0.3)} f="x" /></If>
    </>
  );
};
/** A salad has to be dressed, too. */
const Salad: BandArt = ({ n, total, all }) => (
  <>
    <P d="M60 236H540V244H60Z" f="b" /><P d="M80 244H88V262H80ZM512 244H520V262H512Z" f="r" />
    {Array.from({ length: total }, (_, i) => { const x = 226 + i * (150 / Math.max(total - 1, 1)); return <Go key={i} x={x} y={i < n ? 188 - (i % 2) * 8 : 24} t={0.6}>{[<P key="a" d="M-26 6Q-34 -20 -12 -26Q0 -38 14 -26Q34 -22 26 6Z" f="m" />, <g key="b"><O r={16} f="h" /><O r={11} f="b" /><O x={-4} y={-3} r={2} f="l" /><O x={4} y={2} r={2} f="l" /></g>, <g key="c"><O r={17} ry={14} f="#fff" /><O r={8} f="l" /></g>, <P key="d" d="M-24 6Q-36 -14 -16 -24Q4 -36 18 -20Q34 -12 24 6Z" f="md" />, <P key="e" d="M-14 -14H14V12H-14ZM-14 -14L-6 -21H21L14 -14ZM14 -14L21 -21V5L14 12Z" f="i" />][i % 5]}</Go>; })}
    <S d="M190 184H412Q406 236 340 238H262Q196 236 190 184Z" f="#cdeaf4" sh={0} /><P d="M300 184H412Q406 236 340 238H300Z" f="#9ccbdc" />
    <Go x={all ? 408 : 476} y={all ? 128 : 236} r={all ? -118 : 0} t={0.8}><P d="M-5 -78H5V-58Q15 -50 15 -38V0H-15V-38Q-15 -50 -5 -58Z" f="md" /><P d="M-15 -30H15V-10H-15Z" f="i" /><P d="M-6 -86H6V-78H-6Z" f="d" /></Go>{all && <path d="M334 160Q326 170 330 186" fill="none" stroke={C.x} strokeWidth="5" strokeLinecap="round" />}
    <Man x={112} s={0.56} skin="a" hair="tail" hc="r" top="l" look={all ? 'smile' : 'calm'} l={[[-44, -194], [-26, -158]]} r={[[50, -208], [84, -204]]} rh="open" />
  </>
);
/** In a dinner jacket, and in good shape. */
const Jog: BandArt = ({ n, total, all }) => {
  const x = 74 + (n / total) * 410;
  return (
    <>
      <P d="M0 252H600V262H0Z" f="m" />{[40, 190, 330, 452].map((a, i) => <g key={a} transform={`translate(${a} 252) scale(${i % 2 ? 0.8 : 1})`}><P d="M-3 -44H3V0H-3Z" f="d" /><O x={0} y={-62} r={26} f="md" /><P d="M0 -88A26 26 0 0 1 0 -36Z" f="m" o={0.6} /></g>)}
      <S d="M526 104H533V254H526ZM574 104H581V254H574Z" f="p" sh={0} /><S d="M518 92H590V114H518Z" f="h" /><Tag t="ARRIVÉE" x={554} y={97} h={11} f={C.i} />{!all && <P d="M530 186H578V191H530Z" f="h" />}
      <Go x={x} y={252} t={1.2}><g transform="scale(.58)"><path d="M2 -138L36 -96L14 -48M-2 -138L-30 -86L-72 -82" fill="none" stroke={C.n} strokeWidth="19" strokeLinejoin="round" /><S d="M4 -54H24L40 -44V-38H4Z" f="h" sh={0} /><S d="M-70 -94L-84 -70L-92 -74L-88 -96Z" f="h" sh={0} /><g transform="rotate(8 0 -136)"><Man x={0} y={0} s={1} legs={false} skin="c" hair="short" hc="n" top="n" look={all ? 'smile' : 'oh'} l={[[-46, -192], [-24, -226]]} r={[[48, -188], [72, -226]]} lh="hold" rh="hold"><P d="M-12 -242H12L5 -184H-5Z" f="#fff" /><P d="M-12 -242L-24 -228L-5 -182ZM12 -242L24 -228L5 -182Z" f="q" /><P d="M0 -234L-14 -243V-225ZM0 -234L14 -243V-225Z" f="h" /></Man></g>{!all && <L d="M-104 -200H-64M-116 -170H-72M-104 -140H-70" s="k" w={5} cap="round" />}</g></Go>
    </>
  );
};
/** Two English words go in, and half of them comes out. */
const Mill: BandArt = () => (
  <>
    <P d="M30 236H570V244H30Z" f="p" />{[60, 130, 440, 510, 560].map(x => <O key={x} x={x} y={250} r={8} f="q" />)}
    <S d="M46 206H182V234H46Z" f="i" sh={1} /><Tag t="FOOTBALL" x={114} y={212} h={16} f={C.p} />
    <S d="M212 130H392V244H212Z" f="h" sh={3} /><P d="M302 130H392V244H302Z" f="r" /><S d="M236 130L222 92H300L286 130Z" f="b" sh={1} /><P d="M212 196H226V244H212ZM378 196H392V244H378Z" f="p" /><O x={262} y={178} r={22} f="i" sh={2} /><path d="M249 189L277 163M249 167L277 193" stroke={C.n} strokeWidth="4" strokeLinecap="round" /><O x={247} y={164} r={5} f="r" /><O x={247} y={192} r={5} f="r" />{[330, 352, 374].map((x, i) => <O key={x} x={x} y={156} r={6} f={['l', 'ml', 'i'][i]} />)}<S d="M316 176H384V204H316Z" f="n" sh={0} /><P d="M322 184H352V188H322ZM322 192H368V196H322Z" f="ml" />
    <P d="M350 130V108H366V130Z" f="q" />{[[358, 100, 6], [368, 90, 8], [382, 82, 6]].map(([x, y, r]) => <O key={x} x={x} y={y} r={r} f="#dff2f8" />)}
    <S d="M424 206H500V234H424Z" f="ml" sh={1} /><Tag t="FOOT" x={462} y={212} h={16} f={C.md} /><g transform="translate(544 220) rotate(18)"><S d="M-26 -11H26V11H-26Z" f="k" sh={0} /><Tag t="BALL" x={0} y={-7} h={13} f={C.d} /></g>
  </>
);
export const BANDS9: Record<string, BandArt> = { radio: Radio, garage: Garage, blow: Blow, salad: Salad, jog: Jog, mill: Mill };
