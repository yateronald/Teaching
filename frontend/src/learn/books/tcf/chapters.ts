// The chapters of « TCF Canada, Expression écrite ».
import type { Chapter } from '../inside/types';

export const ID = 'tcf-canada-ecrit';
export const TITLE = 'TCF Canada, Expression écrite';
export const CHAPTERS: Chapter[] = [
  { id: 'test', mark: '1', name: 'The test at a glance', ink: 'ref', en: true },
  { id: 'task-1', mark: '2', name: 'Task 1: the method', ink: 't1', en: true },
  { id: 'topics-1', mark: '3', name: 'Task 1: twelve messages', ink: 't1', en: true },
  { id: 'task-2', mark: '4', name: 'Task 2: the method', ink: 't2', en: true },
  { id: 'topics-2', mark: '5', name: 'Task 2: ten stories', ink: 't2', en: true },
  { id: 'task-3', mark: '6', name: 'Task 3: the method', ink: 't3', en: true },
  { id: 'topics-3', mark: '7', name: 'Task 3: ten debates', ink: 't3', en: true },
  { id: 'lexicon', mark: '8', name: 'The words to know', ink: 'ref', en: true },
  { id: 'kit', mark: '9', name: 'Exam-day toolkit', ink: 'ref', en: true },
];
