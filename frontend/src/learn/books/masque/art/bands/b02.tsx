// 2. Le vestiaire: the little scenes of its exercises.
import { Hanging } from '../coats';
import { At, bars, C, Clip, dots, L, Magpie, O, P, S } from '../kit';
import { FatouFigure, GUEST_HEADS, OliveFigure } from '../people';
import { VESTIAIRE } from '../rooms/vestiaire';
import { Car, Go, Man, type BandArt } from './kit';

const T = VESTIAIRE.things, Pic = ({ id, x, y, s = 0.5, r = 0, a }: { id: string; x: number; y: number; s?: number; r?: number; a?: boolean }) => { const D = T[id][a ? 'a' : 'b']; return <At x={x} y={y} s={s} r={r}><D /></At>; };
/** Fatou hangs up one coat for each answer. */
const Rail: BandArt = ({ n, total, all }) => (
  <>
    <P d="M176 112V260M176 96H190V260H176ZM560 96H574V260H560Z" f="d" /><S d="M164 90H586V99H164Z" f="x" /><P d="M160 254H206V260H160ZM544 254H590V260H544Z" f="d" />
    {Array.from({ length: total }, (_, i) => <Go key={i} x={222 + i * 60} y={i < n ? 104 : -200} t={0.7}><Hanging s={0.84} {...([{ cut: 'long', f: 'y', g: 'z', cloth: 'stripe' }, { cut: 'dress', f: 'h', g: 'i', cloth: 'dot' }, { cut: 'short', f: 'x', g: 'd' }, { cut: 'fur', f: 'k', g: 'j', cloth: 'fur' }, { cut: 'long', f: 'r', g: 'w', cloth: 'check' }, { cut: 'cape', f: 'q', g: 'l', cloth: 'dot' }, { cut: 'short', f: 'b', g: 'h', cloth: 'dot' }] as const)[i % 7]} /></Go>)}
    <At x={92} y={260} s={0.6}><FatouFigure mood={all ? 'laugh' : 'smile'} l={[[-50, -188], [-44, -150]]} r={[[56, -208], [94, -226]]} rh="flat" /></At>
  </>
);
/** The chest of drawers: what one wears goes in, the rest stays on the floor. */
const Chest: BandArt = ({ n, total, all }) => {
  const k = Math.round((n / total) * 3);
  return (
    <>
      <S d="M214 100H410V252H214Z" f="d" sh={3} /><S d="M204 90H420V102H204Z" f="x" /><P d="M222 252H236V260H222ZM388 252H402V260H388Z" f="d" />
      {[0, 1, 2].map(i => { const out = i < k; return <g key={i}><P d={`M222 ${110 + i * 47}H402V${150 + i * 47}H222Z`} f="n" />{out && <g>{[238, 278, 318, 358].map((x, j) => <S key={x} d={`M${x - 14} ${134 + i * 47}Q${x - 16} ${112 + i * 47} ${x} ${110 + i * 47}Q${x + 20} ${112 + i * 47} ${x + 16} ${134 + i * 47}Z`} f={['h', 'z', 'l', 'i', 'b', 'y'][(i * 2 + j) % 6]} sh={0} />)}</g>}<Go y={out ? 10 : 0}><S d={`M${out ? 216 : 222} ${(out ? 118 : 110) + i * 47}H${out ? 408 : 402}V${150 + i * 47}H${out ? 216 : 222}Z`} f="#a8690f" sh={out ? 5 : 1} /><O x={262} y={132 + i * 47} r={4} f="l" sh={1} /><O x={362} y={132 + i * 47} r={4} f="l" sh={1} /></Go></g>; })}
      <Pic id="baskets" a x={440} y={176} s={0.58} /><g transform="translate(560 260)"><S d="M-14 0Q-20 -30 -4 -36Q14 -34 18 0Z" f="n" sh={0} /><P d="M-18 -44L-17 -58L-8 -51H-1L8 -58L9 -44Q9 -31 -4.500 -31Q-18 -31 -18 -44Z" f="n" /><O x={-9.5} y={-43} r={2.4} ry={3} f="l" /><O x={0.5} y={-43} r={2.4} ry={3} f="l" /></g>
      <At x={122} y={260} s={0.6}><OliveFigure mood={all ? 'laugh' : 'calm'} l={[[-46, -188], [-38, -150]]} r={[[54, -204], [82, -196]]} rh="hold" /></At><Pic id="slip" x={150} y={116} s={0.44} />
    </>
  );
};
/** The washing line. The cat has found the basket. */
const Line: BandArt = ({ n, all }) => (
  <>
    <P d="M34 96H42V260H34ZM558 96H566V260H558Z" f="d" /><path d="M38 100Q300 128 562 100" fill="none" stroke={C.k} strokeWidth="2.500" />
    {[['robe', 84], ['cravate', 508], ['gilet', 168], ['slip', 440], ['blouse', 360], ['bonnet', 226]].map(([id, x], i) => <Go key={id as string} y={i < 2 || i < n + 1 ? 0 : -230} t={0.7}><Pic id={id as string} x={x as number} y={i < 2 ? 104 : i === 5 ? 118 : 110} s={i === 5 ? 0.42 : 0.58} r={i % 2 ? 2 : -2} /></Go>)}
    <S d="M292 124H334V162Q313 168 292 162Z" f="i" /><P d="M292 130H334V133H292ZM292 136H334V139H292Z" f="z" /><P d="M295 116H300V130H295ZM326 116H331V130H326Z" f="x" />
    <S d="M212 214H330L320 260H222Z" f="k" /><Clip d="M212 214H330L320 260H222Z"><P d={bars(212, 214, 120, 46, 14, 6)} f="x" o={0.7} /><P d="M210 228H332V233H210ZM210 244H332V249H210Z" f="d" o={0.6} /></Clip><S d="M206 208H336V218H206Z" f="x" />
    <g transform="translate(272 214)"><S d="M-42 0Q-44 -26 -10 -30Q34 -32 40 0Z" f="n" sh={0} /><P d="M-46 -14L-45 -30L-36 -23H-28L-19 -30L-18 -14Q-18 -2 -32 -2Q-46 -2 -46 -14Z" f="n" />{all ? <><O x={-37} y={-14} r={2.600} ry={3.200} f="l" /><O x={-27} y={-14} r={2.600} ry={3.200} f="l" /></> : <path d="M-41 -13Q-38 -10 -35 -13M-30 -13Q-27 -10 -24 -13" fill="none" stroke={C.l} strokeWidth="1.600" />}<path d="M38 -4Q52 -10 48 6" fill="none" stroke={C.n} strokeWidth="6" strokeLinecap="round" /></g>
  </>
);
/** Lost and found: a gentleman in half a chicken waits for his taxi. */
const Lost: BandArt = ({ n, total, all }) => {
  const Coq = GUEST_HEADS.coq, body = 'M-15 -244L-34 -232Q-58 -190 -44 -140Q-30 -108 0 -106Q30 -108 44 -140Q58 -190 34 -232L15 -244Z';
  return (
    <>
      <S d="M36 128H290V138H36Z" f="d" /><S d="M36 196H290V206H36Z" f="d" /><P d="M44 138H52V260H44ZM274 138H282V260H274Z" f="d" />
      <Pic id="bague" x={58} y={72} s={0.32} /><Pic id="casquette" x={104} y={86} s={0.4} /><At x={196} y={128}><S d="M-22 -30H22V0H-22Z" f="h" /><P d={dots(-18, -24, 38, 22, 9, 1.800)} f="i" /><S d="M-25 -36H25V-28H-25Z" f="i" sh={1} /></At>
      <Pic id="baskets" a x={62} y={136} s={0.32} /><At x={150} y={196}><S d="M-20 -26H20V0H-20Z" f="y" /><P d="M-3 -26H3V0H-3Z" f="l" /></At><Magpie x={236} y={196} s={0.62} holds={<P d="M-16 2L2 0L4 16L-14 18Z" f="i" />} />
      <At x={352} y={260} s={0.58}>
        <P d="M-17 -118H-8V-10H-17ZM8 -118H17V-10H8Z" f="l" /><P d="M-30 -4L-13 -14L4 -4H-4L-8 0L-13 -4L-19 0L-22 -4ZM-4 -4L13 -14L30 -4H22L18 0L13 -4L7 0L4 -4Z" f="x" />
        <S d={body} f="i" sh={3} /><Clip d={body}><P d={Array.from({ length: 6 }, (_, j) => Array.from({ length: 7 }, (_, i) => `M${-60 + i * 20 + (j % 2 ? 10 : 0)} ${-226 + j * 20}q10 14 20 0q-10 6 -20 0Z`).join('')).join('')} f="j" /><P d="M0 -260H70V-90H0Z" f="n" o={0.13} /></Clip>
      </At>
      <Man x={352} s={0.58} body={false} skin="b" hair="short" hc="n" look={all ? 'smile' : 'sad'} sleeve="i" legs={false} l={[[-58, -196], [-40, -160]]} r={[[56, -206], [82, -240]]} rh="open" />
      <At x={316} y={200} s={0.56}><Coq /></At>
      <Go x={640 - (n / total) * 220} y={260} t={1}><Car f="l" g="x" sign="TAXI" /></Go>
    </>
  );
};
/** The suitcase: one more thing in it for each answer, and in the end it is shut. */
const Case: BandArt = ({ n, total, all }) => (
  <>
    <S d="M190 252H470V260H190Z" f="d" />
    {!all && <><S d="M212 100H448Q456 100 456 108V200H204V108Q204 100 212 100Z" f="w" sh={3} /><P d="M214 110H446V200H214Z" f="b" /><P d={dots(220, 114, 224, 84, 18, 3)} f="c" /></>}
    {['bague', 'bonnet', 'robe', 'baskets', 'blouse', 'casquette'].slice(0, total).map((id, i) => <Go key={id} x={i < n ? 226 + i * 34 : i % 2 ? 458 + (i >> 1) * 44 : 10 + i * 31} y={i < n ? 160 : 150} r={i < n ? (i % 2 ? 10 : -8) : 0} s={i < n && all ? 0.01 : 1} t={0.7}><Pic id={id} x={0} y={0} s={0.5} /></Go>)}
    <S d="M204 196H456V244Q456 252 448 252H212Q204 252 204 244Z" f="h" sh={3} /><P d="M204 232H456V244Q456 252 448 252H212Q204 252 204 244Z" f="r" /><P d="M236 196H248V252H236ZM412 196H424V252H412Z" f="w" />
    {all && <><S d="M212 152H448Q456 152 456 160V198H204V160Q204 152 212 152Z" f="h" sh={0} /><P d="M236 152H248V198H236ZM412 152H424V198H412Z" f="w" /><P d="M204 196H456V199H204Z" f="n" o={0.4} /><path d="M304 152Q304 136 330 136Q356 136 356 152" fill="none" stroke={C.d} strokeWidth="7" /></>}
    <S d="M316 190H344V208H316Z" f="l" sh={1.500} /><L d="M330 196V202" s="d" w={3} />
  </>
);
export const BANDS2: Record<string, BandArt> = { rail: Rail, chest: Chest, line: Line, lost: Lost, case: Case };
