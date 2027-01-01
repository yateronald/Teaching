// How a room is described: its wall, where its things stand, and the two faces of each.
import type { ReactNode } from 'react';

/** `a`: the English word that one believes one sees. `b`: what the French word says. */
export interface Thing { a: () => ReactNode; b: () => ReactNode }
export interface RoomArt {
  box: [number, number];
  /** The wall: the same for both pages, or not. */
  back: (side: number) => ReactNode;
  /** For each side: left, top, width, height of each thing. */
  at: [number, number, number, number][][];
  /** The box in which a thing is drawn. */
  view: string;
  things: Record<string, Thing>;
  /** The front does not turn round: it is lifted off, and what is under it was there all the time. */
  lift?: boolean;
  /** What stays in front of it, whichever face it shows. */
  front?: (on: boolean, i: number) => ReactNode;
}
