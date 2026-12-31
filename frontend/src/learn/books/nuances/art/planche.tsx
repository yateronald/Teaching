// Two roofs and the gap between them, for the game of chapter 12.
import { Rain } from './p02';
import { P } from './people';
import { At, Cloud, R } from './things';
import { Cat, Chimney, Pigeon, Zinc } from './toits';

/** `state`: nothing yet, a plank that breaks, a plank that holds. `n`: which roofs. */
export function Gap({ state, n, still }: { state: 'none' | 'broken' | 'held'; n: number; still: boolean }) {
  const over = state === 'held', go = still ? undefined : 'transform .9s cubic-bezier(.4, 0, .3, 1)';
  return (
    <svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <R x={-100} y={-60} w={500} h={300} t={2} /><At x={40 + n * 14} y={26} s={1.3}><Cloud t={3} /></At><At x={250 - n * 8} y={16} s={1.2}><Cloud t={3} /></At>
      <Zinc x0={-90} x1={40 + n * 6} y={62} h={26} t={3} u={3} /><Zinc x0={52 + n * 6} x1={210} y={56 + (n % 3) * 5} h={30} t={4} u={3} /><Zinc x0={204} x1={420} y={60} h={26} t={3} u={3} /><At x={118 + n * 7} y={60 + (n % 3) * 5} s={0.6}><Chimney n={3} t={3} pot={5} /></At>
      <Zinc x0={-100} x1={112} y={92} h={40} t={5} u={4} slope={8} /><Zinc x0={188} x1={420} y={92} h={40} t={5} u={4} slope={8} /><R x={104} y={112} w={92} h={60} t={8} />
      <At x={10} y={93} s={0.9}><Chimney n={2} t={4} pot={8} /></At><At x={284} y={92} s={0.8} flip><Pigeon t={3} /></At>
      {over && <><R x={90} y={85} w={120} h={6} t={1} r={1} /><R x={90} y={89} w={120} h={2.500} t={6} /></>}
      {state === 'broken' && <><g transform="rotate(52 128 100)"><R x={92} y={84} w={56} h={6} t={1} /></g><g transform="rotate(-58 172 100)"><R x={152} y={84} w={56} h={6} t={1} /></g></>}
      <g style={{ transform: `translate(${over ? 226 : 78}px, 90px)`, transition: go }}><P who="basile" x={0} y={0} s={0.42} mood={over ? 'joy' : state === 'broken' ? 'oh' : 'worry'} pose={over ? { near: [-150, -168], far: [146, 160] } : { lean: 4, near: [-46, -60], far: [50, 66] }} /></g>
      <g style={{ transform: `translate(${over ? 160 : 46}px, ${over ? 86 : 92}px) scale(.62)`, transition: go }}><Cat /></g>
      <Rain n={50} t={1} o={0.8} />
    </svg>
  );
}
