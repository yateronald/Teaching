// The machine: a verb goes in, and four levers say in which form « vendre » would stand there. The
// right one makes the wheels turn, and the verb comes out with its ending.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { A, C, F, L, Ty, Under, X } from '../art/ink';
import { cx, Rounded } from '../ui';
import type { Play } from './ask';

interface Data { pick: string[]; ends: string[]; rounds: { q: string; verb: string; out: string; en: string; ok: number; why: string }[] }
const Gear = ({ r, n, f }: { r: number; n: number; f: string }) => <><X d={`${Array.from({ length: n * 4 }, (_, i) => { const a = (i / (n * 4)) * Math.PI * 2, R = i % 4 < 2 ? r : r * 0.8; return `${i ? 'L' : 'M'}${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }).join('')}Z`} f={f} /><C r={r * 0.56} f="w" w={1} /><C r={r * 0.2} f="k" /><L w={1.6} d={`M0 ${-r * 0.56}V${r * 0.56}M${-r * 0.56} 0H${r * 0.56}`} /></>;
function Engine({ verb, out, on, last }: { verb: string; out?: string; on: boolean; last?: string }) {
  return (
    <svg viewBox="0 0 320 168" className={cx('hm-engine', on && 'is-on')} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <Under x={150} y={160} r={128} />
      <X d="M40 154H60V162H40ZM232 154H252V162H232Z" f="k" />
      {/* The hopper, and the verb that falls in */}
      <X d="M30 34H122L100 62H52Z" f="y" /><F d="M100 34H122L100 62H88Z" p="h" />
      <g key={`in ${verb}`} className="hm-falls"><X d="M34 6H118V30H34Z" f="w" /><Ty x={76} y={24} s={verb.length > 8 ? 16 : 19}>{verb}</Ty></g>
      <X d="M24 60H268V154H24Z" f="r" p="dw" /><X d="M24 60H268V70H24Z" f="rd" /><F d="M240 70H268V154H240Z" p="h" />
      <X d="M34 78H142V146H34Z" f="k" />
      <A x={70} y={112}><g className="hm-gear"><Gear r={27} n={10} f="y" /></g></A><A x={114} y={98}><g className="hm-gear is-back"><Gear r={18} n={8} f="b" /></g></A><A x={114} y={132}><g className="hm-gear"><Gear r={11} n={6} f="g" /></g></A>
      <C x={156} y={86} r={5} f={on ? 'g' : 'sl'} /><C x={156} y={102} r={5} f={last ? 'y' : 'sl'} />
      <X d="M172 78H232V114H172Z" f="w" /><Ty x={202} y={102} s={20}>{on ? 'oui' : last ? 'non' : '?'}</Ty><L w={2} l="k" d="M174 126H230M174 134H230M174 142H230" />
      <X d="M196 20H212V60H196Z" f="s" /><X d="M192 14H216V22H192Z" f="sd" />{on && <><C x={204} y={4} r={7} f="w" /><C x={218} y={-6} r={9} f="w" /></>}
      <X d="M262 84H300V94H262Z" f="k" />
      {out && <g key={`out ${out}`} className="hm-comes"><X d="M246 94H314V122L309 126L303 122L297 126L291 122L285 126L279 122L273 126L267 122L261 126L255 122L250 126L246 122Z" f="w" /><Ty x={280} y={113} s={out.length > 8 ? 12 : out.length > 6 ? 14 : 17} f="g">{out}</Ty></g>}
    </svg>
  );
}
export function Machine({ data }: Given) {
  const ex = data as Play<Data>, { pick, ends, rounds } = ex.data;
  const g = useRounds(ex.id, ex.total), r = rounds[Math.min(g.at, ex.total - 1)], last = g.bad.length ? pick[Number(g.bad[g.bad.length - 1])] : undefined, [a, b = ''] = r.q.split('___');
  return (
    <Rounded g={g} title={ex.title} how={ex.how} on="paper" className="hm-machine" bravo="Ça tourne !" after={<Engine verb="aimer" out="aimé" on />}>
      <Engine verb={r.verb} out={g.won ? r.out : undefined} on={g.won} last={last} />
      <div className="hm-ask-one"><p lang="fr">{typo(a)}{g.won ? <b>{typo(r.out)}</b> : last ? <s>{typo(a ? last : last[0].toUpperCase() + last.slice(1))}</s> : <i className="hm-hole" />}{typo(b)}</p><small>{typo(r.en)}</small></div>
      <ul className="hm-levers">{pick.map((w, i) => { const bad = g.bad.includes(String(i)); return <li key={w}><button type="button" data-c={i} disabled={bad} className={cx(bad && 'is-bad', g.won && i === r.ok && 'is-ok')} onClick={() => { if (i === r.ok) g.win(); else g.miss(i); }}><b lang="fr">{w}</b><small lang="fr">{ends[i]}</small></button></li>; })}</ul>
      <p className="hm-says" role="status">{g.won ? <Rich text={r.why} /> : last ? <Rich text={`With *${last}*, the sentence falls down. Pull another lever.`} /> : 'Which form of *vendre* could stand in the gap?'.split('*').map((x, i) => i % 2 ? <i key={i} lang="fr">{x}</i> : x)}</p>
    </Rounded>
  );
}
