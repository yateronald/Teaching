// One small picture for each topic, alone or inside a larger drawing.
import { ICONS } from './iconList';

export function Icon({ id }: { id: string }) {
  const { b, art } = ICONS[id];
  return <svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill={b} />{art}</svg>;
}
/** The same picture inside another drawing. */
export const IconAt = ({ id, x, y, s }: { id: string; x: number; y: number; s: number }) => (
  <svg x={x} y={y} width={s} height={s} viewBox="0 0 64 64"><rect width="64" height="64" fill={ICONS[id].b} />{ICONS[id].art}</svg>
);
