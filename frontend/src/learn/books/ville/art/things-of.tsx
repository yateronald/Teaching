// One thing taken out of its picture: for the lists of words, the games and the dictionary.
import { isValidElement, memo, useLayoutEffect, useRef, type ReactNode } from 'react';
import { It, LitCtx } from './it';
import { sceneOf, useScene } from '.';

interface One { draw: ReactNode; box?: string }
const found = new Map<string, Map<string, One>>();
/** The pictures are lists of elements made in advance: their things are only read out of them. */
function index(scene: string) {
  const had = found.get(scene);
  if (had) return had;
  const out = new Map<string, One>();
  const walk = (x: ReactNode): void => {
    if (Array.isArray(x)) { x.forEach(walk); return; }
    if (!isValidElement<{ id?: string; one?: boolean; box?: string; children?: ReactNode }>(x)) return;
    if (x.type === It) { if (x.props.id && !out.has(x.props.id)) out.set(x.props.id, { draw: x.props.one ? (x.props.children as ReactNode[])[0] : x.props.children, box: x.props.box }); return; }
    walk(x.props.children);
  };
  walk(sceneOf(scene)?.({}));
  found.set(scene, out);
  return out;
}
const boxes = new Map<string, string>();
/** The box of what one sees: what is cut by a hole (a pattern, a shade) does not count. */
function around(el: SVGGElement) {
  const own = el.getCTM()?.inverse(), all = el.getBBox();
  if (!own || !all.width || !el.querySelector('[clip-path]')) return all;
  let x = Infinity, y = Infinity, x2 = -Infinity, y2 = -Infinity;
  el.querySelectorAll<SVGGraphicsElement>('path, circle, ellipse, rect, text').forEach(q => {
    if (q.closest('[clip-path], clipPath')) return;
    const b = q.getBBox(), m = q.getCTM();
    if (!m || !(b.width + b.height)) return;
    const t = own.multiply(m);
    for (const [i, j] of [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]]) { const u = t.a * i + t.c * j + t.e, v = t.b * i + t.d * j + t.f; x = Math.min(x, u); y = Math.min(y, v); x2 = Math.max(x2, u); y2 = Math.max(y2, v); }
  });
  return x < x2 ? { x, y, width: x2 - x, height: y2 - y } : all;
}
const COLOUR = { has: () => true, n: 999 }, WHITE = { has: () => false, n: 0 };
/** `on`: in colour. `pad`: the air around it, in units of the picture. */
export const Thing = memo(function Thing({ scene, id, on = true, pad = 5, className = '' }: { scene: string; id: string; on?: boolean; pad?: number; className?: string }) {
  const g = useRef<SVGGElement>(null), svg = useRef<SVGSVGElement>(null), key = `${scene}/${id}/${pad}`, ready = !!useScene(scene);
  useLayoutEffect(() => {
    const el = g.current;
    if (!el || !svg.current || !ready) return;
    if (!boxes.has(key)) {
      const own = index(scene).get(id)?.box?.split(' ').map(Number), b = own ? { x: own[0], y: own[1], width: own[2], height: own[3] } : around(el);
      if (!b.width) return;
      boxes.set(key, [b.x - pad, b.y - pad, b.width + 2 * pad, b.height + 2 * pad].map(n => n.toFixed(1)).join(' '));
    }
    svg.current.setAttribute('viewBox', boxes.get(key)!);
  });
  return <LitCtx.Provider value={on ? COLOUR : WHITE}><svg ref={svg} viewBox={boxes.get(key) ?? '0 0 100 100'} preserveAspectRatio="xMidYMax meet" className={`mv-ax mv-thing ${className}`} aria-hidden="true"><g ref={g} className={on ? undefined : 'w'}>{ready && index(scene).get(id)?.draw}</g></svg></LitCtx.Provider>;
});
