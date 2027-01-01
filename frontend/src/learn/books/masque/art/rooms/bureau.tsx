// 5. Le bureau: a desk with ten drawers. The card on the front shows what the English eye expects;
// the front folds down, and what the word says is inside. 150 by 100.
import type { ReactNode } from 'react';
import { At, bars, C, Clip, dots, O, P, S, SKIN, star } from '../kit';
import { FolkHead } from '../folk';
import { GUEST_HEADS } from '../people';
import { Tag } from '../letters';
import type { RoomArt } from './kit';

/* ── The cards on the fronts: 50 by 40, around 0 0 ── */
const CARDS: Record<string, () => ReactNode> = {
  stage: () => <><P d="M-22 10H22V17H-22Z" f="d" /><P d="M-22 -17H22V-11H-22Z" f="w" /><P d="M-22 -17Q-6 -10 -16 10H-22ZM22 -17Q6 -10 16 10H22Z" f="r" /><P d="M0 -12L10 10H-10Z" f="l" o={0.6} /><P d="M-3 10V0Q-3 -3 0 -3Q3 -3 3 0V10ZM-2.500 -6a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0 -5 0Z" f="n" /></>,
  lecture: () => <><P d="M-10 18L-7 0H7L10 18Z" f="d" /><S d="M-14 -4H14L11 3H-11Z" f="x" sh={1} /><At y={-12} s={0.34}><FolkHead skin="a" hair="bald" hc="k" look="oh" /></At><P d="M-24 18V10a4 4 0 1 1 8 0V18ZM24 18V10a4 4 0 1 0 -8 0V18Z" f="n" /></>,
  agenda: () => <><S d="M-13 -17H13V17H-13Z" f="i" sh={1} /><Tag t="1" x={-8} y={-13} h={6} f={C.r} /><Tag t="2" x={-8} y={-4} h={6} f={C.r} /><Tag t="3" x={-8} y={5} h={6} f={C.r} /><P d="M-3 -11H10V-9H-3ZM-3 -2H8V0H-3ZM-3 7H10V9H-3Z" f="k" /></>,
  location: () => <><P d="M-22 -10L-8 -15L8 -9L22 -14V12L8 17L-8 11L-22 16Z" f="ml" /><path d="M-22 4Q-6 -6 4 4T22 -2" fill="none" stroke={C.z} strokeWidth="3" /><S d="M0 9Q-11 -4 -11 -9A11 11 0 0 1 11 -9Q11 -4 0 9Z" f="h" sh={1} /><O y={-9} r={4} f="i" /></>,
  proces: () => <>{[[-9, -3, 12], [11, 5, 9]].map(([x, y, r]) => <g key={x}><P d={star(x, y, r, 10, 0.74)} f={r > 10 ? 'x' : 'y'} /><O x={x} y={y} r={r * 0.36} f="i" /></g>)}<path d="M-20 14H16l-5 -4M16 14l-5 4" fill="none" stroke={C.r} strokeWidth="2.400" /></>,
  avertissement: () => <><P d="M-14 17V6H-11V17ZM11 17V6H14V17Z" f="d" /><S d="M-23 -16H23V7H-23Z" f="h" sh={1} /><Tag t="PROMO" x={0} y={-10} h={11} f={C.i} /></>,
  piece: () => <><S d="M-18 12L14 12V-4L-18 4Z" f="l" sh={1} /><P d="M-18 4L14 -4L2 -12Z" f="i" /><P d="M-18 7L14 1V4L-18 9.500Z" f="r" /><O x={3} y={-11} r={4} f="h" /></>,
  physicien: () => <><P d="M-16 18Q-16 6 0 5Q16 6 16 18Z" f="#fff" /><At y={-6} s={0.44}><FolkHead skin="c" hair="crop" look="smile" /></At><path d="M-7 6Q-9 14 -2 14Q4 14 4 6" fill="none" stroke={C.r} strokeWidth="2" /><O x={-2} y={15} r={2.500} f="r" /></>,
  editeur: () => <><S d="M-15 -17H10V17H-15Z" f="#fff" sh={1} /><P d="M-11 -12H6V-10H-11ZM-11 -5H4V-3H-11ZM-11 2H6V4H-11ZM-11 9H0V11H-11Z" f="k" /><path d="M-12 -4H5M-10 6Q-4 0 4 7" fill="none" stroke={C.r} strokeWidth="2" /><P d="M4 12L18 -10L22 -7L8 14L3 17Z" f="h" /></>,
  patron: () => <><At y={-7} s={0.42}><FolkHead skin="b" hair="long" hc="w" look="smile" /></At><P d="M-12 18Q-12 6 0 5Q12 6 12 18Z" f="y" /><S d="M-23 4H-13V17H-23ZM13 4H23V17H13Z" f="l" sh={1} /><path d="M-20.500 4Q-18 -2 -15.500 4M15.500 4Q18 -2 20.500 4" fill="none" stroke={C.d} strokeWidth="1.400" /></>,
};
const FRONT = 'M4 4H146V96H4Z';
const Front = ({ id }: { id: string }) => {
  const K = CARDS[id];
  return <><S d={FRONT} f="#8a6420" sh={4} /><P d="M4 4H146V7H4Z" f="#b98a35" /><P d="M12 12H138V88H12ZM15 15V85H135V15Z" f="#5f430f" even /><S d="M46 24H104V70H46Z" f="i" sh={1.500} /><At x={75} y={47}><K /></At><O x={28} y={48} r={5} f="l" sh={2} /><O x={122} y={48} r={5} f="l" sh={2} /></>;
};
/* ── What is in the drawers; they stand on y = 92 ── */
const Bust = ({ x, skin = 'b', hair, hc, look, top, s = 0.92 }: { x: number; skin?: 'a' | 'b' | 'c' | 'd'; hair?: 'bald' | 'bun' | 'short' | 'crop' | 'curly' | 'long' | 'tail'; hc?: string; look?: 'calm' | 'smile' | 'sad' | 'oh' | 'shut'; top: string; s?: number }) => <At x={x} y={92} s={s}><P d="M-6 -34H6V-18H-6Z" f={SKIN[skin][1]} /><S d="M-27 0Q-27 -22 -8 -25Q0 -17 8 -25Q27 -22 27 0Z" f={top} /><P d="M0 -21Q5 -21 8 -25Q27 -22 27 0H0Z" f="n" o={0.17} /><At y={-48}><FolkHead skin={skin} hair={hair} hc={hc} look={look} /></At></At>;
const INSIDE: Record<string, () => ReactNode> = {
  stage: () => <><Bust x={52} skin="c" hair="curly" look="oh" top="m" /><S d="M76 74H140L134 82H82Z" f="i" />{[86, 104, 122].map((x, i) => <g key={x}><S d={`M${x - 7} ${58 - (i % 2) * 2}H${x + 7}L${x + 5} 74H${x - 5}Z`} f={['h', 'l', 'z'][i]} sh={1} /><path d={`M${x - 2} 53q-4 -5 0 -10M${x + 3} 53q-4 -5 0 -10`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".8" /></g>)}<P d="M76 78L64 92H82L88 82Z" f="m" /></>,
  lecture: () => <><S d="M10 82Q42 60 75 78Q108 60 140 82V36Q108 16 75 34Q42 16 10 36Z" f="i" sh={4} /><P d="M75 34Q108 16 140 36V82Q108 60 75 78Z" f="n" o={0.1} /><P d={[0, 1, 2, 3].map(i => `M20 ${42 + i * 9}Q44 ${28 + i * 9} 68 ${40 + i * 9}V${43 + i * 9}Q44 ${31 + i * 9} 20 ${45 + i * 9}ZM82 ${40 + i * 9}Q106 ${28 + i * 9} ${i === 3 ? 108 : 130} ${i === 3 ? 58 : 42 + i * 9}V${i === 3 ? 61 : 45 + i * 9}Q106 ${31 + i * 9} 82 ${43 + i * 9}Z`).join('')} f="k" /><S d="M96 22H104V58L100 53L96 58Z" f="h" sh={1} /><path d="M34 72a11 9 0 1 0 22 0a11 9 0 1 0 -22 0ZM62 72a11 9 0 1 0 22 0a11 9 0 1 0 -22 0ZM56 71Q59 68 62 71" fill="none" stroke={C.n} strokeWidth="3" /></>,
  agenda: () => <><S d="M34 92V22Q34 16 40 16H112Q116 16 116 20V92Z" f="r" sh={4} /><P d="M34 22Q34 16 40 16H46V92H34Z" f="w" /><P d="M54 26H108V82H54Z" f="i" /><P d="M54 26H108V38H54Z" f="l" /><Tag t="MARDI" x={81} y={28} h={8} f={C.w} /><P d="M58 45H104V47H58ZM58 55H104V57H58ZM58 65H104V67H58ZM58 75H104V77H58Z" f="k" /><Tag t="10 H" x={67} y={48} h={6} f={C.r} /><P d="M78 50H100V52H78Z" f="r" /><P d="M98 82H104V98L101 95L98 98Z" f="h" /><S d="M120 90L126 30L132 28L134 34L128 92Z" f="y" sh={1} /></>,
  location: () => <><S d="M24 92V52L56 26L88 52V92Z" f="i" sh={3} /><P d="M56 26L88 52V92H56Z" f="n" o={0.13} /><S d="M16 54L56 20L96 54L91 59L56 30L21 59Z" f="h" sh={2} /><P d="M48 92V66H64V92Z" f="md" /><P d="M32 60H42V72H32ZM70 60H80V72H70Z" f="l" /><S d="M96 46H142V74H96Z" f="ml" sh={2} /><Tag t="À LOUER" x={119} y={56} h={9.500} f={C.md} /><P d="M117 74H121V92H117Z" f="d" /></>,
  proces: () => <><S d="M20 92V64H130V92Z" f="d" sh={0} /><S d="M14 58H136V67H14Z" f="x" sh={2} /><P d="M52 58Q52 38 66 34H84Q98 38 98 58Z" f="n" /><P d="M70 38H80V52L75 47L70 52Z" f="i" /><P d="M58 20Q58 2 75 2Q92 2 92 20L96 38Q90 42 86 36L64 36Q60 42 54 38Z" f="i" /><At x={75} y={24} s={0.62}><FolkHead skin="a" hair="bald" hc="i" look="calm" /></At><At x={118} y={44} r={-34}><S d="M-14 -7H14V7H-14Z" f="x" sh={1} /><P d="M-2.500 7H2.500V32H-2.500Z" f="d" /></At></>,
  avertissement: () => <><S d="M75 8L128 90H22Z" f="l" sh={4} /><P d="M75 8L128 90H75Z" f="n" o={0.1} /><P d="M75 24L113 83H37ZM75 32L45 79H105Z" f="n" even /><P d="M71 44H79L77 64H73Z" f="n" /><O x={75} y={71} r={4} f="n" /></>,
  piece: () => <><S d="M14 92V22H62V92Z" f="i" sh={3} /><P d="M20 92V28H56V92Z" f="l" /><S d="M20 92V28L42 36V92Z" f="md" sh={0} /><O x={37} y={64} r={2.500} f="l" /><O x={104} y={56} r={31} f="x" sh={4} /><O x={104} y={56} r={23} f="k" /><Tag t="2" x={104} y={40} h={32} f={C.d} /></>,
  physicien: () => <><S d="M10 10H92V80H10Z" f="md" sh={3} /><P d="M10 10H92V14H10ZM10 76H92V80H10Z" f="x" /><g fill="none" stroke={C.ml} strokeWidth="2.400"><ellipse cx="38" cy="45" rx="22" ry="8" /><ellipse cx="38" cy="45" rx="22" ry="8" transform="rotate(60 38 45)" /><ellipse cx="38" cy="45" rx="22" ry="8" transform="rotate(120 38 45)" /></g><O x={38} y={45} r={4} f="l" /><Bust x={108} skin="b" hair="bun" hc="k" look="smile" top="i" /></>,
  editeur: () => <><Bust x={36} skin="d" hair="short" look="smile" top="h" s={0.84} />{['y', 'l', 'm', 'r', 'z'].map((f, i) => <g key={f}><S d={`M${72 + (i % 2) * 4} ${78 - i * 14}H${134 + (i % 2) * 4}V${91 - i * 14}H${72 + (i % 2) * 4}Z`} f={f} sh={1} /><P d={`M${80 + (i % 2) * 4} ${83 - i * 14}h34v3h-34Z`} f="i" /></g>)}<S d="M88 8Q100 2 103 10Q106 2 118 8V22Q106 17 103 23Q100 17 88 22Z" f="i" sh={1} /></>,
  patron: () => <><S d="M38 92V22Q38 6 75 6Q112 6 112 22V92Z" f="w" sh={3} /><P d={dots(48, 18, 56, 60, 14, 2)} f="l" /><At x={75} y={92} s={1}><P d="M-6 -36H6V-18H-6Z" f={SKIN.a[1]} /><S d="M-30 0Q-30 -24 -8 -27L0 -16L8 -27Q30 -24 30 0Z" f="n" /><P d="M-7 -27L0 -8L7 -27Z" f="i" /><P d="M-2.500 -21H2.500L4 0H-4Z" f="r" /><At y={-50}><FolkHead skin="a" hair="tail" hc="d" look="calm" /></At></At><S d="M12 82H138V92H12Z" f="d" sh={0} /><S d="M100 72H132V82H100Z" f="l" sh={1} /><P d="M103 75H129V79H103Z" f="d" /></>,
};
const Hole = ({ id }: { id: string }) => { const I = INSIDE[id]; return <><P d={FRONT} f="#141803" /><Clip d={FRONT}><P d="M4 4H146V20H4Z" f="n" o={0.4} /><I /></Clip></>; };

/* ── The room ── */
const TONES = ['#8a5a14', '#5a4fa8', '#c2245f', '#0b6a5f', '#d99a2b', '#6b2f70', '#d3b88c', '#8a1650', '#3f470f'];
/** A row of books, `w` wide, standing on y. `k`: another row. */
export const Books = ({ x, y, w, h = 44, k = 0, tones = TONES }: { x: number; y: number; w: number; h?: number; k?: number; tones?: string[] }) => {
  const out: ReactNode[] = []; let a = x, i = 0;
  while (a < x + w - 8) { const r = ((i + 3) * (k + 5) * 37) % 101, b = 7 + (r % 6), t = h * (0.72 + (r % 28) / 100), lean = r % 17 === 0 ? 8 : 0; out.push(<g key={i} transform={lean ? `rotate(${lean} ${a} ${y})` : undefined}><P d={`M${a} ${y}v${-t}h${b}v${t}Z`} f={tones[(i * 5 + k * 3 + r) % tones.length]} /><P d={`M${a} ${y - t * 0.8}h${b}v3h${-b}ZM${a} ${y - t * 0.24}h${b}v2h${-b}Z`} f="l" o={0.55} /></g>); a += b + 0.8 + (r % 23 === 0 ? 9 : 0); i++; }
  return <>{out}</>;
};
const spots: [number, number, number, number][][] = [
  [[14, 66, 168, 112], [216, 66, 168, 112], [418, 66, 168, 112], [14, 208, 168, 112], [216, 208, 168, 112]],
  [[14, 66, 168, 112], [216, 66, 168, 112], [418, 66, 168, 112], [216, 208, 168, 112], [418, 208, 168, 112]],
];
const IDS = ['stage', 'lecture', 'agenda', 'location', 'proces', 'avertissement', 'piece', 'physicien', 'editeur', 'patron'];
export const BUREAU: RoomArt = {
  box: [600, 352], view: '0 0 150 100', at: spots, lift: true,
  back: side => {
    const Carpe = GUEST_HEADS.carpe;
    return (
      <>
        <P d="M-10 -10H610V362H-10Z" f="#6b4a14" /><P d={bars(0, 0, 610, 362, 60, 1.500)} f="#4d340b" /><P d="M-10 -10H610V56H-10Z" f="#4d340b" /><S d="M-10 52H610V60H-10Z" f="#b98a35" sh={2} /><S d="M-10 192H610V199H-10Z" f="#8a6420" sh={2} />
        {spots[side].map(([x, y, w, h]) => <P key={`${x}${y}`} d={`M${x - 4} ${y - 3}h${w + 8}v${h + 6}h${-w - 8}Z`} f="#3a2706" />)}
        {side ? (
          <g><P d="M14 206H182V322H14Z" f="#2a1c04" /><P d="M30 322L62 226H134L166 322Z" f="#f6c964" o={0.5} /><P d="M94 244H102V312H94Z" f="x" /><S d="M66 312H130V320H66Z" f="x" sh={1} /><S d="M50 252Q54 220 98 218Q142 220 146 252Z" f="md" sh={2} /><P d="M98 218Q142 220 146 252H98Z" f="n" o={0.2} /><P d="M50 252H146V256H50Z" f="l" /></g>
        ) : (
          <g><P d="M418 206H586V322H418Z" f="#2a1c04" /><P d="M560 322V236H574V322Z" f="r" /><P d="M544 322V246H557V322Z" f="z" /><P d="M532 322V230H541V322Z" f="l" /><P d="M434 322H522V318H434Z" f="d" />
            <Clip d="M440 270a38 38 0 1 1 76 0q0 32 -18 48h-40q-18 -16 -18 -48Z"><P d="M430 230H530V322H430Z" f="#bfe3ea" /><P d="M430 250H530V322H430Z" f="#8cc6d6" /><At x={482} y={278} s={0.8}><Carpe /></At><P d="M430 310H530V322H430Z" f="l" /><path d="M452 318q-8 -12 0 -22q8 -10 0 -20" fill="none" stroke={C.md} strokeWidth="4" /></Clip><path d="M440 270a38 38 0 1 1 76 0q0 32 -18 48h-40q-18 -16 -18 -48Z" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2.500" /><O x={456} y={246} r={5} ry={9} f="#fff" o={0.7} /></g>
        )}
      </>
    );
  },
  things: Object.fromEntries(IDS.map(id => [id, { a: () => <Front id={id} />, b: () => <Hole id={id} /> }])),
};
/** A drawer’s contents alone, for the pictures of the chapter. */
export const Inside = ({ id }: { id: string }) => { const I = INSIDE[id]; return <I />; };
