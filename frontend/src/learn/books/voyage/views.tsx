// All the views of « Bon voyage ! », by their names.
import type { ComponentType } from 'react';
import type { Given } from '../inside/types';
// The common styles first: a rule of this book with the same weight must always win.
import '../inside/pages.css';
import './voyage.css';
import './views/views.css';
import './views/papers.css';
import './views/front.css';
import './views/pocket.css';
import './games/games.css';
import { GAMES } from './games/list';
import { Bookplate, Colophon, Contents, Guide, TitlePage, Tour } from './views/front';
import { Facts } from './views/facts';
import { Paper } from './views/papers';
import { Picture } from './views/picture';
import { Phrases, Pocket, Sos, Treizieme } from './views/pocket';
import { Stage } from './views/poster';
import { Scene } from './views/scene';
import { SaidRows, Talk, Words } from './views/words';

export { PlatePage } from './views/poster';
export { Done } from './views/passport';
export const VIEWS: Record<string, ComponentType<Given>> = { bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, tour: Tour, colophon: Colophon, stage: Stage, words: Words, talk: Talk, scene: Scene, picture: Picture, facts: Facts, paper: Paper, said: SaidRows, pocket: Pocket, phrases: Phrases, sos: Sos, treizieme: Treizieme, ...GAMES };
