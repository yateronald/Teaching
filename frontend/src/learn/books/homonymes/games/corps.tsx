// The body: a point lights up on the patient, and the reader finds its name among sixteen cards.
// Each name has a twin that sounds the same and has nothing to do with the body.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { A, C, F, L, Tube, X } from '../art/ink';
import { Heart, Liver } from '../art/cards/c07';
import { Head } from '../art/people';
import type { Said } from '../types';
import { cx, Rounded, Say } from '../ui';
import type { Play } from './ask';

interface Data { /** The words on the cards; what the wrong ones mean. */ pick: string[]; not: Record<string, string>; rounds: { at: string; ok: number; say: Said; why: string }[] }
/** Where the points are, on the patient. */
const AT: Record<string, [number, number]> = { nose: [78, 48], tooth: [77, 63], neck: [82, 84], heart: [97, 116], liver: [64, 146], finger: [17, 26], thumb: [143, 132], skin: [118, 104] };
export function Patient({ at, done = [] }: { at?: string; done?: string[] }) {
  return (
    <svg viewBox="0 0 162 252" className="hm-patient" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <X d="M52 178H110L114 252H84L81 208L78 252H48Z" f="s2" /><F d="M96 178H110L114 252H100Z" p="h" />
      <Tube d="M52 98Q30 112 26 74" w={17} f="s2" /><Tube d="M23 58L16 26" w={7.4} f="s2" /><Tube d="M28 56L25 18" w={7.4} f="s2" /><Tube d="M33 57L35 20" w={7.4} f="s2" /><Tube d="M37 60L44 28" w={7} f="s2" /><Tube d="M20 68L6 54" w={7.6} f="s2" /><X d="M17 76Q14 58 20 55Q30 50 40 57Q43 68 36 78Z" f="s2" />
      <Tube d="M110 98Q136 112 132 140" w={17} f="s2" /><X d="M124 152Q122 138 136 139L139 130Q146 126 146 136L144 144Q150 158 144 166H128Q123 162 124 152Z" f="s2" /><L w={1.1} d="M125 152H134M125 158H134M127 164H134" />
      <X d="M44 100Q48 88 72 86L74 62H91L92 86Q114 88 118 100L112 126L114 182H48L52 126Z" f="s2" /><F d="M98 87Q114 90 118 100L112 126L114 182H98Q106 130 98 87Z" p="h" />
      <L w={1} d="M81 98V150M66 108Q72 104 78 108M66 116Q72 112 78 116M94 142Q88 140 84 144M81 166V167" />
      <X d="M60 104Q56 128 60 138M102 104Q108 128 102 138" f="n" w={1} />
      <A x={97} y={116} s={0.42}><Heart /></A><A x={66} y={146} s={0.52}><Liver /></A>
      <X d="M47 176H115L118 206H84L81 194L78 206H44Z" f="r" p="dw" />
      <A x={82} y={48} s={1.58}><Head face={{ skin: 's2', hair: 'k', do: 'wave', eyes: at === 'nose' ? 'wide' : 'open', mouth: 'grin' }} /></A>
      {done.map(k => <g key={k}><C x={AT[k][0]} y={AT[k][1]} r={5} f="g" /><L w={1.7} l="w" d={`M${AT[k][0] - 2.2} ${AT[k][1]}L${AT[k][0] - 0.5} ${AT[k][1] + 1.9}L${AT[k][0] + 2.4} ${AT[k][1] - 1.8}`} /></g>)}
      {at && <g><circle cx={AT[at][0]} cy={AT[at][1]} r="11" fill="none" stroke="#df3239" strokeWidth="2.4" className="hm-ring" /><C x={AT[at][0]} y={AT[at][1]} r={4.4} f="r" /></g>}
    </svg>
  );
}
export function Corps({ data }: Given) {
  const ex = data as Play<Data>, { rounds, pick, not } = ex.data;
  const g = useRounds(ex.id, ex.total), at = Math.min(g.at, ex.total - 1), r = rounds[at], last = g.bad.length ? pick[Number(g.bad[g.bad.length - 1])] : undefined;
  const done = rounds.slice(0, g.at + (g.won ? 1 : 0)), used = done.map(x => x.ok);
  return (
    <Rounded g={g} title={ex.title} how={ex.how} on="paper" className="hm-body" bravo="Corps et âme !" after={<div className="hm-body-end"><Patient done={rounds.map(x => x.at)} /></div>}>
      <div className="hm-body-in">
        <Patient at={g.won ? undefined : r.at} done={done.map(x => x.at)} />
        <ul>{pick.map((w, i) => { const bad = g.bad.includes(String(i)), out = used.includes(i); return <li key={w}><button type="button" data-c={i} lang="fr" disabled={bad || out} className={cx(bad && 'is-bad', out && 'is-ok')} onClick={() => { if (i === r.ok) g.win(r.say); else g.miss(i); }}>{typo(w)}</button></li>; })}</ul>
      </div>
      <div className="hm-says is-two" role="status">{g.won ? <><p className="hm-line"><b lang="fr"><Rich text={r.say.fr} /><Say text={r.say.fr} voice={r.say.v} /></b><small>{typo(r.say.en)}</small></p><p><Rich text={r.why} /></p></> : last ? <p><Rich text={`*${last}*: ${not[last] ?? 'another part of the body'}.`} /></p> : <p>What is the name of the red point?</p>}</div>
    </Rounded>
  );
}
