// Before the first chapter: the title, the contents, the clock, how the story starts.
import type { Sheet } from '../inside/types';

export const FRONT: Sheet[] = [
  { id: 'bookplate', full: true, blocks: [{ k: 'view', id: 'bookplate' }] },
  { id: 'title', full: true, blocks: [{ k: 'view', id: 'title' }] },
  { id: 'contents', opens: true, blocks: [{ k: 'view', id: 'contents' }, { k: 'view', id: 'contents-after' }] },
  { id: 'clock', full: true, blocks: [{ k: 'view', id: 'clock' }] },
  {
    id: 'prologue', opens: true, blocks: [
      { k: 'head', kicker: 'Before the first hour', text: 'The clock that stopped' },
      { k: 'p', drop: true, text: 'On the *rue des Granges*, in Besançon, there is a small shop with forty clocks in it. Émile Vasseur looked after them for fifty-one years. Last winter he hung up his apron, took a train to the sea, and left the shop to his granddaughter, Léna.' },
      { k: 'p', text: 'She found three things on the workbench:' },
      { k: 'lines', rows: [
        ['une clé', 'a key'],
        ['une pendule qui ne marche plus', 'a clock that no longer works'],
        ['ce livre', 'this book'],
      ] },
      { k: 'p', text: 'It is a strange clock. Where you expect twelve numbers, it carries the names of twelve tenses. Its hands have not moved for a very long time. They say ten to midnight.' },
      { k: 'note', sign: true, text: 'Léna, each time you work through an hour, it lights up. Do not hurry. Hurrying is bad for clocks, and for verbs.' },
    ],
  },
  {
    id: 'turn-the-hand', blocks: [
      { k: 'head', kicker: 'Try it', text: 'Turn the hand' },
      { k: 'p', text: 'French does not need a calendar to say when. The verb is enough. Move the hand and watch it change.' },
      { k: 'view', id: 'turn-the-hand' },
      { k: 'note', text: 'Yesterday wears two words. Today wears one. Tomorrow wears one too, with an r before the ending.' },
    ],
  },
  {
    id: 'line-of-time', opens: true, blocks: [
      { k: 'head', kicker: 'The whole family', text: 'Twelve tenses, one line' },
      { k: 'p', text: 'One verb, *partir*, to leave. Read down the page, from long ago to later.' },
      { k: 'view', id: 'line-of-time' },
    ],
  },
  {
    id: 'how', blocks: [
      { k: 'head', kicker: 'Before you start', text: 'How to read this book' },
      { k: 'view', id: 'inks' },
      { k: 'p', text: 'In the stories, touch an **underlined verb** to see where it comes from. The pencil notes are Émile’s.' },
      { k: 'p', text: 'The exercises are on the page, like in a real workbook. The correction comes at once, and it says why.' },
      { k: 'p', text: 'To turn a page, take its corner, or swipe, or use the arrow keys. The ribbon stays where you stopped: touch it to go back there.' },
      { k: 'p', text: 'You may follow the hours one after the other, or go straight to the tense you need. Hours VI and VII are for reading: you will hardly ever have to say them.' },
    ],
  },
];
