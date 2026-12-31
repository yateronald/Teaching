// « Poser un lapin », without its chapters: they are in ./pages, and only the server sends
// them. Nothing here may import that folder.
import { registerRecordings } from '../../audio';
import type { Shell } from '../inside/types';
import { CHAPTERS, ID, TITLE } from './chapters';
import { BACK, FRONT } from './front';
import { shortOf, takeList } from './hundred';
import type { ChapterData } from './types';
import { Done, PlatePage, VIEWS } from './views';

export const SHELL: Shell = {
  id: ID,
  title: TITLE,
  chapters: CHAPTERS,
  front: FRONT,
  back: BACK,
  take: data => { for (const d of Object.values(data) as ChapterData[]) { registerRecordings(d.keys, d.sealed); takeList(d.list); } },
  passing: new Set(['bookplate', 'title', 'contents', 'guide', 'colophon']),
  views: VIEWS,
  Plate: PlatePage,
  Done,
  about: sheet => (sheet.startsWith('e-') ? shortOf(Number(sheet.slice(2)))?.fr : undefined),
};
