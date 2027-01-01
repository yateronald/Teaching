// The games of « Sous le masque », by their names.
import type { ComponentType } from 'react';
import type { Given } from '../../inside/types';
import { Clue } from './clue';
import { Cloches } from './cloches';
import { Courrier } from './courrier';
import { Ferry } from './ferry';
import { Liars } from './liars';
import { Memory } from './memory';
import { Portraits } from './portraits';
import { Sides } from './sides';
import { Strokes } from './strokes';
import { Swap } from './swap';
import { Tickets } from './tickets';
import { Tiles } from './tiles';
import { Unmask } from './unmask';
import { Verdict } from './verdict';

export const GAMES: Record<string, ComponentType<Given>> = { unmask: Unmask, clue: Clue, tickets: Tickets, cloches: Cloches, portraits: Portraits, courrier: Courrier, swap: Swap, tiles: Tiles, sides: Sides, memory: Memory, ferry: Ferry, strokes: Strokes, verdict: Verdict, liars: Liars };
