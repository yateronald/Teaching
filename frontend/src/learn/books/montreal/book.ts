// « Bonjour, Montréal ! », without its chapters: they are in ./pages, and only the
// server sends them. Nothing here may import that folder.
import { registerRecordings } from '../../audio';
import type { Shell } from '../inside/types';
import { registerCuts } from '../inside/voice';
import { CHAPTERS, ID, MONTHS, TITLE } from './chapters';
import { BACK, FRONT } from './front';
import { takeLine } from './letter';
import type { ChapterData } from './types';
import { VIEWS } from './viewList';
import { Done, PlatePage } from './views';

export const SHELL: Shell = {
  id: ID,
  title: TITLE,
  chapters: CHAPTERS,
  front: FRONT,
  back: BACK,
  // The voices of the chapters that are open, and their lines of Rose’s letter.
  take: data => { for (const [id, d] of Object.entries(data) as [string, ChapterData][]) { registerRecordings(d.keys, d.sealed); registerCuts(d.cuts); takeLine(id, d.letter); } },
  passing: new Set(['bookplate', 'title', 'contents', 'guide', 'annee', 'colophon']),
  views: VIEWS,
  Plate: PlatePage,
  Done,
  // The same kind of page comes back every month: « Book progress » says in which one it is.
  about: sheet => { const c = CHAPTERS.find(x => sheet.startsWith(`${x.id}-`)); return c && MONTHS[c.id][0]; },
};
