// The great pictures of one word, by the name of the word.
import type { ReactNode } from 'react';
import { Veste } from './p02';
import { Preservatif } from './p03';
import { PasTerrible } from './p04';
import { College } from './p05';
import { Exam } from './p06';
import { Daisy } from './p07';
import { Regime } from './p08';
import { NoSmoking } from './p09';
import { Char } from './p10';
import { Embrasser } from './p11';
import { Pie } from './p12';

export const POSTERS: Record<string, { draw: () => ReactNode; /** The colour of its big letters. */ ink?: string }> = {
  veste: { draw: Veste },
  preservatif: { draw: Preservatif },
  terrible: { draw: PasTerrible },
  college: { draw: College },
  passer: { draw: Exam },
  eventuellement: { draw: Daisy },
  regime: { draw: Regime },
  smoking: { draw: NoSmoking },
  char: { draw: Char },
  embrasser: { draw: Embrasser },
  pie: { draw: Pie },
};
