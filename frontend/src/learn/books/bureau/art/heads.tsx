// The heads of « Premier jour », in three quarters, looking to the right. 0 0 is the middle of the
// head, which is 48 high from the chin to the skull. The hair makes the silhouette of each.
import { memo, type ReactNode } from 'react';
import { C, mix } from './ink';

export type Who = 'priya' | 'helene' | 'odette' | 'solene' | 'karim' | 'theo' | 'vasseur' | 'echarpe' | 'casque' | 'daniel' | 'meera' | 'lin' | 'bruno' | 'awa' | 'luc' | 'agnes';
/** Two people of one page: they share the hair of somebody else, in another colour. */
const LIKE: Partial<Record<Who, Who>> = { luc: 'karim', agnes: 'odette' };
export type Mood = 'calm' | 'smile' | 'talk' | 'laugh' | 'oh' | 'worry' | 'stern' | 'smirk' | 'shut';
interface Look { skin: string; hair: string; lips?: string; old?: true; brow?: number }
export const LOOK: Record<Who, Look> = {
  priya: { skin: '#b0744f', hair: '#1c1f22', lips: '#8e3a2e' },
  odette: { skin: '#74472f', hair: '#c9cdc6', lips: '#a83a2c', old: true },
  helene: { skin: '#f1cfb4', hair: '#eceae2', lips: '#b4523f', old: true },
  solene: { skin: '#f4cdad', hair: '#a9502c', lips: '#b9513e' },
  karim: { skin: '#cd976b', hair: '#2a2421', brow: 2.3 },
  theo: { skin: '#eabb93', hair: '#8a5a34' },
  vasseur: { skin: '#efbd9c', hair: '#a7a89f', old: true, brow: 2.4 },
  echarpe: { skin: '#8a5a3c', hair: '#1f1b1a' },
  casque: { skin: '#f0c7a4', hair: '#d9a75a' },
  daniel: { skin: '#5f3b28', hair: '#17120f', brow: 2 },
  meera: { skin: '#b97c56', hair: '#2a1a16', lips: '#a33a34' },
  lin: { skin: '#f3d0a8', hair: '#1a1a1e', lips: '#b5483a' },
  bruno: { skin: '#e8b48f', hair: '#6b4a32', old: true, brow: 2.4 },
  awa: { skin: '#6a4028', hair: '#1b1412', lips: '#a8392f' },
  luc: { skin: '#e6ab86', hair: '#9a5a2c', brow: 2 },
  agnes: { skin: '#f3d3bb', hair: '#e2cfa6', lips: '#b4523f', old: true },
};
export const shade = (skin: string) => mix(skin, '#5c2320', 0.27);

const FACE = 'M-12 -6C-13 -19 -5 -25 3 -25C11 -25 15.600 -19 15.900 -11C16 -8.500 15.200 -6.500 15.200 -4.500C15.200 -2.500 16.400 0 16.100 3.500C15.700 8 14.500 13 12.400 17.300C10.600 21.500 7.800 24.200 4.200 24.200C-1.500 24.200 -7 20 -10.500 13C-12.500 9 -13 2 -12 -6Z';
const PLANE = 'M-12 -6C-13 2 -12.500 9 -10.500 13C-7 20 -1.500 24.200 4.200 24.200C5.500 24.200 6.500 23.900 7.500 23.300C1.500 21.500 -3.500 16.500 -5 9.500C-6 4.500 -5.500 -2 -4 -8Z';
const line = (d: string, w = 1.3, c: string = C.ink) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;

function Eyes({ mood, look = 0 }: { mood: Mood; look?: number }) {
  if (mood === 'laugh' || mood === 'shut') return mood === 'laugh' ? line('M-.500 -1.200Q2.600 -4.400 5.700 -1.200M10 -1.500Q12.300 -4.200 14.200 -1.600', 1.4) : line('M-.500 -2.400Q2.600 0 5.700 -2.400M10 -2.400Q12.300 -.400 14.200 -2.400', 1.4);
  const h = mood === 'oh' ? 2.5 : 2;
  return <><g fill={C.ink}><ellipse cx={2.800 + look} cy="-1.600" rx="1.550" ry={h} /><ellipse cx={12 + look * 0.8} cy="-1.800" rx="1.350" ry={h} /></g>{line(mood === 'oh' ? 'M-.800 -4.200Q2.600 -6.200 6 -4M10 -4.400Q12.400 -5.800 14.400 -4' : 'M-1 -2.600Q2.400 -5.300 6 -2.900M10 -3.200Q12.400 -5 14.600 -3', 1.05)}</>;
}
const BROWS: Record<Mood, string> = {
  calm: 'M-2 -8.300Q2.300 -10.800 6.600 -8.500M10.200 -8.700Q12.600 -10 14.700 -8.300',
  smile: 'M-2 -9Q2.300 -11.800 6.600 -9.400M10.200 -9.600Q12.600 -11 14.700 -9.200',
  talk: 'M-2 -9Q2.300 -11.500 6.600 -9M10.200 -9.300Q12.600 -10.600 14.700 -8.800',
  laugh: 'M-2 -8.600Q2.300 -11.800 6.600 -9.200M10.200 -9.500Q12.600 -11 14.700 -9',
  oh: 'M-2 -10.600Q2.300 -13.600 6.600 -11.200M10.200 -11.400Q12.600 -13 14.700 -11',
  worry: 'M-2 -7.600Q2.200 -10 6.600 -10.800M10.200 -11Q12.600 -9.800 14.900 -8.400',
  stern: 'M-1.800 -9.600Q2.500 -9.600 6.900 -6.800M10.100 -7Q12.300 -8.900 14.800 -9',
  smirk: 'M-2 -8Q2.300 -10 6.600 -7.900M10.200 -10.200Q12.600 -12 14.700 -10.200',
  shut: 'M-2 -8.300Q2.300 -10.800 6.600 -8.500M10.200 -8.700Q12.600 -10 14.700 -8.300',
};
function Mouth({ mood, lips }: { mood: Mood; lips: string }) {
  switch (mood) {
    case 'smile': return line('M3 13Q8 18.200 12.900 12.500', 1.6, lips);
    case 'laugh': return <><path d="M2.600 12Q8 14 13.100 11.600Q12 19.600 7.700 19.400Q3.800 19.200 2.600 12Z" fill="#6b1f1c" /><path d="M2.700 12.200Q8 14 13 11.800L12.700 13.800Q8 15.800 3.200 14.200Z" fill="#fff" /></>;
    case 'talk': return <><path d="M4 13Q8.400 11.300 12 12.700Q11.800 17.600 8.300 17.700Q4.800 17.700 4 13Z" fill="#6b1f1c" /><path d="M4.400 13.100Q8.400 11.600 11.900 12.800L11.700 14Q8.400 13.200 4.700 14.300Z" fill="#fff" /></>;
    case 'oh': return <ellipse cx="8.400" cy="15" rx="2.300" ry="3" fill="#6b1f1c" />;
    case 'worry': return line('M4 15.600Q7.800 12.700 12.200 14.600', 1.6, lips);
    case 'stern': return line('M4.200 14.500Q8 13.700 12.200 14.200', 1.7, lips);
    case 'smirk': return line('M4 14.500Q9 16.500 13 11.800', 1.6, lips);
    default: return line('M4 14Q8 15.400 12.200 13.500', 1.6, lips);
  }
}

/** What stands behind the face: the hair at the back. */
function Behind({ who, hair: h }: { who: Who; hair: string }) {
  const d = mix(h, '#0a1412', 0.3);
  switch (LIKE[who] ?? who) {
    case 'priya': return <><path d="M15 -22C14 -27 10 -30.500 4 -30.500C-10 -32 -20 -21 -18.500 -6C-17.800 3 -16 11 -9.500 17L2 6Z" fill={h} /><path d="M-13.500 9C-19.500 14 -20 22 -16 26C-18.500 31 -17.500 37 -13 40C-14.500 45 -12.500 50 -9 53L-7 49C-4.500 45 -4 40 -6.500 36.500C-3 32 -2.600 26 -6 22.500C-3 18 -4 12 -7 9Z" fill={h} />{line('M-16 26Q-10 27 -6 22.500M-13 40Q-8.500 40.500 -6.500 36.500M-17.500 17Q-11 18 -6.500 13', 1, mix(h, '#ffffff', 0.24))}<path d="M-11 48.500L-6.600 47L-7 51L-9.600 52Z" fill={C.coral} /></>;
    case 'helene': return <path d="M15 -20C13 -28 9 -31 2 -31C-13 -32 -21 -21 -20 -4C-19.500 6 -19.500 13 -17 20L-6 19L4 -10Z" fill={d} />;
    case 'solene': return <><ellipse cx="-8" cy="-30" rx="10.500" ry="9.500" fill={h} />{line('M-15 -33Q-9 -39 -1 -33M-16 -28Q-9 -32 -1 -28', 1, d)}<path d="M14 -20C12 -27 9 -29 4 -29C-9 -31 -18 -22 -17 -7C-16.500 2 -15 8 -11 12L0 0Z" fill={h} /></>;
    case 'casque': return <path d="M2 -27C-11 -28 -18 -19 -17 -5C-16.500 6 -19 14 -16 24C-11 27 -6 24 -4 18L2 0Z" fill={h} />;
    case 'meera': return <path d="M14 -21C12 -29 6 -32 0 -31C-15 -31 -22 -20 -21 -6C-24 2 -20 6 -23 14C-24 22 -20 27 -16 30C-10 31 -5 28 -3 21L4 -8Z" fill={h} />;
    case 'lin': return <path d="M15 -20C13 -28 8 -31 1 -30.500C-13 -31 -19 -21 -18.500 -5C-18.500 3 -19 9 -17.500 14L-5 14L4 -8Z" fill={h} />;
    case 'awa': return <><circle cx="-13" cy="-24" r="12" fill={h} /><path d="M-22 -30Q-19 -35 -13 -35M-24 -22Q-22 -14 -16 -13M-9 -34Q-3 -32 -2 -26" fill="none" stroke={mix(h, '#ffffff', 0.25)} strokeWidth="1" strokeLinecap="round" /></>;
    case 'theo': return <path d="M-12 8C-18 7 -21 0 -18 -5C-22 -10 -20 -18 -14 -20L0 -10Z" fill={d} />;
    default: return null;
  }
}
/** What falls over the face: the fringe, the beard, the glasses, the helmet. */
function Over({ who, hair: h, skin }: { who: Who; hair: string; skin: string }): ReactNode {
  const d = mix(h, '#0a1412', 0.3), l = mix(h, '#ffffff', 0.22);
  switch (LIKE[who] ?? who) {
    case 'priya': return <><path d="M7 -26.500C-1 -31.500 -13 -28 -16.500 -14C-18 -6 -16.500 2 -12.500 8C-10.500 7 -9.200 4 -9 0C-8.500 -8 -3 -15 6.500 -19.500C11.500 -19 15 -15 16.400 -8.500C19.500 -19 15.500 -30 7 -26.500Z" fill={h} />{line('M5.500 -24C-4 -23 -12 -15 -13.500 -3M4 -21C-3 -18 -9.500 -11 -11 -3', 0.9, l)}<circle cx="-9.400" cy="8.300" r="1.500" fill={C.coral} /></>;
    case 'odette': return <><path d="M-10 4C-15 1 -17.500 -8 -14.500 -15C-13.500 -22 -8 -28 -1 -28.500C5 -31.500 13 -28.500 16 -22C18 -18 17.600 -13 16 -9.500C14 -15.500 9 -18.500 3 -18.200C-3 -18 -7 -14 -8 -8C-8.600 -4 -8.500 0 -10 4Z" fill={h} />{line('M-12 -15Q-11 -18 -8.500 -19M-6 -24Q-3 -26 0 -25.500M4 -27.500Q8 -28 10.500 -25.500M-12.500 -7Q-13 -9.500 -12 -11.500M2 -22Q5 -23.500 8 -22', 1, d)}<g fill="none" stroke={C.ink} strokeWidth="1.700"><path d="M-3 -4.500Q3 -6.500 7.300 -4.300Q8 3.600 2.400 4.200Q-3 4.200 -3 -4.500ZM10 -4.400Q13 -6 15.900 -4.500Q15.800 3.400 12.600 3.800Q10 3.600 10 -4.400ZM7.300 -3.200Q8.700 -4 10 -3.200M-3 -3.600L-9.500 -2.500" /></g><circle cx="-10" cy="11" r="4.200" fill={C.cel} /><circle cx="-10" cy="11" r="1.600" fill={C.white} /></>;
    case 'helene': return <><path d="M5 -29.500C-9 -33 -20 -24 -19.500 -8C-19.500 4 -20.500 12 -19 20C-15 21.500 -10 21 -7.500 18.500C-9.500 10 -9.500 1 -7.500 -6.500C-5 -9 0 -10.500 5 -10.800L16.500 -10C19.500 -20 15 -29 5 -29.500Z" fill={h} />{line('M4 -26C-6 -26 -14 -18 -14.500 -4C-14.800 5 -14.500 12 -13.500 17M7 -25C3 -23 0 -18 0 -11.500', 0.9, mix(h, C.ink, 0.3))}</>;
    case 'solene': return <><path d="M6 -27C-3 -32 -14 -26 -16 -13C-17 -6 -15.500 1 -12.500 5C-10.500 1 -10 -5 -8 -9C-4 -10 2 -13 6 -19C8 -15 12 -11.500 16.300 -9.500C18.500 -20 14 -28 6 -27Z" fill={h} />{line('M4 -23C-3 -23 -10 -17 -12.500 -6M8 -23Q12 -20 14.500 -14.500', 0.9, d)}<g fill="none" stroke={C.woodD} strokeWidth="1"><circle cx="2.600" cy="-1" r="5.600" /><ellipse cx="12.700" cy="-1.200" rx="3.700" ry="5.300" /><path d="M8.200 -2Q8.700 -2.600 9.200 -2M-3 -1.500L-9 -2" /></g><g fill={mix(skin, '#a9502c', 0.5)}><circle cx="2" cy="7" r=".7" /><circle cx="5" cy="8.500" r=".7" /><circle cx="-.500" cy="9" r=".7" /><circle cx="13.500" cy="7" r=".6" /><circle cx="7" cy="6.500" r=".6" /></g><path d="M-19 -39L5 -25" stroke={C.deep} strokeWidth="2" strokeLinecap="round" /></>;
    case 'karim': return <><path d="M-11.500 -3C-15 -12 -13 -23 -5 -27C2 -31 13 -28.500 16 -21C17.200 -17 16.800 -13 16 -10C14.500 -15 12 -18 8 -18.500C2 -17.500 -4 -17 -7.500 -13C-8.500 -10 -8.800 -6 -9 -3Z" fill={h} /><path d="M-11 0C-12 9 -9.500 17 -4.500 21.500C-1 25.500 3 27.300 6 27C11 26.500 14 21 15.300 14C16 10 16.200 6.500 15.600 5C14.500 8 13.500 9.500 11.500 9.500C8 8.500 4.500 9.200 2 11C-2 12.500 -6.500 10 -7.500 3L-8.500 -4Z" fill={h} /><path d="M4 14Q8 12.200 12.200 13.500Q11.500 17.300 8 17.400Q5 17.300 4 14Z" fill={skin} /><path d="M7 27C10.500 26 13 22.500 14.500 17.500L10 20Q8 22 7 27Z" fill="#8d8a84" opacity=".55" /><path d="M-17 -7.500L-5 -10.800L-5.500 -12.600L-17.500 -9.300Z" fill={C.wood} /><path d="M-17 -7.500L-19.600 -7.800L-17.500 -9.300Z" fill={C.ink} /><path d="M-5 -10.800L-2.800 -11.400L-3.300 -13.200L-5.500 -12.600Z" fill={C.coral} /></>;
    case 'theo': return <path d="M-11.500 4C-17 0 -18.500 -6 -15.500 -10C-19.500 -15 -16 -23 -10 -23.500C-9 -30 0 -32.500 4 -28.500C9 -32.500 17 -29 17 -22.500C21 -19 20 -12 16.300 -9.500C15 -11 13.500 -13.500 13 -16C10 -14.500 7.500 -15 6 -17C3.500 -14 -.500 -13.500 -3 -15C-4.500 -12 -7 -10.500 -8.500 -10.500C-8 -6 -9 0 -11.500 4Z" fill={h} />;
    case 'vasseur': return <><path d="M-11.500 5C-16.500 2 -17.500 -8 -13.500 -14C-11 -15 -9 -13 -8.500 -10C-8 -4 -9 1 -11.500 5Z" fill={h} /><path d="M2.500 12.800C4 9.600 7 8.700 9 9.800C11 8.700 13.500 9.500 14 12.300C12 13.800 10 13.200 9 12.200C7.500 13.800 4.500 14.300 2.500 12.800Z" fill={h} /></>;
    case 'echarpe': return <path d="M-11 -1C-14.500 -11 -12.500 -22 -5 -26C2 -30 12 -28 15.500 -20.500C16.800 -16 16.500 -12 15.800 -10C14 -15.500 11 -17.500 6 -17.500C0 -17.500 -5 -16.500 -7.500 -12.500C-8.500 -9 -8.500 -5 -9 -1Z" fill={h} />;
    case 'daniel': return <><path d="M-11.500 0C-14.500 -8 -13.500 -20 -7 -25.500C0 -30.500 12 -29 15.500 -21C17 -17 16.600 -13 15.800 -10.500C14.500 -14 12 -16.500 8 -17C1 -17.500 -5 -16 -7.500 -12C-8.700 -8.500 -8.600 -4 -9 0Z" fill={h} />{line('M-9 -20l1.500 -3M-5 -23l1.500 -3M0 -24.500l1.200 -3M5 -25l.800 -2.800M10 -24l.400 -2.500M-11 -14l1.500 -2.500M-6 -18l1.500 -2M0 -20l1.500 -2M6 -20.500l1.200 -2M12 -19.500l.600 -2', 1.2, mix(h, '#ffffff', 0.24))}<path d="M-8 13C-5 20 0 24.500 4.500 24.500C8 24.400 11 21.500 12.600 17.500C10 20 7.500 21.300 4.500 21C0 20.500 -4 17 -8 13Z" fill={h} opacity=".55" /></>;
    case 'meera': return <><path d="M4 -28C-8 -32 -18 -24 -18 -9C-19 -1 -16 5 -17 12C-13 9 -10 3 -9.500 -3C-8.500 -9 -4 -14 3 -18C8 -15 13 -13 16.500 -9C19 -19 14 -28 4 -28Z" fill={h} />{line('M3 -24C-6 -24 -13 -17 -14 -5M6 -23Q11 -21 14 -15', 0.9, l)}<g fill="none" stroke={C.coralD} strokeWidth="1.500"><path d="M-3.200 -4Q2 -6.500 7 -4Q8.200 3.200 2 3.800Q-3.500 3.600 -3.200 -4ZM10 -4.200Q13 -5.800 16 -4.200Q15.800 3 12.600 3.400Q9.800 3.200 10 -4.200ZM7 -2.800Q8.500 -3.500 10 -2.800M-3.200 -3L-9 -2" /></g></>;
    case 'lin': return <path d="M5 -28C-7 -31 -17 -24 -17 -8C-17.500 -1 -17.500 7 -16.500 13C-13 13 -10.500 11 -9.500 8C-9.800 1 -9.500 -5 -8 -9.500C0 -8.500 9 -9 16.300 -11C18.500 -20 14 -28 5 -28Z" fill={h} />;
    case 'bruno': return <><path d="M-11.500 6C-16 2 -16.500 -7 -13 -12.500C-10.500 -13 -9 -11 -8.500 -8C-8 -3 -9 2 -11.500 6Z" fill={h} /><path d="M1 13.500C3 8.800 6.500 8 9 9.300C11.500 8 14.500 9 15.200 13C13 15.300 10.500 14.300 9 12.800C7 15 4 15.800 1 13.500Z" fill={h} /></>;
    case 'awa': return <><path d="M-11 0C-15 -9 -13 -21 -5 -25.500C3 -30 13 -27.500 16 -20C17 -16 16.500 -12.500 16 -10C14 -15 10 -18 5 -18C-1 -18 -6 -16 -8 -11C-9 -7 -9 -3 -11 0Z" fill={h} />{line('M-8 -22Q-14 -18 -14 -12M-2 -25Q-9 -22 -11 -14M5 -26Q-2 -24 -6 -17', 0.9, l)}<path d="M-15 -14C-12 -22 -5 -27 3 -28.500L5 -25C-3 -23.500 -9 -19 -12 -11Z" fill={C.lamp} /><circle cx="-9.500" cy="10" r="2.600" fill={C.lamp} /></>;
    case 'casque': return <><path d="M8 -22C0 -19 -8 -14 -9.500 -3C-10 3 -12 6 -14.500 5L-14 -16L6 -26Z" fill={h} /><path d="M-19 -12C-19 -30 -6 -36 4 -35C14 -34 19.500 -26 19 -16C8 -18.500 -7 -17 -19 -12Z" fill={C.deep} /><path d="M-12 -22Q-3 -31 6 -31.500M-10 -17.500Q0 -25.500 13 -26" fill="none" stroke={C.cel1} strokeWidth="2.200" strokeLinecap="round" />{line('M-12 -13L-6 17M-6 17L4 24', 1, C.ink2)}</>;
  }
}

export const Head = memo(function Head({ who, mood = 'calm', look, bare }: { who: Who; mood?: Mood; look?: number; /** Without what is worn on it. */ bare?: boolean }) {
  const { skin, hair, lips = mix(skin, '#8e2f26', 0.6), old, brow = 1.7 } = LOOK[who], sh = shade(skin);
  return (
    <g>
      <Behind who={who} hair={hair} />
      <path d="M-9 6L-10 38Q-2 43 7 38L6 18Z" fill={sh} />
      <path d={FACE} fill={skin} /><path d={PLANE} fill={sh} />
      <path d="M-7.500 -3.500C-12 -7 -15 -2.500 -13.300 2C-12.500 5.800 -9.500 8 -7.500 5Z" fill={sh} />
      <path d={who === 'odette' ? 'M9.500 -2C10 1 14.700 3.800 14.500 6C14.200 8 10.500 8.200 7.600 7.300C7.400 5.800 8.800 4.300 9.500 2.500Z' : who === 'helene' || who === 'vasseur' ? 'M9.600 -4C10.400 -1 15 4 14.700 6.200C14.300 8 11 7.900 8.800 7.100C10.300 4.500 10 .800 9.600 -4Z' : 'M9.600 -3.600C10.200 -.500 13.700 3.400 13.700 5.400C13.600 7.100 11.200 7.600 9 6.900C10 4.500 10 .800 9.600 -3.600Z'} fill={sh} />
      <Eyes mood={mood} look={look} />
      {who !== 'karim' && <Mouth mood={mood} lips={lips} />}
      {old && line('M-2.600 2.800Q-.500 4 2 3.700M1.200 10.500Q.200 13 1 15.500', 0.8, mix(skin, '#4a1c1a', 0.42))}
      <Over who={bare && who === 'casque' ? 'echarpe' : who} hair={hair} skin={skin} />
      {who === 'karim' && <Mouth mood={mood === 'calm' ? 'shut' : mood} lips="#7a2f26" />}
      {line(BROWS[mood], brow, who === 'helene' ? '#8f8d84' : who === 'odette' ? '#4a3a30' : hair)}
    </g>
  );
});
