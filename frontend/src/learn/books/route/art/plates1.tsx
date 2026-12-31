// The openings of the chapters 1 to 3: what one sees through the windscreen, 300 by 420.
// The title hangs over the top 110, the dashboard hides what is under 345.
import { C, dark, lit } from './ink';
import { Along, Cloud, Lamp, Sun, Tree } from './kit';
import { dashes, holes, strip, wall, type Lay } from './road';
import { Posted } from './signs';

/** 1. The street of the driving school, at seven in the morning. */
export function Street() {
  const l: Lay = { x: 138, y: 226, w: 132, h: 190, bend: () => -52 }, sun = '#ffe39a', L = -1.62, R = 1.62;
  const left = [[0.84, 1.3, '#e2ab4f', 290], [1.3, 1.9, '#d97f52', 250], [1.9, 2.8, '#f1d9a8', 310], [2.8, 4.2, '#c9653f', 262], [4.2, 7, '#eac27a', 300], [7, 11, '#d97f52', 270]] as const;
  const right = [[0.8, 1.55, '#f4f1e8', 300], [1.55, 2.3, '#7fb0c9', 262], [2.3, 3.3, '#f1d9a8', 322], [3.3, 4.8, '#d98a63', 270], [4.8, 7.4, '#f4f1e8', 300], [7.4, 11, '#9fc0cf', 280]] as const;
  return (
    <>
      <path d="M0 0H300V240H0Z" fill="#fff3cf" /><Sun x={138} y={214} r={[172, 122, 78, 36]} inks={['#ffeab0', '#ffdc84', '#ffcb4d', '#fff7e0']} />
      <Cloud x={236} y={134} s={0.62} fill="#fffaf0" /><Cloud x={56} y={148} s={0.46} fill="#fffaf0" />
      <path d="M96 228Q116 212 140 215T186 228Z" fill="#8fae72" /><path d="M0 226H300V420H0Z" fill="#c9ccc6" />
      <path d={strip(l, L, R, 0.76, 34)} fill="#dcd6c6" /><path d={strip(l, -1.08, 1.08, 0.76, 34)} fill="#a9a695" /><path d={strip(l, -1, 1, 0.76, 34)} fill={C.tar} />
      <path d={dashes(l, 0, { from: 0.8, to: 16, gap: 0.5, len: 0.26, half: 0.032 })} fill="#fff" /><path d={strip(l, -0.9, -0.85, 0.76, 34) + strip(l, 0.85, 0.9, 0.76, 34)} fill="#fff" />
      {left.map(([a, b, c, h]) => <g key={a}><path d={wall(l, L, a, b, 0, h)} fill={dark(c, 0.24)} /><path d={wall(l, L, a, b, h, h + 13)} fill={dark(C.brick, 0.24)} /><path d={holes(l, L, a, b, 2, [[h - 72, h - 24], [h - 150, h - 102]], 0.36)} fill="#39465c" /><path d={wall(l, L, a + (b - a) * 0.1, a + (b - a) * 0.9, 8, 92)} fill="#2a3346" /><path d={wall(l, L, a + (b - a) * 0.06, a + (b - a) * 0.94, 92, 114)} fill={dark(c === '#c9653f' ? C.green : C.red, 0.2)} /></g>)}
      {right.map(([a, b, c, h], i) => <g key={a}><path d={wall(l, R, a, b, 0, h)} fill={c} /><path d={wall(l, R, a, b, h, h + 13)} fill={i % 2 ? C.brick : '#5d6a7a'} />{i > 0 && <path d={holes(l, R, a, b, 2, [[h - 72, h - 24], [h - 150, h - 102]], 0.36)} fill={i === 2 ? sun : '#54708a'} />}<path d={wall(l, R, a + (b - a) * 0.1, a + (b - a) * 0.9, 8, 96)} fill="#33485e" />{i > 0 && <path d={wall(l, R, a + (b - a) * 0.06, a + (b - a) * 0.94, 96, 116)} fill={[C.blue, C.red, C.green, C.yellow][i % 4]} />}</g>)}
      {/* the school */}
      <path d={wall(l, R, 0.9, 1.5, 104, 146)} fill={C.car} /><path d={wall(l, R, 0.9, 1.5, 104, 110)} fill={dark(C.car)} /><path d={holes(l, R, 0.84, 1.52, 3, [[176, 250]], 0.42)} fill="#54708a" /><path d={wall(l, R, 0.94, 1.2, 14, 92) + wall(l, R, 1.26, 1.47, 40, 92)} fill={sun} />
      <Along l={l} u={-1.36} at={[1.45, 2.3, 3.6, 5.6]} size={1.3}>{p => <Lamp {...p} />}</Along>
      <Along l={l} u={1.34} at={[2, 2.9, 4.3, 6.4]} size={1.35}>{p => <Tree {...p} c={C.leaf} flip />}</Along>
      <path d={strip(l, 1.08, 1.14, 0.76, 34)} fill={lit('#dcd6c6', 0.5)} />
      <Posted id="cest-il-est" x={236} y={398} s={0.9} h={104} />
    </>
  );
}
