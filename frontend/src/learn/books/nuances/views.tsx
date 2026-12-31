// All the views of « Toutes les nuances », by their names.
import type { ComponentType } from 'react';
import type { Given } from '../inside/types';
// The common styles first: a rule of this book with the same weight must always win.
import '../inside/pages.css';
import './inks.css';
import './nuances.css';
import './views/views.css';
import './games/games.css';
import { GAMES } from './games/list';
import { Bookplate, Colophon, Contents, Fin, Guide, TitlePage } from './views/front';
import { Find, Mine, Write } from './views/nuancier';
import { SceneView } from './views/scene';
import { Bands, Duel, Pairs, Pic, Repaint, SaidRows, Three, Tip, Top } from './views/shades';

export { Done, PlatePage } from './views/front';
export const VIEWS: Record<string, ComponentType<Given>> = {
  bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, fin: Fin, colophon: Colophon,
  top: Top, bands: Bands, pairs: Pairs, tip: Tip, said: SaidRows, pic: Pic, scene: SceneView, duel: Duel, three: Three, repaint: Repaint, find: Find, mine: Mine, write: Write, ...GAMES,
};
