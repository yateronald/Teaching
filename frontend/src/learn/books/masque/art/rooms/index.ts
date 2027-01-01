// The rooms, by their names.
import { BUFFET } from './buffet';
import { AMIS } from './amis';
import { BAL } from './bal';
import { BUREAU } from './bureau';
import { GALERIE } from './galerie';
import type { RoomArt } from './kit';
import { MINUIT } from './minuit';
import { MIROIR } from './miroir';
import { SALON } from './salon';
import { RIVE } from './rive';
import { RUE } from './rue';
import { TEMPS } from './temps';
import { VESTIAIRE } from './vestiaire';

export const ROOM_ART: Record<string, RoomArt> = { rail: VESTIAIRE, cloches: BUFFET, portraits: SALON, drawers: BUREAU, dance: BAL, clocks: TEMPS, cards: RUE, medals: GALERIE, mirrors: MIROIR, boats: RIVE, windows: MINUIT, friends: AMIS };
