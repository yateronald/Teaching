// 11. Two banks, one bridge: by day a village, by night a city. The bridge goes from one page to the other.
import { At, Cat, Cloud, L, O, P, R, seeded, Sky, Stars, useNight } from '../kit';
import { Person } from '../people';

const House = ({ x, y, w, h, wall, roof }: { x: number; y: number; w: number; h: number; wall: string; roof: string }) => <g><R x={x} y={y - h} w={w} h={h} f={wall} /><P d={`M${x - 5} ${y - h + 1}L${x + w / 2} ${y - h - w * 0.5}L${x + w + 5} ${y - h + 1}Z`} f={roof} /><R x={x + w * 0.2} y={y - h + 8} w={w * 0.22} h={11} f="b" /><R x={x + w * 0.58} y={y - h + 8} w={w * 0.22} h={11} f="b" /></g>;
/** A tower, and its lit windows. */
function Tower({ x, w, h, f, seed }: { x: number; w: number; h: number; f: string; seed: number }) {
  const rnd = seeded(seed), cols = Math.floor((w - 6) / 9), rows = Math.floor((h - 12) / 13);
  return <g><R x={x} y={214 - h} w={w} h={h + 4} f={f} />{Array.from({ length: cols * rows }, (_, i) => { const on = rnd() > 0.42; return on ? <R key={i} x={x + 5 + (i % cols) * 9} y={214 - h + 9 + Math.floor(i / cols) * 13} w={5} h={7} f="y" o={rnd() > 0.5 ? 1 : 0.6} /> : null; })}</g>;
}
export function Rives() {
  const n = !!useNight(), bank = n ? 'b' : '#6cc391', stone = n ? '#7f8bc8' : '#d9c49a', dark = n ? '#5b67a6' : '#bfa877', water = n ? '#2b3777' : '#6fb7ec';
  return (
    <>
      <Stars /><Sky x={222} y={56} r={24} />{!n && <><Cloud x={84} y={48} s={0.8} /><Cloud x={286} y={96} s={0.55} /></>}
      {n
        ? <><Tower x={-120} w={60} h={90} f="c" seed={5} /><Tower x={-56} w={46} h={120} f="b" seed={9} /><Tower x={-6} w={40} h={104} f="c" seed={3} /><Tower x={18} w={44} h={150} f="b" seed={11} /><L d="M40 64V44" s="b" w={3} /><O x={40} y={43} r={2.4} f="t" /><Tower x={66} w={50} h={86} f="c" seed={17} /><Tower x={106} w={36} h={128} f="b" seed={21} /><P d="M106 86L124 72L142 86Z" f="b" /><Tower x={146} w={38} h={70} f="c" seed={29} /></>
        : <>
          <P d="M-160 214V170Q-60 130 30 158T190 176L214 214Z" f="#a9dcbd" />{[[-20, 168], [6, 160], [150, 178]].map(([x, y]) => <At key={x} x={x} y={y}><R x={-2} y={-8} w={4} h={10} f="r" /><O x={0} y={-18} r={10} ry={13} f="#3b9c6b" /></At>)}
          <House x={14} y={214} w={40} h={34} wall="#fff" roof="t" /><R x={68} y={138} w={24} h={76} f="#fff" /><P d="M64 140L80 96L96 140Z" f="v" /><L d="M80 98V84M75 89H85" s="d" w={2} /><O x={80} y={154} r={7} f="u" /><L d="M80 154V149M80 154L84 156" s="d" w={1.4} /><R x={92} y={176} w={34} h={38} f="#fff" /><P d="M88 178L109 162L130 178Z" f="v" /><House x={132} y={214} w={36} h={28} wall="#fff1cf" roof="t" /><P d="M22 214V196h9v18ZM104 214V194h10v20ZM146 214V198h8v16Z" f="r" />
        </>}
      {/* the bank, the river, the bridge */}
      <P d="M-160 212H196Q214 214 210 236Q204 262 178 300L150 400H-160Z" f={bank} /><P d="M204 236H460V600H40Q150 330 196 262Z" f={water} />{[[226, 262], [262, 276], [206, 288], [286, 250]].map(([x, y]) => <L key={x} d={`M${x} ${y}q6 -4 12 0t12 0`} s="#ffffff88" w={1.8} />)}
      <P d="M176 222H460V240H432A24 24 0 0 0 384 240H362A24 24 0 0 0 314 240H292A25 25 0 0 0 242 240V252H224V240Q214 226 196 232H176Z" f={stone} /><P d="M292 238V256H314V238ZM224 238V256H242V238Z" f={dark} /><R x={170} y={214} w={300} h={9} f={dark} /><L d="M186 214V204M206 214V204M226 214V204M246 214V204M266 214V204M286 214V204M306 214V204M170 204H460" s={dark} w={2.4} />
      {n
        ? <><Person who="samir" x={226} y={214} s={0.62} mood="smile" t={1} lh={[-13, -46]} rh={[20, -84]} re={1} lf={[-10, 0]} rf={[11, 0]} /><At x={36} y={262}><R x={-34} y={-22} w={66} h={18} r={5} f="t" /><P d="M-22 -21L-14 -34H12L22 -21Z" f="t" /><P d="M-17 -22L-11 -31H-2V-22ZM2 -22V-31H10L16 -22Z" f="y" /><O x={-19} y={-4} r={6.4} f="d" /><O x={18} y={-4} r={6.4} f="d" /><P d="M32 -16L74 -24V0L32 -10Z" f="g" /></At><Cat x={182} y={252} s={0.62} side="d" /><P d="M130 214V180h16v6h-10v28Z" f="d" /><O x={144} y={188} r={4} f="y" />
          {[[90, 288, 'lin'], [120, 297, 'paul'], [148, 288, 'awa']].map(([x, y, who]) => <Person key={who} who={who as 'lin'} x={x as number} y={y as number} s={0.66} t={0.8} mood="calm" lf={[-8, 0]} rf={[9, 0]} />)}</>
        : <><Person who="aurore" x={232} y={214} s={0.68} mood="laugh" t={1} lh={[-14, -46]} rh={[21, -84]} re={1} /><At x={66} y={272}><P d="M-26 -30Q-8 -36 18 -32Q24 -28 22 -16L20 0H15L14 -12H-14L-15 0H-20L-22 -14Q-28 -20 -26 -30Z" f="w" /><P d="M-14 -33Q-4 -36 4 -33Q2 -22 -8 -24ZM10 -32Q20 -32 21 -24Q12 -22 10 -32Z" f="d" /><P d="M18 -33L32 -42L42 -36L38 -28L24 -24Z" f="w" /><P d="M34 -33L42 -36L38 -28Z" f="#f7b6c4" /><O x={32} y={-36} r={1.4} f="d" /></At>{[[20, 262], [116, 286], [134, 246], [30, 290]].map(([x, y]) => <O key={x} x={x} y={y} r={2.6} f="y" />)}<Cat x={156} y={250} s={0.72} side="w" /></>}
    </>
  );
}
