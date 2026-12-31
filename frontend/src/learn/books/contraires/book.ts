// « Le jour et la nuit », without its chapters: they are in ./pages, and only the server sends
// them. Nothing here may import that folder.
import { registerRecordings } from '../../audio';
import type { Shell } from '../inside/types';
import { CHAPTERS, ID, TITLE } from './chapters';
import { BACK, FRONT } from './front';
import type { ChapterData } from './types';
import { Done, PlatePage, VIEWS } from './views';
import { textsIn } from './written';

export const SHELL: Shell = {
  id: ID,
  title: TITLE,
  chapters: CHAPTERS,
  front: FRONT,
  back: BACK,
  // The voices of the chapters that are open.
  take: data => { for (const d of Object.values(data) as ChapterData[]) registerRecordings(d.keys, d.sealed); },
  texts: textsIn,
  passing: new Set(['bookplate', 'title', 'contents', 'guide', 'fin', 'colophon']),
  views: VIEWS,
  Plate: PlatePage,
  Done,
};
