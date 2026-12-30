// The lines of Rose’s letter that this reader may read one day: they come with the chapters.
import type { ChapterData } from './types';

type Line = ChapterData['letter'];
const lines = new Map<string, Line>();
export const takeLine = (chapter: string, line: Line) => { lines.set(chapter, line); };
export const lineOf = (chapter: string) => lines.get(chapter);
