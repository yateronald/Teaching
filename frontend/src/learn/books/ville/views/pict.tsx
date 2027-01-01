// A small picture on a page: a figure of the chapter, or a piece of one of its big pictures.
import { useArt } from '../art';
import { LitCtx } from '../art/it';
import { cx } from '../ui';
import { Drawn } from './scene';

const ALL = { has: () => true, n: 999 };
/** `lit`: only these things have their colour; without it, all of them. */
export function Crop({ scene, box, lit, className }: { scene: string; box: string; lit?: string[]; className?: string }) {
  return <LitCtx.Provider value={lit ? { has: id => lit.includes(id), n: 0 } : ALL}><svg viewBox={box} preserveAspectRatio="xMidYMid slice" className={cx('mv-ax', className)} aria-hidden="true"><Drawn scene={scene} /></svg></LitCtx.Provider>;
}
/** « hello » (a figure), or « cuisine:10 20 300 200 » (a piece of a picture). */
export function Pict({ pic, chapter }: { pic: string; chapter: string }) {
  const Fig = useArt(chapter)?.figs?.[pic], [scene, box] = pic.split(':');
  if (box) return <Crop scene={scene} box={box} className="mv-fig is-crop" />;
  return <svg viewBox="-6 -4 134 108" className="mv-ax mv-fig" aria-hidden="true">{Fig && <Fig />}</svg>;
}
