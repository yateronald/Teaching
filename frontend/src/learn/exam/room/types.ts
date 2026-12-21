import type { Attempt, SkillKey } from '../api';

/**
 * What the exam room shows: a test of one skill (by the number of its series or
 * subject), the correction of a result, or the Exam Simulator's "no AI correction left" notice.
 */
export type RoomJob =
  | { kind: 'ce' | 'co' | 'ee' | 'eo'; id: number }
  | { kind: 'review'; skill: SkillKey; id: number; /** The result as listed: its title, score and date head the correction. */ attempt?: Attempt }
  | { kind: 'credits'; skill: 'ee' | 'eo' };

/** 'site': the free series, with the website session. 'portal': what a plan opens, with the Exam Simulator's own sign-in. */
export type RoomVia = 'site' | 'portal';
