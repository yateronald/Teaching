// The shades of the chapters that are open to this reader: they come with their chapter, from the server.
import type { ChapterData, Chip } from './types';

const open = new Map<number, Chip[]>();
export const takeChips = (data: Record<string, unknown>) => { open.clear(); for (const d of Object.values(data) as ChapterData[]) if (d.chips?.length) open.set(Math.floor(d.chips[0][0] / 100), d.chips); };
/** The shades of a chapter, by its place. */
export const chipsOf = (c: number): Chip[] => open.get(c) ?? [];
export const allChips = (): Chip[] => [...open.entries()].sort((a, b) => a[0] - b[0]).flatMap(x => x[1]);
