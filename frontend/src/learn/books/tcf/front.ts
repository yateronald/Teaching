// Before the first chapter.
import type { Sheet } from '../inside/types';

export const FRONT: Sheet[] = [
  { id: 'bookplate', full: true, blocks: [{ k: 'view', id: 'bookplate' }] },
  { id: 'title', full: true, blocks: [{ k: 'view', id: 'title' }] },
  { id: 'contents', opens: true, full: true, blocks: [{ k: 'view', id: 'contents' }] },
  {
    id: 'guide', blocks: [
      { k: 'head', kicker: 'Mode d’emploi', text: 'How to use this book' },
      { k: 'view', id: 'guide' },
    ],
  },
  {
    id: 'hands', opens: true, blocks: [
      { k: 'head', text: 'What the pages can do' },
      { k: 'points', mark: 'dash', items: [
        { t: '**Touch a sentence**', d: 'In the prompts, the documents and the models, its English appears at the foot of the page.' },
        { t: '**Write on the page**', d: 'Each topic has its own sheet of paper. It counts your words as the test does, and it keeps your text for the next time.' },
        { t: '**Unfold the model**', d: 'It stays covered until you ask for it. Write yours first: that is where you learn.' },
        { t: '**Do the exercises**', d: 'The correction comes at once, and it says why.' },
        { t: '**Turn, leave, come back**', d: 'Take the corner of a page, swipe, or use the arrow keys. The ribbon stays where you stopped.' },
      ] },
    ],
  },
  {
    id: 'try', blocks: [
      { k: 'head', kicker: 'Try it', text: 'Three inks' },
      { k: 'p', text: 'Green for Task 1, mustard for Task 2, coral for Task 3. The colour of a page always tells you which part of the test you are in.' },
      { k: 'text', look: 'doc', paras: [[
        ['Bienvenue dans ce livre.', 'Welcome to this book.'],
        ['Touchez une phrase, et sa traduction s’écrit en bas de la page.', 'Touch a sentence, and its translation is written at the foot of the page.'],
        ['Essayez d’abord de comprendre sans elle.', 'Try to understand without it first.'],
      ]] },
      { k: 'view', id: 'inks' },
    ],
  },
];
