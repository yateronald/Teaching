// « Toutes les nuances », without its chapters: they are in ./pages, and only the server sends
// them. Nothing here may import that folder.
import { registerRecordings } from '../../audio';
import type { Shell } from '../inside/types';
import { CHAPTERS, ID, TITLE } from './chapters';
import { BACK, FRONT } from './front';
import { takeChips } from './chips';
import type { ChapterData } from './types';
import { Done, PlatePage, VIEWS } from './views';

export const SHELL: Shell = {
  id: ID,
  title: TITLE,
  chapters: CHAPTERS,
  front: FRONT,
  back: BACK,
  // The voices and the shades of the chapters that are open.
  take: data => { takeChips(data); for (const d of Object.values(data) as ChapterData[]) registerRecordings(d.keys, d.sealed); },
  passing: new Set(['bookplate', 'title', 'contents', 'guide', 'fin', 'colophon']),
  texts: notes => { const words = (notes['write:nuancier-ecrire'] ?? '').split(/\s+/).filter(Boolean).length; return words ? [{ key: 'write:nuancier-ecrire', sheet: 'nuancier-ecrire', title: 'Votre carte postale', words }] : []; },
  views: VIEWS,
  Plate: PlatePage,
  Done,
};
