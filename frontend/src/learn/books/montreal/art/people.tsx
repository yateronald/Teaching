// The people of the book. A face is a set of choices (skin, hair, glasses…); the same face
// is used for a portrait beside a line, in a scene, and on a whole person in the street.
import { memo, type ReactNode } from 'react';
import { P } from './kit';
import { A, handAt, type Arm } from './pose';

export type Hair = 'curls' | 'short' | 'bob' | 'bun' | 'bald' | 'waves' | 'long' | 'crop' | 'kid' | 'side' | 'pony';
export interface Look {
  skin: string; shade: string; hair: Hair; ink: string;
  beard?: 'full' | 'short' | 'moustache'; glasses?: true; hat?: 'tuque' | 'toque' | 'cap' | 'wrap'; hatInk?: string; rings?: string; lips?: string; old?: true;
  coat: string; under?: string; scarf?: string | null; apron?: string; white?: true;
}
export const WHO = {
  nadia: { skin: '#935c3b', shade: '#6f4027', hair: 'curls', ink: '#241a22', rings: P.gold, lips: '#8e2f35', coat: P.gold, under: P.teal, scarf: P.teal },
  karim: { skin: '#cf9870', shade: '#a86f49', hair: 'short', ink: '#271d1c', beard: 'short', coat: P.teal, under: P.cream },
  emma: { skin: '#f3cdb0', shade: '#d39a78', hair: 'bob', ink: '#b4532a', lips: '#c0453c', coat: P.cream, under: P.cream, apron: P.forest },
  gagnon: { skin: '#efc6aa', shade: '#cb9476', hair: 'bun', ink: '#b9b4ab', glasses: true, old: true, lips: '#b24d4d', coat: P.plum, under: P.rose },
  vendeur: { skin: '#edbf9c', shade: '#c78d67', hair: 'side', ink: '#5b3a26', beard: 'moustache', coat: P.night, under: P.paper },
  passant: { skin: '#e9b891', shade: '#c08a62', hair: 'crop', ink: '#8b867f', beard: 'moustache', hat: 'cap', hatInk: P.slate, old: true, coat: P.forest, scarf: P.gold },
  paulo: { skin: '#dba37a', shade: '#b0774f', hair: 'short', ink: '#33241d', beard: 'moustache', hat: 'cap', hatInk: P.red, coat: P.paper, under: P.paper, apron: P.green },
  chef: { skin: '#b0744b', shade: '#885231', hair: 'crop', ink: '#2a1c18', beard: 'short', hat: 'toque', coat: P.paper, under: P.paper, white: true },
  docteur: { skin: '#7d4d33', shade: '#5b3521', hair: 'bald', ink: '#d5d2cc', beard: 'short', glasses: true, coat: P.paper, under: P.sky, white: true },
  rose: { skin: '#f3cfb6', shade: '#d09d80', hair: 'waves', ink: '#efebe2', old: true, lips: '#bf3b3b', rings: P.paper, coat: P.red, scarf: P.paper },
  frere: { skin: '#8a5435', shade: '#663a23', hair: 'crop', ink: '#211820', coat: P.dusk, under: P.paper },
  mari: { skin: '#a56a45', shade: '#7c4a2d', hair: 'short', ink: '#231a1c', glasses: true, coat: P.slate, under: P.paper },
  pere: { skin: '#83502f', shade: '#5f3520', hair: 'crop', ink: '#c9c5bd', beard: 'full', old: true, coat: P.forest, under: P.cream },
  mere: { skin: '#935c3b', shade: '#6f4027', hair: 'curls', ink: '#3a2c30', hat: 'wrap', hatInk: P.coral, old: true, rings: P.gold, lips: '#8e2f35', coat: P.plum, under: P.gold },
  soeur: { skin: '#9a6140', shade: '#74432a', hair: 'long', ink: '#241a22', rings: P.coral, lips: '#9a3038', coat: P.coral, under: P.cream },
  belle: { skin: '#b98057', shade: '#8f5b38', hair: 'pony', ink: '#2c1f20', lips: '#9a3038', coat: P.leaf, under: P.cream },
  neveu: { skin: '#935c3b', shade: '#6f4027', hair: 'kid', ink: '#241a22', coat: P.gold, under: P.red },
  niece: { skin: '#a36a45', shade: '#7a4a2e', hair: 'pony', ink: '#2a1c22', coat: P.rose, under: P.rose, rings: P.gold },
} satisfies Record<string, Look>;
export type Who = keyof typeof WHO;

const FACE = 'M-15.5 -10Q-16 -27 0 -27.5Q16 -27 15.5 -10L14 3Q11.5 17 0 19.5Q-11.5 17 -14 3Z';
const CURLS: [number, number, number][] = [[0, -27, 12], [-12, -24, 11], [12, -24, 11], [-20, -14, 10.5], [20, -14, 10.5], [-23, -1, 9.5], [23, -1, 9.5], [-21, 11, 8], [21, 11, 8], [-7, -33, 8], [8, -33, 8]];

function Back({ l }: { l: Look }) {
  const c = l.ink;
  switch (l.hair) {
    case 'curls': return <g fill={c}>{CURLS.map(([x, y, r]) => <circle key={`${x}.${y}`} cx={x} cy={y} r={r} />)}</g>;
    case 'bob': return <path d="M-20 14Q-24 -30 0 -33Q24 -30 20 14Q16 17 11 14V-6H-11V14Q-16 17 -20 14Z" fill={c} />;
    case 'long': return <path d="M-19 40Q-25 -31 0 -33Q25 -31 19 40Q12 43 8 38V-6H-8V38Q-12 43 -19 40Z" fill={c} />;
    case 'bun': return <g fill={c}><circle cy="-34" r="8.5" /><path d="M-18 2Q-20 -30 0 -31Q20 -30 18 2Z" /></g>;
    case 'waves': return <g fill={c}>{[[0, -28, 11], [-11, -25, 10], [11, -25, 10], [-18, -15, 9], [18, -15, 9], [-19, -3, 8], [19, -3, 8], [-17, 7, 6], [17, 7, 6]].map(([x, y, r]) => <circle key={`${x}.${y}`} cx={x} cy={y} r={r} />)}</g>;
    case 'pony': return <g fill={c}><path d="M10 -26Q34 -30 30 6Q27 14 21 10Q26 -12 12 -16Z" /><path d="M-17 2Q-20 -31 0 -31.5Q20 -31 17 2Z" /></g>;
    default: return null;
  }
}
function Front({ l }: { l: Look }) {
  const c = l.ink;
  switch (l.hair) {
    case 'curls': return <path d="M-16 -8Q-15 -17 -9 -19Q-5 -16 0 -19Q5 -16 9 -19Q15 -17 16 -8Q19 -30 0 -31Q-19 -30 -16 -8Z" fill={c} />;
    case 'short': return <path d="M-16.5 -4Q-20 -32 2 -33Q20 -32 16.5 -4L14.5 -13Q10 -20 2 -18Q-8 -16 -13 -19L-15 -12Z" fill={c} />;
    case 'crop': return <path d="M-16.2 -6Q-18 -30 0 -30.5Q18 -30 16.2 -6L14.6 -15Q9 -21 0 -21Q-9 -21 -14.6 -15Z" fill={c} />;
    case 'kid': return <path d="M-16.5 -7Q-19 -33 0 -34Q19 -33 16.5 -7Q15 -16 9 -19L5 -15L1 -20L-4 -15L-9 -19Q-15 -16 -16.5 -7Z" fill={c} />;
    case 'side': return <path d="M-16.5 -3Q-20 -31 -2 -33Q21 -33 16.5 -3L14.8 -13Q6 -14 -6 -23Q-12 -20 -15 -12Z" fill={c} />;
    case 'bob': return <path d="M-16.5 -2Q-19 -29 0 -30Q19 -29 16.5 -2Q15 -11 14 -14Q2 -11 -8 -20Q-13 -14 -14.5 -10Z" fill={c} />;
    case 'long': return <path d="M-16.5 0Q-19 -30 0 -30.5Q19 -30 16.5 0Q14 -16 0 -23Q-14 -16 -16.5 0Z" fill={c} />;
    case 'bun': case 'pony': return <path d="M-16.2 -5Q-18 -29 0 -29.5Q18 -29 16.2 -5Q13 -19 0 -20.5Q-13 -19 -16.2 -5Z" fill={c} />;
    case 'waves': return <path d="M-16.5 -4Q-14 -14 -7 -17Q0 -14 6 -18Q13 -15 16.5 -4Q20 -29 0 -30Q-20 -29 -16.5 -4Z" fill={c} />;
    default: return null;
  }
}
function Hat({ l }: { l: Look }) {
  const c = l.hatInk ?? P.red;
  switch (l.hat) {
    case 'tuque': return <g><circle cy="-39" r="6" fill={P.paper} /><path d="M-18 -13Q-20 -37 0 -37.5Q20 -37 18 -13Z" fill={c} /><path d="M-19.5 -20Q0 -26 19.5 -20V-10Q0 -16 -19.5 -10Z" fill={P.paper} /></g>;
    case 'toque': return <g fill={P.paper}><path d="M-17 -16L-19 -34Q-29 -38 -22 -49Q-14 -57 -6 -51Q0 -59 8 -52Q19 -57 23 -46Q27 -36 19 -33L17 -16Q0 -21 -17 -16Z" /><path d="M-10 -34L-8 -22M1 -36V-22M11 -34L9 -22" stroke={P.stone} strokeWidth="1.2" /></g>;
    case 'cap': return <g fill={c}><path d="M-18 -14Q-20 -34 2 -34Q21 -33 18 -15Q0 -21 -18 -14Z" /><path d="M-19 -14Q-2 -22 18 -16L24 -10Q2 -17 -18 -9Z" fill={P.ink} opacity=".85" /></g>;
    case 'wrap': return <g fill={c}><path d="M-19 -8Q-24 -40 2 -42Q26 -40 19 -8Q0 -24 -19 -8Z" /><path d="M-14 -22Q2 -34 17 -20M-8 -33Q6 -38 16 -30" stroke={P.gold} strokeWidth="2" fill="none" /></g>;
    default: return null;
  }
}

export type Mood = 'calm' | 'smile' | 'talk' | 'cold' | 'ill' | 'oh';
/** 44 high, its middle at 0 0. `turn`: looks a little to one side, -1 to 1. */
export const Face = memo(function Face({ who, mood = 'smile', turn = 0, hat }: { who: Who; mood?: Mood; turn?: number; hat?: 'tuque' | null }) {
  const base: Look = WHO[who];
  const l: Look = hat === undefined ? base : { ...base, hat: hat ?? undefined, hatInk: hat ? P.red : base.hatInk };
  const t = turn * 3.2, dark = P.ink, shut = mood === 'ill';
  return (
    <g>
      <Back l={l} />
      <path d="M-6.5 10H6.5V30H-6.5Z" fill={l.shade} />
      <g fill={l.skin}><circle cx={-15.2 + t * 0.3} cy="-3" r="3.6" /><circle cx={15.2 + t * 0.3} cy="-3" r="3.6" /></g>
      {l.rings && <g fill={l.rings}><circle cx={-15.6 + t * 0.3} cy="4" r="2.3" /><circle cx={15.6 + t * 0.3} cy="4" r="2.3" /></g>}
      <path d={FACE} fill={l.skin} />
      {(mood === 'cold' || mood === 'ill') && <g fill={P.coral} opacity=".5"><circle cx={-9 + t} cy="5" r="3.8" /><circle cx={9 + t} cy="5" r="3.8" /></g>}
      {l.beard === 'full' && <path d="M-15 -4Q-12 8 0 7Q12 8 15 -4Q16 20 0 26Q-16 20 -15 -4Z" fill={l.ink} />}
      {l.beard === 'short' && <path d="M-15.2 -5Q-12.5 6 -5 5.5Q0 3.5 5 5.5Q12.5 6 15.2 -5L14 4Q11.5 18 0 20.5Q-11.5 18 -14 4Z" fill={l.ink} />}
      {l.beard === 'moustache' && <path d={`M${t} 6Q${-4 + t} 4 ${-9 + t} 10Q${-3 + t} 11 ${t} 8.5Q${3 + t} 11 ${9 + t} 10Q${4 + t} 4 ${t} 6Z`} fill={l.ink} />}
      <g stroke={l.old && l.hair !== 'bald' ? l.shade : l.hair === 'bald' ? l.ink : l.ink} strokeWidth="1.8" fill="none" strokeLinecap="round"><path d={mood === 'oh' ? `M${-10 + t} -11Q${-6.5 + t} -14 ${-3.5 + t} -12M${3.5 + t} -12Q${6.5 + t} -14 ${10 + t} -11` : `M${-10 + t} -8.5Q${-6.5 + t} -11 ${-3.5 + t} -9.5M${3.5 + t} -9.5Q${6.5 + t} -11 ${10 + t} -8.5`} /></g>
      {shut ? <path d={`M${-9 + t} -3Q${-6.5 + t} -1 ${-4 + t} -3M${4 + t} -3Q${6.5 + t} -1 ${9 + t} -3`} stroke={dark} strokeWidth="1.6" fill="none" strokeLinecap="round" /> : <g fill={dark} className="mt-eyes"><ellipse cx={-6.5 + t} cy="-3.5" rx="1.7" ry="2.2" /><ellipse cx={6.5 + t} cy="-3.5" rx="1.7" ry="2.2" /></g>}
      {l.glasses && <g fill="none" stroke={dark} strokeWidth="1.3"><circle cx={-6.5 + t} cy="-3.2" r="5.2" /><circle cx={6.5 + t} cy="-3.2" r="5.2" /><path d={`M${-1.3 + t} -3.5h2.6M${-11.7 + t} -4L-15 -5M${11.7 + t} -4L15 -5`} /></g>}
      <path d={`M${t * 1.3} -2.5Q${2.4 + t * 1.4} 3 ${-0.6 + t * 1.3} 3.6`} stroke={l.shade} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {l.old && <path d={`M${-10.5 + t} 4Q${-8.5 + t} 7 ${-8.5 + t} 10M${10.5 + t} 4Q${8.5 + t} 7 ${8.5 + t} 10`} stroke={l.shade} strokeWidth="1" fill="none" opacity=".7" />}
      {mood === 'talk' ? <ellipse cx={t} cy="11.5" rx="4" ry="3" fill="#5c1a1c" className="mt-mouth" />
        : mood === 'oh' ? <ellipse cx={t} cy="12" rx="2.6" ry="3.2" fill="#5c1a1c" />
          : <path d={mood === 'cold' ? `M${-4 + t} 11.5l2 -1.2 2 1.2 2 -1.2 2 1.2` : mood === 'ill' ? `M${-4 + t} 12.5Q${t} 10 ${4 + t} 12.5` : mood === 'calm' ? `M${-4 + t} 11Q${t} 12.6 ${4 + t} 11` : `M${-5.5 + t} 10Q${t} 15 ${5.5 + t} 10`} stroke={l.beard ? '#f0c9b0' : l.lips ?? l.shade} strokeWidth="1.9" fill="none" strokeLinecap="round" />}
      <Front l={l} /><Hat l={l} />
    </g>
  );
});

/** Head and shoulders, 0 0 at the middle of the face; the shoulders go down to 70. */
export interface Clothes { coat?: string; under?: string; scarf?: string | null; apron?: string }
export const Bust = memo(function Bust({ who, mood, turn, wears, children }: { who: Who; mood?: Mood; turn?: number; wears?: Clothes; children?: ReactNode }) {
  const l: Look = { ...WHO[who], ...(wears as Partial<Look>) };
  return (
    <g>
      <path d="M-39 72Q-40 38 -20 30L-7 26Q0 33 7 26L20 30Q40 38 39 72Z" fill={l.coat} />
      {l.under && <path d="M-10 27.5L0 50L10 27.5L7 25H-7Z" fill={l.under} />}
      {l.white && <path d="M-12 28L-3 50L-9 60M12 28L3 50L9 60" stroke={P.stone} strokeWidth="1.4" fill="none" />}
      {who === 'docteur' && <path d="M-11 30Q-12 52 2 54Q14 52 11 30M2 54V62" stroke={P.ink} strokeWidth="2" fill="none" />}
      {l.apron && <path d="M-16 72L-14 44H14L16 72ZM-14 45L-9 28M14 45L9 28" fill={l.apron} stroke={l.apron} strokeWidth="2.6" />}
      <Face who={who} mood={mood} turn={turn} />
      {l.scarf && <g><path d="M-15 22Q0 33 15 22L17 31Q0 43 -17 31Z" fill={l.scarf} /><path d="M5 34L16 60L25 56L14 31Z" fill={l.scarf} /><path d="M12 50l8 -3M15 57l8 -3" stroke="#0002" strokeWidth="2" /></g>}
      {children}
    </g>
  );
});

function Limb({ from, arm, ink, hand, r = 4.7, w = 9 }: { from: [number, number]; arm: Arm; ink: string; hand: string; r?: number; w?: number }) {
  const [x, y] = from, ex = x + 25 * Math.sin(arm[0] * A), ey = y + 25 * Math.cos(arm[0] * A), hx = ex + 23 * Math.sin(arm[1] * A), hy = ey + 23 * Math.cos(arm[1] * A);
  const d = `M${x} ${y}L${ex.toFixed(1)} ${ey.toFixed(1)}L${(ex + (hx - ex) * 0.84).toFixed(1)} ${(ey + (hy - ey) * 0.84).toFixed(1)}`;
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx={hx} cy={hy} r={r} fill={hand} /><path d={d} stroke="#000" strokeWidth={w + 1.8} opacity=".2" /><path d={d} stroke={ink} strokeWidth={w} /></g>;
}

export interface Pose { left?: Arm; right?: Arm; legs?: 'stand' | 'walk' | 'run' | 'none'; long?: boolean; trousers?: string; boots?: string; mood?: Mood; turn?: number; hat?: 'tuque' | null; gloves?: string; coat?: string; scarf?: string | null; apron?: null; hold?: ReactNode; front?: ReactNode; bare?: true }
/** A whole person, feet at 0 0, 150 high. `hold`: in the right hand. */
export const Person = memo(function Person({ who, left = [-12, -6], right = [12, 6], legs = 'stand', long = true, trousers = P.night, boots = P.woodD, mood, turn, hat, gloves, coat, scarf, apron, hold, front, bare }: Pose & { who: Who }) {
  const l: Look = WHO[who], c = coat ?? l.coat, s = scarf === undefined ? l.scarf : scarf, hand = gloves ?? l.skin;
  const [hx, hy] = handAt('right', right);
  const walk = legs === 'walk', run = legs === 'run';
  const L = run ? 'M-3 -58L-10 -34L-28 -24' : walk ? 'M-4 -58L-9 -32L-14 -9' : 'M-7 -58V-9', R = run ? 'M4 -58L20 -36L18 -11' : walk ? 'M4 -58L12 -32L13 -9' : 'M7 -58V-9';
  const shoe = (x: number, y: number, t = 0) => <path d="M-5 -9H5V-3L12 -1V3H-5Z" fill={boots} transform={`translate(${x} ${y}) rotate(${t})`} />;
  return (
    <g>
      {legs !== 'none' && <><g stroke={trousers} strokeWidth="10.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={L} /><path d={R} /></g>{run ? <>{shoe(-31, -22, 60)}{shoe(18, -3)}</> : walk ? <>{shoe(-15, -3, 12)}{shoe(13, -3)}</> : <>{shoe(-7, -3)}{shoe(7, -3)}</>}</>}
      <Limb from={[-14, -103]} arm={left} ink={c} hand={hand} />
      <path d={bare ? 'M-16 -106Q0 -113 16 -106L15 -56H-15Z' : long ? 'M-17 -105Q0 -114 17 -105L21 -42Q0 -36 -21 -42Z' : 'M-17 -105Q0 -114 17 -105L17 -56Q0 -52 -17 -56Z'} fill={c} />
      {!bare && <path d={long ? 'M1 -108V-40' : 'M1 -108V-55'} stroke="#000" strokeWidth="1.2" opacity=".22" />}
      {l.apron && apron !== null && <path d="M-12 -92H12L16 -46Q0 -42 -16 -46ZM-12 -92L-7 -108M12 -92L7 -108" fill={l.apron} stroke={l.apron} strokeWidth="1.6" />}
      {front}
      <g transform="translate(0 -125) scale(.56)"><Face who={who} mood={mood} turn={turn} hat={hat} /></g>
      {s && <g fill={s}><path d="M-10 -114Q0 -108 10 -114L11 -107Q0 -101 -11 -107Z" /><path d="M2 -107L8 -88L14 -91L8 -109Z" /></g>}
      <g transform={`translate(${hx.toFixed(1)} ${hy.toFixed(1)})`}>{hold}</g>
      <Limb from={[14, -103]} arm={right} ink={c} hand={hand} />
    </g>
  );
});
