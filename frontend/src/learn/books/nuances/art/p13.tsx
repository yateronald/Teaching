// 13. The shop, all its colours on the wall, and Basile with some of each on his clothes.
import { wob } from './geo';
import { P } from './people';
import { At, Brush, L, Many, O, R, Tin } from './things';

const SHELVES = [36, 82, 128, 174];
export function P13() {
  return (
    <>
      <R x={-60} y={-20} w={420} h={260} t={1} />
      {SHELVES.map((y, r) => <g key={y}>{Array.from({ length: 12 }, (_, i) => { const c = 1 + ((i * 5 + r * 3) % 12); return <g key={i} className={`nu-c${c}`}><At x={-6 + i * 28.4} y={y} s={0.6}><Tin t={3 + Math.floor(wob(i + r * 13, 4) * 4)} b={wob(i + r * 7, 2) > 0.5 ? 1 : 2} open={r === 3 && i % 3 === 0} /></At></g>; })}<R x={-60} y={y} w={420} h={5} t={4} /><R x={-60} y={y + 5} w={420} h={3} t={2} /></g>)}
      <R x={-60} y={214} w={420} h={140} t={2} /><g stroke="#fff" strokeWidth="1.500"><path d="M-60 238H360M-60 268H360M-60 304H360M40 214L-20 340M110 214L90 340M190 214L210 340M260 214L320 340" /></g>
      {/* the paint on the floor */}
      {Array.from({ length: 22 }, (_, i) => <g key={i} className={`nu-c${1 + (i % 12)}`}><O x={-8 + wob(i, 3) * 316} y={236 + wob(i, 8) * 66} rx={3 + wob(i, 6) * 6} ry={1.4 + wob(i, 6) * 2.2} t={5} /></g>)}
      {/* the customers */}
      <g className="nu-c5"><P who="ines" x={24} y={262} s={0.76} mood="smile" pose={{ near: [-6, 10], far: [120, 150] }} more={{ top: 5, skin: 3 }} /></g><g className="nu-c8"><P who="diallo" x={276} y={262} s={0.8} flip sun={-1} mood="joy" pose={{ near: [30, 100], far: [10, 20] }} more={{ top: 6, skin: 8, hatT: 5 }} /></g><g className="nu-c10"><P who="lou" x={236} y={282} s={0.98} flip sun={-1} mood="joy" pose={{ near: [-140, -156], far: [128, 144] }} more={{ top: 5, skin: 7 }} /></g>
      <g className="nu-c1"><P who="garance" x={74} y={290} s={0.94} mood="love" pose={{ near: [22, 96], far: [32, 100] }} /></g>
      {/* Basile, at last */}
      <g className="nu-c4"><P who="basile" bright x={156} y={300} s={1.1} mood="joy" pose={{ near: [-150, -162], far: [140, 156], legN: [-8, -4], legF: [10, 0] }} more={{ top: 6, under: 3, legs: 6, ink: 9 }} inFar={<g transform="rotate(20)"><Brush t={6} /></g>} inNear={<g transform="rotate(-20)" className="nu-c3"><Brush t={6} /></g>} /></g>
      {[[148, 176, 1, 5], [164, 186, 5, 4], [154, 198, 9, 4.6], [168, 206, 3, 3.6], [146, 214, 10, 3.6], [150, 232, 7, 4.4], [172, 238, 8, 4.2], [144, 256, 5, 3.4], [178, 262, 1, 4], [160, 168, 12, 3.4]].map(([x, y, c, r]) => <g key={`${x}${y}`} className={`nu-c${c}`}><circle cx={x} cy={y} r={r} fill="var(--r5)" /></g>)}
      <g className="nu-c9"><At x={112} y={318} s={0.9}><Tin t={5} open /></At></g><g className="nu-c6"><At x={206} y={320} s={0.94}><Tin t={5} open /></At></g><g className="nu-c2"><At x={24} y={318} s={0.8}><Tin t={5} open /></At></g><g className="nu-c7"><At x={282} y={320} s={0.86}><Tin t={5} open /></At></g>
      <Many n={26} make={(a, b, c, i) => <g key={i} className={`nu-c${1 + (i % 12)}`}><circle cx={70 + a * 176} cy={6 + b * 120} r={1.6 + c * 2.6} fill="var(--r5)" /></g>} /><L d="M-60 214H360" t={4} w={3} />
    </>
  );
}
