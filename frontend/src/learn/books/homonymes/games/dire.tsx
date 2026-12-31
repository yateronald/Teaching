// Say it: a sentence, and two gramophones. Only one of them reads the word as it must be read here.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { A, C, F, L, Under, X } from '../art/ink';
import type { Said } from '../types';
import { cx, Held, Rounded, Say } from '../ui';
import type { Play } from './ask';

interface Data { rounds: { say: Said; /** The two sounds, and a word that rhymes with each. */ pick: { ipa: string; like: string }[]; ok: number; why: string }[] }
export function Gramophone({ on, off, f = 'y' }: { on?: boolean; off?: boolean; f?: string }) {
  return (
    <svg viewBox="0 0 120 112" className={cx('hm-gram-o', on && 'is-on')} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <Under x={60} y={106} r={44} /><X d="M22 82H98L102 104H18Z" f="od" p="hz" /><X d="M16 76H104V84H16Z" f="o" /><X d="M54 90H66V98H54Z" f="y" />
      <C x={52} y={74} r={32} ry={6} f="k" /><C x={52} y={73.4} r={9} ry={1.8} f="r" w={0.8} />
      <L w={3.4} d="M88 78V58Q88 50 78 50H70" /><X d="M58 70L66 46L72 48L62 71Z" f="s" />
      <A x={76} y={48} r={off ? 24 : 0}><X d="M-4 -2Q-16 -10 -34 -4L-46 -44Q-14 -52 6 -4Z" f={off ? 's' : f} /><F d="M-22 -48Q-4 -38 6 -4L-4 -2Q-10 -26 -22 -48Z" p="h" /><X d="M-34 -4Q-52 -6 -56 -22T-46 -44Q-30 -40 -28 -24T-34 -4Z" f={off ? 'sl' : 'yl'} /><L w={1} d="M-32 -8Q-42 -12 -44 -24T-42 -40" /></A>
      {on && <g className="hm-notes"><C x={8} y={30} r={3.6} ry={2.8} f="k" /><L w={1.8} d="M11.4 29V14L18 17" /><C x={16} y={6} r={3.2} ry={2.5} f="k" /><L w={1.8} d="M19 5V-8L25 -5" /></g>}
    </svg>
  );
}
export function Dire({ data }: Given) {
  const ex = data as Play<Data>, { rounds } = ex.data;
  const g = useRounds(ex.id, ex.total), r = rounds[Math.min(g.at, ex.total - 1)], bad = g.bad.length ? r.pick[Number(g.bad[g.bad.length - 1])] : undefined;
  return (
    <Rounded g={g} title={ex.title} how={ex.how} on="felt" className="hm-dire" bravo="Quelle belle voix !" after={<div className="hm-dire-end"><Gramophone on /></div>}>
      <div className="hm-ask-one"><p lang="fr"><Held text={r.say.fr}>{g.won && <Say text={r.say.fr} voice={r.say.v} />}</Held></p><small>{typo(r.say.en)}</small></div>
      <ul className="hm-two-horns">{r.pick.map((p, i) => { const no = g.bad.includes(String(i)), ok = g.won && i === r.ok; return (
        <li key={`${g.at}${i}`}><button type="button" data-c={i} disabled={no} className={cx(no && 'is-bad', ok && 'is-ok')} onClick={() => { if (i === r.ok) g.win(r.say); else g.miss(i); }}><Gramophone on={ok} off={no} f={i ? 'r' : 'y'} /><b>[{p.ipa}]</b><small>like <i lang="fr">{typo(p.like)}</i></small></button></li>
      ); })}</ul>
      <p className="hm-says" role="status">{g.won ? <Rich text={r.why} /> : bad ? <Rich text={`Not here. That one rhymes with *${bad.like}*.`} /> : 'How is the bold word said here?'}</p>
    </Rounded>
  );
}
