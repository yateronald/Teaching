import type { ComponentType } from 'react';
import { Street } from './plates1';
import { Forest, Round, Station } from './plates2';
import { Bridge, Crossing, Pass } from './plates3';
import { Fog, Hairpins, Works } from './plates4';
import { Coast, Night, Square } from './plates5';

/** The picture that opens each chapter. */
export const PLATES: Record<string, ComponentType> = { 'cest-il-est': Street, articles: Station, pronoms: Round, 'y-en': Forest, relatifs: Bridge, temps: Crossing, lieux: Pass, accord: Hairpins, negation: Works, subjonctif: Fog, adjectif: Square, rapporter: Coast, examen: Night };
/** On a phone the picture is cut on both sides: these ones keep their right or their left side. */
const HOLD: Record<string, string> = { 'cest-il-est': 'xMax', lieux: 'xMax' };
export const Opening = ({ id }: { id: string }) => { const Art = PLATES[id] ?? Street; return <svg viewBox="0 0 300 420" preserveAspectRatio={`${HOLD[id] ?? 'xMid'}YMid slice`} aria-hidden="true"><Art /></svg>; };
