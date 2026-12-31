// The chapters of « TCF Canada, Expression orale »: the seven steps of the guide.
import type { Chapter } from '../inside/types';

export const ID = 'tcf-canada-oral';
export const TITLE = 'TCF Canada, Expression orale';
export const CHAPTERS: Chapter[] = [
  { id: 'oral', mark: '1', name: 'The test at a glance', ink: 'ref', en: true },
  { id: 'ask', mark: '2', name: 'Task 2: the method', ink: 't2', en: true },
  { id: 'scenes', mark: '3', name: 'Task 2: fifteen scenes', ink: 't2', en: true },
  { id: 'argue', mark: '4', name: 'Task 3: the method', ink: 't3', en: true },
  { id: 'themes', mark: '5', name: 'Task 3: ten themes', ink: 't3', en: true },
  { id: 'words', mark: '6', name: 'The words to know', ink: 'ref', en: true },
  { id: 'day', mark: '7', name: 'Exam-day toolkit', ink: 'ref', en: true },
];
