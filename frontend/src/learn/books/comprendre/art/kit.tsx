// What every picture is made with: the inks, the tones, and the sheet they are printed on.
import { useId, type ReactElement, type ReactNode } from 'react';
import { tile, type Grain } from './engrave';

export const NUIT = '#0d2240', SAPHIR = '#1d4e86', AZUR = '#86aecf', BRUME = '#d3e0e8', PAPIER = '#f7f4ec', ENCRE = '#191b22', GREGE = '#cfc6b4', OR = '#c8953a', LUEUR = '#f4d48c', ROUGE = '#c8402c';
export const PEAU = ['#f0c8a6', '#c68d62', '#8e5b3c'] as const;
const INKS: Record<string, string> = { n: NUIT, s: SAPHIR, a: AZUR, b: BRUME, p: PAPIER, e: ENCRE, g: GREGE, o: OR, l: LUEUR, r: ROUGE, c: '#a7683f', k: '#5c3420', t: '#b98a63' };

/** A tone, by its name: the ink, its strength from 1 to 5, and its direction. « n3 », « n2v ». */
export type Tone = (name: string) => string;
export type Drawing = (t: Tone) => ReactElement;
/** An id that no other picture has, from one of its tones: a clip that two pictures share is lost when the first one is hidden. */
export const own = (t: Tone, tone: string) => `${t(tone).slice(5, -1)}-own`;

/** `wavy`: a picture where one listens. The patterns are those that the drawing has asked for. */
export function Picture({ box, draw, wavy = false, at = 'xMidYMid slice', className, over, children }: { box: string; draw: Drawing; wavy?: boolean; at?: string; className?: string; over?: boolean; children?: ReactNode }) {
  const id = `eq${useId().replace(/\W/g, '')}`, used = new Map<string, Grain>();
  const body = draw(name => { if (!used.has(name)) used.set(name, { ink: name[0], tone: Number(name[1]), dir: name[2] ?? 'h' }); return `url(#${id}${name})`; });
  return (
    <svg viewBox={box} preserveAspectRatio={at} className={className} style={over ? { overflow: 'visible' } : undefined} aria-hidden="true">
      <defs>{[...used].map(([name, g]) => { const p = tile(g, wavy); return <pattern key={name} id={id + name} patternUnits="userSpaceOnUse" width={p.w} height={p.h} patternTransform={p.turn ? `rotate(${p.turn})` : undefined} visibility="visible"><path d={p.d} fill="none" stroke={INKS[g.ink]} strokeWidth={p.width} /></pattern>; })}</defs>
      {body}{children}
    </svg>
  );
}

/** A shape: its flat colour, its lines, its contour. */
export function Sh({ d, f = 'none', h, k, w = 0.9, o }: { d: string; f?: string; /** Its tone, or several, one over the other. */ h?: string | string[]; /** Its contour. */ k?: string; w?: number; o?: number }) {
  return (
    <g opacity={o}>
      {f !== 'none' && <path d={d} fill={f} />}
      {(typeof h === 'string' ? [h] : h ?? []).map(x => <path key={x} d={d} fill={x} />)}
      {k && <path d={d} fill="none" stroke={k} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />}
    </g>
  );
}
/** A line of the burin. */
export const Ln = ({ d, k = NUIT, w = 0.7, o, c }: { d: string; k?: string; w?: number; o?: number; c?: string }) => <path d={d} fill="none" stroke={k} strokeWidth={w} opacity={o} className={c} strokeLinecap="round" strokeLinejoin="round" />;
