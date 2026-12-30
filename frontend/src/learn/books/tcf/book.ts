// « TCF Canada, Expression écrite », without its chapters: they are in ./pages, and
// only the server sends them. Nothing here may import that folder.
import type { Shell } from '../inside/types';
import { CHAPTERS, ID, TITLE } from './chapters';
import { FRONT } from './front';
import { VIEWS } from './views';
import { Done, PlatePage } from './views/ends';
import { takeTopics } from './views/look';
import { aboutOf, textsIn } from './written';

export const SHELL: Shell = {
  id: ID,
  title: TITLE,
  chapters: CHAPTERS,
  front: FRONT,
  back: [{ id: 'colophon', full: true, blocks: [{ k: 'view', id: 'colophon' }] }],
  take: takeTopics,
  passing: new Set(['bookplate', 'title', 'contents', 'guide', 'hands', 'try', 'colophon']),
  views: VIEWS,
  Plate: PlatePage,
  about: aboutOf,
  texts: textsIn,
  Done,
};
