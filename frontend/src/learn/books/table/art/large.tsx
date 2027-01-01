// The big pictures of each chapter, by its name.
import type { ReactNode } from 'react';
import * as crepes from './c-crepes';
import * as soupe from './c-soupe';
import * as alloco from './c-alloco';
import * as yassa from './c-yassa';
import * as couscous from './c-couscous';
import * as ratatouille from './c-ratatouille';
import * as colombo from './c-colombo';
import * as gratin from './c-gratin';
import * as gaufres from './c-gaufres';
import * as tourtiere from './c-tourtiere';
import * as fondue from './c-fondue';
import * as tatin from './c-tatin';
import * as office from './c-office';

/** `state`: what the round says; `left`: how many rounds are left; `won`: this one is over. */
export type TableArt = (p: { state: string; left: number; won: boolean }) => ReactNode;
/** One table over the two first pages (600 by 420), one picture over two pages (600 by 420), the picture of a conversation (300 by 200), the table of the last game (300 by 190). */
export interface Large { Opening: () => ReactNode; /** `side`: only the left page (0) or the right one (1) has to be drawn. */ Scene: (p: { side?: number }) => ReactNode; Talk: () => ReactNode; Table: TableArt }
const ALL: Record<string, Large> = { crepes, soupe, alloco, yassa, couscous, ratatouille, colombo, gratin, gaufres, tourtiere, fondue, tatin, office };
const each = <K extends keyof Large>(k: K) => Object.fromEntries(Object.entries(ALL).map(([id, l]) => [id, l[k]])) as Record<string, Large[K]>;
export const OPENINGS = each('Opening'), SCENES = each('Scene'), TALKS = each('Talk'), TABLES = each('Table');
