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
        { t: '**Prepare**', d: 'Each scene has its own page: two minutes on the clock, your questions, your keywords. The book keeps them for the next time.' },
        { t: '**Speak**', d: 'You say it aloud first, then you uncover the French. The clock runs as it does on the day.' },
        { t: '**Record yourself**', d: 'Listen to your voice at once. The recording stays on your device, and it goes when you turn the page.' },
        { t: '**Do the exercises**', d: 'The correction comes at once, and it says why.' },
        { t: '**Turn, leave, come back**', d: 'Take the corner of a page, swipe, or use the arrow keys. The ribbon stays where you stopped.' },
      ] },
    ],
  },
  {
    id: 'try', blocks: [
      { k: 'head', kicker: 'Try it', text: 'Two inks' },
      { k: 'p', text: 'Blue-green for Task 2, coral for Task 3. The colour of a page always tells you which part of the test you are in.' },
      { k: 'text', look: 'doc', paras: [[
        ['Bienvenue dans ce livre.', 'Welcome to this book.'],
        ['Touchez une phrase, et sa traduction s’écrit en bas de la page.', 'Touch a sentence, and its translation is written at the foot of the page.'],
        ['Puis lisez-la à voix haute : ici, on parle.', 'Then read it aloud: here, we speak.'],
      ]] },
      { k: 'view', id: 'inks' },
    ],
  },
];
