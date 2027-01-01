// 2. Le vestiaire: three hundred coats under four lamps, half past eight.
import { Hanging, Row } from '../coats';
import { At, bars, C, dots, Magpie, O, P, S } from '../kit';
import { Tag } from '../letters';
import { FatouFigure, GuestFigure, OliveFigure } from '../people';
import { frame, Glow, type Layer } from '../stage';

const BOX = [['h', 'i'], ['y', 'z'], ['x', 'd'], ['r', 'b'], ['q', 'l'], ['i', 'h'], ['w', 'c']];
const Boxes = ({ x, n, y, from = 0 }: { x: number; n: number; y: number; from?: number }) => <>{Array.from({ length: n }, (_, i) => { const [f, g] = BOX[(i * 3 + from) % 7], w = 26 + ((i * 7) % 3) * 6, h = 18 + ((i * 5 + from) % 3) * 6, a = x + i * 41; return <g key={i}><S d={`M${a} ${y - h}h${w}v${h}h${-w}Z`} f={f} sh={1} />{i % 2 ? <P d={`M${a + w / 2 - 2} ${y - h}h4v${h}h-4Z`} f={g} /> : <P d={dots(a + 5, y - h + 5, w - 9, h - 6, 8, 1.600)} f={g} />}<S d={`M${a - 2} ${y - h - 5}h${w + 4}v7h${-w - 4}Z`} f={g} sh={1} /></g>; })}</>;
const Lamp = ({ x, y }: { x: number; y: number }) => <><P d={`M${x - 20} ${y}L${x - 92} 372H${x + 92}L${x + 20} ${y}Z`} f="l" o={0.2} /><P d={`M${x - 1.200} -20H${x + 1.200}V${y - 20}H${x - 1.200}Z`} f="n" /><O x={x} y={y + 1} r={9} f="i" /><S d={`M${x - 8} ${y - 22}H${x + 8}Q${x + 14} ${y - 8} ${x + 28} ${y}H${x - 28}Q${x - 14} ${y - 8} ${x - 8} ${y - 22}Z`} f="n" /><P d={`M${x - 28} ${y}H${x + 28}V${y + 3}H${x - 28}Z`} f="l" /></>;
export const S02: Layer[] = [
  { far: 0, draw: () => <><Glow x={300} y={210} r={400} from="#fff0bd" mid={C.x} to="#7a3f0c" /><P d={bars(-20, -14, 660, 390, 30, 13)} f="d" o={0.28} /></> },
  { far: 0.2, draw: () => (
    <>
      {[134, 176].map((y, i) => <g key={y}><Boxes x={150 - i * 10} n={9} y={y} from={i * 2} /><S d={`M100 ${y}H500V${y + 6}H100Z`} f="d" /></g>)}
      <P d="M100 230H500V372H100Z" f="#8a4a10" /><P d={bars(104, 230, 390, 142, 14, 6)} f="#7a3f0c" /><S d="M96 224H504V231H96Z" f="l" sh={3} /><Row x={118} y={228} n={12} gap={34} s={0.56} />
    </>
  ) },
  { far: 0.35, draw: side => (
    <g transform={side ? 'translate(600 0) scale(-1 1)' : undefined}>
      <P d="M-20 196L214 214V372H-20Z" f="n" o={0.34} /><S d="M-20 188L214 207V213L-20 196Z" f="l" sh={3} />
      {Array.from({ length: 7 }, (_, i) => { const x = 6 + i * 33, y = 192 + x * 0.081; return <Row key={i} x={x} y={y} n={1} s={0.86 - i * 0.055} from={side ? i * 7 + 3 : i * 5 + 1} />; })}
      {/* A coat whose tail is not a coat’s, and shoes that nobody has left there */}
      {!side && <><P d="M130 300H139V350H130ZM146 300H155V350H146Z" f="p" />{[130, 146].map(x => <g key={x}><S d={`M${x - 3} 346H${x + 8}L${x + 13} 352Q${x + 22} 355 ${x + 22} 360H${x - 5}Z`} f="i" sh={1} /><P d={`M${x - 5} 357.500H${x + 22}V361H${x - 5}Z`} f="h" /></g>)}<S d="M152 262L180 244L175 264L183 284L153 273Z" f="h" sh={2} /><path d="M157 265L175 251M158 268H176M157 271L177 278" stroke={C.w} strokeWidth="1.800" /></>}
    </g>
  ) },
  { far: 0.4, draw: () => <>{[70, 214, 386, 530].map(x => <Lamp key={x} x={x} y={132} />)}</> },
  { far: 0.55, draw: side => (
    <>
      {side === 1 && <At x={352} y={410} s={0.56}><FatouFigure mood="smile" l={[[-60, -206], [-84, -176]]} lh="flat" r={[[52, -196], [30, -168]]} rh="hold" /></At>}
      {/* The counter */}
      <P d="M150 306H450V380H150Z" f="n" o={0.3} /><S d="M156 302H444V390H156Z" f="#6b3a0b" sh={0} />{Array.from({ length: 6 }, (_, i) => <g key={i}><S d={`M${164 + i * 47} 314h37v52h-37Z`} f="d" sh={0} /><P d={`M${169 + i * 47} 319h27v42h-27Z`} f="#6b3a0b" /></g>)}
      <S d="M146 292H454V304H146Z" f="x" sh={4} /><P d="M146 292H454V295H146Z" f="l" />
      <At x={300} y={292}><S d="M-13 0Q-13 -15 0 -15Q13 -15 13 0Z" f="l" sh={1} /><P d="M0 -15Q13 -15 13 0H0Z" f="x" /><O y={-16.5} r={2.600} f="d" /><P d="M-16 -2H16V1H-16Z" f="d" /></At>
      {/* A ticket goes from one hand to the other */}
      <S d="M286 266L312 262L315 277L289 281Z" f="i" sh={2} /><P d="M299 264.500L300.500 279L302 278.800L300.500 264.300Z" f="k" /><g transform="translate(293 268) rotate(-9)"><Tag t="42" x={0} y={0} h={8} f={C.r} /></g>
      <S d="M396 270L420 274L418 292H394Z" f="y" sh={1.500} />{[0, 1, 2].map(i => <S key={i} d={`M${398 + i * 6} ${266 - i * 3}h14v${26 + i * 3}h-14Z`} f="i" sh={1} />)}
    </>
  ) },
  { far: 0.7, draw: side => (
    <>
      {!side && <><At x={98} y={390} s={0.55}><GuestFigure who="coq" /></At><At x={222} y={402} s={0.6}><OliveFigure mood="doubt" l={[[-46, -188], [-38, -150]]} r={[[52, -204], [86, -210]]} rh="flat" /></At></>}
      {side === 1 && <At x={498} y={398} s={0.58} flip><GuestFigure who="citron" /></At>}
      {side === 1 && <Magpie x={432} y={128} s={0.44} holds={<><S d="M-24 6L-4 4L-2 22L-22 24Z" f="i" sh={1} /><Tag t="42" x={-13} y={9} h={9} f={C.r} /></>} />}
    </>
  ) },
  frame({ drape: null, cloth: '#2a1805', hem: 'x', bulb: 'l', shell: ['l', 'd'], cut: 'flat', side: <><P d="M-30 100H60V108H-30Z" f="n" o={0.4} /><Hanging x={-6} y={92} s={1.760} cut="long" f="#2a1805" g="d" cloth="check" /><Hanging x={22} y={96} s={1.020} cut="fur" f="p" g="q" cloth="fur" ticket="l" /></> }),
];
