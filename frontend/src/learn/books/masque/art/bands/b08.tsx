// 8. La galerie: the little scenes of its exercises.
import type { ReactNode } from 'react';
import { C, Clip, L, O, P, S, star } from '../kit';
import { FolkHead } from '../folk';
import { Go, If, Man, type BandArt } from './kit';

/** The pictures hang straight, one after the other. */
const Hang: BandArt = ({ n, total, all }) => (
  <>
    {Array.from({ length: total }, (_, i) => { const w = 46, x = 34 + i * (532 / total) + (532 / total - w) / 2, ok = i < n, h = [58, 46, 66, 50][i % 4]; return (
      <g key={i} transform={`translate(${x + w / 2} 96)`}><O r={2.500} f="d" /><g className="mq-go" style={{ transform: `rotate(${ok ? 0 : [17, -14, 22, -19][i % 4]}deg)` }}><path d={`M0 0L${-w / 2 + 4} 16M0 0L${w / 2 - 4} 16`} stroke={C.d} strokeWidth="1.400" /><S d={`M${-w / 2} 16h${w}v${h}h${-w}Z`} f={i % 2 ? 'x' : '#7e93ab'} /><P d={`M${-w / 2 + 5} 21h${w - 10}v${h - 10}h${-w + 10}Z`} f={['b', '#cfdbe6', 'l', 'ml'][i % 4]} />{i % 3 === 0 ? <O y={16 + h / 2} r={11} f="r" /> : i % 3 === 1 ? <P d={`M${-w / 2 + 5} ${h + 11}l12 -20l9 10l8 -14l12 24Z`} f="y" /> : <P d={star(0, 16 + h / 2, 13, 6, 0.5)} f="w" />}</g></g>
    ); })}
    <Go x={60 + (Math.min(n, total - 0.5) / total) * 500} y={260} t={0.8}><g transform="scale(.42)"><Man x={0} y={0} s={1} skin="c" hair="bun" top="y" low="p" look={all ? 'smile' : 'calm'} l={all ? [[-46, -186], [-22, -170]] : [[-44, -238], [-30, -284]]} r={all ? [[46, -186], [22, -170]] : [[44, -238], [30, -284]]} lh="flat" rh="flat" /></g></Go>
  </>
);
/** Soap, and more soap. */
const Wash: BandArt = ({ n, total, all }) => (
  <>
    <S d="M196 82H290V176H196Z" f="#c9d6e4" sh={1} /><P d="M203 89H283V169H203Z" f="#eef5ff" /><P d="M203 169L262 89H278L219 169Z" f="#fff" /><Clip d="M203 89H283V169H203Z"><g transform="translate(243 142) scale(.96)"><FolkHead skin="a" hair="tail" hc="d" look={all ? 'smile' : 'shut'} />{!all && Array.from({ length: n }, (_, i) => <O key={i} x={[-9, 7, -3, 13, -14, 3][i % 6]} y={[8, 12, 18, 3, 0, 5][i % 6]} r={6} f="#fff" />)}</g></Clip>
    <S d="M160 214H330Q326 242 290 246H200Q164 242 160 214Z" f="i" /><P d="M232 246H258V262H232Z" f="k" /><path d="M306 214V196Q306 186 292 188" fill="none" stroke="#7e93ab" strokeWidth="6" />
    {Array.from({ length: total }, (_, i) => <Go key={i} x={i < n ? 350 + i * (200 / total) : 210 + i * 12} y={i < n ? 190 - ((i * 53) % 84) : 214} s={i < n ? 1 : 0.2} t={0.9}><circle r={12 + ((i * 7) % 10)} fill="#cfe4ff" fillOpacity=".75" stroke="#7e93ab" strokeWidth="1.500" /><O x={-4} y={-5} r={3} f="#fff" /></Go>)}
    <Man x={92} s={0.58} skin="a" hair="tail" hc="d" top="m" low="y" look={all ? 'smile' : 'shut'} l={[[-42, -194], [-18, -238]]} r={all ? [[46, -218], [66, -258]] : [[42, -194], [18, -238]]} lh="flat" rh="open" />{all && <P d={star(66, 112, 8, 4, 0.3) + star(122, 102, 6, 4, 0.3)} f="x" />}
  </>
);
/** She has missed it. Not yet, perhaps. */
const Missed: BandArt = ({ n, total, all }) => {
  const x = all ? 330 : 380 + (n / total) * 40;
  return (
    <>
      <P d="M0 262V252H600V262Z" f="q" /><P d="M0 252H600V255H0Z" f="l" />
      <Go x={x} y={252} t={1}><S d="M0 -86H300V-12H0Z" f="y" sh={0} /><P d="M0 -40H300V-32H0Z" f="l" />{[12, 78, 128, 178, 228].map((a, i) => <P key={a} d={`M${a} -76h${i ? 38 : 48}v${i ? 28 : 64}h-${i ? 38 : 48}Z`} f={i ? '#cfe4ff' : 'p'} />)}<P d="M0 -12H300V-6H0Z" f="n" />{[40, 70, 170, 200].map(a => <O key={a} x={a} y={-4} r={9} f="n" />)}<If on={all}><g transform="translate(36 -12) scale(.24)"><Man x={0} y={0} s={1} skin="c" hair="curly" top="h" skirt="w" look="smile" l={[[-46, -226], [-66, -268]]} lh="open" /></g></If></Go>
      <If on={!all}><Go x={70 + (n / total) * 210} y={252} t={1}><g transform="scale(.52)"><O x={-44} y={-34} r={32} f="none" /><path d="M-44 -66a32 32 0 1 0 .1 0M62 -66a32 32 0 1 0 .1 0M-44 -34L-10 -84H42L10 -34H-44M-10 -84L10 -34M42 -84L62 -34M36 -100H56" fill="none" stroke={C.r} strokeWidth="6" strokeLinejoin="round" /><g transform="translate(-8 26) rotate(12)"><Man x={0} y={0} s={1} skin="c" hair="curly" top="h" skirt="w" look="oh" l={[[-20, -186], [20, -154]]} r={[[50, -196], [62, -152]]} lh="hold" rh="hold" /></g></g></Go></If>
      <If on={!all}><P d="M10 170H52V172H10ZM0 190H40V192H0ZM18 210H60V212H18Z" f="k" /></If>
    </>
  );
};
/** Science advances. */
const Lab: BandArt = ({ n, total, all }) => (
  <>
    <If on={all}><P d={star(391, 122, 48, 11, 0.6)} f="x" /><P d={star(391, 122, 34, 11, 0.6, 0.2)} f="l" /></If>
    <P d="M170 208H590V216H170Z" f="d" /><P d="M182 216H190V260H182ZM570 216H578V260H570Z" f="d" />
    {Array.from({ length: total }, (_, i) => { const x = 226 + i * (330 / Math.max(total - 1, 1)), on = i < n, f = ['h', 'm', 'l', 'z', 'x', 'r'][i % 6]; return <g key={i} transform={`translate(${x} 208)`}><path d="M-8 -62V-44L-26 -6Q-28 0 -22 0H22Q28 0 26 -6L8 -44V-62Z" fill="#dcecf5" stroke="#7e93ab" strokeWidth="2" />{on && <><path d="M-17 -23L-25 -6Q-27 -1 -22 -1H22Q27 -1 25 -6L17 -23Z" fill={C[f as 'h']} /><O x={-5} y={-72} r={5} f={f} /><O x={7} y={-88} r={7} f={f} /><O x={-3} y={-108} r={4} f={f} /></>}<P d="M-11 -66H11V-60H-11Z" f="#7e93ab" /></g>; })}
    <Man x={96} s={0.58} skin={all ? 'd' : 'b'} hair="curly" hc={all ? 'n' : 'k'} top="i" coat look={all ? 'oh' : 'calm'} l={[[-42, -188], [-20, -158]]} r={all ? [[50, -232], [64, -276]] : [[46, -204], [74, -198]]} rh={all ? 'open' : 'hold'}><path d="M-15 -277a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M3 -277a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M-3 -277H3" fill="none" stroke={all ? C.i : C.n} strokeWidth="2.600" /></Man>
  </>
);
const VISIT = [['a', 'crop', 'k', 'h'], ['d', 'long', 'n', 'l'], ['b', 'short', 'd', 'm'], ['c', 'bun', 'n', 'z'], ['a', 'tail', 'x', 'r']] as const;
/** Follow the umbrella. */
const Guide: BandArt = ({ n, total, all }) => (
  <>
    <S d="M430 86H560V188H430Z" f="x" /><P d="M440 96H550V178H440Z" f="#1c2742" /><O x={520} y={118} r={11} f="#fffaf0" /><P d="M440 160Q470 136 494 156Q524 138 550 160V178H440Z" f="#4a5b78" />{all && <P d={star(470, 116, 4, 4) + star(488, 130, 3, 4)} f="l" />}
    <Man x={360} s={0.57} skin="c" hair="curly" top="y" skirt="p" look={all ? 'smile' : 'calm'} l={[[-44, -220], [-34, -270]]} lh="hold" r={[[52, -208], [90, -214]]} rh="point"><P d="M-37 -262H-32V-340H-37Z" f="d" /><S d="M-76 -334Q-70 -376 -34 -380Q2 -376 8 -334Q-3 -342 -13 -334Q-24 -342 -34 -334Q-45 -342 -55 -334Q-66 -342 -76 -334Z" f="h" /></Man>
    {Array.from({ length: total }, (_, i) => { const [skin, hair, hc, top] = VISIT[i % 5]; return <Go key={i} x={i < n ? 270 - i * 74 : -70} y={260} t={0.9 + i * 0.1}><g transform="scale(.53)"><Man x={0} y={0} s={1} skin={skin} hair={hair} hc={hc} top={top} skirt={i % 2 ? 'w' : undefined} look={all ? 'oh' : 'calm'} l={[[-40, -190], [-14, -166]]} r={all ? [[46, -216], [60, -258]] : [[42, -188], [36, -150]]} rh="point" /></g></Go>; })}
  </>
);
/** The portrait of somebody who is getting better at French. */
const Easel: BandArt = ({ n, total, all }) => {
  const k = n / total;
  return (
    <>
      <path d="M262 262L300 84L338 262M300 84V250" fill="none" stroke={C.d} strokeWidth="6" /><P d="M246 214H354V222H246Z" f="d" /><S d="M246 92H354V214H246Z" f="i" />
      <Clip d={`M248 ${212 - 118 * k}H352V212H248Z`}><P d="M246 92H354V214H246Z" f="#cfdbe6" /><P d="M246 92H300V214H246Z" f="#ffd0dc" /><g transform="translate(300 156) scale(1.3)"><P d="M-34 46Q-32 24 0 22Q32 24 34 46Z" f="h" /><FolkHead skin="d" hair="crop" look="smile" /><g transform="scale(-.56 .56) translate(0 -9)"><path d="M0 -8Q12 -20 28 -16Q42 -12 36 4Q30 16 14 12Q4 10 0 5Z" fill={C.h} /><P d="M8 -4Q16 -11 26 -4Q18 5 8 -4Z" f="n" /></g></g></Clip>
      <Man x={178} s={0.58} skin="a" hair="long" hc="r" top="z" low="p" look={all ? 'smile' : 'calm'} l={[[-46, -188], [-20, -160]]} r={[[50, -212], [96, -206 + 40 * (1 - k)]]} rh="hold"><S d="M-50 -166Q-44 -186 -18 -180Q6 -172 -4 -154Q-20 -142 -40 -148Q-54 -154 -50 -166Z" f="k" /><O x={-36} y={-166} r={4} f="h" /><O x={-24} y={-171} r={4} f="m" /><O x={-12} y={-165} r={4} f="l" /><path d={`M88 ${-206 + 40 * (1 - k)}L128 ${-216 + 40 * (1 - k)}`} stroke={C.d} strokeWidth="5" /><S d="M-24 -296Q-28 -312 0 -314Q30 -312 24 -294Q0 -302 -24 -296Z" f="n" /></Man>
      <Man x={448} s={0.58} skin="d" hair="crop" top="h" look={all ? 'smile' : 'calm'} l={all ? [[-46, -218], [-62, -258]] : [[-40, -196], [-10, -176]]} lh={all ? 'open' : 'flat'} r={[[42, -190], [40, -148]]} />{all && <P d={star(512, 112, 8, 4, 0.3) + star(398, 98, 6, 4, 0.3)} f="x" />}<L d="M420 260H476" s="k" w={1} />
    </>
  );
};
/** The same person twice: on a platform, and at a desk. */
const Company: BandArt = () => {
  const One = ({ x, children, look }: { x: number; look: 'oh' | 'smile'; children?: ReactNode }) => <Man x={x} s={0.6} skin="c" hair="short" top="h" low="p" look={look} l={[[-44, -190], [-30, -152]]} r={[[46, -204], [66, -186]]} rh="hold"><g transform="translate(0 -278) scale(.6)"><path d="M0 -8Q12 -20 28 -16Q42 -12 36 4Q30 16 14 12Q4 10 0 5Z" fill={C.r} /><P d="M8 -4Q16 -11 26 -4Q18 5 8 -4Z" f="n" /></g>{children}</Man>;
  return (
    <>
      <S d="M-20 96H92V244H-20Z" f="y" sh={0} /><P d="M-10 110H30V168H-10ZM40 110H80V244H40Z" f="#cfe4ff" /><P d="M-20 184H40V192H-20Z" f="l" /><P d="M-20 244H270V260H-20Z" f="#7e93ab" /><P d="M-20 244H270V247H-20Z" f="l" />
      <g transform="translate(0 -15)"><One x={150} look="oh"><S d="M48 -186H92V-142H48Z" f="x" /><P d="M62 -194H78V-186H62Z" f="d" /></One></g><P d="M220 90H224V246H220Z" f="q" /><S d="M198 88H262V112H198Z" f="q" /><P d="M206 97H238V91L254 100L238 109V103H206Z" f="i" />
      <S d="M430 196H590V206H430Z" f="d" /><P d="M446 206H454V262H446ZM566 206H574V262H566Z" f="d" />{[0, 1, 2, 3].map(i => <g key={i} transform={`translate(${520 + (i % 2) * 4} ${196 - i * 11}) rotate(${i % 2 ? 3 : -2})`}><S d="M-34 0V-10H34V0Z" f={['i', 'c', 'i', 'ml'][i]} sh={1} /></g>)}<P d="M516 150H524V196H516Z" f="h" /><One x={390} look="smile"><S d="M50 -206L92 -220L102 -190L60 -176Z" f="i" /><path d="M52 -205L80 -200L91 -219" fill="none" stroke={C.k} strokeWidth="2" /></One>
    </>
  );
};
export const BANDS8: Record<string, BandArt> = { company: Company, crooked: Hang, wash: Wash, missed: Missed, lab: Lab, guide: Guide, easel: Easel };
