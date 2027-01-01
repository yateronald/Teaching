// The top of a desk seen from above, for the documents: the wood, the light of a lamp, and three or four things left there. 300 × 420.
import type { ReactNode } from 'react';
import { HOUR } from './hours';
import { C, mix } from './ink';
import { L, P } from './kit';

const Cup = ({ x, y, f = C.coral, tea = '#8a5a34' }: { x: number; y: number; f?: string; tea?: string }) => <g transform={`translate(${x} ${y})`}><ellipse cx="4" cy="4" rx="24" ry="24" fill={C.ink} opacity=".25" /><circle r="23" fill="#fff" /><circle r="16" fill={f} /><path d="M12 -5H24Q27 0 24 5H12Z" fill={f} /><circle r="12.500" fill={tea} /><path d="M-9 -4A10 10 0 0 1 2 -9" stroke="#fff" strokeWidth="1.400" fill="none" opacity=".6" /></g>;
const Pen = ({ x, y, r = 0, f = C.ink }: { x: number; y: number; r?: number; f?: string }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><P d="M3 3H69L77 6.500L69 10H3Z" o={0.22} /><P d="M0 0H60V7H0Z" f={f} /><P d="M60 0L72 3.500L60 7Z" f={C.woodL} /><P d="M68 2.300L72 3.500L68 4.700Z" /><P d="M0 0H6V7H0Z" f={C.coral} /></g>;
const Phone = ({ x, y, r = 0, t }: { x: number; y: number; r?: number; t: string }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M4 5H42V80H4Z" fill={C.ink} opacity=".25" /><rect width="40" height="78" rx="6" fill={C.ink} /><rect x="2.500" y="5" width="35" height="68" rx="2" fill={C.dusk} /><text x="20" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" fontFamily="'Plus Jakarta Sans', sans-serif">{t}</text></g>;
const Clips = ({ x, y }: { x: number; y: number }) => <L d={`M${x} ${y}v14a4 4 0 0 0 8 0v-17a3 3 0 0 0 -6 0v14M${x + 20} ${y + 8}l12 7a4 4 0 0 0 4 -7l-15 -8a3 3 0 0 0 -3 5l12 7`} s={C.dusk} w={1.6} />;
const Leaf = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 0C10 -14 34 -16 46 -2C32 10 12 10 0 0Z" fill={C.deep} /><path d="M0 0C10 -14 34 -16 46 -2Z" fill={C.cel} /><L d="M0 0L46 -2" s={C.dusk} w={1} /></g>;
const Glasses = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => <g transform={`translate(${x} ${y}) rotate(${r})`} fill="none" stroke={C.ink} strokeWidth="2.600"><rect x="0" y="0" width="28" height="20" rx="8" fill="#fff" fillOpacity=".35" /><rect x="38" y="0" width="28" height="20" rx="8" fill="#fff" fillOpacity=".35" /><path d="M28 8Q33 4 38 8M2 4L-10 -20M64 4L76 -20" /></g>;
const LEFT: Record<string, ReactNode> = {
  cv: <><Cup x={268} y={372} /><Pen x={60} y={404} r={-8} f={C.deep} /><Phone x={-22} y={300} r={-9} t="22:30" /></>,
  lettre: <><Pen x={210} y={402} r={-14} f={C.ink} /><Leaf x={-14} y={330} r={-20} /><Clips x={64} y={390} /></>,
  mail: <><Cup x={30} y={364} f={C.deep} /><Leaf x={262} y={392} r={-32} /><Clips x={232} y={396} /></>,
  notes: <><Cup x={274} y={388} f={C.lamp} /><Pen x={-14} y={352} r={24} f={C.coral} /></>,
  paie: <><Glasses x={214} y={384} r={-10} /><Clips x={64} y={390} /></>,
  fiche: <><Pen x={-20} y={380} r={-6} f={C.woodD} /><Clips x={258} y={392} /></>,
  discours: <><Glasses x={16} y={366} r={8} /><Leaf x={250} y={400} r={-40} /></>,
};
export function DeskTop({ look, hour }: { look: string; hour: string }) {
  const h = HOUR[hour], wood = h.night ? mix(h.floor, h.night, 0.5) : h.floor, line = mix(wood, C.ink, 0.2);
  return (
    <svg className="bu-desktop" viewBox="0 0 300 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <P d="M-60 0H360V420H-60Z" f={wood} />{h.night && <P d="M-60 0H360V420H-60Z" f={h.night} o={0.35} />}
      <P d="M40 0H260L380 420H-80Z" f={mix(wood, C.lampL, 0.42)} /><P d="M78 0H222L310 420H-10Z" f={mix(wood, C.lampL, 0.66)} />
      <L d="M-60 60H360M-60 128H360M-60 196H360M-60 264H360M-60 332H360M-60 398H360M30 60V128M220 128V196M80 196V264M250 264V332M10 332V398M170 0V60M150 332V398" s={line} w={0.9} o={0.7} />
      {LEFT[look]}
    </svg>
  );
}
