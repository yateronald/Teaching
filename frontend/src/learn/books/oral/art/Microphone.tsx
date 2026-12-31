// A microphone and its waves, in flat colours.
import { useId } from 'react';

/** The head at 0 0, 26 wide on each side; the body goes down to 96. */
export function Microphone({ head = '#fbf4e2', mesh = '#4f1f47', band = '#e9a320', body = '#4f1f47' }: { head?: string; mesh?: string; band?: string; body?: string }) {
  const id = useId();
  const lines = [-24, -16, -8, 0, 8, 16, 24];
  return (
    <g>
      <path d="M-17 22H17L11.5 92a4 4 0 0 1-4 4H-7.500a4 4 0 0 1-4-4Z" fill={body} /><path d="M-10.500 30L-6.500 90" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".28" />
      <path d="M4 44h6l-.8 12h-5.200z" fill={band} />
      <clipPath id={id}><circle r="26" /></clipPath>
      <circle r="26" fill={head} />
      <g clipPath={`url(#${id})`} stroke={mesh} strokeWidth="1.3" opacity=".55" fill="none">{lines.map(n => <path key={n} d={`M${n - 26} -26L${n + 26} 26M${n + 26} -26L${n - 26} 26`} />)}</g>
      <path d="M-26.500 -3.500H26.500V4H-26.500Z" fill={band} />
      <path d="M-18.500 17.500H18.500L17 26H-17Z" fill={band} />
    </g>
  );
}

const arc = (r: number, side: 1 | -1, a = 0.62) => `M${(side * r * Math.cos(a)).toFixed(1)} ${(-r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 ${side === 1 ? 1 : 0} ${(side * r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
/** The waves of the title page, on both sides of a head at 80 26. */
export const Waves = () => (
  <g transform="translate(80 26)" fill="none" strokeLinecap="round" strokeWidth="2">
    {([[23, '#c8412f'], [33, '#e9a320'], [43, '#0b6b66'], [53, '#6a2a5e']] as const).map(([r, ink]) => <path key={r} d={arc(r, 1) + arc(r, -1)} stroke={ink} />)}
  </g>
);
