// A page of a big picture: one touches a thing, it takes its colour, and its name is written
// under the ground. On a phone the picture is as high as the page, and moves sideways.
import { memo, useEffect, useMemo, useRef, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { useScene } from '../art';
import { LitCtx } from '../art/it';
import { useFound } from '../found';
import type { SceneData, Word } from '../types';
import { cx, Gloss, speak } from '../ui';

/** The drawing never changes: only the things that take their colour are printed again. */
export const Drawn = memo(function Drawn({ scene, half }: { scene: string; half?: 'l' | 'r' }) { const draw = useScene(scene); return useMemo(() => draw?.({ half }), [draw, half]); });

/** What was meant: the thing under the finger, or a small one just beside it. `want`: what a game asks for; it is never refused for a finger that lands on it. */
export function aimed(e: MouseEvent<SVGElement>, ids: (id: string) => boolean, want?: string): string | undefined {
  const svg = e.currentTarget as SVGElement, x = e.clientX, y = e.clientY;
  const hit = (e.target as Element).closest<SVGGElement>('[data-it]'), size = (r: DOMRect) => Math.max(r.width, r.height), own = hit?.dataset.it;
  // (A keyboard « click » has no place.)
  if (own && own === want || !x && !y) return own;
  const coarse = window.matchMedia('(pointer: coarse)').matches, reach = coarse ? 22 : 9;
  // A thing is what it is; only in a room, or on a wall, does one look for something small around the finger. (A room is more than a sixth of the picture.)
  const thing = own && ids(own) && size(hit!.getBoundingClientRect()) < svg.getBoundingClientRect().height / 6;
  if (thing && !want) return own;
  let best: string | undefined, at = reach;
  for (const g of svg.querySelectorAll<SVGGElement>('[data-it]')) {
    const id = g.dataset.it!, r = g.getBoundingClientRect();
    if (!ids(id) || size(r) > 64) continue;
    const d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
    if (id === want && d < reach) return id;
    if (d < at) { at = d; best = id; }
  }
  return (thing ? own : best) ?? (own && ids(own) ? own : undefined);
}
export const press = (e: KeyboardEvent<SVGElement>, then: (id: string) => void) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const id = (e.target as Element).closest<SVGGElement>('[data-it]')?.dataset.it;
  if (id) { e.preventDefault(); then(id); }
};

export function ScenePage({ data, arg }: Given) {
  const { scene, half, title, words, hint, lit: first = [], night } = data as SceneData, chapter = arg;
  const found = useFound(chapter), [last, setLast] = useDraft(`${chapter}/${scene}${half ?? ''}`, ''), [peek, setPeek] = useDraft(`${chapter}/${scene}/peek`, '');
  const by = useMemo(() => new Map(words.map(w => [w.id, w])), [words]), w: Word | undefined = by.get(last), n = words.filter(x => found.has(x.id)).length;
  const touch = (id: string) => { const word = by.get(id); if (!word) return; found.add(id); setLast(id); speak(word); };
  const lit = { has: (id: string) => !!peek || found.has(id) || first.includes(id), n: peek ? 999 : found.list.length, name: (id: string) => by.get(id)?.fr, last };
  const view = useRef<HTMLDivElement>(null);
  // On a phone the picture starts at its middle.
  useEffect(() => { const el = view.current; if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) * (half === 'r' ? 0.6 : 0.62); }, [half]);
  return (
    <div className={cx('mv-sheet mv-scene', half && `is-half-${half}`, night && 'is-night')}>
      <div className="mv-scene-view" ref={view} data-still tabIndex={-1}>
        <LitCtx.Provider value={lit}>
          <svg viewBox={`${half === 'r' ? 500 : 0} 0 500 700`} preserveAspectRatio="xMidYMin slice" className="mv-ax" role="group" aria-label={title[1]} onClick={e => { const id = aimed(e, x => by.has(x)); if (id) touch(id); }} onKeyDown={e => press(e, touch)}>
            <Drawn scene={scene} half={half} />
          </svg>
        </LitCtx.Provider>
      </div>
      <SceneTitle title={title}>{n} / {words.length}</SceneTitle>
      <button type="button" className="mv-peek" aria-pressed={!!peek} onClick={() => setPeek(peek ? '' : '1')}>{peek ? 'Back to white' : 'See it in colour'}</button>
      <Gloss w={w}><Rich text={n === words.length ? 'Everything here has its name again, and its colour.' : hint} /></Gloss>
    </div>
  );
}
export const SceneTitle = ({ title, children }: { title: [string, string]; children?: ReactNode }) => <header className="mv-scene-title"><h3 lang="fr" className={title[0].length > 20 ? 'is-long' : undefined}>{typo(title[0])}</h3><p>{typo(title[1])}{children && <b>{children}</b>}</p></header>;
