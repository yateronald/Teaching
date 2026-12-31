// One small picture for each scene and each theme, alone or inside a larger drawing.
import { ICONS } from './iconList';

export function Icon({ id }: { id: string }) {
  const { b, art } = ICONS[id];
  return <svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill={b} />{art}</svg>;
}
/** The same picture inside another drawing. `box`: the part of it that is shown. */
export const IconAt = ({ id, x, y, w, h = w, box = '0 0 64 64' }: { id: string; x: number; y: number; w: number; h?: number; box?: string }) => (
  <svg x={x} y={y} width={w} height={h} viewBox={box} preserveAspectRatio="xMidYMid slice"><rect width="64" height="64" fill={ICONS[id].b} />{ICONS[id].art}</svg>
);
