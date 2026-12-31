// 9. The mirror that lies: it shows a word, and pretends that what is in it is the contrary.
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { Cat, L, O, P, Pic, R } from '../art/kit';
import type { Twin } from '../types';
import { cx, GameFrame } from '../ui';
import type { Play } from '.';
import { Options, Tell } from './parts';

interface Data { rounds: { word: string; en: string; other: string; otherEn: string; ok: number; why: string; options: string[]; say: Twin }[] }
/** `state`: 0, nothing said yet; 1, the mirror told the truth; 2, it lied, and it cracks. */
const Glass = ({ state }: { state: 0 | 1 | 2 }) => (
  <>
    <R x={-60} y={-40} w={420} h={260} f="#eef1fb" /><R x={-60} y={150} w={420} h={60} f="r" /><R x={-60} y={146} w={420} h={6} f="w" />
    <O x={212} y={166} r={58} ry={8} f="#00000022" /><P d="M162 168L172 146H252L262 168Z" f="#8a5a2c" />
    <R x={142} y={2} w={140} h={148} r={70} f="y" /><R x={149} y={9} w={126} h={134} r={63} f="#36438c" /><O x={212} y={0} r={8} f="t" />
    <Cat x={212} y={132} s={0.94} side="d" flip /><Cat x={62} y={164} s={0.94} side="w" />
    {state === 1 && <L d="M166 40Q172 24 188 18M168 54Q168 50 169 47" s="w" w={4} />}
    {state === 2 && <g className="jn-g-crack"><P d="M250 30L226 50L238 66L206 78L220 98L190 112L196 136L214 116L206 102L236 84L226 74L252 60L240 52Z" f="#eef1fb" /><L d="M226 50L196 40M206 78L176 72M220 98L252 110M238 66L262 74" s="#eef1fb" w={2} /></g>}
  </>
);
export function Miroir({ ex }: { ex: Play }) {
  const { rounds } = ex.data as Data, g = useRounds(ex.id, ex.total), i = Math.min(g.at, rounds.length - 1), r = rounds[i];
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="jn-g-glass" after={<ul className="jn-g-made" lang="fr">{rounds.map(x => <li key={x.word}><span>{x.word}</span><b>{x.ok ? <s>{x.other}</s> : x.other}</b></li>)}</ul>}>
      <div className="jn-g-wide jn-g-glass-art">
        <Pic view="0 -6 300 190" at="xMidYMid slice"><Glass state={g.won ? (r.ok ? 2 : 1) : 0} /></Pic>
        <p className="jn-g-front" lang="fr">{typo(r.word)}</p><p className={cx('jn-g-back', g.won && !!r.ok && 'is-false')} lang="fr">{typo(r.other)}</p>
      </div>
      <p className="jn-g-means"><span>{r.en}</span><span>{g.won ? r.otherEn : ''}</span></p>
      <Options g={g} list={r.options} ok={r.ok} win={r.say} label="Does the mirror tell the truth?" />
      <Tell text={g.won ? r.why : g.bad.length ? 'Not so fast. Take the first letters away, and think of the meaning.' : 'What do you think?'} />
    </GameFrame>
  );
}
