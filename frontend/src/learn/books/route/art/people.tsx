// The four people of the car, seen from the front: plain shapes and flat colours, like the
// little men of the road signs, but with a face each.
import { memo } from 'react';
import { C, dark, mix, n } from './ink';

export type Who = 'solange' | 'nils' | 'ines' | 'farid' | 'mado' | 'chef' | 'gardien';
export type Mood = 'calm' | 'smile' | 'talk' | 'oh' | 'worry' | 'stern' | 'sleep' | 'proud';
interface Look { skin: string; hair: string; top: string; under: string; legs: string; shoes: string; lips?: string }
export const LOOK: Record<Who, Look> = {
  solange: { skin: '#7a4a30', hair: '#d8d4cc', top: '#1d3c69', under: C.yellow, legs: '#2b2f38', shoes: C.red, lips: '#a3262f' },
  nils: { skin: '#f2c8a6', hair: '#d98e32', top: '#1c7a55', under: '#ffffff', legs: '#33507a', shoes: '#ffffff' },
  ines: { skin: '#d79f74', hair: '#241a1c', top: '#6a3fa0', under: '#ffffff', legs: '#26282d', shoes: C.yellow, lips: '#b5423f' },
  farid: { skin: '#c28b61', hair: '#f1efe9', top: '#a8752c', under: '#cfe2ef', legs: '#5b4636', shoes: '#3a2a20' },
  chef: { skin: '#d9a27a', hair: '#3a2a20', top: '#f39200', under: '#e9f56a', legs: '#33435c', shoes: '#26282d' },
  gardien: { skin: '#efc3a0', hair: '#a3341f', top: '#22314f', under: '#ffffff', legs: '#2b2f38', shoes: '#26282d' },
  mado: { skin: '#efc3a0', hair: '#a3341f', top: '#f4f1e8', under: C.red, legs: '#33507a', shoes: '#26282d', lips: '#cf1f2b' },
};
const shade = (c: string) => mix(c, '#5a1f1a', 0.26);

/** The head alone, 0 0 between the eyes; about 60 wide and 74 high. */
export const Head = memo(function Head({ who, mood = 'calm', look = 0 }: { who: Who; mood?: Mood; /** Where the eyes go: -1 left, 1 right. */ look?: number }) {
  const l = LOOK[who], sk = l.skin, sh = shade(sk), h = l.hair, hd = who === 'ines' ? '#120c0e' : dark(h, 0.16);
  const old = who === 'farid' || who === 'solange', open = mood === 'talk' || mood === 'oh', shut = mood === 'sleep' || mood === 'proud';
  const e = look * 1.8;
  return (
    <g>
      {who === 'ines' && <path d="M-25 -12Q-26 -37 0 -37T25 -12V26Q26 36 31 42H-31Q-26 36 -25 26Z" fill={hd} />}
      {who === 'mado' && <><path d="M-24 -10Q-27 -34 0 -34T24 -10V8Q24 18 18 22H-18Q-24 18 -24 8Z" fill={hd} /><circle cy="-38" r="12" fill={h} /><path d="M0 -50A12 12 0 0 1 0 -26Z" fill={hd} /></>}
      <path d="M-8 12H8V34Q0 40 -8 34Z" fill={sh} />
      <circle cx="-20.500" cy="1" r="5" fill={sk} /><circle cx="20.500" cy="1" r="5" fill={sh} />
      <path d="M-20 -10Q-20 -28 0 -28T20 -10V5Q20 24 0 26Q-20 24 -20 5Z" fill={sk} />
      <path d="M9 -27Q20 -24 20 -10V5Q20 24 0 26Q14 18 14 2V-14Q14 -22 9 -27Z" fill={sh} />
      {(mood === 'smile' || mood === 'proud') && <g fill={mix(sk, '#d8352f', 0.3)}><circle cx="-12" cy="8" r="3.400" /><circle cx="12" cy="8" r="3.400" /></g>}
      {/* hair */}
      {who === 'solange' && <><path d="M-21.500 -3Q-27 -14 -22 -23Q-22 -33 -12 -34Q-5 -40 3 -36Q13 -39 18 -31Q26 -26 23 -14Q25 -8 21.500 -3Q20 -14 14 -19Q0 -24 -14 -19Q-20 -14 -21.500 -3Z" fill={h} /><path d="M3 -36Q13 -39 18 -31Q26 -26 23 -14Q25 -8 21.500 -3Q20 -14 14 -19Q16 -29 3 -36Z" fill={hd} /></>}
      {who === 'nils' && <><path d="M-21.500 -4Q-25 -22 -16 -31Q-4 -41 12 -37Q23 -36 23 -22Q24 -12 21.500 -4Q19 -10 18 -17Q6 -17 -3 -24Q-8 -17 -17 -16Q-20 -10 -21.500 -4Z" fill={h} /><path d="M12 -37Q23 -36 23 -22Q24 -12 21.500 -4Q19 -10 18 -17Q12 -17 8 -19Q18 -26 12 -37Z" fill={hd} /></>}
      {who === 'ines' && <path d="M-25 -8Q-27 -37 0 -37T25 -8L20 -6Q20 -14 16 -19Q2 -12 -12 -12Q-20 -11 -20 -4Z" fill={h} />}
      {who === 'mado' && <path d="M-23 -6Q-25 -33 0 -33T23 -6Q19 -10 18 -16Q8 -14 3 -24Q-4 -14 -18 -14Q-20 -10 -23 -6Z" fill={h} />}
      {who === 'farid' && <><path d="M-23 4Q-25 -8 -21 -16H-17V3ZM23 4Q25 -8 21 -16H17V3Z" fill={h} /><path d="M-24 -15Q-25 -34 0 -35T24 -15Q0 -22 -24 -15Z" fill="#7a5a3a" /><path d="M6 -34.600Q24 -32 24 -15Q18 -17 11 -18Q14 -28 6 -34.600Z" fill="#5f4329" /><path d="M-27 -12Q0 -25 27 -12Q29 -8 24 -8Q0 -17 -24 -8Q-29 -8 -27 -12Z" fill="#5f4329" /></>}
      {who === 'chef' && <><path d="M-21.500 2Q-24 -10 -20 -16H20Q24 -10 21.500 2L18 -10H-18Z" fill={h} /><path d="M-13 13Q-19 11 -19.500 4Q-20 25 0 27Q20 25 19.500 4Q19 11 13 13Q0 8 -13 13Z" fill={h} /><path d="M-25 -13Q-26 -37 0 -38Q26 -37 25 -13Z" fill={C.yellow} /><path d="M8 -37Q26 -34 25 -13H14Q15 -28 8 -37Z" fill={dark(C.yellow, 0.16)} /><path d="M-5 -38H5V-13H-5Z" fill="#ffd95a" /><path d="M-31 -14H31V-9.500H-31Z" fill={dark(C.yellow, 0.1)} /></>}
      {who === 'gardien' && <><path d="M-22 2Q-25 -8 -21 -16H21Q25 -8 22 2L18 -10H-18Z" fill={h} /><path d="M-13 12Q-20 10 -20 0Q-25 32 0 34Q25 32 20 0Q20 10 13 12Q0 7 -13 12Z" fill={h} /><path d="M13 12Q20 10 20 0Q25 32 0 34Q14 26 13 12Z" fill={hd} /><path d="M-22 -12Q-25 -37 0 -37T22 -12Z" fill={C.blue} /><path d="M8 -36Q25 -33 22 -12H12Q15 -26 8 -36Z" fill={dark(C.blue, 0.2)} /><path d="M-24 -17H24V-9H-24Z" fill={dark(C.blue, 0.34)} /><circle cy="-39" r="4.500" fill={C.red} /></>}
      {/* brows, eyes, nose */}
      <g stroke={who === 'farid' ? '#f1efe9' : who === 'solange' ? '#4a2c1c' : who === 'mado' || who === 'gardien' ? hd : dark(h, 0.35)} strokeWidth={who === 'farid' ? 4 : 2.500} fill="none" strokeLinecap="round">
        <path d={mood === 'worry' ? 'M-13 -8.500L-5.500 -11.500M13 -8.500L5.500 -11.500' : mood === 'stern' ? 'M-13 -11L-5 -8M13 -11L5 -8' : mood === 'oh' ? 'M-13 -12.500Q-9 -15 -5 -13M13 -12.500Q9 -15 5 -13' : 'M-13 -9.500Q-9 -11.500 -5 -9.800M13 -9.500Q9 -11.500 5 -9.800'} />
      </g>
      {shut ? <path d={mood === 'proud' ? 'M-12 -2Q-8.500 -5.500 -5 -2M12 -2Q8.500 -5.500 5 -2' : 'M-12 -3Q-8.500 0 -5 -3M12 -3Q8.500 0 5 -3'} stroke={C.ink} strokeWidth="2.400" fill="none" strokeLinecap="round" /> : <g fill={C.ink}><ellipse cx={-8.5 + e} cy="-2.500" rx="2.500" ry={mood === 'oh' ? 3.4 : 2.9} /><ellipse cx={8.5 + e} cy="-2.500" rx="2.500" ry={mood === 'oh' ? 3.4 : 2.9} /></g>}
      <path d="M0 -1V7H4.500" stroke={sh} strokeWidth="2.600" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {old && <path d="M-15.500 6Q-13 8 -12.500 11M15.500 6Q13 8 12.500 11" stroke={dark(sh, 0.12)} strokeWidth="1.500" fill="none" strokeLinecap="round" />}
      {who === 'solange' && <g fill="none" stroke={C.red} strokeWidth="2.800"><circle cx="-8.700" cy="-2.500" r="7.400" /><circle cx="8.700" cy="-2.500" r="7.400" /><path d="M-1.600 -3.500H1.600M-16 -4L-20 -5.500M16 -4L20 -5.500" /></g>}
      {/* mouth */}
      {open ? <path d={mood === 'oh' ? 'M-4 13.500A4 4.500 0 0 1 4 13.500A4 4.500 0 0 1 -4 13.500Z' : 'M-7 12H7Q6 20 0 20T-7 12Z'} fill="#5a1519" /> : <path d={mood === 'smile' || mood === 'proud' ? 'M-7.500 12.500Q0 19.500 7.500 12.500' : mood === 'worry' ? 'M-6 16.500Q0 12.500 6 16.500' : mood === 'stern' ? 'M-5.500 15H5.500' : 'M-5.500 14Q0 16.500 5.500 14'} stroke={l.lips ?? dark(sh, 0.3)} strokeWidth={l.lips ? 3 : 2.500} fill="none" strokeLinecap="round" />}
      {who === 'farid' && <path d="M0 8.500Q-8 7 -13 13.500Q-7 16.500 0 13Q7 16.500 13 13.500Q8 7 0 8.500Z" fill={h} />}
      {who === 'gardien' && <circle cx="21.500" cy="8.500" r="3" fill={C.yellow} />}
      {(who === 'solange' || who === 'mado') && <g fill={C.yellow}><circle cx="-21.500" cy="8.500" r="3" /><circle cx="21.500" cy="8.500" r="3" /></g>}
    </g>
  );
});

/** Shoulders and chest, under a head: about 90 wide, down to y = 92. */
export function Chest({ who, to = 92 }: { who: Who; to?: number }) {
  const l = LOOK[who], d = dark(l.top, 0.22);
  return (
    <g>
      <path d={`M-44 ${to}V54Q-43 38 -26 33L-10 28H10L26 33Q43 38 44 54V${to}Z`} fill={l.top} /><path d={`M10 28L26 33Q43 38 44 54V${to}H22V50Q20 36 10 28Z`} fill={d} />
      {who === 'solange' && <><path d={`M-10 28L0 56L10 28Z`} fill="#ffffff" /><path d={`M-12 26Q0 37 12 26L15 33Q0 47 -15 33Z`} fill={C.yellow} /><path d={`M2 38L15 33L17 62L7 64Z`} fill={dark(C.yellow, 0.12)} /></>}
      {who === 'nils' && <><path d="M-11 27Q0 38 11 27L14 32Q0 46 -14 32Z" fill="#fff" /><path d={`M-44 62H44V70H-44Z`} fill="#ffffff" opacity=".9" /></>}
      {who === 'ines' && <><path d="M-18 29Q0 50 18 29L23 34Q0 62 -23 34Z" fill={d} /><path d="M-6 44V60M6 44V60" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" /><path d="M-15 25Q-17 38 0 40Q17 38 15 25" fill="none" stroke={C.yellow} strokeWidth="4" /><path d="M-21 22H-12V35H-21ZM12 22H21V35H12Z" fill={C.yellow} /></>}
      {who === 'farid' && <><path d={`M-26 33L-10 28L0 40L10 28L26 33L10 ${to}H-10Z`} fill={l.under} /><path d={`M0 40L10 28L14 31L6 48ZM0 40L-10 28L-14 31L-6 48Z`} fill="#fff" /><path d={`M-44 ${to}V54Q-43 42 -34 37L-30 ${to}ZM44 ${to}V54Q43 42 34 37L30 ${to}Z`} fill={l.under} /><path d={`M-1.500 60H1.500V64H-1.500ZM-1.500 74H1.500V78H-1.500Z`} fill={C.ink} /></>}
      {who === 'gardien' && <><path d={`M-12 28H12L10 ${to}H-10Z`} fill="#fff" /><path d="M-11 44H11V49H-11ZM-11 56H11V61H-11ZM-11 68H11V73H-11Z" fill={C.blue} /><path d={`M-26 33L-10 28L-6 ${to}H-20ZM26 33L10 28L6 ${to}H20Z`} fill={d} /></>}
      {who === 'mado' && <path d={`M-20 ${to}V52H20V${to}ZM-20 54L-24 31H-18L-14 54ZM20 54L24 31H18L14 54Z`} fill={l.under} />}
    </g>
  );
}

/** Somebody in a round window: beside what they say. */
export const Portrait = memo(function Portrait({ who, mood, on = C.sky, className = '' }: { who: Who; mood?: Mood; on?: string; className?: string }) {
  const id = `cg-p-${who}`;
  return (
    <svg viewBox="-40 -42 80 80" className={`cg-face ${className}`} aria-hidden="true">
      <clipPath id={id}><circle cy="-2" r="38" /></clipPath><circle cy="-2" r="38" fill={on} />
      <g clipPath={`url(#${id})`}><g transform="translate(0 4) scale(.92)"><Chest who={who} /><Head who={who} mood={mood} /></g></g>
    </svg>
  );
});

type XY = [number, number];
const rad = (a: number) => (a * Math.PI) / 180;
/** From a joint, `len` long, at `a` degrees: 0 hangs down, 90 points to the right, -90 to the left. */
const from = ([x, y]: XY, a: number, len: number): XY => [x + Math.sin(rad(a)) * len, y + Math.cos(rad(a)) * len];
const limb = (p: XY[]) => `M${p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}`;

/** Somebody standing (or walking, or sitting), the feet at 0 0, about 200 high. The arms: two angles each, shoulder and elbow. */
export function Person({ who, x = 0, y = 0, s = 1, left = [-14, -4], right = [14, 4], legs = 'stand', mood, look, flip }: { who: Who; x?: number; y?: number; s?: number; left?: [number, number]; right?: [number, number]; legs?: 'stand' | 'walk' | 'sit' | 'none'; mood?: Mood; look?: number; flip?: boolean }) {
  const l = LOOK[who], sleeve = who === 'farid' ? l.under : l.top, arm = (side: -1 | 1, [a, b]: [number, number]) => {
    const p: XY = [side * 23, -124], q = from(p, a, 30), r = from(q, b, 28), c = side > 0 ? dark(sleeve, 0.2) : sleeve;
    return <g key={side}><path d={limb([p, q, r])} fill="none" stroke={c} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" /><circle cx={n(from(r, b, 7)[0])} cy={n(from(r, b, 7)[1])} r="6.600" fill={side > 0 ? shade(l.skin) : l.skin} /></g>;
  };
  const leg = (p: XY[], c: string, toe: number) => { const [fx, fy] = p[p.length - 1]; return <g key={fx + toe}><path d={limb(p)} fill="none" stroke={c} strokeWidth="15" strokeLinejoin="round" /><path d={`M${n(fx - (toe < 0 ? 17 : 8))} ${n(fy + 6)}Q${n(fx + (toe < 0 ? -17 : -8))} ${n(fy - 4)} ${n(fx - (toe < 0 ? 6 : 8))} ${n(fy - 4)}H${n(fx + (toe < 0 ? 8 : 6))}Q${n(fx + (toe < 0 ? 8 : 17))} ${n(fy - 4)} ${n(fx + (toe < 0 ? 8 : 17))} ${n(fy + 6)}Z`} fill={l.shoes} /></g>; };
  const d = dark(l.legs, 0.3);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {legs === 'stand' && <>{leg([[9, -74], [10, -6]], d, 1)}{leg([[-9, -74], [-10, -6]], l.legs, -1)}</>}
      {legs === 'walk' && <>{leg([[6, -74], [-6, -42], [-24, -8]], d, 1)}{leg([[-5, -74], [12, -42], [20, -6]], l.legs, 1)}</>}
      {legs === 'sit' && <>{leg([[8, -74], [34, -70], [36, -6]], d, 1)}{leg([[-8, -74], [20, -66], [22, -6]], l.legs, 1)}</>}
      {arm(1, right)}
      <path d="M-26 -70V-118Q-26 -133 -12 -136H12Q26 -133 26 -118V-70Z" fill={l.top} /><path d="M12 -136Q26 -133 26 -118V-70H10V-112Q12 -124 6 -136Z" fill={dark(l.top, 0.22)} />
      {who === 'solange' && <><path d="M-7 -136L0 -112L7 -136Z" fill="#fff" /><path d="M-10 -139Q0 -130 10 -139L12 -132Q0 -122 -12 -132Z" fill={C.yellow} /><path d="M2 -129L11 -133L13 -108L5 -106Z" fill={dark(C.yellow, 0.12)} /></>}
      {who === 'nils' && <><path d="M-26 -108H26V-101H-26Z" fill="#fff" /><path d="M-8 -138Q0 -130 8 -138L10 -134Q0 -124 -10 -134Z" fill="#fff" /></>}
      {who === 'ines' && <><path d="M-14 -136Q0 -120 14 -136L17 -131Q0 -112 -17 -131Z" fill={dark(l.top, 0.22)} /><path d="M-15 -92H15L19 -76H-19Z" fill={dark(l.top, 0.14)} /></>}
      {who === 'farid' && <><path d="M-12 -136L0 -122L12 -136L18 -134L7 -70H-7L-18 -134Z" fill={l.under} /><path d="M0 -122L-9 -136L-12 -132L-5 -117ZM0 -122L9 -136L12 -132L5 -117Z" fill="#fff" /></>}
      {who === 'gardien' && <><path d="M-9 -136H9L7 -70H-7Z" fill="#fff" /><path d="M-8 -126H8V-122H-8ZM-8 -116H8V-112H-8ZM-7.500 -106H7.500V-102H-7.500ZM-7 -96H7V-92H-7ZM-7 -86H7V-82H-7Z" fill={C.blue} /></>}
      {who === 'chef' && <path d="M-26 -96H26V-88H-26ZM-18 -135H-11V-70H-18ZM11 -135H18V-70H11Z" fill={l.under} />}
      {who === 'mado' && <path d="M-16 -112H16L20 -44H-20ZM-16 -110L-18 -136H-13L-11 -110ZM16 -110L18 -136H13L11 -110Z" fill={l.under} />}
      <g transform="translate(0 -166) scale(.86)"><Head who={who} mood={mood} look={look} /></g>
      {arm(-1, left)}
    </g>
  );
}
