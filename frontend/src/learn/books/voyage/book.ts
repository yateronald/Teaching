// « Bon voyage ! », without its chapters: they are in ./pages, and only the server sends
// them. Nothing here may import that folder.
import { registerRecordings } from '../../audio';
import type { Shell } from '../inside/types';
import { CHAPTERS, ID, PLACES, TITLE } from './chapters';
import { BACK, FRONT } from './front';
import type { ChapterData } from './types';
import { Done, PlatePage, VIEWS } from './views';

export const SHELL: Shell = {
  id: ID,
  title: TITLE,
  chapters: CHAPTERS,
  front: FRONT,
  back: BACK,
  // The voices of the chapters that are open.
  take: data => { for (const d of Object.values(data) as ChapterData[]) registerRecordings(d.keys, d.sealed); },
  passing: new Set(['bookplate', 'title', 'contents', 'guide', 'tour', 'colophon']),
  // The postcard that the reader writes at the end of the journey.
  texts: notes => { const key = 'write:papeete-carte', words = (notes[key] ?? '').split(/\s+/).filter(Boolean).length; return words ? [{ key, sheet: 'papeete-jeu-carte', title: 'La dernière carte', words }] : []; },
  views: VIEWS,
  Plate: PlatePage,
  Done,
  about: sheet => { const c = CHAPTERS.find(x => sheet.startsWith(`${x.id}-`)); return c && PLACES[c.id].place; },
};
