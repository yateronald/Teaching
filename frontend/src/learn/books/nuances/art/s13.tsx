// The shop, one year later.
import type { ComponentType } from 'react';
import { wob } from './geo';
import { P } from './people';
import { FanCards } from './shop';
import { At, Brush, R, Tin } from './things';

const Boutique = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={1} />{[30, 70, 110].map((y, r) => <g key={y}>{Array.from({ length: 15 }, (_, i) => <g key={i} className={`nu-c${1 + ((i * 5 + r * 3) % 12)}`}><At x={-30 + i * 25} y={y} s={0.52}><Tin t={3 + Math.floor(wob(i + r * 13, 4) * 4)} b={wob(i + r * 7, 2) > 0.5 ? 1 : 2} /></At></g>)}<R x={-60} y={y} w={420} h={4} t={4} /></g>)}
    <g className="nu-c1"><P who="garance" x={42} y={210} s={0.96} cut="waist" mood="love" pose={{ near: [22, 96], far: [32, 100] }} /></g><g className="nu-c4"><P who="basile" bright x={128} y={210} s={0.98} cut="waist" mood="talk" pose={{ lean: 4, near: [-40, 30], far: [84, 112] }} more={{ top: 6, under: 3, ink: 9 }} /></g><g className="nu-grey"><P who="paul" x={240} y={210} s={0.98} flip sun={-1} cut="waist" mood="worry" pose={{ near: [-6, 10], far: [10, 20] }} more={{ ink: 8 }} /></g>
    <R x={-60} y={118} w={420} h={70} t={5} /><R x={-60} y={115} w={420} h={6} t={7} />{Array.from({ length: 12 }, (_, i) => <g key={i} className={`nu-c${i + 1}`}><rect x={12 + i * 23.4} y="136" width="19" height="30" fill="var(--r5)" /></g>)}<g className="nu-c5"><At x={184} y={114} s={0.74}><FanCards /></At></g>
  </>
);
export const S13: Record<string, ComponentType> = { boutique: Boutique };
/** The last page: Basile and Garance paint the letters of nothing at all, for the pleasure. */
export const Goodbye = () => (
  <>
    <R x={-60} y={-60} w={420} h={300} t={1} />{Array.from({ length: 12 }, (_, i) => <g key={i} className={`nu-c${i + 1}`}><path d={`M${8 + i * 25.8} ${18 + wob(i, 3) * 14}V${108 + wob(i, 5) * 40}`} stroke="var(--r5)" strokeWidth="22" strokeLinecap="round" /><path d={`M${3 + i * 25.8} ${24 + wob(i, 3) * 14}V${92 + wob(i, 5) * 34}`} stroke="var(--r4)" strokeWidth="4" strokeLinecap="round" /></g>)}
    <R x={-60} y={172} w={420} h={60} t={4} /><R x={-60} y={168} w={420} h={5} t={6} />
    <g className="nu-c1"><P who="garance" x={84} y={186} s={0.78} mood="love" pose={{ near: [30, 100], far: [10, 20] }} /></g><g className="nu-c4"><P who="basile" bright x={214} y={186} s={0.84} flip sun={-1} mood="joy" pose={{ near: [120, 150], far: [10, 20] }} more={{ top: 6, under: 3, legs: 6, ink: 9 }} inNear={<Brush t={6} />} /></g>
    <g className="nu-c5"><At x={146} y={184} s={0.8}><Tin t={5} open /></At></g><g className="nu-c10"><At x={272} y={186} s={0.8}><Tin t={5} open /></At></g><g className="nu-c7"><At x={28} y={186} s={0.8}><Tin t={4} open /></At></g>
  </>
);
