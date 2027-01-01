// All the views of « TCF Canada », by their names.
import type { ComponentType } from 'react';
import type { Given } from '../inside/types';
// The common styles first: a rule of this book with the same weight must always win.
import '../inside/pages.css';
import './comprendre.css';
import './views/views.css';
import './views/chapters.css';
import './views/games.css';
import './views/eye.css';
import './views/mock.css';
import './views/short.css';
import { Figures } from './games/figures';
import { Pad } from './games/pad';
import { Facing, Paper } from './games/paper';
import { Pairs } from './games/pairs';
import { Where } from './games/where';
import { DocPage, Mock, SheetPage } from './games/mock';
import { NameIt } from './games/name';
import { Verdict } from './games/verdict';
import { Viaduc } from './games/viaduc';
import { Bookplate, Colophon, Contents, Fin, Guide, TitlePage } from './views/front';
import { Anatomy, Art, Bounds, Orders, Profile, Route, Rules, SaidList } from './views/lessons';
import { Band } from './views/band';
import { Contrast, Look, Tag } from './views/look';
import { Glass, Pins, Sweep } from './views/glass';
import { Duo, Mine, Wood } from './views/wood';
import { Between, Nuance } from './views/lines';
import { Bones, Warmth, Who } from './views/mail';
import { Board, News } from './views/open';
import { HourPage, Passes } from './views/hour';
import { MonthPage, Sums } from './views/month';
import { NextPage, ResultPage } from './views/result';
import { Crowd, Cut, Links } from './views/report';
import { Comic, Curve, Seesaw, Small } from './views/talk';
import { Tape } from './views/tape';

export { Done } from './views/done';
export { PlatePage } from './views/open';
export const VIEWS: Record<string, ComponentType<Given>> = {
  bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, fin: Fin, colophon: Colophon,
  news: News, board: Board, frise: Band, art: Art, said: SaidList, profile: Profile, bounds: Bounds, rules: Rules, orders: Orders, anatomy: Anatomy, route: Route,
  look: Look, contrast: Contrast, tag: Tag, tape: Tape, curve: Curve, small: Small, montage: Cut, liens: Links, foule: Crowd, bascule: Seesaw, planche: Comic,
  lettre: Bones, chaleur: Warmth, voix: Who, nuance: Nuance, interligne: Between, bois: Wood, duo: Duo, miens: Mine, piege: NameIt, loupe: Glass, epingles: Pins, feuille: Facing, balayer: Sweep,
  blanc: Mock, grille: SheetPage, sujet: DocPage, resultat: ResultPage, suite: NextPage, heure: HourPage, passages: Passes, mois: MonthPage, bilan: Sums,
  paper: Paper, viaduc: Viaduc, paires: Pairs, chiffres: Figures, carnet: Pad, lieux: Where, verdict: Verdict,
};
