// Amina and the people around her: paper dolls. One drawing, many looks, and arms
// that can take any pose. `0 0` is the ground between the feet.
import type { ReactNode } from 'react';
import { C } from './kit';

type Hair = 'puffs' | 'short' | 'curls' | 'bun' | 'wrap' | 'bald' | 'tuft' | 'long';
export interface Look {
  skin: string; hair: Hair; hairInk: string; top: string; bottom: string; shoes: string;
  tall?: true; dress?: true; glasses?: true; beard?: string; trim?: string; wrap?: string;
}
export const PEOPLE = {
  amina: { skin: '#94603f', hair: 'puffs', hairInk: '#2b2230', top: C.yellow, bottom: C.yellow, shoes: C.red, dress: true, trim: C.red },
  sam: { skin: '#f1c6a0', hair: 'short', hairInk: '#b4552b', top: C.leaf, bottom: C.blue, shoes: C.ink, trim: C.white },
  maman: { skin: '#8a5838', hair: 'wrap', hairInk: '#2b2230', top: C.teal, bottom: C.teal, shoes: C.orange, dress: true, tall: true, wrap: C.orange, trim: C.yellow },
  papa: { skin: '#7d4e33', hair: 'short', hairInk: '#231c28', top: C.red, bottom: C.ink, shoes: C.brown, tall: true, beard: '#231c28' },
  mamie: { skin: '#9a6a48', hair: 'bun', hairInk: '#e4e3e6', top: C.violet, bottom: C.violet, shoes: C.ink, dress: true, tall: true, glasses: true, trim: C.pink },
  papi: { skin: '#8a5838', hair: 'bald', hairInk: '#e4e3e6', top: C.green, bottom: C.brown, shoes: C.ink, tall: true, beard: '#f1f0f2' },
  frere: { skin: '#94603f', hair: 'curls', hairInk: '#2b2230', top: C.orange, bottom: C.slate, shoes: C.white, tall: true, trim: C.white },
  teacher: { skin: '#f1c6a0', hair: 'long', hairInk: '#5b3a2a', top: C.rose, bottom: C.night, shoes: C.ink, tall: true, glasses: true },
  seller: { skin: '#e2ab7f', hair: 'curls', hairInk: '#4a2f26', top: C.white, bottom: C.ink, shoes: C.brown, tall: true, trim: C.green },
} satisfies Record<string, Look>;
export type Who = keyof typeof PEOPLE;
export type Mood = 'happy' | 'sad' | 'sleep' | 'wow' | 'yuck';
/** The angles of an arm: the upper part, then the lower one. 0 hangs down, 90 is straight out, 180 is up. */
export type Arm = [number, number];

const turn = (x: number, y: number, r: number, deg: number, side: number): [number, number] => [x + side * r * Math.sin((deg * Math.PI) / 180), y + r * Math.cos((deg * Math.PI) / 180)];

function HairBack({ k, ink, wrap }: { k: Hair; ink: string; wrap?: string }) {
  if (k === 'puffs') return <g fill={ink}><path d="M-40 -28Q-46 -14 -34 -8Q-20 -8 -18 -22Q-22 -36 -40 -28ZM40 -28Q46 -14 34 -8Q20 -8 18 -22Q22 -36 40 -28Z" /></g>;
  if (k === 'bun') return <circle cy="-31" r="12" fill={ink} />;
  if (k === 'long') return <path d="M-29 -6Q-36 22 -33 42Q-24 46 -16 40V0H16V40Q24 46 33 42Q36 22 29 -6Z" fill={ink} />;
  if (k === 'wrap') return <path d="M-6 -30Q-2 -50 14 -44Q26 -48 24 -32Z" fill={wrap} />;
  return null;
}
function HairFront({ k, ink, wrap }: { k: Hair; ink: string; wrap?: string }) {
  switch (k) {
    case 'puffs': return <><path d="M-27.5 -1Q-29 -28 0 -28Q29 -28 27.5 -1Q20 -15 0 -16Q-20 -15 -27.5 -1Z" fill={ink} /><path d="M0 -27V-16" stroke="#5a4658" strokeWidth="1.2" /><path d="M-30 -20L-21 -25L-19 -17Z M30 -20L21 -25L19 -17Z" fill={C.red} /></>;
    case 'short': return <path d="M-28 1Q-31 -29 0 -30Q31 -29 28 1L23 -9Q14 -9 9 -15Q-4 -9 -22 -11Z" fill={ink} />;
    case 'curls': return <path d="M-28 1Q-35 -6 -29 -14Q-31 -24 -20 -26Q-14 -35 -3 -31Q8 -37 16 -29Q28 -29 28 -17Q35 -8 28 1L23 -10Q12 -13 0 -12Q-12 -13 -23 -10Z" fill={ink} />;
    case 'bun': case 'long': return <path d="M-28 2Q-31 -28 0 -29Q31 -28 28 2Q22 -13 6 -17Q-10 -8 -24 -9Z" fill={ink} />;
    case 'wrap': return <><path d="M-28 -2Q-30 -31 0 -31Q30 -31 28 -2Q14 -17 0 -17Q-14 -17 -28 -2Z" fill={wrap} /><path d="M-26 -14Q-8 -30 18 -28M-28 -6Q-6 -25 26 -17" fill="none" stroke={C.yellow} strokeWidth="2.2" /></>;
    case 'bald': return <path d="M-28 4Q-32 -4 -27 -12L-23 -2ZM28 4Q32 -4 27 -12L23 -2Z" fill={ink} />;
    case 'tuft': return <><path d="M-26 -6Q-26 -27 0 -27Q26 -27 26 -6Q14 -19 0 -19Q-14 -19 -26 -6Z" fill={ink} /><circle cy="-31" r="7" fill={ink} /><path d="M-6 -26H6V-23H-6Z" fill={C.red} /></>;
  }
}

/** A head: `0 0` is the middle of the face. */
export function Head({ look, mood = 'happy', talk = false, extra }: { look: Look; mood?: Mood; talk?: boolean; extra?: ReactNode }) {
  const { skin, hair, hairInk, wrap } = look;
  return (
    <g className={`kd-face${talk ? ' is-talking' : ''}`}>
      <HairBack k={hair} ink={hairInk} wrap={wrap} />
      <ellipse cx="-27.5" cy="3" rx="5" ry="6.5" fill={skin} /><ellipse cx="27.5" cy="3" rx="5" ry="6.5" fill={skin} />
      <path d="M0 -28Q27 -28 27 0Q27 28 0 28Q-27 28 -27 0Q-27 -28 0 -28Z" fill={skin} />
      <circle cx="-16" cy="10" r="5" fill="#e0492f" opacity=".26" /><circle cx="16" cy="10" r="5" fill="#e0492f" opacity=".26" />
      {look.beard && (hair === 'bald' ? <path d="M-13 12Q0 5 13 12Q6 17 0 13.5Q-6 17 -13 12Z" fill={look.beard} /> : <path d="M-27 3Q-26 28 0 29Q26 28 27 3Q21 12 12 9Q0 5 -12 9Q-21 12 -27 3Z" fill={look.beard} />)}
      {mood === 'sleep' || mood === 'yuck'
        ? <path d={mood === 'sleep' ? 'M-15 0Q-10 5 -5 0M5 0Q10 5 15 0' : 'M-15 -5L-6 0L-15 4M15 -5L6 0L15 4'} fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        : <g className="kd-blink"><ellipse cx="-10" cy="-1" rx="4.8" ry="5.8" fill="#fff" /><ellipse cx="10" cy="-1" rx="4.8" ry="5.8" fill="#fff" /><g className="kd-pupils"><circle cx="-9.5" cy="-.5" r="3.3" fill={C.ink} /><circle cx="10.5" cy="-.5" r="3.3" fill={C.ink} /><circle cx="-8.5" cy="-2" r="1.1" fill="#fff" /><circle cx="11.5" cy="-2" r="1.1" fill="#fff" /></g></g>}
      {mood !== 'yuck' && mood !== 'sleep' && <path d={mood === 'sad' ? 'M-15 -8.5L-7 -11.5M15 -8.5L7 -11.5' : 'M-15 -10.5Q-10 -13.5 -6 -11M15 -10.5Q10 -13.5 6 -11'} fill="none" stroke={hair === 'bald' || hair === 'bun' ? '#cfcdd3' : C.ink} strokeWidth="2" strokeLinecap="round" />}
      <path d="M-2.5 6.5Q0 8.5 2.5 6.5" fill="none" stroke={C.ink} strokeWidth="1.6" strokeLinecap="round" opacity=".6" />
      <g className="kd-smile">
        {mood === 'happy' && <path d="M-9 13Q0 24 9 13Q0 16 -9 13Z" fill="#fff" stroke={C.ink} strokeWidth="1.5" strokeLinejoin="round" />}
        {mood === 'sad' && <path d="M-6 19Q0 13.5 6 19" fill="none" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" />}
        {mood === 'sleep' && <path d="M-4 16Q0 18.5 4 16" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />}
        {mood === 'wow' && <ellipse cy="17" rx="4.5" ry="5.5" fill="#7c2f3c" />}
        {mood === 'yuck' && <><path d="M-8 15Q0 11 8 15" fill="none" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" /><path d="M-1 13.5H6Q7 22 2.5 22Q-1.5 22 -1 13.5Z" fill={C.rose} /></>}
      </g>
      <ellipse className="kd-talk" cy="16" rx="6" ry="5" fill="#7c2f3c" />
      <HairFront k={hair} ink={hairInk} wrap={wrap} />
      {look.glasses && <g fill="none" stroke={C.ink} strokeWidth="1.8"><circle cx="-10" cy="-.5" r="8" /><circle cx="10" cy="-.5" r="8" /><path d="M-2 -1.5Q0 -3 2 -1.5M-18 -2L-26 -3.5M18 -2L26 -3.5" /></g>}
      {extra}
    </g>
  );
}

export interface DollProps {
  who: Who | Look; x?: number; y?: number; s?: number; flip?: boolean;
  left?: Arm; right?: Arm; mood?: Mood; talk?: boolean;
  /** The arm that moves: it says hello, or it hops with joy. */
  wave?: 'left' | 'right';
  /** Held in the right hand, in the left hand; `0 0` is the hand. */
  hold?: ReactNode; holdLeft?: ReactNode;
  /** What is worn on the head, and over the body. */
  hat?: ReactNode; over?: ReactNode; under?: ReactNode;
  legs?: 'stand' | 'walk' | 'jump' | 'none';
  shoes?: ReactNode;
  /** A bigger head, for a picture where one has to touch the face. */
  headSize?: number;
}

export function Doll({ who, x = 0, y = 0, s = 1, flip = false, left = [14, 6], right = [14, 6], mood, talk, wave, hold, holdLeft, hat, over, under, legs = 'stand', shoes, headSize = 1 }: DollProps) {
  const look: Look = typeof who === 'string' ? PEOPLE[who] : who;
  const tall = !!look.tall;
  // The heights: hips, shoulders, middle of the face.
  const hip = tall ? -74 : -42, top = tall ? -148 : -94, head = tall ? -173 : -120, wide = tall ? 21 : 16;
  const up = tall ? 36 : 25, low = tall ? 32 : 22, arm = tall ? 13 : 11;
  const limb = (side: 1 | -1, [a, b]: Arm, held: ReactNode, waves: boolean) => {
    const sx = side * (wide - 2), sy = top + 9;
    const [ex, ey] = turn(sx, sy, up, a, side), [hx, hy] = turn(ex, ey, low, b, side);
    return (
      <g>
        <path d={`M${sx} ${sy}L${ex} ${ey}`} stroke={look.top} strokeWidth={arm + 1} strokeLinecap="round" />
        <g className={waves ? 'kd-wave' : undefined} style={{ transformOrigin: `${ex}px ${ey}px` }}>
          <path d={`M${ex} ${ey}L${hx} ${hy}`} stroke={look.skin} strokeWidth={arm - 1} strokeLinecap="round" /><circle cx={ex} cy={ey} r={(arm + 1) / 2} fill={look.top} />
          <circle cx={hx} cy={hy} r={arm * 0.62} fill={look.skin} />
          {held && <g transform={`translate(${hx} ${hy})${flip ? ' scale(-1 1)' : ''}`}>{held}</g>}
        </g>
      </g>
    );
  };
  const foot = (fx: number, fy: number, side: number) => <path d={`M${fx - 5 * side} ${fy}H${fx + 9 * side}Q${fx + 9 * side} ${fy - 8} ${fx} ${fy - 9}H${fx - 5 * side}Z`} fill={look.shoes} />;
  const stride = legs === 'walk' ? (tall ? 15 : 11) : 0;
  const lift = legs === 'jump' ? -12 : 0;
  const skirt = look.dress ? look.skin : look.bottom;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><g className={legs === 'jump' ? 'kd-jump' : undefined}>
      {under}
      {legs !== 'none' && <g>
        <path d={`M${-8 + 0} ${hip}L${-8 - stride} ${-5 + lift}`} stroke={skirt} strokeWidth={arm + 1} /><path d={`M8 ${hip}L${8 + stride} ${-5 + lift}`} stroke={skirt} strokeWidth={arm + 1} />
        {shoes ?? <>{foot(-8 - stride, lift, legs === 'walk' ? 1 : -1)}{foot(8 + stride, lift, 1)}</>}
      </g>}
      <path d={`M-5 ${top - 6}H5V${top + 8}H-5Z`} fill={look.skin} />
      <path d={look.dress ? `M${-wide + 3} ${top}H${wide - 3}L${wide} ${top + 14}L${wide + 11} ${hip + 14}Q0 ${hip + 20} ${-wide - 11} ${hip + 14}L${-wide} ${top + 14}Z` : `M${-wide + 2} ${top}H${wide - 2}L${wide + 1} ${hip + 5}H${-wide - 1}Z`} fill={look.top} />
      {look.dress && look.trim && <path d={`M${wide + 9.4} ${hip + 7}L${wide + 11} ${hip + 14}Q0 ${hip + 20} ${-wide - 11} ${hip + 14}L${-wide - 9.4} ${hip + 7}Q0 ${hip + 13} ${wide + 9.4} ${hip + 7}Z`} fill={look.trim} />}
      {!look.dress && look.trim && <path d={`M${-wide} ${top + 18}H${wide}V${top + 25}H${-wide}ZM${-wide} ${top + 32}H${wide}V${top + 39}H${-wide}Z`} fill={look.trim} />}
      {look.dress && <path d={`M-8 ${top}Q0 ${top + 10} 8 ${top}Z`} fill={look.skin} />}
      {over}
      {limb(-1, left, holdLeft, wave === 'left')}{limb(1, right, hold, wave === 'right')}
      <g transform={`translate(0 ${head - 26 * (headSize - 1)})${headSize === 1 ? '' : ` scale(${headSize})`}`}><Head look={look} mood={mood} talk={talk} extra={hat} /></g>
    </g></g>
  );
}

/** Inès, the baby, in her cot or in someone's arms. */
const BABY: Look = { skin: '#94603f', hair: 'tuft', hairInk: '#2b2230', top: C.pink, bottom: C.pink, shoes: C.pink };
export const Baby = ({ x = 0, y = 0, s = 1, mood = 'sleep' }: { x?: number; y?: number; s?: number; mood?: Mood }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-19 -26Q0 -34 19 -26Q25 -4 15 2H-15Q-25 -4 -19 -26Z" fill={C.pink} /><path d="M-6 -18L0 -12L6 -18M0 -12V-3" stroke={C.white} strokeWidth="2.4" fill="none" /><g transform="translate(0 -44) scale(.9)"><Head look={BABY} mood={mood} /></g></g>
);

/** A face on its own, as on a photograph. */
export const Face = ({ who, x = 0, y = 0, s = 1, mood = 'happy', talk }: { who: Who | 'ines' | 'filou'; x?: number; y?: number; s?: number; mood?: Mood; talk?: boolean }) => {
  const look = who === 'ines' ? BABY : who === 'filou' ? null : (PEOPLE[who] as Look);
  return look && <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-30 60Q-30 30 0 28Q30 30 30 60Z" fill={look.top} /><Head look={look} mood={mood} talk={talk} /></g>;
};
