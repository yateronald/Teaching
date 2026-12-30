// « Un temps pour tout », without its chapters: they are in ./pages, and only the
// server sends them. Nothing here may import that folder.
import type { Shell } from '../inside/types';
import { CHAPTERS, ID, TITLE } from './chapters';
import { FRONT } from './front';
import { VIEWS } from './viewList';
import { Hour, PlatePage } from './views';

export const SHELL: Shell = {
  id: ID,
  title: TITLE,
  chapters: CHAPTERS,
  front: FRONT,
  back: [{ id: 'colophon', full: true, blocks: [{ k: 'view', id: 'colophon' }] }],
  passing: new Set(['bookplate', 'title', 'contents', 'clock', 'colophon']),
  views: VIEWS,
  Plate: PlatePage,
  Done: Hour,
};
