// 10. L'autre rive: the little scenes of its exercises.
import { C, O, P, S, star } from '../kit';
import { Tag } from '../letters';
import { Remi, Blonde } from '../scenes/s10';
import { Car, Go, If, Man, type BandArt } from './kit';

const OCTO = 'M-9 -22H9L22 -9V9L9 22H-9L-22 9V-9Z';
const Sign = ({ x, t, y = 120, h = 11 }: { x: number; t: string; y?: number; h?: number }) => <><P d={`M${x - 2.5} ${y}h5V260h-5Z`} f="n" /><g transform={`translate(${x} ${y}) scale(1.25)`}><S d={OCTO} f="r" sh={2} /><path d={OCTO} fill="none" stroke="#fff" strokeWidth="2.200" transform="scale(.86)" /><Tag t={t} x={0} y={-h / 2} h={h} f="#fff" /></g></>;
const Water = ({ x0 = 0, x1 = 600, y = 236 }: { x0?: number; x1?: number; y?: number }) => <><P d={`M${x0} ${y}H${x1}V262H${x0}Z`} f="#1a4f9c" /><path d={Array.from({ length: Math.floor((x1 - x0) / 60) }, (_, i) => `M${x0 + 12 + i * 60} ${y + 11}q8 -5 16 0q8 5 16 0`).join('')} fill="none" stroke="#6f9ddd" strokeWidth="2.400" strokeLinecap="round" /></>;
/** Paper lanterns: one lights up for every pair that has found itself. */
const Lanterns: BandArt = ({ n, total, all }) => (
  <>
    <Water />{Array.from({ length: total }, (_, i) => { const x = 70 + i * (460 / Math.max(total - 1, 1)), on = i < n; return <g key={i} transform={`translate(${x} ${234 + (i % 2) * 5})`}>{on && <O x={0} y={-30} r={42} f="#ffb454" o={0.28} />}<S d="M-20 -52Q0 -58 20 -52L16 -8Q0 -4 -16 -8Z" f={on ? '#ffcf7d' : '#9db8e4'} sh={0} /><P d="M0 -55Q12 -55 20 -52L16 -8Q8 -6 0 -6Z" f="n" o={0.1} />{on && <P d="M0 -14Q-7 -22 0 -36Q7 -22 0 -14Z" f="h" />}<S d="M-28 -8H28L20 4H-20Z" f="d" sh={0} />{on && <P d="M-20 10H20V13H-20ZM-12 17H12V20H-12Z" f="#ffb454" />}</g>; })}
    {all && <P d={star(134, 102, 8, 4, 0.3) + star(300, 90, 10, 4, 0.3) + star(470, 104, 8, 4, 0.3)} f="x" />}
  </>
);
/** On which side does one stop? */
const Banks: BandArt = () => (
  <>
    <P d="M0 246H214Q226 246 224 262H0Z" f="#3f69ab" /><P d="M376 262Q384 236 440 240T600 234V262Z" f="#dbe6fa" /><Water x0={222} x1={384} y={246} />
    <Sign x={70} t="STOP" h={13} /><Sign x={528} t="ARRÊT" h={10.500} />
    <Man x={150} y={248} s={0.5} skin="b" hair="bun" hc="d" top="r" skirt="p" look="smile" l={[[-42, -192], [-30, -154]]} r={[[50, -220], [66, -262]]} rh="open" /><g transform="translate(446 246) scale(.5)"><Remi /></g>
    <g transform="translate(300 250)"><S d="M-44 -14H44Q38 4 24 6H-24Q-38 4 -44 -14Z" f="h" sh={0} /><P d="M-2 -74H2V-14H-2Z" f="d" /><S d="M4 -70L36 -24H4Z" f="i" sh={1} /></g>
  </>
);
/** A notice at the hotel, read three times. */
const Notice: BandArt = ({ n, total, all }) => (
  <>
    <S d="M46 96H200V200H46Z" f="d" sh={2} /><P d="M54 104H192V192H54Z" f="k" />{Array.from({ length: total }, (_, i) => { const x = 60 + i * (128 / total); return <g key={i} transform={`rotate(${i < n ? 0 : i % 2 ? 7 : -8} ${x + 18} 120)`}><S d={`M${x} 114h${108 / total}v56h${-108 / total}Z`} f={i < n ? 'ml' : 'i'} sh={1} /><P d={`M${x + 6} 124h${108 / total - 12}v3h${-108 / total + 12}ZM${x + 6} 133h${108 / total - 16}v3h${-108 / total + 16}ZM${x + 6} 142h${108 / total - 12}v3h${-108 / total + 12}Z`} f={i < n ? 'md' : 'x'} /><O x={x + 54 / total} y={117} r={3} f="h" /></g>; })}<P d="M116 200H130V260H116Z" f="d" />
    <Man x={262} s={0.58} skin="d" hair="curly" top="m" low="y" look={all ? 'smile' : n ? 'calm' : 'oh'} l={[[-50, -210], [-72, -236]]} lh="point" r={[[44, -190], [38, -148]]} rh="hold"><S d="M22 -146H56V-100H22Z" f="h" /><P d="M34 -154H44V-146H34Z" f="n" /></Man>
    <S d="M392 206H572V214H392Z" f="d" sh={0} /><P d="M404 214H412V260H404ZM552 214H560V260H552Z" f="d" /><S d="M430 182H464V200Q464 206 456 206H438Q430 206 430 200Z" f="h" sh={0} /><S d="M484 192Q482 182 494 182H512Q524 182 522 192V206H484Z" f="k" sh={0} />{all && <><path d="M440 176q-5 -6 0 -11q5 -5 0 -11M452 176q-5 -6 0 -11q5 -5 0 -11" fill="none" stroke={C.k} strokeWidth="2.600" strokeLinecap="round" /><P d="M456 120A30 30 0 0 1 516 120Z" f="l" /><path d="M446 120H526M486 82V74M458 92L452 86M514 92L520 86" stroke={C.x} strokeWidth="4" strokeLinecap="round" /></>}
  </>
);
const THINGS = [
  <><P d="M-14 -34H6V-6Q8 0 16 3Q22 6 18 14H-4Q-14 12 -14 4Z" f="i" /><P d="M-14 -28H6V-22H-14ZM-14 -16H6V-10H-14Z" f="h" /></>,
  <><P d="M-20 6Q-22 -22 0 -23Q22 -22 20 6Z" f="r" /><P d="M-22 0H22V12H-22Z" f="l" /><O x={0} y={-26} r={7} f="l" /></>,
  <><P d="M-14 14V-8Q-14 -22 -2 -22Q10 -22 10 -8V14ZM10 -2Q20 -12 24 -4Q24 4 10 10Z" f="m" /><P d="M-15 8H11V16H-15Z" f="i" /></>,
  <><P d="M-10 14V-10Q-10 -16 -5 -19V-30H5V-19Q10 -16 10 -10V14Z" f="h" /><P d="M-10 -6H10V6H-10Z" f="i" /></>,
  <><P d="M-20 -20H20V14H-20Z" f="y" /><P d="M-15 -15H15V-11H-15ZM-15 -6H8V-2H-15Z" f="i" /></>,
];
/** The suitcase for Québec. */
const Pack: BandArt = ({ n, total, all }) => (
  <>
    <P d="M120 214H520V222H120Z" f="d" /><P d="M134 222H142V262H134ZM498 222H506V262H498Z" f="d" />
    {!all && <S d="M224 206L212 112H396L384 206Z" f="r" sh={0} />}{!all && <P d="M234 200L224 122H384L374 200Z" f="b" />}
    {Array.from({ length: total }, (_, i) => <Go key={i} x={i < n ? 250 + i * (108 / Math.max(total - 1, 1)) : 440 + (i % 3) * 30} y={i < n ? 186 : 200} s={i < n ? 1 : 0.9} t={0.7}>{!all && THINGS[i % 5]}</Go>)}
    <S d="M216 176H392V214H216Z" f="r" sh={0} />{all && <><S d="M216 138H392V178H216Z" f="r" sh={0} /><P d="M216 176H392V179H216Z" f="w" /><path d="M280 138V126H328V138" fill="none" stroke={C.d} strokeWidth="6" /><P d="M238 138H250V214H238ZM358 138H370V214H358Z" f="d" /><S d="M284 150H324V170H284Z" f="i" sh={1} t="rotate(-6 304 160)" /><Tag t="YUL" x={304} y={155} h={10} f={C.y} /></>}
    <Man x={112} s={0.58} skin="b" hair="long" hc="n" top="x" coat scarf="h" look={all ? 'smile' : 'calm'} l={[[-44, -194], [-30, -156]]} r={[[52, -206], [92, -204]]} rh="open" />
  </>
);
/** A Saturday in Montréal: from the first coffee to the last street lamp. */
const Saturday: BandArt = ({ n, total, all }) => {
  const k = n / total, a = Math.PI * (1 - k), x = 300 + 250 * Math.cos(a), y = 236 - 130 * Math.sin(a);
  return (
    <>
      {all ? <O x={530} y={102} r={14} f="l" /> : <Go x={x} y={y} t={0.8}><O r={18} f="l" /><O r={13} f="x" /></Go>}
      {[[18, 'r', 0], [128, 'y', 1], [238, 'w', 0], [348, 'h', 1], [458, 'z', 0]].map(([hx, f, up]) => <g key={hx as number} transform={`translate(${hx} 0)`}><S d={`M0 ${up ? 146 : 158}H104V262H0Z`} f={f as string} sh={0} /><P d={`M-3 ${up ? 140 : 152}H107V${up ? 150 : 162}H-3Z`} f="#fff" /><P d="M12 174H34V200H12ZM68 174H90V200H68ZM12 214H34V240H12Z" f={all || k > 0.7 ? 'l' : '#cfe0f8'} /><P d="M70 212H92V262H70Z" f="n" /><path d="M64 262L46 226H40M46 226L66 212H94" fill="none" stroke="#dbe6fa" strokeWidth="3" /></g>)}
      <P d="M0 252Q150 242 300 252T600 250V262H0Z" f="#fff" />
    </>
  );
};
/** Two meanings of one word: the shop, and the man with the lorry. */
const Tow: BandArt = ({ n, total, all }) => (
  <>
    <P d="M0 250Q200 240 400 250T600 248V262H0Z" f="#dbe6fa" />
    <g transform="translate(300 256) scale(.82)"><Car f="h" />{!all && <><P d="M10 -52L52 -82L54 -78L30 -50Z" f="w" /><O x={6} y={-86} r={9} f="#9db8e4" /><O x={-8} y={-106} r={13} f="#9db8e4" /><O x={6} y={-130} r={9} f="#9db8e4" /></>}<P d="M62 -84Q90 -94 132 -84Z" f="#fff" /></g>
    <Go x={all ? 128 : -210 + (n / total) * 140} y={256} t={1.1}><S d="M0 -20V-74H66V-20Z" f="y" sh={0} /><S d="M66 -20V-84H104L122 -52V-20Z" f="l" sh={0} t="translate(66 0) scale(-1 1)" /><P d="M4 -30H170V-18H4Z" f="n" /><path d="M66 -40L140 -92" stroke={C.x} strokeWidth="7" /><path d="M140 -92V-44" stroke={C.n} strokeWidth="2.400" /><Tag t="DÉPANNAGE" x={33} y={-58} h={9} f={C.i} /><O x={-26} y={-14} r={16} f="n" /><O x={-26} y={-14} r={7} f="k" /><O x={56} y={-14} r={16} f="n" /><O x={56} y={-14} r={7} f="k" /></Go>
    <g transform="translate(500 254) scale(.54)"><Remi up={all} /></g><g transform="translate(554 256) scale(.53)"><Blonde up={all} /></g><If on={!all}><P d={star(476, 92, 5, 6, 0.3) + star(530, 84, 4, 6, 0.3) + star(588, 100, 5, 6, 0.3)} f="#9db8e4" /></If>
  </>
);
export const BANDS10: Record<string, BandArt> = { lanterns: Lanterns, banks: Banks, notice: Notice, pack: Pack, saturday: Saturday, tow: Tow };
/** A telephone call over the ocean: the line gets clearer. */
const Wire: BandArt = ({ n, total, all }) => {
  const k = 1 - n / total, y = 150, amp = 46 * k;
  const line = `M176 ${y}${Array.from({ length: 6 }, (_, i) => `q${248 / 24} ${(i % 2 ? 1 : -1) * amp * 1.5} ${248 / 12} 0q${248 / 24} ${(i % 2 ? -1 : 1) * amp} ${248 / 12} 0`).join('')}`;
  return (
    <>
      <Water x0={150} x1={450} y={246} /><P d="M0 246H152Q162 246 160 262H0Z" f="#3f69ab" /><P d="M448 262Q452 240 500 242T600 238V262Z" f="#dbe6fa" />
      <path d={line} fill="none" stroke={C.p} strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />{all && <P d="M300 162Q276 146 284 132Q294 122 300 134Q306 122 316 132Q324 146 300 162Z" f="h" />}
      <Man x={118} y={248} s={0.58} skin="b" hair="short" hc="d" top="y" low="n" look={all ? 'smile' : 'oh'} l={[[-44, -192], [-36, -150]]} r={[[48, -206], [28, -244]]} rh="hold"><P d="M22 -262H31V-226H22Z" f="n" /><path d="M30 -232Q70 -216 100 -176" fill="none" stroke={C.p} strokeWidth="6" /></Man>
      <g transform="translate(480 246) scale(.57)"><Blonde /><P d="M-32 -262H-23V-226H-32Z" f="n" /><path d="M-30 -232Q-66 -216 -96 -170" fill="none" stroke={C.p} strokeWidth="6" /></g>
      <P d="M552 262V236L536 238L550 220L540 221L558 198L576 221L566 220L580 238L564 236V262Z" f="md" /><P d="M558 198L576 221L566 220L580 238L564 236V262H558Z" f="t" />
    </>
  );
};
BANDS10.wire = Wire;
