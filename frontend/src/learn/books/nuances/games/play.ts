// What the games have in common: their data, and an order that is mixed but always the same.
import { mixed } from '../../inside/results';
import type { Exercise } from '../../inside/types';
import type { GameName, Games } from '../types';

export type Play<K extends GameName> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: Games[K] & { c: number } };
/** The list mixed, each with the place it had. */
export const shuffled = <T,>(list: T[], key: string): [T, number][] => mixed(list.length, key).map(i => [list[i], i]);
