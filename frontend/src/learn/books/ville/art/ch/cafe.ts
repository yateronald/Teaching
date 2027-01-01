// Chapter 2.
import type { Art } from '..';
import { FIGS } from '../acts/cafe';
import { Cafe } from '../openings/cafe';
import { Cours } from '../scenes/cours';
import { Cuisine } from '../scenes/cuisine';
import { Gouts } from '../scenes/gouts';
import { Placard } from '../scenes/placard';
import { Table } from '../scenes/table';

export default { open: Cafe, scenes: { table: Table, cuisine: Cuisine, placard: Placard, cours: Cours, gouts: Gouts }, figs: FIGS } satisfies Art;
