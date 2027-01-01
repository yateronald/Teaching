// A whole paper, from the first line of the answer sheet to the hour when it is handed in.
// Everything is kept with the book: one can close it, and find the sheet as it was.
import { useEffect, useState, type RefObject } from 'react';
import { exercisesIn, useBook } from '../../inside/book';
import { isHere } from '../../inside/rounds';
import type { Exercise } from '../../inside/types';
import { hush } from '../../inside/voice';
import { answer, clearNotes, startAgain, useAnswers, useDraft, useNote } from '../../store';
import type { Asked, PaperData } from '../types';

export type Play = Extract<Exercise, { kind: 'play' }>;
export type Way = '' | 'day' | 'calm';
const EMPTY = '-';
const at = (s: string, i: number) => s[i] ?? EMPTY, put = (s: string, i: number, c: string, n: number) => Array.from({ length: n }, (_, k) => (k === i ? c : at(s, k))).join('');

/** The seconds that have gone by while the pages were open: not saved every second. */
const beats = new Map<string, { spent: number; last: number; kept: number }>();
function useClock(id: string, run: boolean, box: RefObject<HTMLElement | null>): [number, () => void] {
  const [kept, keep] = useNote(`${id}/spent`), [, tick] = useState(0);
  useEffect(() => {
    if (!run) return;
    const c = beats.get(id) ?? { spent: Number(kept || 0) * 1000, last: 0, kept: Number(kept || 0) * 1000 };
    beats.set(id, c);
    const save = () => { if (beats.get(id) === c && c.spent - c.kept >= 1000) { c.kept = c.spent; keep(String(Math.round(c.spent / 1000))); } };
    const timer = window.setInterval(() => {
      if (!isHere(box)) return;
      const now = Date.now();
      if (now - c.last < 3000) c.spent += now - c.last;
      c.last = now;
      if (c.spent - c.kept > 15000) save();
      tick(x => x + 1);
    }, 1000);
    return () => { window.clearInterval(timer); save(); };
    // (`kept` is only read at the start: after that, the seconds are counted here.)
  }, [id, run, box]);
  const c = beats.get(id);
  return [Math.round(run && c ? c.spent / 1000 : Number(kept || 0)), () => { beats.delete(id); }];
}

export interface Sitting {
  id: string; items: Asked[]; n: number; minutes: number; to: string; name: string; how: string; begin: string;
  /** How the paper is taken: as on the day, or quietly. */
  way: Way; start: (w: Way) => void;
  /** The question on the page; `n` for the last page. */
  at: number; go: (i: number) => void;
  /** The letter on the sheet; -1 for an empty line. */
  picked: (i: number) => number; pick: (i: number, k: number) => void; empty: number[];
  heard: (i: number) => boolean; hear: (i: number) => void;
  handed: boolean; hand: () => void; again: () => void;
  ok: (i: number) => boolean; right: number;
  /** In seconds. */
  spent: number; left: number; hidden: boolean; hide: () => void;
}
/** The mock test `id`, wherever it is looked at. `box`: a page that stays with the reader while the clock runs. */
export function useSitting(id: string, box: RefObject<HTMLElement | null>, counts = true): Sitting {
  const book = useBook(), ex = exercisesIn(book).find(e => e.ex.id === id)!.ex as Play, { items, mock } = ex.data as PaperData, n = items.length, { minutes, to, begin } = mock!;
  const [sheet, setSheet] = useNote(`${id}/sheet`), [way, setWay] = useNote(`${id}/way`), [ears, setEars] = useNote(`${id}/heard`), [hidden, setHidden] = useNote(`${id}/noclock`);
  const given = useAnswers(id), handed = given[0] !== undefined, [now, setNow] = useDraft(`${id}/at`, handed ? String(n) : String(Math.max(0, Array.from({ length: n }, (_, i) => i).find(i => at(sheet, i) === EMPTY) ?? n - 1)));
  const [spent, forget] = useClock(id, counts && way === 'day' && !handed, box);
  const picked = (i: number) => (handed ? Number(given[`p${i}`] ?? -1) : at(sheet, i) === EMPTY ? -1 : Number(at(sheet, i)));
  const all = Array.from({ length: n }, (_, i) => i);
  return {
    id, items, n, minutes, to, begin, name: ex.title, how: ex.how, way: way as Way, handed, picked, spent, left: Math.max(0, minutes * 60 - spent), hidden: !!hidden, hide: () => setHidden(hidden ? '' : '1'),
    start: w => { setWay(w); setNow('0'); }, at: Number(now), go: i => { hush(); setNow(String(i)); },
    pick: (i, k) => setSheet(put(sheet, i, at(sheet, i) === String(k) ? EMPTY : String(k), n)), empty: all.filter(i => picked(i) < 0 && !(handed && given[i] === 'right')),
    heard: i => at(ears, i) === '1', hear: i => setEars(put(ears, i, '1', n)),
    ok: i => (handed ? given[i] === 'right' : picked(i) === items[i].ok), right: handed ? all.filter(i => given[i] === 'right').length : 0,
    hand: () => { hush(); answer(id, Object.fromEntries(all.flatMap(i => [[String(i), picked(i) === items[i].ok ? 'right' : 'help'], [`p${i}`, String(picked(i))]]))); setNow(String(n)); },
    again: () => { forget(); clearNotes([`${id}/sheet`, `${id}/way`, `${id}/heard`, `${id}/spent`]); startAgain(id); setNow('0'); },
  };
}
export const minutes = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/* ── The score ────────────────────────────────────────────────────────────── */

/** Our own scale: what a right answer is worth at each level. All of them together: 699. */
export const WORTH = { A1: 3, A2: 9, B1: 15, B2: 21, C1: 26, C2: 33 } as const;
export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export const estimate = (s: Sitting) => Math.max(100, s.items.reduce((sum, q, i) => sum + (s.ok(i) ? WORTH[q.level] : 0), 0));
/** The first score of each NCLC level: the Government of Canada, October 2026. */
export const LIMITS: Record<'ear' | 'eye', [number, number][]> = {
  ear: [[331, 4], [369, 5], [398, 6], [458, 7], [503, 8], [523, 9], [549, 10]],
  eye: [[342, 4], [375, 5], [406, 6], [453, 7], [499, 8], [524, 9], [549, 10]],
};
