// A drawing made of one line, on one flat patch of colour.
import type { CSSProperties } from 'react';
import { useNav } from '../../inside/nav';
import { ART, type Art, type ArtName } from './lines';
import { trace } from './trace';

/** `self`: it draws itself when its page is opened. `box`: only this part of it. */
export function Draw({ art, self, box, className = '', fit = 'xMidYMid meet' }: { art: ArtName; self?: boolean; box?: number[]; className?: string; fit?: string }) {
  const { reduced } = useNav();
  const a: Art | undefined = ART[art];
  if (!a) return null;
  return (
    <svg className={`fl-draw ${self && !reduced ? 'is-self' : ''} ${className}`} viewBox={(box ?? a.box).join(' ')} style={box && { '--to': box[1] + box[3] } as CSSProperties} preserveAspectRatio={fit} aria-hidden="true">
      {a.patch && <path d={a.patch} className="fl-patch" />}
      <path d={trace(a.line)} pathLength={1} className="fl-line" strokeWidth={a.sw ?? 2.4} />
      {a.cut && a.cut.split(' ').map(c => { const [cx, cy] = c.split(','); return <circle key={c} cx={cx} cy={cy} r={3} className="fl-cut" />; })}
    </svg>
  );
}
