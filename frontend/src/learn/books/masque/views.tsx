// All the views of « Sous le masque », by their names.
import type { ComponentType } from 'react';
import type { Given } from '../inside/types';
// The common styles first: a rule of this book with the same weight must always win.
import '../inside/pages.css';
import './masque.css';
import './engine.css';
import './rooms.css';
import './views/views.css';
import './views/rooms.css';
import './views/register.css';
import './games/games.css';
import { GAMES } from './games';
import { Band } from './views/band';
import { Bookplate, Colophon, Contents, Fin, Guide, TitlePage } from './views/front';
import { NightPage } from './views/open';
import { Back, Letter, SaidRows, Scene, Signs } from './views/pages';
import { Draw, Find, Gold, Guests, SignHere, Turned } from './views/register';
import { List, Poster, Room } from './views/rooms';
import { Words } from './views/words';

export { Done, PlatePage } from './views/open';
export const VIEWS: Record<string, ComponentType<Given>> = {
  bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, fin: Fin, colophon: Colophon,
  night: NightPage, words: Words, room: Room, poster: Poster, list: List, letter: Letter, scene: Scene, said: SaidRows, back: Back, signs: Signs,
  band: Band,
  find: Find, draw: Draw, guests: Guests, turned: Turned, gold: Gold, sign: SignHere,
  ...GAMES,
};
