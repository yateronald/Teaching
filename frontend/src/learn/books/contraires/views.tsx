// All the views of « Le jour et la nuit », by their names.
import type { ComponentType } from 'react';
import type { Given } from '../inside/types';
// The common styles first: a rule of this book with the same weight must always win.
import '../inside/pages.css';
import './contraires.css';
import './engine.css';
import './views/views.css';
import './games/games.css';
import { GAMES } from './games';
import { Bookplate, Colophon, Contents, Fin, Guide, TitlePage } from './views/front';
import { Debate } from './views/debate';
import { Draw, Find, IndexPage } from './views/repertoire';
import { NightPage } from './views/open';
import { DuetRows, Duo, Note, Poster, SaidRows } from './views/pages';
import { Words } from './views/words';

export { Done, PlatePage } from './views/open';
export const VIEWS: Record<string, ComponentType<Given>> = {
  bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, fin: Fin, colophon: Colophon,
  night: NightPage, words: Words, duo: Duo, duets: DuetRows, said: SaidRows, note: Note, poster: Poster, debate: Debate, index: IndexPage, find: Find, draw: Draw,
  ...GAMES,
};
