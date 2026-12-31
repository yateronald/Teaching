// 3. The house, cut open like a cake: who is upstairs, who is downstairs, and where is the cat?
import { At, Cat, Cloud, L, O, P, R, Sky, Stars, useNight } from '../kit';
import { Person } from '../people';

const Lamp = ({ x, y }: { x: number; y: number }) => { const n = useNight(); return <>{!!n && <P d={`M${x - 5} ${y + 14}L${x - 26} ${y + 50}H${x + 26}L${x + 5} ${y + 14}Z`} f="g" />}<L d={`M${x} ${y}V${y + 7}`} s="k" w={1} /><P d={`M${x - 8} ${y + 15}L${x - 4} ${y + 7}H${x + 4}L${x + 8} ${y + 15}Z`} f={n ? 'y' : 't'} /></>; };
const Pane = ({ x, y }: { x: number; y: number }) => { const n = useNight(); return <><R x={x} y={y} w={20} h={26} f="w" /><R x={x + 2} y={y + 2} w={16} h={22} f={n ? 'd' : 'a'} /><L d={`M${x + 10} ${y + 2}V${y + 24}`} s="w" w={1.4} /></>; };

export function Coupe() {
  const n = !!useNight();
  return (
    <>
      <Stars />{n ? <O x={110} y={34} r={24} f="w" /> : <Sky x={40} y={24} r={21} />}{!n && <><Cloud x={268} y={6} s={0.8} /><Cloud x={8} y={64} s={0.6} /></>}
      <At x={18} y={31.4} s={0.88}>
      {/* the garden, the street */}
      <P d="M-90 262V214Q-60 190 -30 206Q-10 190 10 206Q30 200 40 216V262ZM262 262V222Q284 204 306 220Q340 200 390 226V262Z" f="b" /><R x={-90} y={262} w={480} h={300} f="d" /><R x={-90} y={262} w={480} h={7} f="c" />
      {/* the walls, the roof */}
      <P d="M44 262V78H256V262Z" f="t" /><P d="M34 80L66 14H234L266 80Z" f="e" /><R x={202} y={-2} w={14} h={30} f="v" /><R x={199} y={-6} w={20} h={6} f="e" />
      {/* third floor: Samir, tidy; second: you; first: Aurore; then the hall */}
      <P d="M52 76L78 24H222L248 76Z" f={n ? 'y' : 'u'} /><R x={52} y={82} w={196} h={54} f={n ? 'c' : 'w'} /><R x={52} y={142} w={196} h={54} f={n ? 'd' : 'g'} /><R x={52} y={202} w={196} h={60} f="a" />
      {/* the stairs, floor after floor */}
      {[262, 196, 136].map((y, i) => <g key={y}><P d={`M196 ${y}${Array.from({ length: 8 }, () => `v${i ? -7.5 : -8.25}h6.5`).join('')}V${y}Z`} f="r" /><L d={`M196 ${y - 18}L248 ${y - (i ? 78 : 84)}`} s="d" w={1.6} /></g>)}
      <R x={190} y={82} w={2} h={54} f="b" /><R x={190} y={142} w={2} h={54} f="b" />
      {/* the roof: a bed, a chair, a suitcase */}
      <P d="M136 26H164V48H136Z" f="w" /><P d="M138 28H162V46H138Z" f={n ? 'd' : 'a'} /><L d="M150 28V46" s="w" w={1.4} />
      <R x={80} y={62} w={56} h={6} f="w" /><R x={80} y={57} w={56} h={6} f="t" /><R x={77} y={50} w={4} h={26} f="d" /><R x={133} y={60} w={4} h={16} f="d" />
      {n ? <><R x={82} y={51} w={16} h={6} r={2} f="w" /><R x={196} y={61} w={18} h={15} r={1.5} f="r" /><L d="M201 61v-4h8v4" s="r" w={2} /></> : <><R x={82} y={48} w={52} h={10} r={5} f="c" /><O x={86} y={49} r={6} f="s2" /><P d="M79 48Q80 41 87 42.5Q93 42 92 47Q86 44 79 48Z" f="d" /></>}
      <R x={166} y={58} w={14} h={3} f="r" /><L d="M167 60V76M179 60V76M179 58V44" s="r" w={2.2} />
      {/* the reader's floor: a table, books, a lamp */}
      <Lamp x={120} y={82} /><Pane x={62} y={90} /><R x={96} y={114} w={46} h={3.5} f="r" /><L d="M100 117V136M138 117V136" s="r" w={2.4} />{[[104, 10, 't'], [109, 13, 'c'], [114, 9, 'd']].map(([x, h, f]) => <R key={x} x={Number(x)} y={114 - Number(h)} w={4} h={Number(h)} f={String(f)} />)}<R x={122} y={110} w={14} h={4} f="t" />
      <P d="M150 136V112Q150 108 155 108H158V124H172V136H168V129H154V136Z" f="v" />{n && <Person who="hugo" x={154} y={136} s={0.42} sit={28} flip rh={[14, -44]} lh={[13, -46]} />}
      {/* the first floor: plants, an armchair, a table lamp */}
      <Pane x={62} y={150} />{[92, 100, 108].map(x => <P key={x} d={`M${x} 142q-5 12 1 20q6 -8 -1 -20Z`} f="#2f9a6b" />)}<P d="M58 196l-2 -11h15l-2 11Z" f="r" /><P d="M63.5 186q-10 -8 -5 -19q8 3 7 11q3 -9 10 -8q1 12 -9 16Z" f="#46b483" />
      <P d="M92 196V178Q92 170 100 170H122Q130 170 130 178V196ZM98 166Q98 156 111 156T124 166V182H98Z" f="t" /><R x={89} y={176} w={9} h={20} r={4} f="v" /><R x={124} y={176} w={9} h={20} r={4} f="v" />
      <R x={144} y={174} w={34} h={3} f="r" /><L d="M161 177V196M152 196H170" s="r" w={2.4} />{n ? <><R x={152} y={166} w={9} h={8} f="t" /><O x={170} y={171} r={3} f="w" /></> : <><P d="M150 174v-6h10v6Z" f="t" /><P d="M165 174v-9h8v9Z" f="w" /></>}
      {!n && <Person who="aurore" x={182} y={196} s={0.5} flip mood="oh" lh={[-14, -50]} rh={[15, -78]} re={1} />}
      {/* the hall */}
      <Lamp x={96} y={202} /><P d="M60 262V226Q74 212 88 226V262Z" f="w" /><P d="M63 262V227Q74 217 85 227V262Z" f="e" /><O x={81} y={246} r={1.6} f="y" />{[0, 1, 2].map(i => <R key={i} x={108} y={218 + i * 9} w={22} h={7} f={i === 1 ? 'w' : i ? 'y' : 'e'} />)}
      {n && <Person who="samir" x={150} y={262} s={0.5} flip mood="calm" t={1} lf={[-10, 0]} rf={[11, 0]} held={<><R x={8} y={-42} w={13} h={13} f="y" /></>} />}
      {!n && <><P d="M160 262l2 -16h14l2 16Z" f="c" /><L d="M166 246l-4 -20M171 246l3 -24" s="r" w={2} /></>}
      {/* the floors */}
      {[76, 136, 196].map(y => <R key={y} x={44} y={y} w={212} h={6} f="v" />)}<R x={44} y={78} w={8} h={184} f="t" /><R x={248} y={78} w={8} h={184} f="t" />
      {/* the cat: by day on the armchair, by night on the roof */}
      {n ? <Cat x={103} y={15} s={0.7} side="d" /> : <Cat x={110} y={182} s={0.5} side="w" />}
      <L d="M18 262V226" s="k" w={2.4} /><O x={18} y={214} r={14} f={n ? 'c' : '#46b483'} />
      </At>
    </>
  );
}
