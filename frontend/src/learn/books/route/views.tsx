// All the views of « Le code de la grammaire », by their names.
import type { ComponentType } from 'react';
import type { Given } from '../inside/types';
// The common styles first: a rule of this book with the same weight must always win.
import '../inside/pages.css';
import './route.css';
import './views/views.css';
import './games/games.css';
import { GAMES } from './games/list';
import { Art, Exits, Fork, Lanes, Park, SaidRows, Signs, Skids } from './views/blocks';
import { Bookplate, Colophon, Contents, Fin, Guide, TitlePage } from './views/front';
import { Bilan, Code, Permis } from './views/exam';
import { Brief } from './views/open';
import { Cafe, Scene } from './views/road';

export { PlatePage } from './views/open';
export { Done } from './views/road';
export const VIEWS: Record<string, ComponentType<Given>> = { bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, fin: Fin, colophon: Colophon, brief: Brief, scene: Scene, cafe: Cafe, signs: Signs, fork: Fork, exits: Exits, said: SaidRows, skids: Skids, lanes: Lanes, park: Park, bilan: Bilan, permis: Permis, code: Code, art: Art, ...GAMES };
