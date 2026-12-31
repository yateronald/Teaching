// 1. Red: Rosa’s kitchen, at the hour when the sun comes in under the shelf.
import { F, P, tone } from './people';
import { At, Bottle, Bread, Glass, Jar, L, O, Pan, Plate, Pot, R, Tomato } from './things';

export function P01() {
  return (
    <>
      <R x={-60} y={-20} w={420} h={370} t={7} />
      {/* the wall takes the light of the window */}
      <F t={6} d="M-60 -20H360V206H-60Z" /><F t={5} d="M70 28L360 116V206H44Z" /><F t={4} d="M70 60L330 206H150L70 118Z" />
      {/* the tiles */}
      <g stroke={tone(6)} strokeWidth="1" opacity=".55"><path d="M96 142H360M96 162H360M96 182H360M110 122V206M136 122V206M162 122V206M188 122V206M214 122V206M240 122V206M266 122V206M292 122V206M318 122V206" /></g>
      {/* the window */}
      <R x={-60} y={6} w={134} h={150} t={8} /><R x={-60} y={14} w={126} h={134} t={2} /><circle cx="22" cy="96" r="30" fill="#fff" /><F t={3} d="M-60 124Q-20 104 14 118T66 112V148H-60Z" /><F t={4} d="M-60 134Q-10 122 66 130V148H-60Z" /><path d="M4 14V148M-60 78H66" stroke={tone(8)} strokeWidth="5" /><R x={-60} y={148} w={142} h={9} t={3} />
      {/* the rail and its pans */}
      <L d="M92 40H300" t={9} w={3} />{[[108, 5, 1], [142, 4, 0.82], [172, 5, 0.94], [206, 3, 0.74], [234, 5, 1.05], [272, 4, 0.86]].map(([x, t, s]) => <At key={x} x={x} y={40} s={s}><Pan t={t} /></At>)}
      {/* garlic and peppers on a string */}
      <L d="M88 8V74" t={8} w={1.5} />{[18, 30, 42, 54, 66].map((y, i) => <g key={y}><O x={84} y={y} rx={5} ry={7} t={i % 2 ? 3 : 6} /><O x={92} y={y + 4} rx={5} ry={7} t={i % 2 ? 6 : 2} /></g>)}
      {/* the stove */}
      <R x={176} y={206} w={190} h={150} t={8} /><R x={176} y={200} w={190} h={9} t={9} /><R x={190} y={226} w={72} h={60} t={9} r={3} /><R x={198} y={236} w={56} h={40} t={6} r={2} /><F t={5} d="M198 236H254V252Q226 262 198 250Z" />{[284, 300, 316].map(x => <circle key={x} cx={x} cy="218" r="4" fill={tone(4)} />)}
      <At x={226} y={201} s={1.18}><Pot t={5} /></At>
      <g fill={tone(2)} opacity=".6"><path d="M212 150Q202 136 212 122Q222 106 212 88Q232 104 224 124Q218 138 226 152Z" /><path d="M238 152Q230 136 242 124Q252 110 244 96Q262 112 252 130Q244 142 250 154Z" /></g>
      <P who="rosa" x={168} y={312} s={1.06} mood="smile" pose={{ lean: 5, near: [-44, 32], far: [66, 118], legN: [-4, 0], legF: [6, 0] }} inFar={<L d="M3 6L14 -26" t={1} w={3.6} />} more={{ top: 1, under: 3, legs: 8, hatT: 2, skin: 6 }} />
      <P who="garance" x={42} y={316} s={1.02} mood="smile" pose={{ near: [18, 98], far: [26, 104], legN: [-3, 0], legF: [6, 0] }} more={{ top: 8, under: 2, scarf: 5, skin: 3, ink: 1 }} />
      <g transform="translate(300 330)"><P who="basile" x={-28} y={16} s={1.1} flip mood="bliss" sun={-1} pose={{ lean: 6, near: [26, 150], far: [36, 84], legN: [0, 0], legF: [0, 0] }} inNear={<><L d="M0 2L2 -20" t={9} w={2.2} /><O x={2} y={-23} rx={3.6} ry={5} t={9} /></>} /></g>
      {/* the table, in the sun */}
      <F t={3} d="M52 268H356V360H52Z" /><F t={1} d="M44 262H360V274H44Z" /><F t={2} d="M44 274H360V282Q300 292 250 281Q190 294 140 282Q90 292 44 281Z" /><F t={4} d="M96 288L82 360H70L78 287ZM210 288L206 360H190L196 289Z" />
      <At x={74} y={263} s={0.94}><Bottle t={7} /></At><At x={96} y={264} s={0.8}><Glass t={6} /></At>
      <At x={134} y={268} s={0.9}><Bread t={4} /></At>
      {[[180, 266, 7, 1], [198, 268, 6, 1.1], [190, 254, 6, 0.95]].map(([x, y, t, s]) => <At key={x} x={x} y={y} s={s}><Tomato t={t} /></At>)}
      <At x={246} y={264} s={0.95}><Plate food={5} /></At>
      <At x={288} y={266} s={0.78}><Jar t={6} h={26} /></At>
    </>
  );
}
