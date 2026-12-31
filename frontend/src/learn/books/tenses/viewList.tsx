// The pieces that the pages call by name.
import type { Book } from '../inside/types';
import { AboutTo, EveryVerb, Ifs, OldPage, Platform, QueDoor, Saturday } from './scenes';
import '../inside/pages.css';
import './tenses.css';
import { Bookplate, Builder, Colophon, Contents, House, Inks, LineOfTime, Since, StreetScene, TitlePage, TurnTheHand, TwelveHours, Wheel } from './views';

export const VIEWS: Book['views'] = {
  bookplate: Bookplate, title: TitlePage, contents: () => <Contents />, 'contents-after': () => <Contents after />, clock: TwelveHours, 'turn-the-hand': TurnTheHand,
  'line-of-time': LineOfTime, inks: Inks, since: Since, builder: Builder, house: House, street: StreetScene, colophon: Colophon,
  platform: Platform, 'old-page': OldPage, 'about-to': AboutTo, saturday: Saturday, ifs: Ifs, 'que-door': QueDoor, 'every-verb': EveryVerb,
  wheel: Wheel,
};
