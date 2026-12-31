// 4. The station: at eight in the morning, everybody; at eight in the evening, nobody. The clock says the same thing.
import { At, Cat, L, Letters, O, P, R, Stars, useNight } from '../kit';
import { Person } from '../people';

const Case = ({ x, y, f, s = 1 }: { x: number; y: number; f: string; s?: number }) => <At x={x} y={y} s={s}><L d="M-5 -22V-32H5V-22" s="d" w={2} /><R x={-10} y={-23} w={20} h={21} r={2} f={f} /><O x={-6} y={-1} r={1.8} f="d" /><O x={6} y={-1} r={1.8} f="d" /></At>;
const Bench = ({ x, y }: { x: number; y: number }) => <At x={x} y={y}><R x={-36} y={-34} w={72} h={6} r={1} f="r" /><R x={-36} y={-25} w={72} h={5} r={1} f="r" /><R x={-39} y={-18} w={78} h={5} r={1} f="r" /><L d="M-30 -34V0M30 -34V0" s="d" w={3} /></At>;

export function Gare() {
  const n = !!useNight();
  return (
    <>
      <R x={-120} y={-300} w={540} h={600} f="a" />
      {/* the great window, and what is on the tracks */}
      <P d="M52 206V130A98 98 0 0 1 248 130V206Z" f="w" /><P d="M59 206V130A91 91 0 0 1 241 130V206Z" f={n ? 'd' : '#bfe0fb'} />
      {n ? <><At x={76} y={132}><Stars n={16} seed={23} w={150} h={62} y={-56} /></At><P d="M59 176L90 160L118 172L160 150L204 170L241 158V206H59Z" f="b" /><L d="M59 192H241M59 198H241" s="c" w={2} /></>
        : <><P d="M59 176L90 160L118 172L160 150L204 170L241 158V206H59Z" f="#8fd0a9" /><R x={59} y={134} w={150} h={58} r={12} f="t" /><R x={59} y={134} w={40} h={58} f="t" />{[66, 96, 126].map(x => <R key={x} x={x} y={146} w={24} h={18} r={3} f="w" />)}<P d="M160 146h26q14 4 16 18h-42Z" f="w" /><R x={59} y={174} w={150} h={5} f="y" /><R x={59} y={194} w={182} h={5} f="c" /></>}
      <L d="M105 51V206M195 51V206M59 130H241" s="w" w={3.4} /><R x={52} y={203} w={196} h={6} f="w" />
      {/* the columns, the floor */}
      {[18, 262].map(x => <g key={x}><R x={x} y={20} w={20} h={224} f="b" /><R x={x - 5} y={236} w={30} h={10} f="b" /><R x={x - 5} y={22} w={30} h={8} f="b" /></g>)}
      <R x={-120} y={14} w={540} h={8} f="b" /><R x={-120} y={246} w={540} h={400} f={n ? 'c' : 'w'} /><P d="M-120 246H420V254H-120Z" f="b" /><L d="M120 254L96 420M180 254L204 420M60 254L-12 420M240 254L312 420M-60 276H400M-60 312H400" s="b" w={1.4} />
      {/* the clock: eight, twice a day. (By night the picture is turned round, and so are the hands.) */}
      <L d="M150 22V60" s="d" w={3} /><O x={150} y={90} r={35} f="t" /><O x={150} y={90} r={29} f="w" />{Array.from({ length: 12 }, (_, i) => <At key={i} x={150} y={90} r={i * 30}><R x={-1} y={-26} w={2} h={i % 3 ? 4 : 7} f="d" /></At>)}
      <At x={150} y={90} r={n ? 120 : 240}><R x={-2} y={-16} w={4} h={20} r={1.5} f="d" /></At><R x={148.7} y={67} w={2.6} h={26} r={1} f="d" /><O x={150} y={90} r={3.2} f="t" />
      {/* the board */}
      <R x={-4} y={84} w={62} h={58} r={2} f="d" /><Letters x={27} y={96} size={9.5} f="y">{n ? 'ARRIVÉES' : 'DÉPARTS'}</Letters>{[104, 114, 124, 134].map((y, i) => <g key={y}><R x={2} y={y} w={12} h={4} f="y" o={n && i ? 0.3 : 1} /><R x={18} y={y} w={[30, 22, 34, 26][i]} h={4} f="w" o={n && i ? 0.25 : 1} /></g>)}
      <Bench x={236} y={262} />
      {n
        ? <><Cat x={230} y={246} s={0.62} side="d" /><Person who="samir" x={104} y={288} s={0.98} mood="calm" t={1} lh={[-13, -46]} rh={[17, -44]} lf={[-11, 0]} rf={[13, 0]} held={<><L d="M14 -44L17 -50L20 -44" s="y" w={1.6} /><R x={9} y={-44} w={17} h={13} r={2} f="y" /></>} /><P d="M196 296l3 -7l9 2l-2 6Z" f="w" /><O x={34} y={291} r={3} f="w" /></>
        : <><Person who="marcel" x={222} y={262} s={0.72} sit={18} flip t={0.4} mood="calm" lh={[-8, -52]} rh={[17, -56]} held={<P d="M4 -70L22 -66V-48L4 -51Z" f="w" />} /><Person who="lin" x={258} y={258} s={0.76} flip mood="smile" t={0.6} rh={[13, -58]} held={<><R x={10} y={-66} w={6} h={8} f="t" /></>} />
          <Person who="paul" x={62} y={270} s={0.86} t={0.8} mood="smile" lh={[-13, -46]} rh={[17, -88]} re={1} /><Person who="kid" x={92} y={274} s={0.92} flip mood="laugh" lh={[-15, -76]} le={1} rh={[14, -60]} />
          <Case x={122} y={296} f="y" s={1.1} /><Person who="rose" x={156} y={294} s={1} mood="oh" t={1} lean={12} lh={[-24, -40]} rh={[22, -62]} le={-1} re={-1} lf={[-24, -8]} rf={[20, 0]} lk={-1} rk={-1} />
          <Person who="aurore" x={24} y={300} s={0.98} t={0.9} mood="laugh" lh={[-14, -44]} rh={[14, -48]} held={<><L d="M-10 -72L12 -48" s="t" w={2.4} /><P d="M2 -52H22L20 -32H4Z" f="t" /><P d="M7 -52V-57H16V-52Z" f="w" /></>} /></>}
    </>
  );
}
