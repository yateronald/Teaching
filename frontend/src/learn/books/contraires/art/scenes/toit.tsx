// 12. The roof at dawn: one sun behind the fold, one table, and one cat, white on one page and black on the other.
import { At, Cat, Cloud, L, O, P, R, seeded, useNight } from '../kit';
import { Person } from '../people';

/** The roofs of the town, far away. */
function Town({ y, f, seed, h, lit }: { y: number; f: string; seed: number; h: number; lit?: boolean }) {
  const rnd = seeded(seed), out: { x: number; w: number; t: number }[] = [];
  for (let x = -140; x < 440;) { const w = 24 + rnd() * 30; out.push({ x, w, t: h * (0.4 + rnd() * 0.6) }); x += w; }
  return <g><P d={`M-140 420V${y}${out.map(({ x, w, t }, i) => (i % 3 === 1 ? `V${(y - t).toFixed(1)}L${(x + w / 2).toFixed(1)} ${(y - t - 9).toFixed(1)}L${(x + w).toFixed(1)} ${(y - t).toFixed(1)}` : `V${(y - t).toFixed(1)}H${(x + w).toFixed(1)}`)).join('')}V420Z`} f={f} />{lit && out.filter((_, i) => i % 2).map(({ x, w, t }) => <R key={x} x={x + w / 2 - 3} y={y - t + 9} w={5} h={7} f="y" />)}</g>;
}
export function Toit() {
  const n = !!useNight(), c = n ? ['#1f2a63', '#3a3f80', '#6a5590'] : ['#fff4cf', '#ffe6a0', '#ffd66b'];
  return (
    <>
      {[236, 176, 128].map((r, i) => <O key={r} x={300} y={178} r={r} f={c[i]} />)}<O x={300} y={178} r={84} f="#ffc629" />
      {n ? <>{Array.from({ length: 9 }, (_, i) => <O key={i} x={34 + ((i * 47) % 150)} y={40 + ((i * 31) % 66)} r={i % 3 ? 0.9 : 1.6} f="w" />)}<path d="M66 52A15 15 0 1 0 80 70A12.5 12.5 0 0 1 66 52Z" fill="#e8ecfd" /></> : <><Cloud x={74} y={70} s={0.8} f="#fff" /><Cloud x={168} y={42} s={0.5} f="#fff" />{[[118, 96], [136, 86], [98, 84]].map(([x, y]) => <L key={x} d={`M${x} ${y}q5 -5 9 0q4 -5 9 0`} s="d" w={1.8} />)}</>}
      <Town y={206} f={n ? '#303b7c' : '#bcc6e4'} seed={8} h={34} lit={n} /><Town y={226} f={n ? 'a' : '#7683b6'} seed={23} h={30} />
      {/* the roof: zinc, chimneys, a parapet */}
      <R x={-160} y={224} w={620} h={400} f={n ? '#3b4684' : '#dfe4f3'} />{Array.from({ length: 13 }, (_, i) => <L key={i} d={`M${300 - (i - 1) * 34} 224L${300 - (i - 1) * 62} 420`} s={n ? '#2c366f' : '#c3cce6'} w={2} />)}<R x={-160} y={219} w={620} h={8} f={n ? '#5563a8' : '#fff'} />
      <R x={46} y={166} w={50} h={64} f="t" /><R x={41} y={160} w={60} h={9} f="v" />{[51, 65, 79].map(x => <P key={x} d={`M${x} 160v-13h11v13Z`} f="r" />)}
      {n ? <><R x={112} y={196} w={20} h={24} f="r" /><R x={114} y={198} w={16} h={16} f="y" /><L d="M116 196q6 -12 12 0" s="r" w={2} /></> : <><P d="M108 220v-14h24v14Z" f="r" /><P d="M120 208q-16 -8 -12 -28q12 6 13 18q4 -16 15 -16q2 18 -15 26Z" f="#2f9a6b" /><O x={112} y={182} r={4} f="t" /><O x={134} y={186} r={4} f="t" /></>}
      {/* the table: two cups, one cat */}
      <L d="M300 226V292M272 294H328" s="d" w={5} /><P d="M238 218H362V227H238Z" f="d" /><R x={252} y={204} w={13} h={14} r={2} f={n ? 't' : 'w'} /><L d="M252 208h-5v6h5" s={n ? 't' : 'w'} w={2.4} /><L d="M256 199q-3 -4 0 -8M262 199q-3 -4 0 -8" s="w" w={1.8} />
      <Cat x={300} y={218} s={1.5} flip={n} />
      {/* the two of them, face to face at last */}
      <At x={178} y={298} s={1.24}><At x={-178} y={-292}><P d="M158 292V228H164V262H202V292H196V268H164V292Z" f="v" />
      {n ? <Person who="samir" x={178} y={292} s={1.02} sit={30} mood="smile" t={1} lh={[18, -52]} rh={[24, -44]} /> : <Person who="aurore" x={178} y={292} s={1.1} sit={28} mood="laugh" t={1} lh={[16, -52]} rh={[24, -78]} re={1} />}</At></At>
    </>
  );
}
