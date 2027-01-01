// Chapter 9.
import type { Art } from '..';
import { Docteur as Open } from '../openings/docteur';
import { Hopital } from '../scenes/hopital';
import { Patients } from '../scenes/patients';
import { Radio } from '../scenes/radio';
import { Remedes } from '../scenes/remedes';

export default { open: Open, scenes: { hopital: Hopital, remedes: Remedes, patients: Patients, radio: Radio } } satisfies Art;
