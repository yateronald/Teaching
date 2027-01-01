// The small theatre of a word: its mask in front of the curtain, and what it says behind it.
import type { ReactNode } from 'react';
import { At, bars, Clip, L, O, P, S } from './kit';
import { MASKS1 } from './masks/m01';
import { TRUTHS1 } from './truths/t01';

export const MASKS: Record<string, () => ReactNode> = { ...MASKS1 };
export const TRUTHS: Record<string, () => ReactNode> = { ...TRUTHS1 };

const ARCH = 'M18 294V122A102 102 0 0 1 222 122V294Z', OUT = 'M2 306V122A118 118 0 0 1 238 122V306Z';
const BULBS = Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (i / 10); return [120 - 110 * Math.cos(a), 122 - 110 * Math.sin(a)]; }).concat([[10, 160], [10, 198], [10, 236], [10, 274], [230, 160], [230, 198], [230, 236], [230, 274]]);
/** One half of the curtain, the left one. */
const Half = () => <><P d="M-20 0H121V300H-20Z" f="w" /><P d={bars(-14, 0, 130, 300, 27, 11)} f="n" o={0.38} /><P d={bars(1, 0, 120, 300, 27, 4)} f="r" o={0.8} /><P d="M-20 276H121V284H-20Z" f="x" /><P d={bars(-18, 284, 138, 14, 7, 3.4)} f="x" /></>;
export function Theatre({ id, open }: { id: string; open: boolean }) {
  const Mask = MASKS[id], Truth = TRUTHS[id];
  return (
    <svg viewBox="0 0 240 306" className={open ? 'mq-theatre is-off' : 'mq-theatre'} aria-hidden="true">
      <S d={OUT} f="p" sh={4} /><P d="M10 306V122A110 110 0 0 1 230 122V306Z" f="q" />
      {BULBS.map(([x, y]) => <circle key={`${x}.${y}`} cx={x.toFixed(1)} cy={y.toFixed(1)} r="3.400" className="mq-bulb" />)}
      <Clip d={ARCH}>
        <g transform="translate(0 38)">{Truth && <Truth />}</g><path d={ARCH} fill="none" stroke="#160c1f" strokeWidth="9" opacity=".35" transform="translate(0 4)" />
        <g className="mq-half is-a"><Half /></g><g className="mq-half is-b"><g transform="translate(240 0) scale(-1 1)"><Half /></g></g>
      </Clip>
      <path d={ARCH} fill="none" stroke="#d99a2b" strokeWidth="3" />
      <S d="M0 294H240V306H0Z" f="p" sh={3} /><P d="M0 294H240V297H0Z" f="x" />
      <g className="mq-mask"><g transform="translate(120 172) scale(.95)">{Mask && <Mask />}</g></g>
    </svg>
  );
}
/** Three signs. A whole mask, half of one, and two faces that are the same. */
export const Sign = ({ kind }: { kind: 'full' | 'half' | 'twin' }) => {
  const HALF = 'M0 -10Q14 -22 34 -20Q48 -18 50 -8Q50 14 34 20Q18 24 8 10Q4 5 0 5Z', EYE = 'M12 -2Q20 -12 34 -8Q38 -6 40 -3Q34 8 24 7Q15 6 12 -2Z';
  const Face = ({ x = 0, f = 'm', g = 'md' }: { x?: number; f?: string; g?: string }) => <At x={x}><P d="M0 -34Q30 -34 32 -6Q32 28 0 38Q-32 28 -32 -6Q-30 -34 0 -34Z" f={f} /><P d="M0 -34Q30 -34 32 -6Q32 28 0 38Z" f={g} /><O x={-12} y={-4} r={3.6} f="n" /><O x={12} y={-4} r={3.6} f="n" /><L d="M-11 15Q0 24 11 15" s="n" w={3} cap="round" /></At>;
  return (
    <svg viewBox="-56 -42 112 84" className="mq-sign" aria-hidden="true">
      {kind === 'twin' ? <><Face x={-22} /><Face x={24} /></> : kind === 'half' ? <><Face /><S d={HALF} f="h" /><P d={EYE} f="n" /><P d="M0 -10Q-3 -2 0 5L2 5V-11Z" f="r" /></> : <><P d="M0 -34Q30 -34 32 -6Q32 28 0 38Q-32 28 -32 -6Q-30 -34 0 -34Z" f="p" /><S d={HALF} f="h" /><g transform="scale(-1 1)"><S d={HALF} f="h" /><P d={EYE} f="n" /></g><P d={HALF} f="r" /><P d={EYE} f="n" /></>}
    </svg>
  );
};
