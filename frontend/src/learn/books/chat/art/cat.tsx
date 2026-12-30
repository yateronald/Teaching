// Filou, the grey cat who hides in the book. `0 0` is the place where he sits.
import type { ReactNode } from 'react';
import { C } from './kit';

const FUR = '#8f9aa9', DARK = '#66718a', LIGHT = '#dfe4ea', EYE = '#f4d13d';
export type CatMood = 'happy' | 'look' | 'oops' | 'sleep' | 'sing';

/** His head: `0 0` is between the eyes and the mouth. */
export function CatHead({ mood = 'look', hat = false }: { mood?: CatMood; hat?: boolean }) {
  const down = mood === 'oops';
  return (
    <g className="kd-cat-head">
      <g className="kd-ears">
        <path d={down ? 'M-24 -8L-38 -14L-20 -22Z' : 'M-25 -8L-25 -36L-7 -21Z'} fill={FUR} /><path d={down ? 'M24 -8L38 -14L20 -22Z' : 'M25 -8L25 -36L7 -21Z'} fill={FUR} />
        {!down && <><path d="M-21 -14L-21.5 -28L-12 -20Z" fill={C.pink} /><path d="M21 -14L21.5 -28L12 -20Z" fill={C.pink} /></>}
      </g>
      <path d="M0 -24Q21 -24 27 -6Q31 14 13 20Q0 24 -13 20Q-31 14 -27 -6Q-21 -24 0 -24Z" fill={FUR} />
      <path d="M-4 -24H4L1.6 -10H-1.6ZM-12 -22.5L-6.5 -23.5L-7 -13L-9 -13ZM12 -22.5L6.5 -23.5L7 -13L9 -13Z" fill={DARK} />
      <path d="M-28 3L-18 5L-27 9ZM28 3L18 5L27 9Z" fill={DARK} />
      <path d="M0 6Q12 4 13 13Q10 20 0 21Q-10 20 -13 13Q-12 4 0 6Z" fill={LIGHT} />
      {mood === 'happy' || mood === 'sleep' || mood === 'sing' ? (
        <path d={mood === 'sleep' ? 'M-17 -2Q-11 4 -5 -2M5 -2Q11 4 17 -2' : 'M-17 1Q-11 -7 -5 1M5 1Q11 -7 17 1'} fill="none" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" />
      ) : (
        <g className="kd-blink">
          <ellipse cx="-11" cy="-2" rx="7" ry="8" fill={EYE} /><ellipse cx="11" cy="-2" rx="7" ry="8" fill={EYE} />
          <g className="kd-pupils"><ellipse cx="-11" cy="-2" rx={down ? 4.6 : 2.7} ry="6.4" fill={C.ink} /><ellipse cx="11" cy="-2" rx={down ? 4.6 : 2.7} ry="6.4" fill={C.ink} /><circle cx="-9.5" cy="-5" r="1.3" fill="#fff" /><circle cx="12.5" cy="-5" r="1.3" fill="#fff" /></g>
        </g>
      )}
      <path d="M-3.6 6.5H3.6L0 10.5Z" fill={C.rose} />
      {mood === 'sing' ? <ellipse cx="0" cy="15" rx="4.2" ry="4.6" fill="#7c2f3c" className="kd-mouth" />
        : <path d={down ? 'M-5 16Q0 12 5 16' : 'M0 10.5V13M-6.5 12.5Q-3.5 17 0 13Q3.5 17 6.5 12.5'} fill="none" stroke={C.ink} strokeWidth="1.7" strokeLinecap="round" />}
      <path d="M-15 11L-33 8M-15 14L-32 16M15 11L33 8M15 14L32 16" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" opacity=".9" />
      {hat && <g transform="translate(3 -22) rotate(8)"><path d="M-11 1L0 -27L11 1Q0 5 -11 1Z" fill={C.red} /><path d="M-8.3 -5.5L7 -9.5L9 -4L-9.5 .5ZM-4 -17L3 -19L4.4 -15L-5.4 -13Z" fill={C.yellow} /><circle cy="-27" r="4" fill={C.white} /></g>}
    </g>
  );
}

const Scarf = () => <><path d="M-15 -52Q0 -44 15 -52L16 -45Q0 -37 -16 -45Z" fill={C.red} /><circle cy="-41" r="4" fill={C.gold} /><path d="M-1.3 -41.5H1.3V-38H-1.3Z" fill="#8a5a10" /></>;

/** Sitting, in front of us. `paw`: he waves. `front`: something he holds or stands behind. */
export function CatSit({ mood = 'look', paw = false, hat = false, front }: { mood?: CatMood; paw?: boolean; hat?: boolean; front?: ReactNode }) {
  return (
    <g>
      <g className="kd-tail" style={{ transformOrigin: '14px -8px' }}>
        <path d="M14 -7Q44 -6 42 -30Q40 -46 50 -50" fill="none" stroke={FUR} strokeWidth="10" strokeLinecap="round" />
        <path d="M42.8 -24L32 -23M42 -37L35 -33M47 -48.5L50 -50.3" fill="none" stroke={DARK} strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M0 -58Q15 -56 20 -32Q26 -12 22 -1Q12 2 0 2Q-12 2 -22 -1Q-26 -12 -20 -32Q-15 -56 0 -58Z" fill={FUR} />
      <path d="M0 -48Q9 -44 10 -26Q10 -10 0 -8Q-10 -10 -10 -26Q-9 -44 0 -48Z" fill={LIGHT} />
      <path d="M-21 -26L-13 -23L-22.5 -19ZM21 -26L13 -23L22.5 -19ZM-23 -13L-15 -11L-23.5 -7ZM23 -13L15 -11L23.5 -7Z" fill={DARK} />
      <ellipse cx="-9" cy="-1" rx="8" ry="4.6" fill={LIGHT} />{!paw && <ellipse cx="9" cy="-1" rx="8" ry="4.6" fill={LIGHT} />}
      <Scarf />
      <g transform="translate(0 -68)"><CatHead mood={mood} hat={hat} /></g>
      {paw && <g className="kd-wave" style={{ transformOrigin: '18px -34px' }}><path d="M16 -33Q30 -40 32 -58" fill="none" stroke={FUR} strokeWidth="11" strokeLinecap="round" /><circle cx="32" cy="-59" r="7" fill={LIGHT} /></g>}
      {front}
    </g>
  );
}

/** From the side, on his four legs. `run`: at full speed. */
export function CatSide({ run = false, mood = 'happy' }: { run?: boolean; mood?: CatMood }) {
  // At full speed his legs are stretched, the front ones ahead and the others behind.
  const leg = (x: number, a: string, c = FUR) => (
    <g transform={run ? `rotate(${x > 0 ? -38 : 40} ${x} -30) translate(0 -2)` : undefined}><g className={a} style={{ transformOrigin: `${x}px -26px` }}>
      <path d={`M${x} -28V-4`} stroke={c} strokeWidth="9" strokeLinecap="round" /><path d={`M${x} -3H${x + 5}`} stroke={LIGHT} strokeWidth="7" strokeLinecap="round" />
    </g></g>
  );
  const [a, b] = run ? ['kd-run-a', 'kd-run-b'] : ['kd-walk-a', 'kd-walk-b'];
  return (
    <g>
      <g className="kd-tail" style={{ transformOrigin: '-34px -36px' }}><path d="M-32 -36Q-52 -40 -52 -60Q-52 -72 -42 -76" fill="none" stroke={FUR} strokeWidth="9" strokeLinecap="round" /><path d="M-52 -58L-49 -51M-44 -75L-42 -76" stroke={DARK} strokeWidth="5" strokeLinecap="round" /></g>
      {leg(-22, b, DARK)}{leg(20, a, DARK)}
      <path d="M-34 -44Q-10 -52 22 -46Q36 -40 32 -28Q10 -18 -26 -20Q-42 -26 -34 -44Z" fill={FUR} />
      <path d="M-20 -48L-14 -49L-15 -36L-18 -36ZM-6 -49.5L0 -49.5L-2 -37L-5 -37ZM8 -48.5L13 -48L11 -37L8 -37Z" fill={DARK} />
      {leg(-28, a)}{leg(26, b)}
      <g transform="translate(34 -56)"><CatHead mood={mood} /></g>
      <path d="M18 -42Q30 -32 44 -36L44 -30Q28 -26 15 -36Z" fill={C.red} />
    </g>
  );
}

/** Curled up, asleep. */
export function CatCurl({ dream = true }: { dream?: boolean }) {
  return (
    <g>
      <g className="kd-breathe" style={{ transformOrigin: '0 0' }}>
        <path d="M-40 -10Q-42 -36 -8 -38Q34 -40 42 -16Q44 0 20 2H-22Q-38 2 -40 -10Z" fill={FUR} />
        <path d="M2 -38.5L10 -38L9 -26L5 -26ZM17 -36L24 -33L19 -23L16 -25ZM30 -28L36 -23L28 -16L26 -19Z" fill={DARK} />
      </g>
      <path d="M38 -10Q42 6 18 5Q0 4 -14 2" fill="none" stroke={FUR} strokeWidth="9" strokeLinecap="round" /><path d="M20 5L10 4.6M-6 3.3L-14 2" stroke={DARK} strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(-20 -17) rotate(-8)"><CatHead mood="sleep" /></g>
      {dream && <g className="kd-dream" fill={C.blue}><path d="M12 -52H22L13 -41H23V-38H8L17 -49H12Z" /><path d="M26 -68H40L28 -54H41V-50H21L33 -64H26Z" /></g>}
    </g>
  );
}

/** Only the top of his head and his paws, over the edge of something. */
export const CatPeek = ({ mood = 'look', paws = true }: { mood?: CatMood; paws?: boolean }) => (
  <g><g transform="translate(0 -16)"><CatHead mood={mood} /></g>{paws && <><ellipse cx="-17" cy="0" rx="8" ry="6" fill={LIGHT} /><ellipse cx="17" cy="0" rx="8" ry="6" fill={LIGHT} /><path d="M-20 1V4M-15.5 1.5V4.5M14.5 1.5V4.5M19 1V4" stroke={FUR} strokeWidth="1.3" strokeLinecap="round" /></>}</g>
);
