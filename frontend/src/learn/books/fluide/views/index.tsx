// The pieces that only this book has, by the name its pages call them.
import type { Book } from '../../inside/types';
import '../../inside/pages.css';
import '../fluide.css';
import { Aloud, ArtView, Mine, Poster, Rows, Self } from './blocks';
import { Bookplate, Colophon, Contents, Guide, Signs, TitlePage, Tools } from './front';
import { Clock } from './clock';
import { Ball, Bridge, Cards, Chain, EarGame, Euh, Repair, Scale, Shadow, Turn } from './games';
import { Key } from './opening';
import { Courbe } from './chart';
import { Month } from './month';

export const VIEWS: Book['views'] = {
  bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, signs: Signs, tools: Tools, courbe: Courbe, colophon: Colophon,
  key: Key, rows: Rows, art: ArtView, poster: Poster, mine: Mine, self: Self, aloud: Aloud, month: Month,
  clock: Clock, four: Clock, chain: Chain, euh: Euh, cards: Cards, bridge: Bridge, turn: Turn, ball: Ball, scale: Scale, repair: Repair, ear: EarGame, shadow: Shadow,
};
