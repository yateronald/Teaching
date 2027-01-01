// The people of the book. We never see a face on the table… except on a photograph or on the screen
// of a telephone that lies there. Each has the same face from one end of the book to the other.
import type { ReactNode } from 'react';
import { SKIN, type SkinName } from './hand';
import { dots, flecks, loop, type Pt } from './pen';

export type Who = 'odile' | 'gabin' | 'annick' | 'lou' | 'lucien' | 'aya' | 'ousmane' | 'samia' | 'mireille' | 'eugenie' | 'bertrand' | 'josette' | 'fernand' | 'rejean' | 'blaise' | 'solange';
interface Face { skin: SkinName; /** Hair: plain, shade, light. */ hair: [string, string, string]; back: Pt[]; front: Pt[]; wear: [string, string]; bg: [string, string]; brow?: string; old?: true; young?: true; more?: ReactNode; over?: ReactNode; lips?: string; /** A pattern on the clothes. */ knit?: ReactNode }
const m = (l: Pt[]): Pt[] => l;
type Hair3 = [string, string, string];
const GREY: Hair3 = ['#a9adb8', '#7d8290', '#d5d8e0'], WHITE: Hair3 = ['#eef0f4', '#c3c8d6', '#ffffff'];
/** Shapes of hair: short, down to the shoulders, almost gone. */
const SHORT = { back: m([[-30, 2], [-35, -14], [-31, -34], [-14, -48], [10, -49], [29, -37], [35, -16], [30, 2]]), front: m([[-29, -6], [-33, -22], [-24, -41], [-2, -47], [22, -42], [33, -22], [29, -6], [25, -19], [12, -28], [-6, -26], [-20, -22], [-25, -14]]) };
const LONG = { back: m([[-32, 34], [-39, 8], [-36, -22], [-22, -44], [4, -50], [28, -40], [38, -16], [38, 14], [32, 36], [22, 30], [-22, 30]]), front: m([[-29, 6], [-34, -20], [-23, -42], [2, -48], [24, -41], [34, -18], [29, 8], [25, -10], [16, -24], [4, -33], [-10, -24], [-22, -16]]) };
const THIN = { back: m([[-31, 6], [-33, -12], [-27, -24], [27, -24], [33, -12], [31, 6]]), front: m([[-28, 2], [-32, -14], [-27, -24], [-24, -20], [-26, -8], [-27, 2]]) };
const stubble = (c: string, n = 90) => <path d={dots(3, n, k => { const t = k(0.1, 3.04); return [Math.cos(t) * k(17, 26), 4 + Math.sin(t) * k(17, 27)]; })} stroke={c} strokeWidth="1.9" strokeLinecap="round" opacity=".75" />;
/** A short beard. */
const beard = (c: Hair3) => <><path d="M-27 0Q-27 30 -10 36Q0 39 10 36Q27 30 27 0Q23 12 13 11Q0 8 -13 11Q-23 12 -27 0Z" fill={c[1]} /><path d="M-26 2Q-26 28 -10 34Q0 37 9 34Q25 28 25.5 3Q22 14 13 12.5Q0 9.5 -13 12.5Q-22 14 -26 2Z" fill={c[0]} /><path d="M-19 18L-16 24M-9 26L-7 32M2 27V33M12 25L10 31M20 17L17 23" stroke={c[2]} strokeWidth="1.8" strokeLinecap="round" /></>;
const specs = (c: string) => <g fill="none" stroke={c} strokeWidth="2.4"><path d="M-22 -7Q-12 -10 -4 -7Q-3 4 -12 6Q-22 5 -22 -7ZM22 -7Q12 -10 4 -7Q3 4 12 6Q22 5 22 -7Z" fill="#fff" fillOpacity=".25" /><path d="M-4 -5Q0 -7 4 -5M-22 -5L-29 -6M22 -5L29 -6" /></g>;
const rings = (c: string, r = 4) => <><circle cx="-31" cy="13" r={r} fill="none" stroke={c} strokeWidth="2.4" /><circle cx="31" cy="13" r={r} fill="none" stroke={c} strokeWidth="2.4" /></>;
const checks = (a: string, b: string) => <><path d="M-46 78H44M-53 96H46M-56 114H46M-40 64V128M-20 54V128M22 55V128M37 66V128" stroke={a} strokeWidth="7" opacity=".7" /><path d="M-50 87H45M-55 105H46M-31 57V128M30 60V128" stroke={b} strokeWidth="2" /></>;
/** The two sides of an open collar. */
const collar = (c: string, d: string) => <><path d="M-12 44L-26 52L-12 70L0 57ZM12 44L26 52L12 70L0 57Z" fill={d} /><path d="M-12 43L-26 51L-13 68L0 56ZM12 43L25 51L11 68L0 56Z" fill={c} /></>;
export const FACES: Record<Who, Face> = {
  // 82 years old, white hair cut short, red glasses, a sailor’s neckerchief
  odile: { skin: 'rosy', hair: ['#eef0f4', '#c3c8d6', '#ffffff'], old: true, lips: '#c2452f', wear: ['#23407e', '#152a58'], bg: ['#f7c92f', '#e9b117'], brow: '#b3b6c4',
    back: m([[-33, 4], [-37, -18], [-30, -38], [-12, -50], [10, -51], [30, -40], [38, -18], [34, 4], [26, 14], [-26, 14]]), front: m([[-31, -6], [-34, -24], [-22, -42], [0, -48], [22, -42], [34, -24], [31, -6], [25, -17], [14, -27], [-2, -22], [-16, -26], [-25, -17]]),
    over: <><g fill="none" stroke="#d9391f" strokeWidth="3.4"><circle cx="-12.5" cy="-2" r="9.5" fill="#fff" fillOpacity=".3" /><circle cx="12.5" cy="-2" r="9.5" fill="#fff" fillOpacity=".3" /><path d="M-3.5 -3.5Q0 -6 3.5 -3.5M-22 -3L-29 -5M22 -3L29 -5" /></g><path d="M-22 46Q0 58 22 46L12 62L0 56L-12 62Z" fill="#d9391f" /><path d="M-22 46Q0 57 22 46L20 50Q0 60 -20 50Z" fill="#f0604a" /></> },
  // 24 years old, brown curls, the beginning of a beard, a green jumper
  gabin: { skin: 'rosy', hair: ['#5a3521', '#3b2013', '#80502f'], wear: ['#4f8f6a', '#2f5f45'], bg: ['#dfe9f6', '#c4d5ec'], brow: '#3b2013',
    back: m([[-30, 0], [-36, -14], [-34, -32], [-24, -46], [-8, -54], [10, -55], [27, -46], [37, -30], [36, -12], [30, 0]]), front: m([[-30, -8], [-37, -22], [-30, -34], [-26, -46], [-12, -48], [-2, -57], [12, -51], [26, -47], [31, -34], [38, -22], [30, -8], [27, -21], [17, -25], [8, -20], [-2, -27], [-12, -20], [-22, -26]]),
    more: <path d={dots(3, 70, k => { const t = k(0.15, 2.99); return [Math.cos(t) * k(17, 25), 4 + Math.sin(t) * k(17, 26)]; })} stroke="#5a3521" strokeWidth="1.5" strokeLinecap="round" opacity=".55" /> },
  // 71 years old, wind in her grey plait, a striped jersey
  annick: { skin: 'rosy', hair: ['#a9adb8', '#7d8290', '#d5d8e0'], old: true, wear: ['#f6f4ec', '#d5d2c4'], bg: ['#8fc4e2', '#6caed3'], brow: '#7d8290',
    back: m([[-31, 6], [-35, -14], [-30, -36], [-14, -49], [8, -50], [28, -39], [36, -16], [33, 10], [38, 30], [36, 52], [26, 56], [24, 34], [22, 14], [-24, 14]]), front: m([[-30, -4], [-34, -22], [-24, -41], [-2, -48], [22, -42], [34, -22], [31, 0], [26, -14], [10, -30], [-6, -31], [-20, -20], [-26, -10]]),
    more: <><path d="M-30 -4Q-38 8 -34 18M-27 6Q-33 14 -30 24" stroke="#a9adb8" strokeWidth="2.6" strokeLinecap="round" fill="none" /><path d="M-15 11h0M-19 14h0M16 11h0M20 14h0M-12 14h0M13 14.5h0" stroke="#d98d68" strokeWidth="2" strokeLinecap="round" /></>, over: <><path d="M25 18Q38 20 37 30Q26 30 25 18ZM27 31Q40 33 38 44Q27 42 27 31ZM27 44Q38 46 35 56Q26 54 27 44Z" fill="#a9adb8" /><path d="M28 21L35 28M30 34L36 42M29 47L33 54" stroke="#7d8290" strokeWidth="1.6" strokeLinecap="round" /><circle cx="31" cy="59" r="3.6" fill="#d9391f" /></> },
  // 7 years old, two tails, the yellow jumper
  lou: { skin: 'olive', hair: ['#2c2130', '#17101b', '#574a63'], young: true, wear: ['#f7c22f', '#c48c10'], bg: ['#f6b6a2', '#ec9b83'], brow: '#2c2130',
    back: m([[-29, 2], [-33, -16], [-28, -36], [-10, -48], [10, -48], [28, -36], [33, -16], [29, 2]]), front: m([[-29, -2], [-33, -20], [-24, -40], [0, -48], [24, -40], [33, -20], [29, -2], [26, -12], [14, -19], [-14, -19], [-26, -12]]),
    more: <><path d="M-31 -22Q-50 -34 -52 -14Q-52 4 -38 8Q-40 -8 -31 -12ZM31 -22Q50 -34 52 -14Q52 4 38 8Q40 -8 31 -12Z" fill="#2c2130" /><path d="M-46 -20Q-49 -10 -44 0M46 -20Q49 -10 44 0" stroke="#574a63" strokeWidth="2" strokeLinecap="round" fill="none" /><circle cx="-32" cy="-17" r="4.4" fill="#d9391f" /><circle cx="32" cy="-17" r="4.4" fill="#d9391f" /></> },
  // 77 years old, a cardigan, a white shirt; he was a porter at the market at the age of sixteen
  lucien: { skin: 'rosy', hair: WHITE, old: true, ...THIN, wear: ['#a8743f', '#7a4f25'], bg: ['#2b3560', '#1d2447'], brow: '#c3c8d6', more: <path d="M-24 -22Q-26 -39 0 -43Q26 -39 26 -22Q14 -36 0 -36Q-14 -36 -24 -22Z" fill="#dfe2ea" />, over: specs('#3b2a1c'), knit: <><path d="M-13 46L0 76L13 46L0 56Z" fill="#fdfcf7" /><path d="M0 76V128" stroke="#7a4f25" strokeWidth="2.6" /><path d="M5 88h0M5 104h0M5 120h0" stroke="#f3d9b4" strokeWidth="5" strokeLinecap="round" /></> },
  // 41 years old, an orange cloth knotted high on her braids, large gold rings
  aya: { skin: 'dark', hair: ['#ee8a22', '#b75d0a', '#ffd08a'], wear: ['#1f8a86', '#12605d'], bg: ['#f7c22f', '#eda516'], brow: '#17101b', lips: '#8c2232', back: m([[-29, -4], [-37, -22], [-30, -44], [-10, -58], [14, -58], [34, -42], [37, -20], [29, -4]]), front: m([[-28, -10], [-33, -26], [-26, -46], [-6, -55], [16, -54], [31, -40], [33, -24], [28, -10], [14, -24], [-2, -28], [-16, -23]]), over: <><path d="M4 -52Q0 -72 18 -70Q34 -66 24 -50Q16 -44 4 -52Z" fill="#b75d0a" /><path d="M5 -53Q3 -69 18 -67Q30 -63 22 -51Q14 -46 5 -53Z" fill="#ee8a22" /><path d="M-22 -18Q0 -40 26 -28M-14 -40Q4 -52 24 -42" stroke="#b75d0a" strokeWidth="2" fill="none" strokeLinecap="round" /><path d="M10 -62Q15 -65 20 -60" stroke="#ffd08a" strokeWidth="2" fill="none" strokeLinecap="round" />{rings('#f7c92f', 5)}</>, knit: <path d="M-46 80l9 -8 9 8 9 -8 9 8 9 -8 9 8 9 -8 9 8 9 -8M-52 104l9 -8 9 8 9 -8 9 8 9 -8 9 8 9 -8 9 8 9 -8 9 8" stroke="#f7c22f" strokeWidth="4" fill="none" /> },
  // 63 years old, a grey beard, a knitted cap, twenty years at sea
  ousmane: { skin: 'dark', hair: ['#f6f1e2', '#cfc6ae', '#ffffff'], old: true, wear: ['#2f6fc4', '#1f4c8e'], bg: ['#8fc4e2', '#5fa3cc'], brow: '#c3c8d6', back: m([[-28, -16], [-31, -30], [-24, -46], [-8, -52], [10, -52], [25, -45], [31, -29], [28, -16]]), front: m([[-28, -18], [-30, -31], [-23, -45], [-8, -51], [9, -51], [24, -44], [30, -30], [28, -18], [14, -22], [0, -23], [-14, -22]]), more: beard(WHITE), over: <path d="M-27 -26Q0 -33 27 -26M-24 -36Q0 -43 24 -36" stroke="#2f6fc4" strokeWidth="3" strokeDasharray="4 3" fill="none" />, knit: <><path d="M-14 44Q-14 66 0 72Q14 66 14 44" stroke="#f7e08a" strokeWidth="3.4" fill="none" /><path d="M0 72V96" stroke="#f7e08a" strokeWidth="3.4" /></> },
  // 52 years old, dark hair to the shoulders, a small green stone at each ear
  samia: { skin: 'olive', hair: ['#4a2a20', '#2c1712', '#8a5540'], ...LONG, wear: ['#c2452f', '#8c2a18'], bg: ['#dceff0', '#b6dcdd'], brow: '#2c1712', lips: '#b83a3a', over: <><circle cx="-29" cy="12" r="3.4" fill="#1f8a86" /><circle cx="30" cy="12" r="3.4" fill="#1f8a86" /></>, knit: <path d="M-24 53Q0 76 24 53" stroke="#f7c92f" strokeWidth="3" strokeDasharray="1 5" strokeLinecap="round" fill="none" /> },
  // 66 years old, forty years behind a stall of vegetables, a large straw hat
  mireille: { skin: 'olive', hair: ['#d9b25a', '#a97a24', '#f3d89c'], old: true, wear: ['#7d4a9c', '#56306f'], bg: ['#bfe3f3', '#93cbe4'], brow: '#a97a24', lips: '#c2452f', back: LONG.back.map(([a, b]): Pt => [a * 0.98, b * 0.72]), front: m([[-28, 2], [-32, -16], [-26, -28], [0, -30], [26, -28], [32, -16], [28, 2], [24, -12], [10, -20], [-10, -20], [-24, -12]]), over: <><path d="M-62 -20Q-40 -34 0 -34Q40 -34 62 -20Q40 -14 0 -16Q-40 -14 -62 -20Z" fill="#b98a3c" /><path d="M-61 -22Q-40 -34 0 -34Q40 -34 61 -22Q40 -18 0 -20Q-40 -18 -61 -22Z" fill="#ecc77c" /><path d="M-27 -30Q-26 -58 0 -58Q26 -58 27 -30Q0 -25 -27 -30Z" fill="#ecc77c" /><path d="M-27 -30Q0 -25 27 -30L26.5 -38Q0 -33 -26.5 -38Z" fill="#d9391f" /><path d="M-20 -50Q-10 -56 2 -55M-48 -25Q-36 -29 -30 -30" stroke="#fbe7b4" strokeWidth="2.6" strokeLinecap="round" fill="none" />{rings('#d9391f', 3.6)}</> },
  // 74 years old, short white curls, round glasses, a dress of madras
  eugenie: { skin: 'brown', hair: GREY, old: true, wear: ['#ee8a22', '#b75d0a'], bg: ['#c9e6b4', '#9fd08a'], brow: '#7d8290', lips: '#a5313a', back: m([[-31, -2], [-39, -16], [-35, -36], [-20, -52], [4, -56], [26, -50], [38, -32], [38, -14], [31, -2]]), front: m([[-29, -8], [-36, -22], [-30, -40], [-14, -52], [6, -54], [26, -46], [36, -28], [30, -8], [25, -18], [17, -23], [8, -21], [-2, -26], [-12, -21], [-20, -23]]), over: <>{specs('#1f4fb0')}<path d="M-28 -36Q-24 -44 -18 -42M-10 -48Q-4 -54 3 -50M12 -47Q19 -49 23 -42M27 -34Q32 -32 31 -25" stroke="#e6e8ee" strokeWidth="2.6" strokeLinecap="round" fill="none" />{rings('#f7c92f', 3.4)}</>, knit: checks('#d9391f', '#f7e08a') },
  // 58 years old, no hair left, a brown and grey beard, the shirt of a mountain walker
  bertrand: { skin: 'rosy', hair: ['#8a6a4c', '#5f4630', '#c9b196'], back: THIN.back, front: THIN.front, old: true, wear: ['#2f6a4c', '#1d4a33'], bg: ['#dfe9f6', '#c4d5ec'], brow: '#5f4630', more: beard(['#8a6a4c', '#5f4630', '#d5c4ac']), knit: <>{checks('#e8d9a8', '#d9391f')}{collar('#3d8260', '#1d4a33')}</> },
  // 57 years old, short red hair; his wife, and she puts cheese in it
  josette: { skin: 'rosy', hair: ['#c9562a', '#8f3714', '#f0986a'], ...SHORT, wear: ['#f6f1e2', '#cfc6ae'], bg: ['#f7d9a8', '#edc27f'], brow: '#8f3714', lips: '#c2452f', over: rings('#1f8a86', 3.4), knit: <path d="M-26 54Q0 78 26 54" stroke="#1f8a86" strokeWidth="6" fill="none" /> },
  // 64 years old, a flat cap, a red scarf, cheeks of somebody who works beside a hot iron
  fernand: { skin: 'rosy', hair: GREY, ...SHORT, old: true, wear: ['#3b4a7a', '#26325a'], bg: ['#33305a', '#201d3e'], brow: '#7d8290', more: stubble('#a9adb8', 60), over: <><path d="M-34 -20Q-38 -46 0 -50Q38 -48 35 -22Q20 -30 0 -29Q-20 -30 -34 -20Z" fill="#5f3a22" /><path d="M-33 -23Q-36 -46 0 -49Q36 -47 34 -25Q18 -32 0 -31Q-18 -32 -33 -23Z" fill="#8a5a3a" /><path d="M-26 -22Q0 -37 28 -22Q14 -17 0 -17Q-14 -17 -26 -22Z" fill="#5f3a22" /><path d="M-24 -38Q-12 -44 2 -44" stroke="#c0926c" strokeWidth="2.6" strokeLinecap="round" fill="none" /></>, knit: <><path d="M-24 48Q0 66 24 48L26 62Q0 80 -26 62Z" fill="#9c2210" /><path d="M-24 46Q0 63 24 46L25 57Q0 74 -25 57Z" fill="#d9391f" /></> },
  // 56 years old, a big beard, a red and black check, a wool hat inside the house
  rejean: { skin: 'rosy', hair: ['#1f4fb0', '#173a86', '#7fa0e2'], back: m([[-30, -8], [-34, -26], [-24, -46], [0, -53], [24, -46], [34, -26], [30, -8]]), front: m([[-30, -12], [-33, -28], [-23, -46], [0, -52], [23, -46], [33, -28], [30, -12], [15, -17], [0, -18], [-15, -17]]), wear: ['#c9301c', '#8f1d0d'], bg: ['#e3eef6', '#c2d8e8'], brow: '#6b4a30', more: beard(['#7a5236', '#533520', '#b08a68']), over: <><path d="M-31 -13Q0 -20 31 -13V-24Q0 -31 -31 -24Z" fill="#fdfcf7" /><path d="M-24 -15V-26M-14 -17V-28M-4 -18V-29M6 -18V-29M16 -17V-28M26 -14V-25" stroke="#c4cbdc" strokeWidth="1.8" /><circle cx="0" cy="-55" r="8" fill="#fdfcf7" /></>, knit: checks('#2c2130', '#f28a74') },
  // 46 years old, fair hair, a blue linen shirt with small flowers sewn on it, a cowherd in summer
  blaise: { skin: 'rosy', hair: ['#d9a94f', '#a97a24', '#f3d48c'], ...SHORT, wear: ['#5b86c9', '#3a5f9c'], bg: ['#f3e3bd', '#e3cb92'], brow: '#a97a24', more: stubble('#c4923e', 70), knit: <>{collar('#7ba1dc', '#3a5f9c')}<path d="M0 60V128" stroke="#3a5f9c" strokeWidth="2.4" /><path d="M-26 72h0M-26 90h0M28 72h0M28 90h0M-26 108h0M28 108h0" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><path d="M-26 72h0M-26 90h0M28 72h0M28 90h0M-26 108h0M28 108h0" stroke="#d9391f" strokeWidth="3" strokeLinecap="round" /></> },
  // 79 years old, a white bun, a violet cardigan, pearls
  solange: { skin: 'rosy', hair: WHITE, ...SHORT, old: true, wear: ['#8f6bb5', '#654689'], bg: ['#dcebc8', '#bfd9a0'], brow: '#c3c8d6', lips: '#c2452f', over: <><path d="M-14 -46Q-16 -66 2 -66Q20 -66 16 -46Q2 -40 -14 -46Z" fill="#c3c8d6" /><path d="M-13 -47Q-14 -64 2 -64Q17 -64 14 -47Q2 -42 -13 -47Z" fill="#f4f5f8" /><path d="M-6 -56Q2 -61 9 -56" stroke="#c3c8d6" strokeWidth="2" strokeLinecap="round" fill="none" />{rings('#f4f0fa', 1.6)}</>, knit: <path d="M-20 54Q0 72 20 54" stroke="#fffdf4" strokeWidth="5" strokeDasharray=".1 5.6" strokeLinecap="round" fill="none" /> },
};
const HEAD: Pt[] = [[-28, -10], [-26, -32], [0, -42], [26, -32], [28, -10], [25, 12], [14, 27], [0, 32], [-14, 27], [-25, 12]], CHILD: Pt[] = [[-28, -8], [-26, -30], [0, -40], [26, -30], [28, -8], [26, 9], [14, 23], [0, 27], [-14, 23], [-26, 9]];
export type Mood = 'smile' | 'laugh' | 'calm' | 'oh';
/** Head and shoulders, about 100 by 120 around 0,0. `turn`: the head leans. */
export function Bust({ who, mood = 'smile', lean = 0, bg }: { who: Who; mood?: Mood; lean?: number; bg?: boolean }) {
  const f = FACES[who], [lit, plain, shade] = SKIN[f.skin], c = f.young ? CHILD : HEAD;
  return (
    <g>
      {bg && <><path d="M-90 -90H90V130H-90Z" fill={f.bg[0]} /><path d="M20 -90H90V130H-30Z" fill={f.bg[1]} opacity=".55" /></>}
      <path d="M-58 128Q-58 66 -30 54Q-14 48 -11 40H11Q14 48 30 54Q58 66 58 128Z" fill={f.wear[1]} /><path d="M-59 128Q-59 66 -31 54Q-14 48 -11 40H10Q12 48 24 54Q46 68 46 128Z" fill={f.wear[0]} />
      {f.knit}{who === 'annick' && <path d="M-47 68Q0 84 44 68M-54 82Q0 98 48 82M-57 97Q0 112 50 97M-58 112Q0 126 50 112" stroke="#2b5fc0" strokeWidth="5" fill="none" />}{(who === 'gabin' || who === 'lou') && <path d="M-22 50Q0 72 22 50" stroke={f.wear[1]} strokeWidth="6" fill="none" />}
      <path d="M-11 20H11V44Q11 54 0 55Q-11 54 -11 44Z" fill={shade} /><path d="M-11 34Q-2 42 11 34V44Q11 54 0 55Q-11 54 -11 44Z" fill={plain} />
      <g transform={lean ? `rotate(${lean} 0 34)` : undefined}>
        <path d={loop(f.back)} fill={f.hair[1]} />{(who === 'lou') && f.more}
        <path d="M-27 -8Q-36 -12 -34 0Q-33 9 -26 9ZM27 -8Q36 -12 34 0Q33 9 26 9Z" fill={shade} />
        <path d={loop(c)} fill={shade} /><path d={loop(c.map(([a, b]): Pt => [a * 0.96 - 1.5, b * 0.975 - 1]))} fill={plain} />
        <path d="M-21 -20Q-17 -33 -3 -34" stroke={lit} strokeWidth="6" strokeLinecap="round" fill="none" opacity=".7" />
        <path d={flecks(4, 1, () => [-17, 11, 0], [0.1, 0.2]) + flecks(4, 1, () => [17, 11, 0], [0.1, 0.2])} stroke={f.skin === 'rosy' ? '#ee9376' : '#c96f4a'} strokeWidth="11" strokeLinecap="round" opacity=".5" />
        {who !== 'lou' && f.more}
        {mood === 'laugh' ? <path d="M-17 -1Q-12 -7 -7 -1M7 -1Q12 -7 17 -1" stroke="#22182c" strokeWidth="3" strokeLinecap="round" fill="none" /> : <><path d="M-12 -2h0M12 -2h0" stroke="#22182c" strokeWidth={f.young ? 8 : 6.6} strokeLinecap="round" /><path d="M-13.3 -3.4h0M10.7 -3.4h0" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></>}
        <path d={mood === 'oh' ? 'M-19 -16Q-13 -20 -7 -16M7 -16Q13 -20 19 -16' : 'M-19 -12Q-13 -16 -7 -13M7 -13Q13 -16 19 -12'} stroke={f.brow} strokeWidth={f.young ? 2.6 : 3.2} strokeLinecap="round" fill="none" />
        <path d="M-1 0Q-5 8 -3 10Q0 12 4 9.5" stroke={shade} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {f.old && <path d="M-19 6Q-15 8.5 -11 7M19 6Q15 8.5 11 7M-13 15Q-15 19 -13 23M13 15Q15 19 13 23M-12 -26Q0 -29 12 -26" stroke={shade} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity=".8" />}
        {mood === 'laugh' ? <><path d="M-11 15Q0 18 11 15Q9 26 0 26Q-9 26 -11 15Z" fill="#7a2320" /><path d="M-10 15.6Q0 18.4 10 15.6L9 19Q0 21 -9 19Z" fill="#fff" />{f.young && <path d="M1 17V21.5" stroke="#7a2320" strokeWidth="3" />}</> : mood === 'oh' ? <ellipse cx="0" cy="19" rx="4.5" ry="5.5" fill="#7a2320" /> : <path d={mood === 'calm' ? 'M-7 18.5Q0 20.5 7 18.5' : 'M-10 16.5Q0 24.5 10 16.5'} stroke={f.lips ?? '#a4432f'} strokeWidth="3" strokeLinecap="round" fill="none" />}
        <path d={loop(f.front, 5)} fill={f.hair[1]} transform="translate(1.2 1.8)" opacity=".55" /><path d={loop(f.front, 5)} fill={f.hair[0]} />
        <path d="M-24 -30Q-16 -41 -4 -43M-18 -27Q-12 -34 -4 -36" stroke={f.hair[2]} strokeWidth="2.6" strokeLinecap="round" fill="none" />
        {f.over}
      </g>
    </g>
  );
}
