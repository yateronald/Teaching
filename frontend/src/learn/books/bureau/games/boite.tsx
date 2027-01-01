// 5. A mailbox to sort. The clock on the wall can be stopped.
import { useEffect, useState } from 'react';
import type { Given } from '../../inside/types';
import { HOUR } from '../art/hours';
import { C } from '../art/ink';
import { At, L, P, Plant } from '../art/kit';
import { Outside } from '../art/outside';
import { Bust } from '../art/people';
import { cx, Fr, Game } from '../ui';
import { Note, useTurns, type Round } from './shared';

interface Data { rounds: (Round & { from: string; to: string })[] }
const H = HOUR.courriels, TRAYS = ['Je réponds', 'Pour Solène', 'Je le note', 'Corbeille'], END = 120;
const ICON = [
  <><P d="M-15 -9H15V11H-15Z" f="#fff" /><P d="M-15 -9L0 3L15 -9V-6L0 6L-15 -6Z" f={C.cel} /><P d="M4 6L20 -12L25 -7L9 11L2 13Z" f={C.coral} /></>,
  <g transform="translate(1 -1) scale(.42)"><Bust who="solene" mood="calm" /></g>,
  <><P d="M-12 -14H12V13H-12Z" f="#fff" /><P d="M-12 -14H12V-7H-12Z" f={C.coral} /><L d="M-7 -1H7M-7 5H3" s={C.dusk} w={2} /><circle cx="-5" cy="-15" r="1.800" fill={C.ink} /><circle cx="5" cy="-15" r="1.800" fill={C.ink} /></>,
  <><P d="M-13 -9H13L9 14H-9Z" f={C.deep} /><P d="M-15 -13H15V-8H-15Z" f={C.dusk} /><L d="M-6 -4L-4 10M0 -4V10M6 -4L4 10" s={C.cel1} w={1.6} /></>,
];
/** The window over her desk, the clock, and the letters that are left. 300 × 74. */
function Bureau({ left, t, bad }: { left: number; t: number; bad: boolean }) {
  const a = (t / END) * Math.PI * 2, p = (r: number, q: number) => `M218 34L${(218 + Math.sin(q) * r).toFixed(1)} ${(34 - Math.cos(q) * r).toFixed(1)}`;
  return (
    <svg viewBox="0 0 300 74" aria-hidden="true">
      <P d="M0 0H300V74H0Z" f={H.back} /><P d="M8 0H172V62H8Z" f={C.ink2} /><svg x="12" y="0" width="156" height="58" viewBox="10 18 280 104" preserveAspectRatio="xMidYMid slice"><Outside h={H} /></svg><P d="M50 0H53V58H50ZM89 0H92V58H89ZM128 0H131V58H128Z" f={C.ink2} />
      <g transform="translate(38 24) scale(.8)"><Bust who="priya" mood={left === 0 ? 'smile' : bad ? 'worry' : 'calm'} /></g>
      <circle cx="218" cy="34" r="25" fill="#fff" stroke={C.ink} strokeWidth="4" /><L d={Array.from({ length: 12 }, (_, i) => { const q = (i / 12) * Math.PI * 2; return `M${(218 + Math.sin(q) * 19).toFixed(1)} ${(34 - Math.cos(q) * 19).toFixed(1)}L${(218 + Math.sin(q) * 21).toFixed(1)} ${(34 - Math.cos(q) * 21).toFixed(1)}`; }).join('')} w={1.6} /><L d={p(11, Math.PI * 1.5 + a / 12)} w={3.4} /><L d={p(17, a)} s={C.coral} w={2.4} /><circle cx="218" cy="34" r="2.400" fill={C.ink} />
      <P d="M0 66H300V74H0Z" f="#fff" /><P d="M0 72H300V74H0Z" f={C.cel} />
      {Array.from({ length: left }, (_, i) => <g key={i} transform={`translate(${272 - (i % 2) * 3} ${61 - i * 5})`}><P d="M-15 0H15V5H-15Z" f={i % 2 ? '#e4eef4' : '#fff'} /><L d="M-15 5H15" s="#9db9ca" w={0.8} /></g>)}
      <At x={118} y={66} s={0.5}><Plant age={5} pot={C.coral} /></At>
    </svg>
  );
}
export function Boite({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<Data>(data, 'It comes back. Who must do something about it, and is there anything to do?');
  const [t, tick] = useState(0), [on, run] = useState<boolean | null>(null), done = g.at >= ex.total - 1 && g.won;
  useEffect(() => { if (!on || done) return; const id = window.setInterval(() => tick(v => Math.min(END, v + 1)), 1000); return () => window.clearInterval(id); }, [on, done]);
  const go = (k: number) => { if (on === null) run(true); take(k); };
  const left = ex.total - g.at - (g.won ? 1 : 0), sorted = (k: number) => ex.data.rounds.filter((x, i) => x.ok === k && (i < g.at || (i === g.at && g.won))).length;
  return (
    <Game g={g} title={ex.title} how={ex.how} className="bu-boite" of="courriels" bravo="Boîte vide !" after={<div className="bu-scenery"><Bureau left={0} t={t} bad={false} /></div>}>
      <div className="bu-scenery"><Bureau left={left} t={t} bad={!g.won && g.bad.length > 0} /></div>
      <div className={cx('bu-mail', g.won && 'is-gone')} key={g.at}><p><b lang="fr">{r.from}</b><i lang="fr">{r.to}</i></p><Fr s={r} /></div>
      <div className="bu-trays">{TRAYS.map((name, k) => <button key={name} type="button" lang="fr" data-c={k} className={mark(k)} disabled={g.won || g.bad.includes(String(k))} onClick={() => go(k)}><svg viewBox="-34 -22 68 40" aria-hidden="true">{Array.from({ length: sorted(k) }, (_, i) => <P key={i} d={`M${-31 + i * 3} ${10 - i * 5}h14v9h-14Z`} f={i % 2 ? '#fff' : C.lampL} />)}{ICON[k]}</svg><span>{name}</span></button>)}</div>
      <Note note={note} idle="Is there a question? Is it for you?" />
      <button type="button" className="bu-clock" aria-pressed={!!on} onClick={() => run(!on)}>{t >= END ? 'Ten o’clock. One never finishes one’s emails.' : on ? 'Stop the clock' : 'Play against the clock'}</button>
    </Game>
  );
}
