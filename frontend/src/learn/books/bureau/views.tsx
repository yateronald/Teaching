// All the views of « Premier jour », by their names.
import type { ComponentType } from 'react';
import type { Given } from '../inside/types';
// The common styles first: a rule of this book with the same weight must always win.
import '../inside/pages.css';
import './bureau.css';
import './views/views.css';
import './views/great.css';
import './games/games.css';
import { GAMES } from './games/list';
import { Rail } from './ui';
import { Art, Between, Corridors, Doc, Goods, SaidRow, Sigles } from './views/blocks';
import { Drawers, Model } from './views/classeur';
import { Bookplate, Colophon, Contents, Fin, Guide, TitlePage } from './views/front';
import { Comic, Fresque, Paper, Strip } from './views/great';
import { Advert, Scene, Write } from './views/scene';

export { Done } from './views/done';
export { PlatePage } from './views/scene';
export const VIEWS: Record<string, ComponentType<Given>> = { bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, fin: Fin, colophon: Colophon, rail: Rail, scene: Scene, advert: Advert, write: Write, said: SaidRow, tiroirs: Drawers, fiches: Model, between: Between, sigles: Sigles, corridors: Corridors, goods: Goods, art: Art, doc: Doc, fresque: Fresque, paper: Paper, strip: Strip, comic: Comic, ...GAMES };
