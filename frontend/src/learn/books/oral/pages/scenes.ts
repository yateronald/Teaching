// Chapter 3: fifteen scenes to play. Every scene has the same six pages: the
// prompt, the questions, two exercises, then the page where one prepares and
// the page where one speaks.
import type { Sheet } from '../../inside/types';
import type { Scene } from '../types';
import { PRACTICE } from './content/practice';
import { SCENES } from './content/scenes';
import { PLAY } from './words';

const chapter = 'scenes';
const words = (s: string) => s.replace(/\*\*/g, '');

const pages = (s: Scene): Sheet[] => [
  {
    id: s.id, chapter, opens: true, blocks: [
      { k: 'view', id: 'top', arg: s.id },
      { k: 'text', look: 'prompt', label: 'La consigne', paras: [s.prompt] },
      { k: 'text', look: 'doc', label: 'Pour ouvrir', paras: [s.opening] },
      { k: 'text', look: 'doc', label: 'Pour conclure', paras: [s.close] },
      { k: 'lines', long: true, label: 'Other prompts on the same theme', rows: s.similar },
    ],
  },
  {
    id: `${s.id}-ask`, chapter, blocks: [
      { k: 'text', look: 'list', label: 'Twelve questions, from general to precise', paras: s.asks.map(a => [a.ask]) },
      { k: 'text', look: 'list', from: s.asks.length + 1, label: 'Two more, in the subjunctive', paras: s.subj.map(a => [a.ask]) },
    ],
  },
  { id: `${s.id}-ex`, chapter, opens: true, blocks: [{ k: 'ex', ex: PRACTICE[s.id] }] },
  {
    id: `${s.id}-answer`, chapter, blocks: [{ k: 'ex', ex: {
      id: `${s.id}-answer`, kind: 'match', wide: true, title: 'What would you hear?', how: 'Touch one of your questions, then the answer to it.', start: 'Start with a question, on the left.',
      pairs: s.first.map(n => s.asks[n - 1]).map(a => ({ left: words(a.ask[0]), right: words(a.says[0]), why: words(a.says[1]) })),
    } }],
  },
  { id: `${s.id}-prepare`, chapter, opens: true, full: true, blocks: [{ k: 'view', id: 'prepare', arg: s.id }] },
  { id: `${s.id}-play`, chapter, full: true, blocks: [{ k: 'view', id: 'play', arg: s.id, data: PLAY }] },
];

export const SCENE_SHEETS: Sheet[] = [
  { id: 'scenes', chapter, opens: true, full: true, plate: { line: 'Quinze rencontres, et c’est vous qui menez.', en: 'Fifteen meetings, and you are in the lead.' }, blocks: [] },
  {
    id: 'scenes-how', chapter, blocks: [
      { k: 'head', kicker: 'Tâche 2', text: 'Fifteen scenes' },
      { k: 'p', text: 'Read the prompt and the questions, do the two exercises, then play the scene: two minutes to prepare, three and a half to speak, aloud.' },
      { k: 'view', id: 'index', arg: 'scenes', parts: Math.ceil(SCENES.length / 2) },
    ],
  },
  ...SCENES.flatMap(pages),
  {
    id: 'scenes-done', chapter, opens: true, blocks: [
      { k: 'head', kicker: 'The end of the chapter', text: 'Where you are' },
      { k: 'p', text: 'A picture takes its colours once both of its exercises are done. When the two chapters of Task 2 are finished, the seal 2 on the cover turns to gold.' },
      { k: 'done', chapter },
    ],
  },
  { id: 'scenes-draw', chapter, full: true, blocks: [{ k: 'view', id: 'draw', arg: 'scenes' }] },
];
