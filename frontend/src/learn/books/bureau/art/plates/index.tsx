// The opening picture of each chapter, by its id.
import type { ComponentType } from 'react';
import { P2 } from '../c02';
import { P3 } from '../c03';
import { P4 } from '../c04';
import { P5 } from '../c05';
import { P6 } from '../c06';
import { P7 } from '../c07';
import { P8 } from '../c08';
import { P9 } from '../c09';
import { P10 } from '../c10';
import { P11 } from '../c11';
import { P12 } from '../c12';
import { P13 } from '../c13';
import { P1 } from './p1';

export const PLATES: Record<string, ComponentType | undefined> = { annonce: P1, cv: P2, entretien: P3, arrivee: P4, courriels: P5, telephone: P6, reunion: P7, expliquer: P8, cafe: P9, tempete: P10, bilan: P11, toit: P12, classeur: P13 };
