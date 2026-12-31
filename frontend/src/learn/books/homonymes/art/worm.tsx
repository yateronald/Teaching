// Monsieur Ver, the gentleman worm: a top hat, a monocle, a bow tie. He stands on 0 0, 62 high.
import type { ReactNode } from 'react';
import { A, C, F, L, Tube, X } from './ink';

const RINGS = 'M-4.6 -12.5Q1 -9.6 6.4 -13M-7.6 -19.6Q-1.4 -16.4 4.6 -19.6M-8.4 -27Q-2.4 -24 4 -27';
/** `hat`: 'top', or nothing. `eyes`: shut when he is pleased. `f`: his green. */
export function Worm({ hat = true, eyes = 'open', tail = true, f = 'g', children, mouth = 'smile' }: { hat?: boolean; eyes?: 'open' | 'shut' | 'wide'; tail?: boolean; f?: string; children?: ReactNode; mouth?: 'smile' | 'o' }) {
  return (
    <>
      {tail && <><Tube d="M26 -5Q19 -11 13 -6T1 -6" w={11.4} f={f} /><L w={0.9} d="M20.6 -13Q19 -8 21.6 -3.2M13.4 -11.4Q12.6 -6 14.6 -1.4" /></>}
      <Tube d="M1.6 -6Q3.6 -14 0 -20T0 -40" w={14} f={f} />
      <L w={0.9} d={RINGS} /><F d="M8 -9Q9.6 -14 6.4 -20Q4 -26 6.6 -34L2.6 -34Q0 -26 3 -20Q5 -14 4 -7Z" p="h" />
      <C x={0} y={-41} r={9.6} ry={9} f={f} />
      <C x={-6} y={-37.4} r={1.9} ry={1.4} f="c" w={0} />
      {eyes === 'shut' ? <L w={1.2} d="M-6.6 -43Q-4.6 -40.6 -2.6 -43M2 -43Q4.4 -40.4 6.6 -43" /> : <><C x={-4} y={-43} r={2.3} ry={2.7} w={0.9} /><C x={-4.5} y={-43} r={1.1} f="k" w={0} /><C x={4} y={-43} r={2.3} ry={2.7} w={0.9} /><C x={3.5} y={-43} r={1.1} f="k" w={0} /></>}
      <C x={4} y={-43} r={4} f="n" l="yd" w={1.4} /><L l="yd" w={0.8} d="M7.6 -41Q11 -34 6 -28" />
      {mouth === 'o' ? <C x={-0.6} y={-36.6} r={1.6} ry={2} f="rd" w={0.8} /> : <L w={1} d="M-4 -37.4Q-.4 -34.4 3 -37.6" />}
      <X d="M-.6 -30.6L-7.4 -34V-26.6ZM-.6 -30.6L6.4 -34V-26.6Z" f="r" w={1.1} /><C x={-0.6} y={-30.4} r={1.7} f="r" w={1} />
      {hat && <A x={-1} y={-49} r={-7}><X d="M-7 0Q-8 -10 -7.4 -15.4Q0 -18 7.8 -15.4Q7.2 -8 7.2 0Z" f="k" /><F d="M-7.4 -4.4Q0 -2.4 7.2 -4.4V-.8Q0 1.2 -7.2 -.8Z" f="r" /><X d="M-13 -1Q-6 3 0 3T13 -1Q13.6 2.4 8 4Q0 6 -8 4Q-13.6 2.4 -13 -1Z" f="k" /><L l="w" w={0.8} d="M-4.4 -13.6Q-4.8 -8 -4.4 -6" /></A>}
      {children}
    </>
  );
}
