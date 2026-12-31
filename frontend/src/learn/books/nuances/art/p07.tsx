// 7. Orange: a house is being painted, and everybody is doing « things ».
import { F, P, tone } from './people';
import { At, Brush, L, Many, O, Plant, R, Roller, Tin } from './things';

export const Hammer = ({ t = 8 }: { t?: number }) => <g><R x={-2} y={-28} w={4} h={30} t={4} r={1.5} /><F t={t} d="M-11 -36H8Q12 -36 13 -31V-27H-11Z" /></g>;
export const Drill = ({ t = 8 }: { t?: number }) => <g><F t={t} d="M-12 -12H14V0H-12Z" /><F t={t} d="M-10 -2H-1L2 16H-7Z" /><R x={14} y={-10} w={7} h={8} t={5} /><path d="M21 -6H36" stroke={tone(9)} strokeWidth="2.600" /></g>;
const Win = ({ x, y, t = 8, open }: { x: number; y: number; t?: number; open?: boolean }) => <g transform={`translate(${x} ${y})`}><path d="M-17 34V-6Q-17 -22 0 -22Q17 -22 17 -6V34Z" fill={tone(1)} /><path d="M-13 32V-5Q-13 -18 0 -18Q13 -18 13 -5V32Z" fill={tone(t)} /><path d="M0 -18V32M-13 6H13" stroke={tone(1)} strokeWidth="2" /><R x={-20} y={33} w={40} h={5} t={2} />{open && <><R x={-34} y={-16} w={16} h={48} t={3} /><g stroke={tone(4)} strokeWidth="1.600"><path d="M-31 -8h10M-31 0h10M-31 8h10M-31 16h10M-31 24h10" /></g><R x={18} y={-16} w={16} h={48} t={3} /><g stroke={tone(4)} strokeWidth="1.600"><path d="M21 -8h10M21 0h10M21 8h10M21 16h10M21 24h10" /></g></>}</g>;
export function P07() {
  return (
    <>
      <R x={-60} y={-20} w={420} h={380} t={2} /><circle cx="28" cy="30" r="22" fill="#fff" />
      {/* the front: half painted, half to paint */}
      <R x={14} y={16} w={300} h={300} t={5} /><F t={3} d="M180 16H314V316H196Q190 284 200 262Q184 236 198 210Q180 180 196 150Q178 118 194 88Q178 60 190 40Q184 26 180 16Z" /><R x={14} y={16} w={300} h={8} t={6} /><F t={7} d="M0 18L34 -14H330V18Z" /><g stroke={tone(8)} strokeWidth="1.500"><Many n={14} make={(_a, _b, _c, i) => <path key={i} d={`M${34 + i * 22} -14L${14 + i * 22} 18`} />} /></g><g stroke={tone(6)} strokeWidth="2"><path d="M30 120h14M96 90h12M60 210h14M36 262h10M120 176h12" /></g>
      <Win x={64} y={62} open /><Win x={146} y={62} open /><Win x={236} y={62} /><Win x={64} y={166} t={7} /><Win x={250} y={166} />
      {/* the scaffolding */}
      <g stroke={tone(9)} strokeWidth="4" strokeLinecap="round"><path d="M22 330V8M112 330V8M206 330V8M296 330V8" /></g><g stroke={tone(8)} strokeWidth="2"><path d="M22 206L112 112M112 206L22 112M206 206L296 112M296 206L206 112" /></g><R x={4} y={108} w={310} h={7} t={8} /><R x={4} y={204} w={310} h={7} t={8} />
      {/* upstairs: Mei paints, Leo hammers */}
      <P who="jeanne" x={164} y={108} s={0.5} mood="smile" pose={{ near: [-20, 20], far: [120, 140] }} more={{ wear: 'overall', top: 7, under: 1, legs: 7, skin: 2, ink: 8, hat: 'cap', hatT: 1 }} inFar={<g transform="rotate(40)"><Roller t={5} /></g>} />
      <P who="leo" x={38} y={204} s={0.5} mood="calm" pose={{ near: [120, 170], far: [70, 90] }} more={{ top: 2, skin: 3, legs: 9 }} inNear={<g transform="rotate(20) scale(1.200)"><Hammer /></g>} />
      <At x={140} y={204} s={0.66}><Tin t={5} open /></At><At x={90} y={108} s={0.56}><Tin t={6} open /></At>
      {/* below: Rachid shouts, Basile drills through the wrong wall */}
      <R x={-60} y={312} w={420} h={60} t={6} /><R x={-60} y={312} w={420} h={5} t={7} />
      <P who="rachid" x={82} y={320} s={1.02} mood="shout" pose={{ lean: 6, near: [-46, 30], far: [100, 110], legN: [-10, 0], legF: [12, 0] }} more={{ top: 8, under: 1, skin: 5, hatT: 1 }} />
      <circle cx="243" cy="236" r="15" fill={tone(9)} /><path d="M243 221L236 212M258 236L268 232M249 250L254 262M230 243L220 248" stroke={tone(9)} strokeWidth="2" strokeLinecap="round" /><F t={1} d="M234 232h18v9h-18ZM238 228h16v8h-16Z" /><circle cx="246" cy="232" r="2.200" fill={tone(5)} />
      <P who="basile" x={178} y={322} s={1.06} mood="worry" pose={{ lean: 4, near: [40, 92], far: [60, 92], legN: [-10, 0], legF: [16, 0] }} inNear={<g transform="rotate(-2) translate(4 4)"><Drill /></g>} />
      <g fill={tone(1)}><circle cx="240" cy="300" r="3" /><circle cx="250" cy="307" r="4" /><circle cx="262" cy="302" r="2.500" /><circle cx="232" cy="308" r="2.500" /></g>
      <At x={284} y={318} s={0.9}><Plant t={7} p={3} /></At><At x={22} y={322} s={0.95}><Tin t={3} open /></At><At x={40} y={318} s={0.9} turn={64}><Brush t={3} /></At><L d="M-60 330H360" t={7} w={0.1} /><O x={184} y={326} rx={34} ry={4} t={7} />
    </>
  );
}
