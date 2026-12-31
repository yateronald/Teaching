// The people of the book, painted as everything else in it: in the shades of one colour, without a
// line around them, the light on one side. A tone is a place in the colour of the page, from 1 (pale)
// to 9 (deep). A person is a set of choices, and a pose in degrees: 0 hangs down, 90 points forward.
import type { ReactNode } from 'react';
import { cap, go, shift, type Pt } from './geo';

export const tone = (t: number) => (t <= 0 ? '#fff' : `var(--r${Math.min(9, t)})`);
export const F = ({ t, d, o }: { t: number; d: string; o?: number }) => <path d={d} fill={tone(t)} opacity={o} />;
const down = (t: number, by = 1) => Math.min(9, t + by);

export type Hair = 'bun' | 'crop' | 'curls' | 'bob' | 'long' | 'braid' | 'pony' | 'bald' | 'wrap' | 'back' | 'afro' | 'veil' | 'tuft';
export type Hat = 'felt' | 'cap' | 'straw' | 'beanie' | 'chef' | 'kepi' | 'hood';
export type Wear = 'tee' | 'shirt' | 'coat' | 'dress' | 'overall' | 'robe' | 'apron' | 'bare' | 'swim';
export type Mood = 'calm' | 'smile' | 'joy' | 'bliss' | 'sad' | 'cry' | 'cross' | 'fury' | 'worry' | 'tired' | 'oh' | 'talk' | 'shout' | 'hush' | 'think' | 'love' | 'meh' | 'chew';
export interface Look {
  skin: number; hair: Hair; ink: number; hat?: Hat; hatT?: number; beard?: 'full' | 'short' | 'stache'; glasses?: true; old?: true; rings?: true; phones?: true; lips?: true;
  wear: Wear; top: number; under?: number; legs: number; shoes?: number; wide?: number; tall?: number; bow?: number; scarf?: number; kid?: true;
}
export const WHO = {
  garance: { skin: 3, hair: 'bun', ink: 1, glasses: true, old: true, rings: true, lips: true, wear: 'apron', top: 8, under: 5, legs: 8, shoes: 9, scarf: 6 },
  basile: { skin: 3, hair: 'curls', ink: 8, wear: 'overall', top: 5, under: 2, legs: 5, shoes: 8, tall: 1.03 },
  ines: { skin: 4, hair: 'braid', ink: 9, phones: true, wear: 'tee', top: 6, legs: 8, shoes: 1, tall: 0.93 },
  diallo: { skin: 8, hair: 'crop', ink: 1, hat: 'felt', hatT: 6, beard: 'short', glasses: true, old: true, wear: 'coat', top: 7, under: 1, legs: 8, shoes: 9, bow: 5 },
  haddad: { skin: 3, hair: 'bob', ink: 9, lips: true, rings: true, wear: 'robe', top: 8, under: 1, legs: 9, shoes: 9 },
  rachid: { skin: 5, hair: 'crop', ink: 9, hat: 'cap', hatT: 7, beard: 'full', wear: 'overall', top: 7, under: 3, legs: 7, shoes: 9, wide: 1.14 },
  rosa: { skin: 5, hair: 'wrap', ink: 9, hatT: 7, rings: true, lips: true, wear: 'apron', top: 1, under: 5, legs: 8, shoes: 9, wide: 1.2 },
  mei: { skin: 2, hair: 'long', ink: 9, lips: true, wear: 'dress', top: 6, legs: 2, shoes: 8 },
  tom: { skin: 2, hair: 'tuft', ink: 6, wear: 'tee', top: 7, legs: 4, shoes: 8, kid: true, tall: 0.62 },
  lou: { skin: 6, hair: 'afro', ink: 9, wear: 'dress', top: 5, legs: 6, shoes: 1, kid: true, tall: 0.6 },
  paul: { skin: 2, hair: 'back', ink: 7, beard: 'stache', wear: 'shirt', top: 4, legs: 7, shoes: 9, wide: 1.1 },
  awa: { skin: 8, hair: 'afro', ink: 9, rings: true, lips: true, wear: 'dress', top: 4, legs: 8, shoes: 9 },
  leo: { skin: 3, hair: 'back', ink: 9, wear: 'shirt', top: 7, legs: 8, shoes: 9, tall: 1.04 },
  jeanne: { skin: 2, hair: 'pony', ink: 5, lips: true, wear: 'tee', top: 7, legs: 5, shoes: 8 },
} satisfies Record<string, Look>;
export type Who = keyof typeof WHO;

const E = ({ x, y, rx, ry = rx, t, o }: { x: number; y: number; rx: number; ry?: number; t: number; o?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={tone(t)} opacity={o} />;
const line = (t: number, w: number) => ({ fill: 'none', stroke: tone(t), strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const });

/** The eyes, the brows and the mouth: what one feels. */
function Mask({ mood, skin }: { mood: Mood; skin: number }) {
  const k = skin >= 7 ? 1 : 9, dark = skin >= 7 ? 9 : 8, shut = ['joy', 'bliss', 'tired', 'love', 'chew'].includes(mood);
  const ink = skin >= 7 ? 1 : 9;
  const eye = (x: number) => {
    if (mood === 'joy' || mood === 'love' || mood === 'chew') return <path d={`M${x - 2.4} -.4Q${x} -4 ${x + 2.4} -.4`} {...line(ink, 1.35)} />;
    if (mood === 'bliss' || mood === 'tired') return <path d={`M${x - 2.4} -2Q${x} 1 ${x + 2.4} -2`} {...line(ink, 1.35)} />;
    if (mood === 'oh' || mood === 'worry' || mood === 'shout') return <><E x={x} y={-1.6} rx={2.5} ry={3} t={skin >= 7 ? 1 : 0} /><E x={x + 0.3} y={-1.4} rx={1.35} ry={1.6} t={9} /></>;
    if (mood === 'think') return <><E x={x} y={-1.6} rx={2.3} ry={2.6} t={skin >= 7 ? 1 : 0} /><E x={x + 0.7} y={-2.8} rx={1.3} ry={1.4} t={9} /></>;
    return <E x={x} y={mood === 'sad' || mood === 'cry' ? -0.9 : -1.4} rx={1.35} ry={mood === 'meh' || mood === 'cross' || mood === 'fury' ? 1.35 : 1.9} t={ink} />;
  };
  const brow = { calm: [-6.8, -6.8, 0], smile: [-7.4, -7.4, 0], joy: [-8.4, -8.4, 0], bliss: [-7, -7, 0], sad: [-5.6, -8, 1], cry: [-5.4, -8.4, 1], cross: [-7.4, -4.6, 1], fury: [-8.4, -3.8, 1], worry: [-6.6, -9.2, 1], tired: [-5.6, -6.4, 1], oh: [-9, -9, 0], talk: [-7.2, -7.2, 0], shout: [-8.8, -5, 1], hush: [-8, -8, 0], think: [-6.2, -9, 1], love: [-8, -8, 0], meh: [-5.4, -5.4, 0], chew: [-7.6, -7.6, 0] }[mood];
  // `out`: the end that is far from the nose; `inn`: the one beside it.
  const [out, inn] = brow, w = mood === 'fury' || mood === 'shout' ? 2.1 : 1.5;
  const mouth: Record<Mood, ReactNode> = {
    calm: <path d="M3.4 10.6Q7 11.8 10 10.4" {...line(k === 9 ? 8 : 1, 1.4)} />,
    smile: <path d="M2.4 9.2Q6.6 13.8 10.8 8.8" {...line(k === 9 ? 8 : 1, 1.5)} />,
    joy: <><path d="M1 7.8Q6.6 9.4 11.4 7.4Q11 15.4 6.4 15.6Q1.6 15 1 7.8Z" fill={tone(dark)} /><path d="M2 8.4Q6.6 9.8 10.8 8L10.6 10Q6.6 11.4 2.4 10.4Z" fill="#fff" /></>,
    bliss: <path d="M2 9Q6.6 14.6 11 8.6Q6.8 10.6 2 9Z" fill={tone(dark)} />,
    sad: <path d="M3 12.4Q6.8 8.8 10.4 12" {...line(k === 9 ? 8 : 1, 1.5)} />,
    cry: <path d="M2.4 13Q3.4 8.8 6.8 8.8Q10.2 8.8 10.8 12.8Q6.8 11 2.4 13Z" fill={tone(dark)} />,
    cross: <path d="M3 11.6Q6.8 9.4 10.2 11.4" {...line(k === 9 ? 8 : 1, 1.7)} />,
    fury: <><path d="M1.8 8.6Q6.8 6.8 11.4 8.2L10.8 13.6Q6.4 12.4 2.6 14.2Z" fill={tone(dark)} /><path d="M2.4 9.4Q6.8 7.8 11 9L10.8 10.4Q6.8 9.4 2.6 10.9ZM2.8 12.8Q6.6 11.2 10.8 12.2L10.7 13.4Q6.4 12.4 2.8 14Z" fill="#fff" /></>,
    worry: <path d="M2.6 11.6Q4.2 9.8 5.8 11.2T9 11T11 10.6" {...line(k === 9 ? 8 : 1, 1.4)} />,
    tired: <path d="M3.4 11.4Q6.4 10.6 9.8 11.8" {...line(k === 9 ? 8 : 1, 1.4)} />,
    oh: <E x={7} y={11.4} rx={2.3} ry={3.3} t={dark} />,
    talk: <path d="M2.6 9.4Q7 8.4 11 9Q10.4 14 6.6 14Q3 13.6 2.6 9.4Z" fill={tone(dark)} />,
    shout: <><path d="M1.4 7Q7 5.4 12 6.8Q12.6 16.4 6.8 16.8Q1 16 1.4 7Z" fill={tone(dark)} /><path d="M2.2 7.8Q7 6.4 11.4 7.6L11.3 9.2Q7 8.4 2.4 9.6Z" fill="#fff" /></>,
    hush: <E x={7.6} y={11} rx={1.5} ry={1.7} t={dark} />,
    think: <path d="M4 11.4Q7 10 9.6 10.8" {...line(k === 9 ? 8 : 1, 1.5)} />,
    love: <path d="M2.4 9.2Q6.6 13.8 10.8 8.8" {...line(k === 9 ? 8 : 1, 1.5)} />,
    meh: <path d="M3.4 11.2H9.8" {...line(k === 9 ? 8 : 1, 1.5)} />,
    chew: <path d="M3 10.6Q6.8 12.6 10.4 10" {...line(k === 9 ? 8 : 1, 1.5)} />,
  };
  return (
    <g>
      {eye(2.6)}{eye(10)}
      <path d={`M-1.2 ${out}Q2 ${Math.min(out, inn) - (shut ? 1 : 1.4)} 5.2 ${inn}M7.8 ${inn}Q10.4 ${Math.min(out, inn) - 1.2} 12.6 ${out}`} {...line(ink, w)} />
      {mouth[mood]}
      {mood === 'cry' && <path d="M1.6 1.4Q.2 5 1.8 6.4Q3.6 5 1.6 1.4ZM10.8 1.6Q9.6 4.8 11 6Q12.6 4.8 10.8 1.6Z" fill="#fff" />}
      {(mood === 'joy' || mood === 'bliss' || mood === 'love' || mood === 'smile' || mood === 'fury') && <E x={-1.4} y={6} rx={3.4} ry={2.5} t={down(skin, skin >= 7 ? -1 : 2)} o={0.55} />}
    </g>
  );
}

const HAIR_BACK: Partial<Record<Hair, string>> = {
  bob: 'M0 -24Q-18 -24 -17 -2Q-17 10 -14 15Q-6 18 -2 13L2 -10Z',
  long: 'M0 -24Q-18 -24 -17 -2Q-18 20 -15 38Q-8 42 0 38Q-4 22 0 6Z',
  veil: 'M0 -26Q-20 -25 -18 0Q-18 22 -22 36H16Q10 22 12 14Z',
  braid: 'M-10 -4Q-20 4 -17 16Q-20 26 -15 36Q-17 44 -13 50Q-8 44 -9.500 36Q-6 26 -9 16Q-6 8 -4 0Z',
  pony: 'M-10 -14Q-24 -18 -25 -2Q-25 12 -19 20Q-19 6 -9 -2Z',
};
/** 0 0 is between the eyes and the ear; the head is about 44 high and looks to the right. `sun`: the side of the light. */
export function Head({ l, mood = 'calm', sun = 1 }: { l: Look; mood?: Mood; sun?: 1 | -1 }) {
  const s = l.skin, sh = down(s, s >= 7 ? 1 : 2), h = l.ink, hs = h >= 8 ? h : down(h, 2), hat = l.hatT ?? 7;
  return (
    <g>
      {HAIR_BACK[l.hair] && <F t={hs} d={HAIR_BACK[l.hair]!} />}
      {l.hair === 'braid' && <path d="M-17 16L-9 14M-16.500 26L-9 25M-15 36L-10 35" {...line(down(h, -2), 1)} />}
      {l.hair === 'bun' && <><E x={-9} y={-25} rx={9.5} ry={8.8} t={h} /><path d="M-18 -22Q-12 -15.500 -2 -20Q-6 -30 -14 -28Z" fill={tone(hs)} /></>}
      {l.hair === 'afro' && <g fill={tone(h)}>{[[-12, -14, 11], [-2, -21, 12], [9, -17, 9.5], [-16, -2, 9], [-13, 8, 6.5]].map(([x, y, r]) => <circle key={`${x}`} cx={x} cy={y} r={r} />)}</g>}
      {l.hair === 'curls' && <g fill={tone(h)}>{[[-12, -10, 7.5], [-7, -18, 8], [2, -21, 8], [10, -17, 6.5], [-14, -1, 5.5]].map(([x, y, r]) => <circle key={`${x}`} cx={x} cy={y} r={r} />)}</g>}
      <F t={sh} d="M-8.500 8Q-8 20 -10 32H8Q5 22 5.500 14Z" />
      <F t={s} d="M-11.500 -8C-12 -17 -4 -20.500 2 -20.500C9.500 -20.500 13.400 -15 13.600 -7L14 3C13.800 10 11 16 5.600 18.600C0 20.400 -5 17.600 -8 12.400C-10.400 8 -11.400 2 -11.500 -8Z" />
      {sun > 0
        ? <F t={sh} d="M-11.500 -8C-11.800 -14 -8 -18 -4 -19.400Q-7.600 -8 -5.600 2Q-4 12 5.600 18.600C0 20.400 -5 17.600 -8 12.400C-10.400 8 -11.400 2 -11.500 -8Z" />
        : <F t={sh} d="M8 -19Q13.500 -15 13.600 -7L14 3C13.800 10 11 16 5.600 18.600Q10.600 12 10.400 4L12.400 3.600Q9.400 -4 9.400 -8Q9.600 -14 8 -19Z" />}
      <F t={sh} d="M7.600 -3.500Q10 1.600 12 4.400Q11.400 7 7.400 6.200Q9 5 9.200 3.800Q8.200 0 7.600 -3.500Z" />
      <E x={-9.4} y={1.6} rx={3} ry={4.3} t={sun > 0 ? sh : s} /><path d="M-10.400 0Q-8.200 1.400 -9.600 4" {...line(down(sh, 1), 0.9)} />
      {l.rings && <circle cx="-9.600" cy="8.600" r="2.100" fill={tone(l.skin >= 5 ? 1 : 6)} />}
      <Mask mood={mood} skin={s} />
      {l.lips && !['joy', 'fury', 'shout', 'cry', 'talk', 'oh', 'hush', 'bliss'].includes(mood) && <path d="M4 10.800Q7 9.200 10 10.400Q7.400 13.800 4 10.800Z" fill={tone(s >= 7 ? 5 : down(s, 4))} opacity=".85" />}
      {l.old && <path d="M-2 5.500Q-.6 8 -1.400 10.500M4 -11Q7 -12 10 -11" {...line(sh, 0.9)} />}
      {l.beard === 'full' && <F t={h} d="M-11 2Q-6 8.400 -1.600 7.800Q3 5.800 6.600 7.200Q10.600 5.600 14 6.200Q13.800 12 11.600 16.600Q8 24 3 23.400Q-5 22 -8.600 14.600Q-11.200 9 -11 2ZM3.600 10.200Q6.600 12.400 10.400 9.800Q6.800 9 3.600 10.200Z" />}
      {l.beard === 'short' && <F t={h} d="M-11.200 2Q-7 10.500 -1.600 9.600Q3 7.600 6.600 8.200Q10.600 7 13.900 6.600Q13.200 12 10.600 15.600Q8 20.400 3.600 20Q-4 19 -8.200 13Q-11 8 -11.200 2ZM3.400 10.800Q6.600 13 10.600 10.400Q6.800 9.600 3.400 10.800Z" />}
      {l.beard === 'stache' && <F t={h} d="M1.400 9.800Q3 6.600 7 7Q11 6.400 12.800 9Q10 10.400 7.400 9.200Q4.400 10.800 1.400 9.800Z" />}
      {(l.hair === 'crop' || l.hair === 'braid') && <F t={h} d="M-12 1Q-17 -10 -11 -18.500Q-4 -25 4 -23.500Q13.500 -21 14 -9.500Q12 -14.500 7 -15.500Q0 -15 -5 -13Q-9 -9 -8.600 -1Z" />}
      {l.hair === 'pony' && <F t={h} d="M-12 0Q-17 -12 -10 -19.500Q-3 -25.500 5 -23.500Q14 -20 14 -9Q8 -10.500 4 -16Q-2 -9 -8.600 -5Z" />}
      {l.hair === 'bun' && <F t={h} d="M-12.500 0Q-17 -12 -9.500 -19.500Q-3 -25 5 -23.500Q14.500 -20.500 14.200 -8.500Q8 -11 5 -16.500Q-1 -10 -8.600 -6Z" />}
      {(l.hair === 'bob' || l.hair === 'long') && <F t={h} d="M-13 9Q-19 -14 -8 -21Q0 -26 8 -22Q15.500 -18 14.600 -5.500Q6 -7 -1 -12Q-4 -6 -7 -3L-8 9Q-10 12 -13 9Z" />}
      {l.hair === 'back' && <F t={h} d="M-12.500 2Q-18 -12 -10 -20Q-1 -27 8 -22.500Q14.500 -18.500 13.600 -11Q9 -17 1 -16.500Q-6 -14 -8.600 -2Z" />}
      {l.hair === 'tuft' && <F t={h} d="M-12.500 0Q-17 -11 -11 -18Q-10 -22 -4 -22Q-2 -27 4 -24Q10 -26 11 -20.500Q16 -17 14 -8.500Q11 -14 8 -12.500Q5 -17 1 -13Q-4 -16 -6 -10Q-9 -7 -8.600 -1Z" />}
      {l.hair === 'curls' && <g fill={tone(h)}>{[[-8, -13, 6], [0, -17, 6], [8, -16, 5.5], [12, -11, 3.6], [-11, -4, 4]].map(([x, y, r]) => <circle key={`${x}`} cx={x} cy={y} r={r} />)}</g>}
      {l.hair === 'afro' && <F t={h} d="M-12 0Q-16 -14 -6 -19Q4 -25 11 -18Q15 -14 13.600 -9Q8 -15 1 -14Q-7 -12 -8.600 -1Z" />}
      {l.hair === 'bald' && <F t={sh} d="M-11.500 -4Q-13 -2 -12.500 5L-8.600 2Z" />}
      {l.hair === 'wrap' && <><E x={-7} y={-26} rx={8} ry={7} t={down(hat)} /><F t={hat} d="M-13.500 -1Q-19 -14 -10 -22Q0 -28.500 9 -23Q15.500 -17 14.600 -9.500Q4 -16 -4 -10.500Q-9 -6 -13.500 -1Z" /><path d="M-12 -7Q-6 -18 12 -18.500M-13.500 -3Q-8 -14 8 -14.500" {...line(down(hat), 1.2)} /></>}
      {l.hair === 'veil' && <F t={h} d="M-13 12Q-19 -14 -8 -22Q0 -26.500 8 -22.500Q15.500 -18 15 -5Q9 -16 1 -15.500Q-8 -14 -9 -2Q-8.500 10 -2 17Q4 21 9 18Q6 26 -4 25Q-12 22 -13 12Z" />}
      {l.hat === 'felt' && <><F t={down(hat)} d="M-24 -10Q-6 -20 23 -13.500Q26 -10 20 -9.500Q-2 -13.500 -20 -6Q-26 -6.500 -24 -10Z" /><F t={hat} d="M-14 -13Q-15 -30 -6 -32Q0 -29.500 6 -32.500Q14 -31 14.500 -14Q0 -18.500 -14 -13Z" /><F t={9} d="M-14.200 -13L-14.400 -18.500Q0 -23.500 14.200 -19.500L14.500 -14Q0 -18.500 -14.200 -13Z" /></>}
      {l.hat === 'cap' && <><F t={hat} d="M-14 -8Q-17 -25 1 -26Q15 -25.500 14.500 -10Q0 -13.500 -14 -8Z" /><F t={down(hat)} d="M6 -13Q18 -15 26 -8.500Q26 -5.500 21 -6.500Q14 -10.500 4 -10Z" /></>}
      {l.hat === 'straw' && <><F t={down(hat)} d="M-27 -8Q-4 -19 25 -11Q29 -7 22 -6.500Q-2 -12.500 -22 -3.500Q-29 -4 -27 -8Z" /><F t={hat} d="M-13 -11Q-13 -27 1 -28Q14 -27 14 -12Q0 -16 -13 -11Z" /><F t={down(hat, 3)} d="M-13 -11L-12.800 -15.500Q0 -21 14 -16.500V-12Q0 -16 -13 -11Z" /></>}
      {l.hat === 'beanie' && <><F t={hat} d="M-14 -7Q-17 -27 1 -28Q16 -27 14.600 -9Z" /><F t={down(hat)} d="M-15 -4L-15 -11Q0 -18 15.500 -12L15.500 -6Q0 -11.500 -15 -4Z" /><E x={1} y={-29} rx={4.5} t={down(hat)} /></>}
      {l.hat === 'chef' && <><F t={2} d="M-12 -10L-13 -26Q-22 -30 -15 -39Q-8 -44 -3 -40Q4 -47 11 -40Q20 -39 17 -29L14 -25L14.500 -12Q0 -17 -12 -10Z" /><F t={3} d="M-12 -10L-13 -26L-15 -27Q-21 -31 -16 -38Q-14 -28 -8 -27L-7 -12Z" /></>}
      {l.hat === 'kepi' && <><F t={hat} d="M-13 -9L-14 -25Q0 -31 14.500 -25L14.500 -11Q0 -15 -13 -9Z" /><F t={9} d="M5 -12.500Q17 -14 24 -8Q20 -6 5 -9.500Z" /></>}
      {l.hat === 'hood' && <F t={hat} d="M-6 24Q-24 14 -20 -8Q-16 -28 4 -28Q17 -26 17 -10Q8 -20 -1 -17Q-10 -13 -9 0Q-8 12 2 20Q0 26 -6 24Z" />}
      {l.phones && <><path d="M-10 -1Q-15 -26 3 -27Q12 -27 14 -18" {...line(2, 3)} /><rect x="-14" y="-5" width="8.500" height="13" rx="4" fill={tone(2)} /><rect x="-15" y="-4" width="4" height="11" rx="2" fill={tone(5)} /></>}
      {l.glasses && <g fill="none" stroke={tone(s >= 7 ? 1 : 9)} strokeWidth="1.150"><circle cx="2.400" cy="-1.300" r="4.700" fill="#fff" fillOpacity=".22" /><circle cx="10.900" cy="-1.300" r="4" fill="#fff" fillOpacity=".22" /><path d="M-2.400 -1.600L-8.500 -.6" /></g>}
    </g>
  );
}

/** The angles of a pose. An arm: shoulder, elbow. A leg: hip, knee (it bends backwards: a negative number). */
export interface Pose { lean?: number; tilt?: number; near?: [number, number]; far?: [number, number]; legN?: [number, number]; legF?: [number, number]; foot?: [number, number] }
export const POSES = {
  stand: { near: [-6, 8], far: [10, 14], legN: [-3, -2], legF: [5, 0] },
  walk: { lean: 4, near: [-28, 10], far: [30, 48], legN: [28, 6], legF: [-18, -34], foot: [0, 34] },
  run: { lean: 14, near: [-52, 38], far: [48, 122], legN: [62, -18], legF: [-26, -84], foot: [-6, 60] },
  sit: { near: [24, 70], far: [34, 78], legN: [84, -80], legF: [92, -82] },
  up: { lean: -3, near: [-152, -168], far: [146, 160], legN: [-8, -4], legF: [10, 0] },
  give: { lean: 3, near: [10, 74], far: [30, 84], legN: [-4, -2], legF: [8, 0] },
  hips: { near: [-46, 28], far: [44, -30], legN: [-6, -2], legF: [10, 2] },
  point: { lean: 2, near: [-10, 6], far: [96, 92], legN: [-5, -2], legF: [9, 0] },
  slump: { lean: 12, tilt: 16, near: [2, 6], far: [10, 10], legN: [-2, -8], legF: [6, -6] },
  think: { near: [20, 148], far: [26, 78], legN: [-4, -2], legF: [6, 0] },
  leap: { lean: 6, near: [-140, -156], far: [128, 144], legN: [58, -70], legF: [-34, -52], foot: [10, 56] },
  cross: { near: [22, 96], far: [30, 100], legN: [-4, -1], legF: [8, 0] },
} satisfies Record<string, Pose>;

const TH = 45, SH = 42, UP = 30, LO = 27, BODY = 56;
interface PersonProps {
  l: Look; pose?: Pose; mood?: Mood; x?: number; y?: number; s?: number; flip?: boolean; sun?: 1 | -1;
  /** What is held: drawn at the hand. */ inNear?: ReactNode; inFar?: ReactNode; /** The feet are not on the ground: how high the hips are. */ hips?: number; cut?: 'waist';
}
/** `x`, `y`: where the feet touch the ground. About 200 high. */
export function Person({ l, pose = POSES.stand, mood, x = 0, y = 0, s = 1, flip, sun = 1, inNear, inFar, hips, cut }: PersonProps) {
  const p: Pose = pose, lean = p.lean ?? 0, w = l.wide ?? 1, kid = l.kid ? 1.22 : 1, dressed = l.wear === 'dress' || l.wear === 'robe' || l.wear === 'coat';
  const [an, bn] = p.near ?? [0, 0], [af, bf] = p.far ?? [0, 0], [hn, kn] = p.legN ?? [0, 0], [hf, kf] = p.legF ?? [0, 0], [fn, ff] = p.foot ?? [0, 0];
  const leg = (h: number, k: number, dx: number): Pt[] => { const a: Pt = [dx, 0], b = go(a, h, TH); return [a, b, go(b, h + k, SH)]; };
  const N = leg(hn, kn, -4 * w), R = leg(hf, kf, 4 * w), low = Math.max(N[2][1] - (fn > 20 ? 6 : 0), R[2][1] - (ff > 20 ? 6 : 0)) + 6, H = -(hips ?? low);
  const turn = (q: Pt): Pt => { const a = lean * Math.PI / 180; return [q[0] * Math.cos(a) - q[1] * Math.sin(a), q[0] * Math.sin(a) + q[1] * Math.cos(a)]; };
  const sn = turn([-10.5 * w, -BODY + 7]), sf = turn([9 * w, -BODY + 8]), neck = turn([0, -BODY]);
  const arm = (from: Pt, a: number, b: number): Pt[] => { const e = go(from, a, UP); return [from, e, go(e, b, LO)]; };
  const A = arm(sn, an, bn), B = arm(sf, af, bf);
  const skin = l.skin, shade = down(skin, skin >= 7 ? 1 : 2), short = l.wear === 'tee' || l.wear === 'dress' || l.wear === 'bare' || l.wear === 'swim', sleeve = l.wear === 'overall' || l.wear === 'apron' ? l.under ?? 2 : l.top;
  const lit = -2 * sun;
  const limb = (q: Pt[], r: [number, number, number], t: number, far?: boolean) => {
    const d = down(t, far ? 2 : 1);
    return <><F t={d} d={cap(q[0], r[0], q[1], r[1]) + cap(q[1], r[1], q[2], r[2])} />{!far && <F t={t} d={cap(shift(q[0], -lit * 0.5, -0.8), r[0] - 1.6, shift(q[1], -lit * 0.5, -0.6), r[1] - 1.5) + cap(shift(q[1], -lit * 0.5, -0.6), r[1] - 1.5, shift(q[2], -lit * 0.4, -0.4), r[2] - 1.2)} />}</>;
  };
  const armOf = (q: Pt[], far?: boolean) => {
    const st = down(sleeve, far ? 1 : 0), hand = go(q[2], far ? bf : bn, 4.5);
    return (
      <g>
        {l.wear === 'bare' || l.wear === 'swim' ? limb(q, [5.6, 4.6, 3.5], skin, far) : short
          ? <>{limb(q, [5.6, 4.6, 3.5], skin, far)}{(() => { const m: Pt = [(q[0][0] * 0.35 + q[1][0] * 0.65), (q[0][1] * 0.35 + q[1][1] * 0.65)]; return <F t={far ? down(l.top) : l.top} d={cap(q[0], 7.2, m, 6.8)} />; })()}</>
          : limb(q, l.wear === 'robe' ? [8, 8.5, 9] : l.wear === 'coat' ? [7.6, 6.8, 6] : [7, 6, 5], st, far)}
        <F t={far ? shade : skin} d={cap(q[2], 3.5, hand, 4.2) + cap(hand, 2.6, go(hand, (far ? bf : bn) + 34, 5), 1.7)} />
      </g>
    );
  };
  const legOf = (q: Pt[], tilt: number, far?: boolean) => {
    const bare = l.wear === 'dress' || l.wear === 'swim' || (l.kid && l.wear === 'tee'), t = l.wear === 'dress' || l.wear === 'swim' ? skin : l.legs, ankle = q[2];
    return (
      <g>
        {bare ? limb(q, [7.4, 5.6, 3.8], skin, far) : limb(q, [9 * w, 7.2, 5.6], t, far)}
        {l.kid && l.wear === 'tee' && <F t={down(l.legs, far ? 1 : 0)} d={cap(q[0], 8.6, [(q[0][0] + 2 * q[1][0]) / 3, (q[0][1] + 2 * q[1][1]) / 3], 8.4)} />}
        <g transform={`translate(${ankle[0].toFixed(1)} ${ankle[1].toFixed(1)}) rotate(${tilt})`}><F t={l.wear === 'swim' ? skin : down(l.shoes ?? 9, 0)} d="M-5 -3.500Q-6 3 -5.500 6H13.500Q14.500 1.500 8 .4Q4 -1 3.600 -3.500Z" /></g>
      </g>
    );
  };
  const kneeN = N[1], kneeR = R[1], hem = l.wear === 'robe' ? 74 : l.wear === 'coat' ? 46 : 52, wideHem = l.wear === 'robe' ? 19 : l.wear === 'coat' ? 13 : 17;
  const sitting = Math.max(hn, hf) > 60, x0 = Math.min(kneeN[0], kneeR[0], 0), x1 = Math.max(kneeN[0], kneeR[0], 0);
  const skirt = sitting
    ? cap([-2, -2], 13 * w, [kneeN[0] - 1, kneeN[1]], 11)
    : `M${-13 * w} -10Q${-14 * w} 10 ${(x0 * 0.9 - wideHem).toFixed(1)} ${hem}Q${((x0 + x1) / 2).toFixed(1)} ${hem + 5} ${(x1 * 0.9 + wideHem - 3).toFixed(1)} ${hem - 1}Q${14 * w} 10 ${13 * w} -10Z`;
  const T = `M${-13.5 * w} -46Q${-14.5 * w} -55 ${-6 * w} -57L${5.5 * w} -57Q${13 * w} -55.500 ${12.5 * w} -46Q${13.5 * w} -32 ${11 * w} -19Q${12 * w} -8 ${13 * w} 0L${12 * w} 7H${-12.5 * w}L${-13 * w} 0Q${-12 * w} -10 ${-12 * w} -20Q${-14.5 * w} -34 ${-13.5 * w} -46Z`;
  const back = sun > 0 ? `M${-13.5 * w} -46Q${-14.5 * w} -55 ${-6 * w} -57L${-3 * w} -57Q${-8 * w} -40 ${-5.5 * w} -22Q${-7 * w} -8 ${-5 * w} 7H${-12.5 * w}L${-13 * w} 0Q${-12 * w} -10 ${-12 * w} -20Q${-14.5 * w} -34 ${-13.5 * w} -46Z` : `M${5.5 * w} -57Q${13 * w} -55.500 ${12.5 * w} -46Q${13.5 * w} -32 ${11 * w} -19Q${12 * w} -8 ${13 * w} 0L${12 * w} 7H${5 * w}Q${8 * w} -10 ${5 * w} -22Q${8 * w} -40 ${5.5 * w} -57Z`;
  const top = l.wear === 'overall' || l.wear === 'apron' ? l.under ?? 2 : l.wear === 'bare' || l.wear === 'swim' ? skin : l.top;
  const k = (l.tall ?? 1) * s, hs = 0.84 * kid;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k})`}>
      <g transform={`translate(0 ${H.toFixed(1)})`}>
        {armOf(B, true)}{inFar && <g transform={`translate(${B[2][0].toFixed(1)} ${B[2][1].toFixed(1)})`}>{inFar}</g>}
        {cut !== 'waist' && <>{legOf(R, ff, true)}{legOf(N, fn)}</>}
        {cut !== 'waist' && dressed && <><F t={l.top} d={skirt} />{!sitting && <F t={down(l.top)} d={sun > 0 ? `M${-13 * w} -10Q${-14 * w} 10 ${(x0 * 0.9 - wideHem).toFixed(1)} ${hem}L${(x0 * 0.9 - wideHem + 10).toFixed(1)} ${hem + 2}Q${-5 * w} 20 ${-5 * w} -10Z` : `M${13 * w} -10Q${14 * w} 10 ${(x1 * 0.9 + wideHem - 3).toFixed(1)} ${hem - 1}L${(x1 * 0.9 + wideHem - 12).toFixed(1)} ${hem + 2}Q${5 * w} 20 ${5 * w} -10Z`} />}</>}
        <g transform={`rotate(${lean})`}>
          <F t={top} d={T} /><F t={l.wear === 'bare' || l.wear === 'swim' ? shade : down(top)} d={back} />
          {l.wear === 'swim' && <F t={l.top} d={`M${-12 * w} -20H${11 * w}L${13 * w} 0L${10 * w} 8H${-10 * w}L${-13 * w} 0ZM${-10 * w} -57L${-6 * w} -57L${-5 * w} -42H${5 * w}L${6 * w} -57H${9 * w}L${12 * w} -40L${11 * w} -19H${-12 * w}L${-13 * w} -40Z`} />}
          {l.wear === 'shirt' && <><F t={down(l.top, -2)} d="M-6 -57L0 -46L5.500 -57L3 -59H-4Z" /><path d="M0 -46V5" {...line(down(l.top), 0.9)} /></>}
          {l.wear === 'coat' && <><F t={l.under ?? 1} d="M-6 -57L0 -28L6 -57Z" /><F t={down(l.top)} d="M-7 -57.500L-9 -46L-1 -26L-5.500 -57ZM6.500 -57.500L8.500 -46L.6 -26L5 -57Z" /><path d="M0 -26V7" {...line(down(l.top, 2), 1)} /></>}
          {l.wear === 'robe' && <><F t={1} d="M-5 -57L-4 -34Q0 -31 4 -34L5 -57Z" /><path d="M-2.400 -55L-1.800 -34M1.600 -55L1.400 -34" {...line(3, 0.8)} /><path d="M-10 -40Q-7 -18 -10 6M9 -40Q7 -18 10 6" {...line(down(l.top, -2), 1)} /></>}
          {l.wear === 'dress' && <F t={skin} d="M-7 -57Q-1 -45 6 -57Z" />}
          {l.wear === 'tee' && <path d="M-6 -57Q0 -51 5.500 -57" {...line(down(l.top), 1.6)} />}
          {l.wear === 'overall' && <><F t={l.top} d={`M${-8.5 * w} -38H${8 * w}L${10.5 * w} -20L${12.6 * w} 7H${-12.8 * w}L${-12.4 * w} -20Z`} /><F t={down(l.top)} d={sun > 0 ? `M${-8.5 * w} -38H${-4 * w}Q${-6 * w} -16 ${-5 * w} 7H${-12.8 * w}L${-12.4 * w} -20Z` : `M${8 * w} -38H${4 * w}Q${6 * w} -16 ${5 * w} 7H${12.6 * w}L${10.5 * w} -20Z`} /><path d={`M${-7 * w} -38L${-9.5 * w} -55M${6.5 * w} -38L${8.5 * w} -55`} {...line(l.top, 3)} /><path d="M-4 -30H4.500V-20Q0 -17.500 -4 -20Z" fill={tone(down(l.top))} /></>}
          {l.wear === 'apron' && <><F t={l.top} d={`M${-7.5 * w} -40H${7 * w}L${10 * w} -20L${13.4 * w} 4H${-13.4 * w}L${-11 * w} -20Z`} /><path d={`M${-6.5 * w} -40L-5 -57M${6 * w} -40L4.500 -57`} {...line(l.top, 2)} /></>}
          {l.wear === 'apron' && !sitting && cut !== 'waist' && <F t={l.top} d={`M${-13.4 * w} 2Q${-15 * w} 24 ${-14 * w} 44Q0 48 ${14 * w} 43Q${15 * w} 22 ${13.4 * w} 2Z`} />}
          {l.wear === 'apron' && <path d={`M${-13 * w} -9Q0 -5 ${12.6 * w} -9.500`} {...line(down(l.top, l.top > 7 ? -2 : 2), 2)} />}
        </g>
        <g transform={`translate(${neck[0].toFixed(1)} ${neck[1].toFixed(1)}) rotate(${(p.tilt ?? 0) + lean * 0.4}) scale(${hs}) translate(1.500 -23)`}><Head l={l} mood={mood} sun={sun} /></g>
        {l.scarf && <g transform={`translate(${neck[0].toFixed(1)} ${neck[1].toFixed(1)})`}><F t={l.scarf} d="M-9.500 -5Q0 2 8.500 -5Q11 1 6 4L9 20L3 21L1 6Q-8 7 -9.500 -5Z" /><F t={down(l.scarf)} d="M-9.500 -5Q0 2 8.500 -5L9.400 -2Q0 5 -9.600 -1Z" /></g>}
        {l.bow && <g transform={`translate(${neck[0].toFixed(1)} ${neck[1].toFixed(1)})`}><F t={l.bow} d="M0 1L-8 -3.500V6ZM0 1L8.500 -3.500V6Z" /><E x={0} y={1.2} rx={1.9} t={down(l.bow, 2)} /></g>}
        {armOf(A)}{inNear && <g transform={`translate(${A[2][0].toFixed(1)} ${A[2][1].toFixed(1)})`}>{inNear}</g>}
      </g>
    </g>
  );
}
/** Somebody of the shop, by name; the things that change for one picture come after. */
export const P = ({ who, more, bright, ...rest }: Omit<PersonProps, 'l'> & { who: Who; more?: Partial<Look>; /** Basile has found his colours. */ bright?: boolean }) => {
  const l = { ...WHO[who], ...more } as Look;
  return who === 'basile' && !bright ? <g className="nu-grey"><Person l={l} {...rest} /></g> : <Person l={l} {...rest} />;
};
/** The head and the shoulders, on a colour of their own. */
export function Bust({ who, mood = 'calm', flip }: { who: Who; mood?: Mood; flip?: boolean }) {
  const l = WHO[who] as Look, w = l.wide ?? 1, top = l.wear === 'overall' || l.wear === 'apron' ? l.under ?? 2 : l.top;
  return (
    <svg viewBox="-34 -40 68 68" className="nu-bust" aria-hidden="true">
      <g transform={flip ? 'scale(-1 1)' : undefined}>
        <F t={top} d={`M${-30 * w} 40Q${-30 * w} 27 -12 24L10 24Q${28 * w} 27 ${29 * w} 40Z`} /><F t={down(top)} d={`M${-30 * w} 40Q${-30 * w} 27 -12 24L-8 24Q-14 30 -14 40Z`} />
        {l.wear === 'coat' && <><F t={1} d="M-8 24L0 40L8 24Z" /><F t={down(l.top, 1)} d="M-9 23L-12 40H-1ZM9 23L12 40H1Z" /></>}{l.wear === 'robe' && <F t={1} d="M-6 24H6L7 40H-6Z" />}
        {(l.wear === 'overall' || l.wear === 'apron') && <path d="M-15 25L-13 40M14 25L13 40" {...line(l.top, 4.5)} />}
        <Head l={l} mood={mood} />
        {l.scarf && <F t={l.scarf} d="M-12 20Q0 29 9 20Q13 27 7 31L10 40H2L0 33Q-11 33 -12 20Z" />}{l.bow && <F t={l.bow} d="M0 27L-10 21.500V33ZM0 27L10 21.500V33Z" />}
      </g>
    </svg>
  );
}
