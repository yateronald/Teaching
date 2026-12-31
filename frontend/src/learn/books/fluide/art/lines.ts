// All the drawings, by their names.
import { PLATES } from './plates.ts';
import { SPOTS } from './spots.ts';

export type { Art } from './hand.ts';
export const ART = { ...PLATES, ...SPOTS };
export type ArtName = keyof typeof ART;
