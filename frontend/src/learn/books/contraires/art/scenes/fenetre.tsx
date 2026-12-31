// 2. A window of number 12: Aurore by day, Samir by night. The two pages look at each other.
import { At, Cat, L, O, P, R, useNight } from '../kit';
import { Person } from '../people';

const Pot = ({ x, y, s = 1, kind = 0 }: { x: number; y: number; s?: number; kind?: 0 | 1 | 2 }) => (
  <At x={x} y={y} s={s}>
    {kind === 0 && [-34, -12, 10, 32].map(r => <At key={r} y={-16} r={r}><P d="M0 0Q-9 -16 0 -34Q9 -16 0 0Z" f={r % 20 ? '#2f9a6b' : '#46b483'} /></At>)}
    {kind === 1 && <><L d="M0 -14Q-3 -30 0 -40M0 -26Q8 -30 10 -36M0 -22Q-9 -26 -11 -32" s="#2f9a6b" w={2.4} />{[[0, -43], [11, -38], [-12, -34]].map(([x, y]) => <O key={x} x={x} y={y} r={5.4} f="t" />)}{[[0, -43], [11, -38], [-12, -34]].map(([x, y]) => <O key={x} x={x} y={y} r={1.9} f="y" />)}</>}
    {kind === 2 && <P d="M-4 -14Q-12 -20 -9 -30Q-5 -36 0 -30Q5 -40 9 -31Q13 -22 4 -14Z" f="#3fa877" />}
    <P d="M-11 0L-13.5 -17H13.5L11 0Z" f="r" /><R x={-15} y={-20} w={30} h={5} f="r" />
  </At>
);
const Book = ({ x, y, w, h, f }: { x: number; y: number; w: number; h: number; f: string }) => <><R x={x} y={y - h} w={w} h={h} f={f} /><R x={x + 3} y={y - h + 1.6} w={w - 3} h={h - 3.2} f="w" /></>;

export function Fenetre() {
  const n = useNight(), night = !!n;
  return (
    <>
      <R x={-120} y={-400} w={540} h={900} f="a" />
      {/* a few bricks, and the pipe of the wall */}
      {[[-8, 40], [16, 66], [262, 24], [276, 92], [10, 200], [268, 216], [24, 286], [252, 282], [130, -46], [176, -70], [88, -30]].map(([x, y]) => <P key={`${x}${y}`} d={`M${x} ${y}h26v8h-26Z`} f="b" o={0.55} />)}
      <R x={284} y={-400} w={9} h={900} f="b" />
      {/* the room */}
      <R x={62} y={26} w={176} h={206} f={night ? 'y' : 'u'} />
      {night
        ? <><P d="M196 26V72M184 72H208L214 90H178Z" f="t" /><L d="M196 26V72" s="d" w={2} /><R x={74} y={64} w={52} h={66} f="w" /><R x={78} y={68} w={44} h={58} f="d" />{[[88, 82, 1.4], [104, 76, 1], [112, 96, 1.6], [92, 108, 1], [106, 116, 1.2]].map(([x, y, r]) => <O key={x} x={x} y={y} r={r} f="w" />)}</>
        : <><R x={70} y={52} w={58} h={4} f="r" />{[[74, 9], [84, 13], [98, 8], [107, 15]].map(([x, h]) => <R key={x} x={x} y={52 - h * 1.7} w={8} h={h * 1.7} f={h % 2 ? 't' : 'w'} />)}<Pot x={204} y={92} s={0.8} kind={2} /><R x={182} y={92} w={46} h={4} f="r" /><R x={78} y={78} w={34} h={26} f="w" /><P d="M82 101L92 88L99 95L104 90L109 101Z" f="t" /></>}
      {night
        ? <Person who="samir" x={146} y={332} s={2} t={1} mood="calm" lh={[-15, -52]} rh={[17, -55]} />
        : <Person who="aurore" x={146} y={326} s={2.3} t={1} mood="laugh" lh={[-17, -52]} rh={[25, -72]} re={1} />}
      {/* the curtains: hers fly, his are tied */}
      {night ? <><P d="M62 26H92Q88 120 72 150Q70 200 62 232Z" f="w" o={0.9} /><P d="M238 26H208Q212 120 228 150Q230 200 238 232Z" f="w" o={0.9} /></> : <><P d="M62 26H88Q80 90 92 140Q76 190 40 206Q58 150 62 100Z" f="w" /><P d="M238 26H216Q226 90 218 140Q230 170 238 176Z" f="w" /></>}
      {/* the wall under the window, the shutters, the frame */}
      <R x={-120} y={238} w={540} h={262} f="a" />{[[24, 286], [252, 282], [120, 296]].map(([x, y]) => <P key={x} d={`M${x} ${y}h26v8h-26Z`} f="b" o={0.55} />)}
      {[4, 240].map(x => <g key={x}><R x={x} y={20} w={56} h={212} f="t" /><L d={Array.from({ length: 17 }, (_, i) => `M${x + 8} ${32 + i * 12}h40`).join('')} s="v" w={3.4} cap="butt" /><L d={`M${x + 28} 20V232`} s="t" w={5} cap="butt" /></g>)}
      <P d="M56 20H244V238H56ZM64 28V230H236V28Z" f="w" />
      <R x={44} y={230} w={212} h={12} f="w" /><R x={50} y={242} w={200} h={6} f="b" />
      {/* the sill: hers is full, his is in order */}
      {night
        ? <><Book x={84} y={230} w={38} h={8} f="t" /><Book x={86} y={222} w={34} h={7} f="c" /><Book x={88} y={215} w={30} h={8} f="d" /><P d="M210 230h18v-15h-18Z" f="w" /><L d="M228 219q8 0 8 4t-8 4" s="w" w={2.4} /><L d="M215 211q-3 -5 0 -9t0 -9M223 211q-3 -5 0 -9t0 -9" s="w" w={1.6} o={0.7} /><Cat x={183} y={231} s={0.95} side="d" /></>
        : <><Pot x={78} y={232} s={1.05} /><Pot x={106} y={232} s={0.8} kind={1} /><Pot x={226} y={232} s={0.95} kind={2} /><Cat x={186} y={231} s={0.95} side="w" /><P d="M126 230h22l3 -4h-28Z" f="w" /></>}
      {!night && [[70, 262], [112, 254], [162, 268], [214, 258]].map(([x, y], i) => <g key={x}><L d={`M${x} 244Q${x + (i % 2 ? 5 : -5)} ${y - 6} ${x} ${y}`} s="#2f9a6b" w={2.2} /><O x={x} y={y} r={3.4} f="t" /></g>)}
    </>
  );
}
