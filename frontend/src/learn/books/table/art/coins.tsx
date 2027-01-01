// Money, in cents. No real coin is drawn: only metal, paper and a figure.
import { NIGHT } from './kit';

/** Value in cents → what is written on it, and its name for the ear. */
export const COINS: Record<number, [string, string]> = { 10: ['10', '10 cents'], 20: ['20', '20 cents'], 50: ['50', '50 cents'], 100: ['1', 'One euro'], 200: ['2', 'Two euros'], 500: ['5', 'A note of 5 euros'], 1000: ['10', 'A note of 10 euros'], 2000: ['20', 'A note of 20 euros'] };
export const money = (n: number) => `${(n / 100).toFixed(2).replace('.', ',')} €`;
const NOTE: Record<number, [string, string, string]> = { 500: ['#c9d3cc', '#7f958a', '#4b6257'], 1000: ['#f0a596', '#bd5a48', '#7d2f22'], 2000: ['#9fc4ea', '#4b7fb8', '#1f4a7d'] };
export function Coin({ v, small }: { v: number; small?: boolean }) {
  const t = COINS[v][0], font = { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, textAnchor: 'middle' as const };
  if (v >= 500) { const [a, b, c] = NOTE[v]; return <svg viewBox="-31 -19 64 40" className={small ? 'is-small is-note' : 'is-note'} aria-hidden="true"><path d="M-29 -16H29V16H-29Z" transform="translate(2.5 2.5)" fill={NIGHT} opacity=".28" /><path d="M-29 -16H29V16H-29Z" fill={a} /><path d="M-26 -13H26V13H-26Z" fill="none" stroke={b} strokeWidth="1.2" /><path d="M8 -13Q18 0 8 13M13 -13Q23 0 13 13M18 -13Q28 0 18 13" fill="none" stroke={b} strokeWidth="1" /><text x="-9" y="7.5" fontSize="21" fill={c} {...font}>{t}</text></svg>; }
  const r = { 10: 15, 20: 17, 50: 19, 100: 18, 200: 20 }[v] ?? 18, [a, b, c] = v < 100 ? ['#f0c552', '#b98608', '#7a5600'] : ['#dfe4ec', '#9aa3b4', '#3b4356'], ring = v === 100 ? '#e3b43c' : v === 200 ? '#cfd5df' : a, core = v === 200 ? '#f0c552' : a;
  return <svg viewBox="-22 -22 46 46" className={small ? 'is-small' : undefined} aria-hidden="true"><circle cx="2" cy="2" r={r} fill={NIGHT} opacity=".28" /><circle r={r} fill={v === 100 ? '#a8790a' : b} /><circle cx="-.5" cy="-.5" r={r - 1.2} fill={ring} /><circle r={r * 0.72} fill={core} stroke={b} strokeWidth=".8" /><text y={r * 0.33} fontSize={t.length > 1 ? r * 0.92 : r * 1.05} fill={v === 200 ? '#7a5600' : c} {...font}>{t}</text></svg>;
}
