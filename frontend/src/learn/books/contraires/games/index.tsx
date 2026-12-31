// The games, one in each chapter.
import type { ComponentType } from 'react';
import type { Exercise, Given } from '../../inside/types';
import { Aiguille } from './aiguille';
import { Balance } from './balance';
import { Contre } from './chat';
import { Corde } from './corde';
import { Couples } from './couples';
import { Tourne } from './tourne';
import { Film } from './film';
import { Machine } from './machine';
import { Memoire } from './memoire';
import { Miroir } from './miroir';
import { Pont } from './pont';
import { Rue } from './rue';

export type Play = Extract<Exercise, { kind: 'play' }>;
export type Game = ComponentType<{ ex: Play }>;
const LIST: Record<string, Game> = { rue: Rue, couples: Couples, chat: Contre, tourne: Tourne, film: Film, machine: Machine, corde: Corde, pont: Pont, miroir: Miroir, aiguille: Aiguille, balance: Balance, memoire: Memoire };
/** The common engine asks for a game by its name, and gives it the whole exercise. */
export const GAMES: Record<string, ComponentType<Given>> = Object.fromEntries(Object.entries(LIST).map(([id, G]) => [id, ({ data }: Given) => <G ex={data as Play} />]));
