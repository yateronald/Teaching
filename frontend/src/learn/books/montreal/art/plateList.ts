// The poster of each month.
import type { ComponentType } from 'react';
import { Aout, Avril, Decembre, Fevrier, Janvier, Juillet, Juin, Mai, Mars, Novembre, Octobre, Septembre } from './plates';

export const PLATES: Record<string, ComponentType> = { janvier: Janvier, fevrier: Fevrier, mars: Mars, avril: Avril, mai: Mai, juin: Juin, juillet: Juillet, aout: Aout, septembre: Septembre, octobre: Octobre, novembre: Novembre, decembre: Decembre };
