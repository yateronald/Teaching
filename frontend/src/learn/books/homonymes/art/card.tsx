// The playing card: white, a thin frame with hollow corners, its word and the sign of its family
// at the two ends, and the picture. The back has the fine pattern of the game.
import { memo, type ReactNode } from 'react';
import { ink, K } from './ink';
import { PICS, TALL } from './pics';
import { signOf } from './signs';

/** The tones a card can take: the frame, the sign. */
export const TONES: Record<string, [string, string]> = { g: ['#0c7039', '#dff1e4'], r: ['#c4242f', '#fbe3df'], b: ['#1f51a8', '#e0eaf8'], y: ['#a86c00', '#fdf0cb'], v: ['#6b3a9a', '#ede3f6'], k: ['#15171c', '#eceef0'], t: ['#0b6f7e', '#d9eff1'] };
/** The size of a word in the corner of its card: long words are printed smaller. */
export const sizeOf = (word: string, big = false) => { const n = [...word].reduce((a, c) => a + (/[iljtfr’'. ]/.test(c) ? 0.6 : /[mwMW]/.test(c) ? 1.5 : 1), 0); return Math.min(big ? 27 : 20, ((big ? 80 : 66) * (word.length > 7 ? 0.92 : 1)) / (n * 0.53)); };
const FRAME = 'M11 6H89A5 5 0 0 0 94 11V129A5 5 0 0 0 89 134H11A5 5 0 0 0 6 129V11A5 5 0 0 0 11 6Z';

/** A little word has no picture: it is engraved large, in the ink of its family. */
export function BigWord({ word, tone = 'g' }: { word: string; tone?: string }) {
  const [line, tint] = TONES[tone] ?? TONES.g, size = Math.min(70, 70 / ([...word].reduce((a, c) => a + (/[iljtfr’'. ]/.test(c) ? 0.6 : /[mwMW]/.test(c) ? 1.5 : 1), 0) * 0.53)), y = 70 + size * 0.27;
  const text = (props: object) => <text x="50" y={y} fontSize={size} textAnchor="middle" style={{ fontFamily: 'var(--bk-display)' }} {...props}>{word}</text>;
  return <><path d="M50 32L88 70L50 108L12 70Z" fill={tint} />{text({ fill: line, stroke: K, strokeWidth: size * 0.05, transform: `translate(${size * 0.035} ${size * 0.035})` })}{text({ fill: line, stroke: K, strokeWidth: size * 0.022 })}{text({ fill: 'url(#hm-hw)' })}</>;
}
/** What is drawn on a card: a name of ./pics, or something else. In a frame of 88 by 86. */
export const Art = memo(function Art({ pic }: { pic: string }) {
  const Pic = PICS[pic];
  return Pic ? <Pic /> : null;
});
/** The picture of a card, without its card. */
export const Pic = ({ k }: { k: string }) => <svg viewBox={TALL.has(k) ? '-50 -65 100 130' : '0 0 100 100'} className="hm-pic" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round"><Art pic={k} /></svg>;
interface Props { word?: string; pic?: string; sign?: string; tone?: string; /** Small on the page: the word takes the room of the sign. */ big?: boolean; back?: boolean; children?: ReactNode; className?: string; label?: string }
export const Card = memo(function Card({ word = '', pic, sign, tone = 'g', big, back, children, className = '', label }: Props) {
  const [line, tint] = TONES[tone] ?? TONES.g, size = sizeOf(word, big);
  const corner = word && (
    <g fill={K} stroke="none"><text x="10.5" y={9.5 + size * 0.79} fontSize={size} style={{ fontFamily: 'var(--bk-display)' }} letterSpacing={size > 14 ? -0.3 : 0}>{word}</text>
      {sign && !big && <path d={signOf(sign)} transform="translate(80.6 11.6) scale(.8)" fill="none" stroke={line} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />}</g>
  );
  return (
    <svg viewBox="0 0 100 140" className={`hm-card ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} strokeLinecap="round" strokeLinejoin="round">
      <rect x=".5" y=".5" width="99" height="139" rx="7.5" fill="#fff" stroke="#15171c" strokeOpacity=".34" strokeWidth=".7" />
      {back ? <><path d={FRAME} fill={ink('g')} /><path d={FRAME} fill="url(#hm-back)" /><path d="M50 44L68 70L50 96L32 70Z" fill="#fff" stroke={ink('gd')} strokeWidth="1.2" /><g transform="translate(38.5 58.6) scale(1.92)"><path d={signOf('worm')} fill="none" stroke={ink('g')} strokeWidth="1.8" strokeLinecap="round" /></g><path d={FRAME} fill="none" stroke={ink('gd')} strokeWidth="1.2" /></> : (
        <>
          <path d={FRAME} fill="none" stroke={line} strokeWidth=".9" />
          {children ?? (pic ? (TALL.has(pic) ? <svg x="7" y="14.1" width="86" height="111.8" viewBox="-50 -65 100 130"><Art pic={pic} /></svg> : <svg x="7" y="27" width="86" height="86" viewBox="0 0 100 100"><Art pic={pic} /></svg>) : <path d="M20 40H80V100H20Z" fill={tint} />)}
          {corner}{corner && <g transform="rotate(180 50 70)">{corner}</g>}
        </>
      )}
    </svg>
  );
});
