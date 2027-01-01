// All the views of « À table ! », by their names.
import type { ComponentType } from 'react';
import type { Given } from '../inside/types';
// The common styles first: a rule of this book with the same weight must always win.
import '../inside/pages.css';
import './table.css';
import './engine.css';
import './views/views.css';
import './views/office.css';
import './games/games.css';
import { Play } from './games/play';
import { Bookplate, Colophon, Contents, Fin, Guide, TitlePage } from './views/front';
import { Cards, MenuPage, Mine, Oven } from './views/office';
import { OpenPage } from './views/open';
import { Custom, EdgeView, Lay, Parts, Phrases, Pics, Recipe, Scene, Stock, Talk, Torn } from './views/pages';

export { Done, PlatePage } from './views/open';
export const VIEWS: Record<string, ComponentType<Given>> = {
  bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, fin: Fin, colophon: Colophon,
  open: OpenPage, edge: EdgeView, lay: Lay, stock: Stock, parts: Parts, talk: Talk, scene: Scene, pics: Pics, recipe: Recipe, custom: Custom, said: Phrases, torn: Torn,
  oven: Oven, cards: Cards, menu: MenuPage, mine: Mine,
  cook: Play, seat: Play,
};
