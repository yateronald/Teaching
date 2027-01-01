// All the views of « La ville aux mille mots », by their names.
import type { ComponentType } from 'react';
import type { Given } from '../inside/types';
// The common styles first: a rule of this book with the same weight must always win.
import '../inside/pages.css';
import './art/art.css';
import './ville.css';
import './engine.css';
import './views/views.css';
import './views/front.css';
import './views/dico.css';
import './games/games.css';
import { GAMES } from './games';
import { Acts } from './views/acts';
import { Conseils, Fenetres, Fins, Lettres, Lieux } from './views/dico';
import { Bookplate, Colophon, Contents, Fin, Guide, TitlePage } from './views/front';
import { Plates } from './views/plates';
import { Row } from './views/row';
import { ScenePage } from './views/scene';
import { Talk } from './views/talk';

export { Done, PlatePage } from './views/open';
export const VIEWS: Record<string, ComponentType<Given>> = {
  bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, fin: Fin, colophon: Colophon,
  scene: ScenePage, plates: Plates, talk: Talk, acts: Acts, row: Row,
  fenetres: Fenetres, lettres: Lettres, lieux: Lieux, fins: Fins, conseils: Conseils,
  ...GAMES,
};
