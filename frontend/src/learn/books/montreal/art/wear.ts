import { P } from './kit';
import type { Clothes } from './people';

/** What Nadia wears, month after month. */
export const NADIA: Record<string, Clothes> = {
  mars: { coat: P.teal, under: P.cream, scarf: null }, mai: { coat: P.coral, under: P.paper, scarf: null }, juin: { coat: P.paper, under: P.coral, scarf: null }, juillet: { coat: P.plum, under: P.plum, scarf: null }, aout: { coat: P.coral, under: P.paper, scarf: null },
  septembre: { coat: P.paper, under: P.paper, scarf: null, apron: P.dusk }, octobre: { coat: P.teal, scarf: P.gold }, novembre: { coat: P.plum, scarf: P.teal }, decembre: { coat: '#27626b', under: P.gold, scarf: null },
};
