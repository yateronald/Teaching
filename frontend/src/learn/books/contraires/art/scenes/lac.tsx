// 9. The lake: everything is seen twice, and the water lies. The sun is a moon in it, and the cat has changed its side.
import { At, Cat, Cloud, L, Night, O, P, R, Stars, useNight } from '../kit';
import { Person } from '../people';

const Fir = ({ x, y, s = 1, f }: { x: number; y: number; s?: number; f: string }) => <At x={x} y={y} s={s}><R x={-2.4} y={-6} w={4.8} h={8} f="r" /><P d="M0 -62L13 -38H8L18 -20H11L20 -4H-20L-11 -20H-18L-8 -38H-13Z" f={f} /></At>;
/** What stands above the water, down to y = 178. In the water, `lie` turns over two things. */
function World({ lie }: { lie?: boolean }) {
  const n = !!useNight(), back = n ? 'c' : '#b9d3ee', snow = n ? 'a' : '#ffffff', hill = n ? 'b' : '#8fd0a9', fir = n ? 'a' : '#2f8f63', sun = n === !!lie;
  return (
    <>
      <At x={74} y={72}>{sun ? <O x={0} y={0} r={24} f="y" /> : <path d="M8 -22A24 24 0 1 0 22 8A19 19 0 0 1 8 -22Z" fill={n ? 'var(--jw)' : '#7783b4'} />}</At>
      {!n && !lie && <Cloud x={176} y={52} s={0.75} f="a" />}
      <P d="M-170 178L-90 104L-40 150L38 84L104 156L176 66L262 160L340 92L460 178Z" f={back} /><P d="M176 66L152 97L166 94L176 102L188 93L203 96ZM38 84L16 103L30 101L40 108L58 106ZM340 92L322 108L340 104L356 108Z" f={snow} />
      <P d="M-170 178V150Q-60 126 40 158T230 150T460 150V178Z" f={hill} />
      <Fir x={18} y={172} s={0.8} f={fir} /><Fir x={46} y={176} s={1.05} f={fir} /><Fir x={-22} y={176} s={0.95} f={fir} /><Fir x={280} y={174} s={0.9} f={fir} /><Fir x={312} y={176} s={0.8} f={fir} />
      <At x={104} y={176}><R x={-25} y={-30} w={50} h={30} f="r" /><P d="M-31 -28L0 -52L31 -28Z" f="t" /><R x={12} y={-52} w={6} h={16} f="t" /><R x={-17} y={-22} w={13} h={12} f="l" /><R x={4} y={-20} w={11} h={20} f="d" /></At>
      <Cat x={186} y={171} s={0.84} side={n === !!lie ? 'w' : 'd'} />
      {n ? <Person who="samir" x={242} y={171} s={0.88} flip mood={lie ? 'laugh' : 'calm'} t={0.8} lh={[-13, -46]} rh={lie ? [20, -88] : [14, -46]} re={1} /> : <Person who="aurore" x={242} y={171} s={0.92} flip mood={lie ? 'sad' : 'laugh'} t={0.8} lh={[-15, -46]} rh={lie ? [15, -46] : [21, -84]} re={1} />}
    </>
  );
}
export function Lac() {
  const n = useNight(), water = n ? '#2b3777' : '#8cc6ee', ray = n ? '#8f9bd8' : '#ffffff';
  return (
    <>
      <Stars /><World />
      <P d="M-170 176H460V600H-170Z" f={water} />
      <g transform="translate(0 356) scale(1 -1)"><Night.Provider value={n}><World lie /></Night.Provider></g>
      <P d="M-170 178H460V600H-170Z" f={water} o={0.42} />
      {[[-20, 206, 60], [96, 198, 40], [170, 226, 70], [30, 244, 54], [218, 262, 60], [84, 284, 76], [-60, 276, 50]].map(([x, y, w]) => <L key={`${x}${y}`} d={`M${x} ${y}h${w}`} s={ray} w={2.2} o={0.75} />)}
      <R x={150} y={170} w={320} h={8} f="r" /><R x={150} y={176} w={320} h={3} f="#00000033" />{[166, 214, 262].map(x => <R key={x} x={x} y={172} w={7} h={20} f="r" />)}
    </>
  );
}
