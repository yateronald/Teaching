// 12. Sayings in two halves.
import { At, Cat, L, O, P, R } from '../kit';
import { CAST, Person } from '../people';
import { Bust } from './gens';
import type { Two } from '.';

const floor = <R x={-60} y={78} w={240} h={30} f="b" />;
const Mouse = ({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) => <At x={x} y={y} s={s} flip={flip}><L d="M8 -6Q18 -4 17 -15" s="#f7b6c4" w={2} /><P d="M-6 0Q-10 -18 0 -20Q10 -18 7 0Z" f="w" /><O x={-5} y={-25} r={4.6} f="w" /><O x={6} y={-25} r={4.6} f="w" /><O x={-5} y={-25} r={2.4} f="#f7b6c4" /><O x={6} y={-25} r={2.4} f="#f7b6c4" /><P d="M-7 -21Q0 -28 8 -21Q4 -12 0 -12Q-4 -12 -7 -21Z" f="w" /><O x={-2.6} y={-20} r={1.1} f="d" /><O x={3.4} y={-20} r={1.1} f="d" /><L d="M-6 -12L-14 -19M6 -12L13 -20M-3 0L-6 7M4 0L9 5" s="w" w={2.4} /></At>;
const Sock = ({ x, y, s = 1, f }: { x: number; y: number; s?: number; f: string }) => <At x={x} y={y} s={s}><P d="M-6 0H6V20Q6 24 10 26Q18 30 14 36Q11 40 4 37L-4 32Q-7 29 -6 24Z" f={f} /><R x={-6.6} y={-1} w={13.2} h={5} f="w" /></At>;
export const TARD: Record<string, Two> = {
  apres: n => (n
    ? <>{[[14, 20], [34, 8], [96, 14], [108, 34], [20, 48]].map(([x, y]) => <O key={x} x={x} y={y} r={1.6} f="w" />)}<path d="M92 26A13 13 0 1 0 104 41A11 11 0 0 1 92 26Z" fill="#e8ecfd" />{floor}<Person who="rose" x={60} y={92} s={0.8} mood="laugh" t={0.8} lh={[-22, -76]} rh={[18, -46]} le={-1} held={<><L d="M18 -58V-8" s="r" w={2.4} /><P d="M14 -48h8l-3 32h-2Z" f="t" /></>} /></>
    : <>{Array.from({ length: 13 }, (_, i) => <L key={i} d={`M${(i * 37) % 128 - 2} ${2 + ((i * 29) % 62)}l-4 12`} s="#7683b6" w={2} />)}{floor}<Person who="rose" x={60} y={92} s={0.72} mood="calm" t={0.4} lh={[-10, -48]} rh={[10, -62]} held={<><L d="M10 -110V-58" s="r" w={2.4} /><P d="M-32 -98Q-28 -124 10 -124T52 -98Q44 -104 36 -98Q28 -104 20 -98Q10 -104 0 -98Q-8 -104 -16 -98Q-24 -104 -32 -98Z" f="t" /></>} /></>),
  parole: n => <><O x={60} y={40} r={46} f={n ? 'y' : '#cfd6ea'} /><Bust look={{ ...CAST.awa, h: 'afro', hc: 'd' }} mood={n ? 'calm' : 'laugh'} />{n ? <><L d="M78 90L64 58" s="s4" w={8} /><L d="M63 58V46" s="s4" w={5} /></> : <L d="M12 30l-9 -5M10 42H0M12 54l-9 5M108 30l9 -5M110 42H120M108 54l9 5" s="t" w={3} />}</>,
  souris: n => <>{floor}<P d="M18 82Q14 62 34 62H86Q106 62 102 82Q60 92 18 82Z" f="t" /><P d="M20 74Q60 82 100 74" f="n" s="v" w={2} />{n ? <><Mouse x={36} y={56} s={1.05} /><Mouse x={78} y={58} s={1.05} flip /><At x={58} y={20}><O x={0} y={0} r={4} ry={3.2} f="y" /><L d="M3.4 -1V-15Q9 -13 10 -7" s="y" w={2} /></At></> : <><P d="M34 64Q44 54 60 55T88 64Q60 72 34 64Z" f="v" /></>}</>,
  mains: n => (n
    ? <><P d="M60 84Q14 54 18 28Q22 8 40 10Q54 12 60 28Q66 12 80 10Q98 8 102 28Q106 54 60 84Z" f="#ff5a4a" /><P d="M34 22Q26 28 30 40" f="n" s="w" w={4} /><L d="M42 -4q-5 -6 0 -12M60 4q-5 -7 0 -14M78 -4q-5 -6 0 -12" s="y" w={2.8} /></>
    : <><P d="M36 88V48Q36 14 60 14Q84 14 84 44V88Z" f="t" /><P d="M82 58Q98 38 104 46Q110 54 84 78Z" f="t" /><R x={32} y={74} w={56} h={18} f="w" />{[[14, 18], [22, 50], [104, 18], [48, 34], [70, 50]].map(([x, y]) => <L key={`${x}${y}`} d={`M${x - 5} ${y}h10M${x - 2.5} ${y - 4.4}l5 8.8M${x + 2.5} ${y - 4.4}l-5 8.8`} s={x > 40 && x < 80 ? 'w' : '#7683b6'} w={1.8} />)}</>),
  perdu: n => <><P d="M-60 14Q60 26 180 14" f="n" s="c" w={2.2} />{n ? [[12, 0], [36, 1], [60, 2], [84, 3], [108, 4]].map(([x, i]) => <Sock key={x} x={x} y={19} s={0.86} f={['t', 'y', '#ff5a4a', 'c', '#2fa866'][i]} />) : <Sock x={56} y={20} s={1.3} f="t" />}{!!n && <P d="M-60 58Q60 66 180 58" f="n" s="c" w={2.2} />}{!!n && [[12, 3], [36, 4], [60, 0], [84, 2], [108, 1]].map(([x, i]) => <Sock key={x} x={x} y={61} s={0.7} f={['t', 'y', '#ff5a4a', 'c', '#2fa866'][i]} />)}</>,
  malheur: n => <>{floor}{n ? <><P d="M50 82Q56 66 66 70Q82 72 80 82Z" f="#ffc0d2" /><P d="M34 66L52 78L46 84Z" f="#d99a55" /><Cat x={80} y={84} s={1.25} side="d" flip /></> : <><Person who="kid" x={58} y={90} s={1.32} mood="sad" t={-0.4} lh={[-16, -50]} rh={[13, -44]} held={<P d="M-22 -58H-10L-16 -42Z" f="#d99a55" />} /><P d="M20 86Q24 76 34 80Q42 80 42 87Z" f="#ff9dbb" /></>}</>,
};
