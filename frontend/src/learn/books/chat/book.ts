// « Où est le chat ? », without its chapters: they are in ./pages, and only the
// server sends them. Nothing here may import that folder.
import { registerRecordings } from '../../audio';
import type { Shell } from '../inside/types';
import { CHAPTERS, ID, TITLE } from './chapters';
import { BACK, FRONT } from './front';
import { VIEWS } from './viewList';
import { Done, PlatePage } from './views';

export const SHELL: Shell = {
  id: ID,
  title: TITLE,
  chapters: CHAPTERS,
  front: FRONT,
  back: BACK,
  // The voices of the chapters that are open: the public list of recordings leaves out some of them.
  take: data => { for (const d of Object.values(data) as { keys: string[]; sealed: string[] }[]) registerRecordings(d.keys, d.sealed); },
  passing: new Set(['bookplate', 'title', 'contents', 'grownups', 'diplome', 'colophon']),
  views: VIEWS,
  Plate: PlatePage,
  Done,
  // The same game comes back in many chapters: « Book progress » says in which one it is.
  about: sheet => CHAPTERS.find(c => sheet.startsWith(`${c.id}-`))?.name,
};
