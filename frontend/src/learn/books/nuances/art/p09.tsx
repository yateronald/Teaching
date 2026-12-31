// 9. Moss green: the forest after the rain, and one bird that everybody sees but Basile.
import { Bino, Fern, Pivert, Trunk } from './oiseaux';
import { F, P, tone } from './people';
import { At, L, Many, O, R } from './things';

export function P09() {
  return (
    <>
      <R x={-60} y={-20} w={420} h={380} t={3} /><circle cx="118" cy="40" r="120" fill={tone(2)} /><circle cx="118" cy="26" r="66" fill={tone(1)} />
      <g fill={tone(4)}><Many n={26} make={(a, _b, c, i) => <rect key={i} x={-30 + i * 14 + a * 6} y={-20} width={3 + c * 5} height={210} />} /></g><F t={4} d="M-60 172Q60 150 160 168T360 158V240H-60Z" />
      <Trunk x={16} y={214} w={22} t={6} moss={4} /><Trunk x={86} y={206} w={14} t={5} moss={4} /><Trunk x={172} y={208} w={18} t={6} moss={4} /><Trunk x={214} y={202} w={12} t={5} moss={4} />
      {/* the sun comes through */}
      <g fill="#fff" opacity=".34"><path d="M96 -20H128L64 230H-6ZM144 -20H160L148 236H100ZM182 -20H194L246 236H206Z" /></g>
      <F t={5} d="M-60 200Q80 182 180 200T360 190V360H-60Z" /><F t={6} d="M-60 236Q100 214 240 236T360 230V360H-60Z" />
      <O x={96} y={262} rx={74} ry={11} t={3} /><O x={84} y={260} rx={40} ry={4} t={1} /><g fill="none" stroke="#fff" strokeWidth="1.200"><ellipse cx="130" cy="262" rx="14" ry="2.600" /><ellipse cx="130" cy="262" rx="24" ry="4.600" /></g>
      <Fern x={6} y={246} s={0.82} t={5} /><Fern x={146} y={232} s={0.5} t={5} />
      {/* the great oak, and the woodpecker */}
      <Trunk x={274} y={300} w={64} t={8} moss={6} /><F t={8} d="M250 60Q206 40 176 -8L186 -14Q214 24 254 34Z" /><g fill={tone(7)}><Many n={26} make={(a, b, c, i) => <circle key={i} cx={160 + a * 180} cy={-14 + b * 34} r={9 + c * 9} />} /></g><g fill={tone(5)}><Many n={18} make={(a, b, c, i) => <circle key={i} cx={164 + b * 170} cy={-16 + a * 26} r={5 + c * 6} />} /></g>
      <At x={236} y={96} s={0.94} flip><Pivert /></At><g stroke={tone(9)} strokeWidth="2" strokeLinecap="round"><path d="M286 96l9 -8M290 106h12M286 116l8 7" /></g>
      {/* Mei hushes, Lou points; Basile looks the other way */}
      <P who="mei" x={136} y={300} s={1.04} mood="hush" pose={{ lean: 4, near: [28, 142], far: [104, 124], legN: [-8, 0], legF: [12, 0] }} more={{ wear: 'coat', top: 7, under: 2, skin: 2, legs: 8 }} />
      <P who="lou" x={194} y={306} s={1.16} mood="joy" pose={{ lean: -3, near: [-20, 10], far: [128, 132], legN: [-6, 0], legF: [8, 0] }} more={{ top: 2, skin: 7, legs: 7 }} />
      <P who="basile" x={58} y={302} s={1.06} flip sun={-1} mood="calm" pose={{ lean: -4, tilt: -8, near: [58, 150], far: [70, 146], legN: [-8, 0], legF: [12, 0] }} inNear={<g transform="translate(3 -5) rotate(-14)"><Bino /></g>} />
      {/* drops, and the leaves near us */}
      <g fill="#fff"><Many n={16} make={(a, b, _c, i) => <path key={i} d={`M${-10 + a * 310} ${20 + b * 200}q-3 6 0 8.500q3 -2.500 0 -8.500Z`} />} /></g>
      <Fern x={-2} y={328} s={1.06} t={7} lean={14} /><Fern x={102} y={332} s={0.7} t={7} /><Fern x={240} y={334} s={0.94} t={7} lean={-8} /><Fern x={306} y={326} s={1} t={8} lean={-20} /><L d="M-60 340H360" t={8} w={10} />
    </>
  );
}
