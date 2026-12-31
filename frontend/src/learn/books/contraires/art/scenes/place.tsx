// 10. The square in summer: forty degrees at noon, and the storm at night. « Il ne fait pas froid », say the people.
import { At, Cat, L, Letters, O, P, R, seeded, Sky, useNight } from '../kit';
import { Person } from '../people';

const Cross = ({ x, y, n }: { x: number; y: number; n: boolean }) => (
  <At x={x} y={y}><R x={-3} y={26} w={6} h={126} f="d" /><P d="M-10 -28H10V-10H28V10H10V28H-10V10H-28V-10H-10Z" f="#1f9d5c" /><P d="M-7 -25H7V-7H25V7H7V25H-7V7H-25V-7H-7Z" f="#0f3d2a" /><Letters x={0} y={5} size={14} f={n ? '#9fe8ff' : '#ffd23d'}>{n ? '12°' : '40°'}</Letters></At>
);
const Chair = ({ x, y, r = 0, s = 1, flip }: { x: number; y: number; r?: number; s?: number; flip?: boolean }) => <At x={x} y={y} r={r} s={s} flip={flip}><L d="M-9 0L-7 -18H9L11 0M-7 -18L-11 -40" s="r" w={3} /><L d="M-8 -26H-3" s="r" w={3} /></At>;

export function Place() {
  const n = !!useNight(), rnd = seeded(31);
  return (
    <>
      {!n && <R x={-160} y={-420} w={620} h={660} f="#fff1c4" />}
      {n ? <>{[[40, 58, 1.5], [130, 46, 1.9], [236, 60, 1.6], [310, 50, 1.4], [-30, 52, 1.4]].map(([x, y, s]) => <At key={x} x={x} y={y} s={s}><P d="M-34 0Q-38 -12 -24 -14Q-20 -28 -4 -24Q8 -34 18 -20Q34 -20 32 0Z" f="b" /></At>)}<P d="M176 50L150 104H168L148 152L200 90H180L200 50Z" f="y" /></>
        : <><O x={150} y={90} r={48} f="#ffe08a" /><Sky x={150} y={90} r={32} />{Array.from({ length: 14 }, (_, i) => <At key={i} x={150} y={90} r={i * (360 / 14)}><L d="M0 -54V-63" s="y" w={4.4} /></At>)}</>}
      {/* the café, and the houses behind */}
      <P d="M96 238V150L120 132L144 150V238ZM196 238V160H320V238Z" f={n ? 'a' : '#f3d9a2'} /><P d="M90 152L120 128L150 152Z" f={n ? 'c' : '#d98f5c'} />{[[112, 164], [112, 194], [212, 176], [238, 176], [212, 206]].map(([x, y]) => <R key={`${x}${y}`} x={x} y={y} w={15} h={19} f={n ? 'l' : '#8fb7d8'} />)}
      <R x={-160} y={108} w={252} h={130} f="u" /><R x={-160} y={102} w={258} h={9} f="t" /><Letters x={50} y={128} size={15} f={n ? 'w' : 'v'}>CAFÉ</Letters>
      <R x={12} y={150} w={34} h={88} f="v" /><R x={16} y={155} w={26} h={50} f="l" /><R x={54} y={158} w={32} h={46} f="v" /><R x={57} y={161} w={26} h={40} f="l" />
      {n ? <><R x={2} y={138} w={94} h={7} r={3} f="w" /><Cat x={70} y={200} s={0.62} side="d" /></> : <>{Array.from({ length: 6 }, (_, i) => <P key={i} d={`M${2 + i * 15.6} 136h15.6l${(i - 2) * 1.4} 20h-17Z`} f={i % 2 ? 'w' : 't'} />)}</>}
      <Cross x={256} y={114} n={n} />
      <R x={-160} y={238} w={620} h={400} f={n ? 'c' : '#e9cf98'} /><L d="M-160 262H460M-160 290H460" s={n ? 'b' : '#d8b978'} w={1.6} />
      {/* the fountain */}
      <P d="M128 262H232L224 288H136Z" f={n ? 'b' : '#b9a98a'} /><R x={122} y={256} w={116} h={9} r={3} f={n ? 'a' : '#cdbf9f'} /><P d="M130 257H230Q180 263 130 257Z" f="#59b4ea" />
      {n
        ? <>
          <R x={176} y={214} w={8} h={44} f="a" /><P d="M160 214H200L192 222H168Z" f="a" />
          <Person who="samir" x={52} y={294} s={0.98} mood="oh" t={0.8} lean={-12} lh={[-14, -46]} rh={[14, -80]} lf={[-14, 0]} rf={[12, 0]} re={1} held={<><L d="M14 -76V-116" s="d" w={2.4} /><P d="M-12 -138Q14 -108 42 -136Q34 -112 14 -114Q-6 -112 -12 -138Z" f="t" /><L d="M-12 -138L14 -116L42 -136M14 -116V-128" s="d" w={1.4} /></>} />
          <Chair x={116} y={262} r={-64} /><Chair x={252} y={292} r={24} flip /><P d="M282 210l12 -7l4 11l-13 5Z" f="w" /><P d="M210 192l11 3l-3 11l-11 -4Z" f="w" />
          <g opacity={0.75}>{Array.from({ length: 36 }, (_, i) => { const x = Math.round(rnd() * 330) - 12, y = 84 + Math.round(rnd() * 200); return <L key={i} d={`M${x} ${y}l-7 20`} s="#aebcf2" w={1.8} />; })}</g>
        </>
        : <>
          <Person who="marcel" x={184} y={263} s={0.94} sit={14} flip mood="calm" t={0.4} lh={[-10, -44]} rh={[17, -62]} held={<><P d="M10 -78Q22 -84 30 -70L18 -60Z" f="w" /><L d="M18 -61L16 -55" s="r" w={2} /></>} /><R x={122} y={256} w={116} h={9} r={3} f="#cdbf9f" /><P d="M150 258h14l3 -8M192 252l8 6" f="n" s="#59b4ea" w={2.4} />
          <Chair x={34} y={274} s={1.1} /><Person who="ines" x={38} y={272} s={0.88} sit={20} mood="oh" t={0.6} lean={-14} lh={[-16, -46]} rh={[20, -60]} re={1} held={<><P d="M16 -62L12 -82Q24 -88 32 -78Z" f="t" /></>} />
          <R x={74} y={246} w={40} h={4} f="w" /><L d="M94 250V276M84 278L94 272L104 278" s="w" w={3} /><P d="M86 246V234H98V246Z" f="#f1573a" /><L d="M96 234L101 224" s="w" w={2} />
          <Cat x={252} y={290} s={0.9} side="w" /><P d="M112 296q8 -7 16 -3q12 0 10 5h-28Z" f="#f7b6c4" /><P d="M132 292l12 -4l2 5l-12 3Z" f="r" />
        </>}
    </>
  );
}
