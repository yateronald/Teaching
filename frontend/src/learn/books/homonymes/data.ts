// What the server has sent with the chapters that are open: the names of what is in the pictures, and the cards.
import type { ChapterData } from './types';

const got: Record<string, ChapterData> = {};
export const take = (data: Record<string, unknown>) => { for (const [id, d] of Object.entries(data)) got[id] = d as ChapterData; };
export const dataOf = (chapter: string): ChapterData | undefined => got[chapter];
export const allCards = () => Object.values(got).flatMap(d => d.cards ?? []);
