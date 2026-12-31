// 12. Pearl grey: the zinc roofs in the rain. Two tins hold the only colours of the picture.
import { F, P } from './people';
import { At, Cloud, L, Many, R, Tin } from './things';
import { Rain } from './p02';
import { Attic, Cat, Chimney, Pigeon, Umbrella, Zinc } from './toits';

export function P12() {
  return (
    <>
      <R x={-60} y={-20} w={420} h={380} t={2} /><circle cx="216" cy="38" r="26" fill="#fff" opacity=".8" />{[[20, 38, 1.4, 3], [120, 22, 1.7, 3], [262, 50, 1.4, 3]].map(([x, y, s, t]) => <At key={x} x={x} y={y} s={s}><Cloud t={t} /></At>)}
      {/* far away: a dome, roofs and roofs */}
      <F t={3} d="M122 128V104H128Q128 84 146 82V72H150V82Q168 84 168 104H174V128Z" /><Zinc x0={-50} x1={40} y={112} h={22} t={3} u={2} /><Zinc x0={36} x1={124} y={122} h={20} t={4} u={3} /><Zinc x0={118} x1={214} y={116} h={26} t={3} u={2} /><Zinc x0={208} x1={344} y={106} h={26} t={4} u={3} />{[[-6, 114], [70, 124], [246, 108], [308, 108]].map(([x, y]) => <At key={x} x={x} y={y} s={0.62}><Chimney n={3} t={4} pot={6} /></At>)}{[[8, 134], [150, 142], [178, 142], [236, 132], [282, 132]].map(([x, y]) => <At key={x} x={x} y={y} s={0.44}><Attic lit={x % 4 === 0} /></At>)}
      <Zinc x0={-60} x1={64} y={152} h={30} t={5} u={3} /><Zinc x0={70} x1={186} y={164} h={28} t={4} u={2} /><Zinc x0={176} x1={360} y={148} h={34} t={5} u={3} />{[[24, 154], [130, 166], [270, 150]].map(([x, y]) => <At key={x} x={x} y={y} s={0.86}><Chimney n={4} t={4} pot={7} /></At>)}{[[-2, 182], [46, 182], [98, 192], [160, 192], [214, 182], [318, 182]].map(([x, y], i) => <At key={x} x={x} y={y} s={0.6}><Attic t={3} lit={i % 2 === 0} /></At>)}
      {/* the gap, and the plank */}
      <R x={92} y={214} w={116} h={150} t={8} /><g fill="#fff" opacity=".85">{[[110, 250], [132, 270], [154, 244], [178, 262], [118, 292]].map(([x, y]) => <rect key={x} x={x} y={y} width="8" height="11" />)}</g>
      <Zinc x0={-70} x1={102} y={228} h={50} t={6} u={4} slope={10} /><Zinc x0={200} x1={370} y={228} h={50} t={6} u={4} slope={10} /><At x={30} y={278} s={1.06}><Attic t={3} /></At><At x={262} y={278} s={1.06}><Attic t={3} lit /></At><At x={-4} y={230} s={1.1}><Chimney n={3} t={4} pot={8} /></At><At x={312} y={230} s={1.1}><Chimney n={2} t={4} pot={8} /></At>
      <R x={78} y={219} w={146} h={7} t={1} r={1} /><R x={78} y={224} w={146} h={3} t={5} />
      {/* Basile crosses, the cat behind him; Garance holds the umbrella */}
      <P who="basile" x={158} y={219} s={0.98} mood="worry" pose={{ lean: 3, near: [-64, -72], far: [64, 70], legN: [-22, -10], legF: [22, 4], foot: [8, 0] }} /><g className="nu-c1"><At x={104} y={146} s={0.66}><Tin t={6} open label /></At></g><g className="nu-c4"><At x={212} y={146} s={0.66}><Tin t={5} open label /></At></g>
      <At x={100} y={219} s={0.92}><Cat /></At>
      <P who="garance" x={262} y={228} s={0.92} flip sun={-1} mood="hush" pose={{ near: [50, 150], far: [60, 104] }} more={{ top: 8, skin: 2, ink: 0 }} /><At x={240} y={156} s={0.86}><Umbrella t={8} len={158} /></At>
      <At x={40} y={228} s={0.9}><Pigeon t={3} /></At><At x={62} y={228} s={0.9} flip><Pigeon t={4} /></At>
      <Rain n={96} t={1} o={0.75} /><g fill="#fff"><Many n={14} make={(a, _b, _c, i) => <ellipse key={i} cx={-20 + a * 340} cy={i % 2 ? 228 : 219} rx="2.600" ry=".9" />} /></g><L d="M-60 340H360" t={5} w={6} />
    </>
  );
}
