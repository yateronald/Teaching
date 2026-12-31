import type { Exercise } from '../../inside/types';
/** What a game is given: its exercise, with its own words in it. */
export type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
