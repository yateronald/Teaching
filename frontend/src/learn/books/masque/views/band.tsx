// The little scene at the foot of a page of text or of exercises: paper figures who stand on the
// edge of the stage. It takes the room that is left, and it answers to what the reader has done.
import { useLayoutEffect, useRef } from 'react';
import { exercisesIn, useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { resultOf } from '../../inside/results';
import type { Given } from '../../inside/types';
import { useAnswers } from '../../store';
import { BANDS } from '../art/bands';

/** Least height, in em, under which nothing is drawn, and the most. */
const LEAST = 4.4, MOST = 10.6;
export function Band({ arg, data }: Given) {
  const { room, scene } = data as { room: string; scene?: string }, Draw = scene ? BANDS[scene] : undefined;
  const book = useBook(), { reduced } = useNav(), answers = useAnswers(arg), at = useRef<HTMLDivElement>(null);
  const ex = arg ? exercisesIn(book).find(e => e.ex.id === arg)?.ex : undefined, r = ex ? resultOf(ex, answers) : { done: 0, right: 0, total: 1 };
  useLayoutEffect(() => {
    const el = at.current, sheet = el?.closest<HTMLElement>('.bk-sheet'), body = el?.closest<HTMLElement>('.bk-body'), pic = el?.querySelector('svg');
    if (!el || !sheet || !body || !pic) return;
    const place = () => {
      const slip = sheet.querySelector<HTMLElement>('.bk-slip'), em = parseFloat(getComputedStyle(sheet).fontSize), foot = slip ? slip.offsetTop + 1 : sheet.clientHeight;
      const h = Math.min((foot - el.offsetTop) / em - (slip ? 0.5 : 0.9), MOST);
      pic.style.display = h < LEAST + (slip ? 0 : 2.6) || body.scrollHeight > body.clientHeight + 2 ? 'none' : '';
      pic.style.height = `${(h * em).toFixed(1)}px`; pic.style.top = `${(foot - h * em).toFixed(1)}px`;
    };
    place();
    const watch = new ResizeObserver(place);
    watch.observe(body); for (const c of body.children) watch.observe(c);
    return () => watch.disconnect();
  }, []);
  return <div ref={at} className={reduced ? 'mq-band is-still' : 'mq-band'} data-room={room} aria-hidden="true">{Draw && <svg viewBox={ex ? '0 74 600 186' : '0 100 600 234'} preserveAspectRatio="xMidYMax meet">{Draw({ n: r.done, total: r.total, all: r.done === r.total, floor: !ex })}</svg>}</div>;
}
