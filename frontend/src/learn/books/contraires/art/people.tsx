// The people of the book, cut out of paper: they stand on 0 0 and are about a hundred high.
// Hands and feet go where they are told, so that every picture can have its own postures.
import { type ReactNode } from 'react';
import { At, ink, L, O, P } from './kit';

export type Hair = 'bun' | 'short' | 'bob' | 'long' | 'afro' | 'curls' | 'bald' | 'scarf' | 'tail' | 'cap' | 'spiky' | 'quiff';
export interface Look { s: string; h: Hair; hc: string; top: string; bot: string; shoe: string; wear?: 'coat' | 'dress' | 'jacket' | 'skirt'; beard?: 'full' | 'mous'; glasses?: true; big?: true; tall?: number }
export const CAST = {
  aurore: { s: 's1', h: 'bun', hc: 'hair', top: 'y', bot: 'c', shoe: 'd', wear: 'coat', big: true, tall: 0.86 },
  samir: { s: 's2', h: 'quiff', hc: 'd', top: 'c', bot: 'k', shoe: 'w', wear: 'jacket', tall: 1.08 },
  awa: { s: 's4', h: 'scarf', hc: 't', top: 't', bot: 't', shoe: 'd', wear: 'dress' },
  hugo: { s: 's1', h: 'spiky', hc: 'v', top: 'w', bot: 'c', shoe: 'd' },
  lin: { s: 's1', h: 'bob', hc: 'd', top: 'u', bot: 'e', shoe: 'd', wear: 'skirt' },
  marcel: { s: 's1', h: 'bald', hc: 'hair', top: 'b', bot: 'e', shoe: 'd', beard: 'mous', big: true, tall: 0.94 },
  ines: { s: 's2', h: 'long', hc: 'd', top: 'w', bot: 't', shoe: 'd', wear: 'skirt' },
  paul: { s: 's3', h: 'curls', hc: 'd', top: 't', bot: 'e', shoe: 'w', glasses: true },
  rose: { s: 's3', h: 'afro', hc: 'd', top: 'y', bot: 'c', shoe: 'w' },
  kid: { s: 's2', h: 'spiky', hc: 'd', top: 't', bot: 'c', shoe: 'w', tall: 0.62 },
} satisfies Record<string, Look>;
export type Who = keyof typeof CAST;
type P2 = [number, number];
/** The colour of white hair: it stays grey enough to be seen on white paper. */
const tone = (f: string) => (f === 'hair' ? 'var(--jh)' : f);

const n1 = (x: number) => +x.toFixed(1);
/** The elbow or the knee between two points. `bend`: 1 or -1, on which side. */
function joint(a: P2, b: P2, l: number, bend: number): P2 {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, h = Math.sqrt(Math.max(0, l * l - (d * d) / 4)) * bend;
  return [a[0] + dx / 2 - (dy / d) * h, a[1] + dy / 2 + (dx / d) * h];
}
const limb = (a: P2, b: P2, l: number, bend: number) => { const j = joint(a, b, l, bend); return `M${n1(a[0])} ${n1(a[1])}L${n1(j[0])} ${n1(j[1])}L${n1(b[0])} ${n1(b[1])}`; };

function HairBack({ h, f }: { h: Hair; f: string }) {
  switch (h) {
    case 'bun': return <O x={0} y={-101} r={4.6} f={f} />;
    case 'bob': return <P d="M-9.6 -80Q-12 -99 0 -99Q12 -99 9.6 -80Z" f={f} />;
    case 'long': return <P d="M-8.6 -90Q-12 -76 -10 -68H10Q12 -76 8.6 -90Z" f={f} />;
    case 'afro': return <O x={0} y={-91.5} r={13} ry={12} f={f} />;
    case 'tail': return <P d="M5 -96Q17 -98 15 -84Q14 -76 11 -73Q12 -84 5 -88Z" f={f} />;
    case 'scarf': return <P d="M-9.6 -86Q-12 -100 0 -100Q12 -100 9.6 -86Q12 -74 8 -71H-8Q-12 -74 -9.6 -86Z" f={f} />;
    default: return null;
  }
}
function HairFront({ h, f }: { h: Hair; f: string }) {
  switch (h) {
    case 'bun': return <P d="M-8.6 -87Q-10 -98 0 -98Q10 -98 8.6 -87Q5 -94 0 -94Q-5 -94 -8.6 -87Z" f={f} />;
    case 'short': return <P d="M-8.6 -88Q-10.4 -99 -1 -99Q10.6 -99.6 8.6 -88L7.4 -91Q5 -94 0 -93.4Q-5 -93 -7.6 -91Z" f={f} />;
    case 'bob': return <P d="M-9 -82Q-11 -98 0 -98Q11 -98 9 -82Q8 -90 6.6 -92H-6.6Q-8 -90 -9 -82Z" f={f} />;
    case 'long': return <P d="M-8.8 -83Q-11 -98 0 -98.6Q11 -98 8.8 -83Q8 -91 1 -95Q-7 -92 -8.8 -83Z" f={f} />;
    case 'afro': return <P d="M-8.4 -88Q-8 -95 0 -95.4Q8 -95 8.4 -88Q11 -96 6 -99H-6Q-11 -96 -8.4 -88Z" f={f} />;
    case 'curls': return <P d="M-8.6 -87Q-12 -91 -9.6 -95Q-9 -101 -3 -99.4Q2 -103 6 -99Q11 -98 10 -92.6Q11 -89 8.6 -87Q8 -91.6 5 -92.4Q1 -94.4 -3 -92.6Q-7.6 -92.4 -8.6 -87Z" f={f} />;
    case 'tail': return <P d="M-8.6 -87Q-10 -98 0 -98.4Q10 -98 8.6 -87Q6 -94 0 -94Q-6 -94 -8.6 -87Z" f={f} />;
    case 'spiky': return <P d="M-8.6 -87L-10.4 -93L-7.6 -94L-8 -99.4L-3 -97.4L0 -102L3.4 -97.6L8 -99.4L7.6 -94.4L10.2 -92L8.4 -87Q7 -92 0 -93Q-7 -92 -8.6 -87Z" f={f} />;
    case 'quiff': return <P d="M-8.4 -86.5L-9.4 -94Q-9 -99 -3 -99Q3 -103.5 9.4 -100Q11.4 -96 9 -93L8.4 -86.5Q7.6 -91 6.4 -92.6Q0 -91.6 -6 -93.6Q-8 -91 -8.4 -86.5Z" f={f} />;
    case 'bald': return <><O x={-8.4} y={-86} r={2.2} ry={3} f={f} /><O x={8.4} y={-86} r={2.2} ry={3} f={f} /></>;
    case 'scarf': return <P d="M-8.6 -84Q-11 -99 0 -99Q11 -99 8.6 -84Q8 -94 0 -94.6Q-8 -94 -8.6 -84Z" f={f} />;
    case 'cap': return <P d="M-9 -90Q-10 -99.6 0 -99.6Q10 -99.6 9 -90L15 -88.6L-9 -89.4Z" f={f} />;
  }
}
export type Mood = 'smile' | 'calm' | 'sad' | 'oh' | 'sleep' | 'laugh' | 'angry';
export function HeadOf({ look, t = 0, mood = 'smile' }: { look: Look; t?: number; mood?: Mood }) {
  const f = tone(look.hc), m = t * 2.4, dark = 'd';
  const mouth = { smile: `M${m - 2.6} -81.6q2.6 2.4 5.2 0`, calm: `M${m - 1.8} -81.2q1.8 1 3.6 0`, sad: `M${m - 2.4} -80.2q2.4 -2 4.8 0`, sleep: `M${m - 1.6} -81q1.6 1 3.2 0`, angry: `M${m - 2.4} -80.4h4.8`, oh: '', laugh: '' }[mood];
  return (
    <g>
      <HairBack h={look.h} f={f} />
      <P d="M-3.4 -80H3.4V-73H-3.4Z" f={look.s} />
      <P d="M-8 -89Q-8.4 -97 0 -97Q8.4 -97 8 -89Q8 -78.6 0 -77.4Q-8 -78.6 -8 -89Z" f={look.s} />
      {look.beard === 'full' && <P d="M-8 -88L-6.4 -84.6Q0 -85.6 6.4 -84.6L8 -88Q8.4 -77 0 -75.6Q-8.4 -77 -8 -88Z" f={f} />}
      {mood === 'sleep' ? <L d={`M${m - 4.6} -88q1.4 1.2 2.8 0M${m + 1.8} -88q1.4 1.2 2.8 0`} s={dark} w={0.9} /> : <><O x={m - 3.2} y={-88} r={0.95} ry={1.2} f={dark} /><O x={m + 3.2} y={-88} r={0.95} ry={1.2} f={dark} /></>}
      {mood === 'angry' && <L d={`M${m - 5} -91.4l3 1.4M${m + 5} -91.4l-3 1.4`} s={dark} w={0.9} />}
      {look.glasses && <L d={`M${m - 5.6} -88a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0M${m + 0.6} -88a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0`} s={dark} w={0.7} />}
      <L d={`M${n1(m + t * 0.8)} -87.4l${t < 0 ? -1.4 : 1.4} 3h${t < 0 ? 1.4 : -1.4}`} s="#0000003d" w={0.8} />
      {look.beard === 'mous' ? <P d={`M${m - 4} -81.6Q${m} -85 ${m + 4} -81.6Q${m} -82.6 ${m - 4} -81.6Z`} f={f} /> : mood === 'oh' ? <O x={m} y={-80.8} r={1.4} ry={1.8} f={dark} /> : mood === 'laugh' ? <P d={`M${m - 2.8} -82.4h5.6q-.6 3.4 -2.8 3.4t-2.8 -3.4Z`} f={look.beard ? 'w' : dark} /> : <L d={mouth} s={look.beard ? 'w' : dark} w={0.9} />}
      <HairFront h={look.h} f={f} />
    </g>
  );
}

const lfSet = (q: P2) => q[0] !== -5 || q[1] !== 0, rfSet = (q: P2) => q[0] !== 6 || q[1] !== 0;
interface PersonProps { who?: Who; look?: Look; x: number; y: number; s?: number; flip?: boolean; t?: number; mood?: Mood; lean?: number; /** Hands and feet: from the middle of the body. */ lh?: P2; rh?: P2; lf?: P2; rf?: P2; /** Which way the elbows and the knees fold. */ le?: number; re?: number; lk?: number; rk?: number; /** Seated: the height of the hips. */ hip?: number; /** On a chair, turned to the right: how high it is. */ sit?: number; held?: ReactNode; behind?: ReactNode; night?: boolean }
/** Somebody. `held`: what they have in their hands, drawn under the front arm. */
export function Person({ who, look: own, x, y, s = 1, flip, t = 0.6, mood, lean = 0, lh = [-13, -44], rh = [13, -44], lf = [-5, 0], rf = [6, 0], le = 1, re = -1, lk = 1, rk = 1, sit, hip = sit ? -sit - 3 : -46, held, behind }: PersonProps) {
  const k: Look = own ?? CAST[who ?? 'hugo'], size = (k.tall ?? 1) * s, w = k.big ? 13.5 : 10.5, up = hip + 46;
  const top = -75, A: P2 = [-w + 2.6, top + 3.4], Z: P2 = [w - 2.6, top + 3.4];
  const low = k.wear === 'coat' ? -30 : k.wear === 'dress' ? -24 : k.wear === 'skirt' ? -30 : -44, wide = k.wear === 'coat' ? w + 1 : k.wear === 'dress' ? w + 5 : k.wear === 'skirt' ? w + 1.5 : w - 1.6;
  const seated = !!sit || hip !== -46, bare = k.wear === 'dress' || k.wear === 'skirt';
  // Seated, the thighs go forward and the legs down; standing, the legs are nearly straight.
  const leg = (h: number, q: P2, bend: number, far?: boolean) => <L d={sit ? `M${h} ${hip}H${q[0] - 1}V-3` : limb([h, hip], [q[0], q[1] - 3], seated ? 21 : 21.7, bend)} s={bare ? k.s : k.bot} w={7.4} o={far ? 1 : undefined} />;
  const L1: P2 = sit && !lfSet(lf) ? [15, 0] : lf, R1: P2 = sit && !rfSet(rf) ? [19, 0] : rf;
  const legs = <>{leg(-3.4, L1, lk, true)}{leg(3.4, R1, rk)}</>;
  const shoe = (q: P2, key: string) => <path key={key} d={`M${n1(q[0] - 3.4)} ${n1(q[1] - 3)}h6.4q5 .6 5 3.8h-11.4Z`} fill={ink(k.shoe)} />;
  return (
    <At x={x} y={y} s={size} flip={flip}>
      {behind}{legs}{shoe(L1, 'l')}{shoe(R1, 'r')}
      <At y={up}>
        <At r={lean} x={0} y={-46}><At y={46}>
          <L d={limb(A, lh, 14.6, le)} s={k.top} w={6.6} /><O x={lh[0]} y={lh[1]} r={3.1} f={k.s} />
          <P d={`M${-w + 1} ${top + 4}Q${-w + 2} ${top - 0.6} -4 ${top - 1}H4Q${w - 2} ${top - 0.6} ${w - 1} ${top + 4}L${k.big ? w + 0.4 : w - 2} -54L${wide - 1} ${seated ? -44 : -45}V-43H${-wide + 1}V-45L${k.big ? -w - 0.4 : -w + 2} -54Z`} f={k.top} />
          {!seated && low > -44 && <P d={`M${-w + 1.4} -56H${w - 1.4}L${wide} ${low}H${-wide}Z`} f={k.wear === 'skirt' ? k.bot : k.top} />}
          <P d="M-3.4 -76H3.4Q2.6 -71.6 0 -71.6T-3.4 -76Z" f={k.s} />
          {k.wear === 'coat' && <L d={`M0 -71V${low + 1}`} s="#00000026" w={0.9} />}
          {k.wear === 'jacket' && <L d="M-4 -75.4L0 -64L4 -75.4M0 -64V-45" s="#ffffff55" w={0.9} />}
          <HeadOf look={k} t={t} mood={mood} />
          {held}
          <L d={limb(Z, rh, 14.6, re)} s={k.top} w={6.6} /><L d={limb(Z, rh, 14.6, re)} s="#00000014" w={6.6} /><O x={rh[0]} y={rh[1]} r={3.1} f={k.s} />
        </At></At>
      </At>
    </At>
  );
}

/** A face, large, in a square of 100. */
export const Portrait = ({ who, mood = 'smile', t = 0 }: { who: Who; mood?: Mood; t?: number }) => {
  const k: Look = CAST[who];
  return <g transform="translate(50 214) scale(1.75)"><P d="M-18 -46V-60Q-17 -72 -5 -74H5Q17 -72 18 -60V-46Z" f={k.top} /><P d="M-3.4 -76H3.4Q2.6 -71.6 0 -71.6T-3.4 -76Z" f={k.s} />{k.wear === 'coat' && <L d="M0 -71V-46" s="#00000026" w={0.9} />}{k.wear === 'jacket' && <L d="M-4 -75.4L0 -64L4 -75.4M0 -64V-45" s="#ffffff55" w={0.9} />}<HeadOf look={k} mood={mood} t={t} /></g>;
};
