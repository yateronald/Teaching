// The postcard: the picture shows exactly what is written, mistakes included. The reader chooses
// the right spelling, and the picture is put right.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Art, BigWord, Card } from '../art/card';
import { F, L, X } from '../art/ink';
import { TALL } from '../art/pics';
import type { Said } from '../types';
import { cx, Rounded, Say } from '../ui';
import type { Play } from './ask';

type Back = 'beach' | 'sea' | 'cliff' | 'table';
interface Data { rounds: { back: Back; /** What is written, and its picture; then the right picture. */ was: string; pics: [string, string]; before: string; after: string; pick: string[]; ok: number; why: string; said: Said }[] }
const Scenery = { beach: ['bl', 'yl'], sea: ['bl', 'b'], cliff: ['vl', 'g'], table: ['gl', 'w'] } as const;
/** The picture of a postcard, 300 by 168. */
export function Postcard({ back, pic }: { back: Back; pic: string }) {
  const [sky, low] = Scenery[back], tall = TALL.has(pic), y = back === 'cliff' ? 22 : back === 'sea' ? 40 : 42, h = tall ? 118 : 98, w = tall ? 91 : 98;
  return (
    <svg viewBox="0 0 300 168" className="hm-view" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <F d="M0 0H300V168H0Z" f={sky} />
      {back === 'table' ? <F d="M0 0H300V168H0Z" p="dw" /> : <><X d="M22 40Q14 38 18 30Q23 26 28 29Q32 18 44 21Q54 17 58 27Q68 25 70 33Q74 40 66 40Z" f="w" /><X d="M232 30Q226 28 230 22Q234 19 238 21Q242 13 250 16Q258 13 260 21Q268 20 269 26Q271 31 266 30Z" f="w" /></>}
      {back === 'cliff' && <><F d="M0 116H300V168H0Z" f="b" p="wv" /><L d="M0 116H300" /><X d="M-10 180V132Q60 104 110 118H200Q250 112 226 180Z" f="g" /><F d="M170 118H200Q250 112 226 180H180Q196 146 170 118Z" p="h" /></>}
      {back === 'beach' && <><F d="M0 74H300V120H0Z" f="b" p="wv" /><L d="M0 74H300" /><X d="M-10 112Q80 102 150 110T310 106V180H-10Z" f={low} /><X d="M96 60L86 158M204 60L214 158" f="n" l="od" w={4} /><X d="M92 66H208L202 146H98Z" f="g" p="st" /><X d="M88 62H212V68H88Z" f="o" /></>}
      {back === 'sea' && <><F d="M0 92H300V168H0Z" f={low} p="wv" /><L d="M0 92H300" /></>}
      {back === 'table' && <><X d="M-10 112H310V180H-10Z" f="w" /><F d="M0 112H300V168H0Z" p="ckr" /><X d="M78 134Q78 122 150 122T222 134Q222 148 150 148T78 134Z" f="w" /><L w={0.9} d="M96 134Q96 127 150 127T204 134" /></>}
      <svg x={150 - w / 2} y={tall ? y - 14 : y} width={w} height={h} viewBox={tall ? '-50 -65 100 130' : '0 0 100 100'} className="hm-pop" key={pic}><Art pic={pic} /></svg>
      {back === 'sea' && <><X d="M-10 134Q5 126 20 134T50 134T80 134T110 134T140 134T170 134T200 134T230 134T260 134T290 134T320 134V180H-10Z" f="bl" /><F d="M-10 140Q5 132 20 140T50 140T80 140T110 140T140 140T170 140T200 140T230 140T260 140T290 140T320 140V180H-10Z" f="b" p="wv" /></>}
    </svg>
  );
}
export function Carte({ data }: Given) {
  const ex = data as Play<Data>, { rounds } = ex.data;
  const g = useRounds(ex.id, ex.total), at = Math.min(g.at, ex.total - 1), r = rounds[at], last = g.bad.length ? r.pick[Number(g.bad[g.bad.length - 1])] : undefined;
  return (
    <Rounded g={g} title={ex.title} how={ex.how} on="tone" className="hm-post" bravo="Bons baisers de Port-Avel !" after={<ul className="hm-views">{rounds.slice(0, 4).map((x, i) => <li key={i}><Postcard back={x.back} pic={x.pics[1]} /></li>)}</ul>}>
      <div className="hm-postcard"><Postcard back={r.back} pic={r.pics[g.won ? 1 : 0]} />
        <p lang="fr">{typo(r.before)}{r.before && ' '}{g.won ? <b>{r.pick[r.ok]}</b> : <s>{r.was}</s>}{/^[.,]/.test(r.after) ? '' : ' '}{typo(r.after)}{g.won && <Say text={r.said.fr} voice={r.said.v} />}</p><small>{typo(r.said.en)}</small></div>
      <ul className="hm-three">{r.pick.map((w, i) => { const bad = g.bad.includes(String(i)); return <li key={w}><button type="button" data-c={i} lang="fr" aria-label={w} disabled={bad} className={cx(bad && 'is-bad', g.won && i === r.ok && 'is-ok')} onClick={() => { if (i === r.ok) g.win(r.said); else g.miss(i); }}><Card word={w} tone="k"><BigWord word={w} tone="k" /></Card></button></li>; })}</ul>
      <p className="hm-says" role="status">{g.won ? <Rich text={r.why} /> : last ? <Rich text={`Not *${last}*. Read the whole sentence again.`} /> : 'Which card puts the picture right?'}</p>
    </Rounded>
  );
}
