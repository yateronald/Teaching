// All the views of « Un ver dans un verre », by their names.
import type { ComponentType } from 'react';
import type { Given } from '../inside/types';
// The common styles first: a rule of this book with the same weight must always win.
import '../inside/pages.css';
import './homonymes.css';
import './views/views.css';
import './games/games.css';
import { GAMES } from './games/list';
import { Album } from './views/album';
import { Decks } from './views/decks';
import { Duo, Family } from './views/family';
import { Flip } from './views/flip';
import { Bookplate, Colophon, Contents, Fin, Guide, TitlePage } from './views/front';
import { Row } from './views/row';
import { Scene } from './views/scene';
import { Test } from './views/test';
import { Voices } from './views/voices';

export { PlatePage } from './views/plate';
export { Done } from './views/done';
export const VIEWS: Record<string, ComponentType<Given>> = { bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, fin: Fin, colophon: Colophon, family: Family, duo: Duo, flip: Flip, voices: Voices, album: Album, decks: Decks, scene: Scene, test: Test, row: Row, ...GAMES };
