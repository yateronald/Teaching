// « Un ver dans un verre », without its chapters: they are in ./pages, and only the server sends
// them. Nothing here may import that folder.
import { registerRecordings } from '../../audio';
import type { Shell } from '../inside/types';
import { CHAPTERS, ID, TITLE } from './chapters';
import { take } from './data';
import { BACK, FRONT } from './front';
import type { ChapterData } from './types';
import { Done, PlatePage, VIEWS } from './views';

export const SHELL: Shell = {
  id: ID,
  title: TITLE,
  chapters: CHAPTERS,
  front: FRONT,
  back: BACK,
  // The voices and the cards of the chapters that are open.
  take: data => { take(data); for (const d of Object.values(data) as ChapterData[]) registerRecordings(d.keys, d.sealed); },
  passing: new Set(['bookplate', 'title', 'contents', 'guide', 'fin', 'colophon']),
  views: VIEWS,
  Plate: PlatePage,
  Done,
};
