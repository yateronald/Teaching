// De A à Z: a tall A in the sun, a Z where one sleeps.
import { At, Cat, Cloud, L, Letters, O, P, R, Sky, Stars, useNight } from '../kit';
import { Person } from '../people';

const Leaf = ({ x, y, r = 0, f = 'w' }: { x: number; y: number; r?: number; f?: string }) => <At x={x} y={y} r={r}><R x={-7} y={-9} w={14} h={18} r={1} f={f} /><L d="M-4 -4H4M-4 0H4M-4 4H1" s="c" w={1.2} /></At>;
export function Abc() {
  const n = !!useNight();
  return (
    <>
      <Stars /><Sky x={n ? 58 : 60} y={64} r={27} />{!n && <><Cloud x={250} y={56} s={0.7} /><Cloud x={18} y={122} s={0.5} /></>}
      <R x={-160} y={262} w={620} h={340} f="b" /><R x={-160} y={262} w={620} h={7} f="c" />
      <Letters x={n ? 176 : 182} y={262} size={252} f="t" serif>{n ? 'Z' : 'A'}</Letters>
      {n
        ? <><At x={180} y={97}><Cat s={1.15} side="d" /></At><At x={24} y={-6}><Person who="samir" x={62} y={292} s={0.92} sit={26} mood="sleep" t={0.6} lh={[12, -42]} rh={[18, -38]} held={<P d="M8 -46L26 -44L24 -32L6 -34Z" f="w" />} /><P d="M40 292V268H72V292H67V274H45V292Z" f="v" /></At>{[[106, 178, 15], [118, 160, 11], [127, 145, 8]].map(([x, y, s]) => <Letters key={s} x={x} y={y} size={s} f="w">Z</Letters>)}<P d="M262 266v-36h-9l9 -20h12l9 20h-9v36Z" f="d" /><P d="M253 230h30l-9 -20h-12Z" f="y" /><O x={268} y={268} r={34} ry={5} f="g" /></>
        : <><L d="M84 266L132 118M102 266L150 124" s="r" w={4.4} />{Array.from({ length: 7 }, (_, i) => <L key={i} d={`M${91 + i * 6} ${244 - i * 18.6}L${109 + i * 6} ${246 - i * 18.4}`} s="r" w={3.4} />)}<Person who="aurore" x={122} y={187} s={0.82} mood="laugh" t={0.9} lh={[2, -66]} rh={[26, -72]} lf={[-8, 0]} rf={[6, -17]} rk={-1} held={<Leaf x={30} y={-76} r={12} f="y" />} /><Leaf x={206} y={118} r={-14} /><Leaf x={236} y={206} r={20} f="u" /><Leaf x={48} y={226} r={-24} /><Leaf x={26} y={274} r={76} /><Cat x={262} y={290} s={0.95} side="w" flip /></>}
    </>
  );
}
