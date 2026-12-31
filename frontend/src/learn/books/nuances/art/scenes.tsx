// The small pictures of the lessons, by name. 300 by 180 at the head of a scene (its foot can be cut);
// `b-…`: a band of 300 by 130; `d-…`: a square of 200, for two words face to face.
import type { ComponentType } from 'react';
import { S1 } from './s01';
import { S2 } from './s02';
import { S3 } from './s03';
import { S4 } from './s04';
import { S5 } from './s05';
import { S6 } from './s06';
import { S7 } from './s07';
import { S8 } from './s08';
import { S9 } from './s09';
import { S10 } from './s10';
import { S11 } from './s11';
import { S12 } from './s12';
import { S13 } from './s13';

const ALL: Record<string, ComponentType> = { ...S1, ...S2, ...S3, ...S4, ...S5, ...S6, ...S7, ...S8, ...S9, ...S10, ...S11, ...S12, ...S13 };
const BOX: Record<string, string> = { d: '0 0 200 200', b: '0 0 300 130' };
export function Scene({ id }: { id: string }) {
  const Art = ALL[id];
  return <svg className="nu-art" viewBox={(id[1] === '-' && BOX[id[0]]) || '0 0 300 180'} preserveAspectRatio={id[1] === '-' ? 'xMidYMid slice' : 'xMidYMin slice'} aria-hidden="true">{Art && <Art />}</svg>;
}
