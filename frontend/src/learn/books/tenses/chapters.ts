// The chapters of « Un temps pour tout »: the twelve hours, and noon, the end of the story.
import type { Chapter } from '../inside/types';
import { TENSES } from './tenses';

export const ID = 'un-temps-pour-tout';
export const TITLE = 'Un temps pour tout';
export const CHAPTERS: Chapter[] = [...TENSES.map(t => ({ id: t.id, mark: t.roman, name: t.name, ink: t.ink })), { id: 'midi', mark: 'Fin', name: 'Midi', ink: 'now' }];
