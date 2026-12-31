// The drawings cut in two: name → what is seen by day (0) and by night (1).
import type { ReactNode } from 'react';
import { COTE } from './cote';
import { FAIRE } from './faire';
import { GENS } from './gens';
import { GRAND } from './grand';
import { LIEU } from './lieu';
import { OUI } from './oui';
import { OUVRIR } from './ouvrir';
import { PLUSIEURS } from './plusieurs';
import { POSSIBLE } from './possible';
import { TARD } from './tard';
import { VRAI } from './vrai';
import { TEMPS } from './temps';

export type Two = (n: 0 | 1) => ReactNode;
export const DUO: Record<string, Two> = { ...GRAND, ...GENS, ...LIEU, ...TEMPS, ...OUVRIR, ...POSSIBLE, ...FAIRE, ...PLUSIEURS, ...VRAI, ...OUI, ...COTE, ...TARD };
