// The seven families: Odette asks for a card, without saying the word. The reader gives it, out
// of a hand of cards where only the spelling shows; the picture comes when the card is given.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Portrait } from '../art/people';
import { BigWord, Card } from '../art/card';
import type { Said, Tone } from '../types';
import { cx, Held, Rounded, Say } from '../ui';
import type { Play } from './ask';

export interface HandCard { w: string; pic: string; sign: string; tone: Tone; /** What it is, in a few words. */ is: string }
interface Data { hand: HandCard[]; rounds: { ask: Said; ok: string }[] }

export function Demande({ data }: Given) {
  const ex = data as Play<Data>, { hand, rounds } = ex.data;
  const g = useRounds(ex.id, ex.total), at = Math.min(g.at, ex.total - 1), r = rounds[at];
  const last = g.bad.length ? hand[Number(g.bad[g.bad.length - 1])] : undefined, card = hand.find(h => h.pic === r.ok)!;
  const gone = rounds.slice(0, g.at + (g.won ? 1 : 0)).map(x => x.ok);
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="hm-ask" bravo="J’ai perdu !" after={<><div className="hm-ask-end"><Portrait who="odette" eyes="shut" mouth="sad" /></div><ul className="hm-row">{hand.filter(h => gone.includes(h.pic)).slice(0, 8).map((h, i) => <li key={i}><Card word={h.w} pic={h.pic} sign={h.sign} tone={h.tone} label={`${h.w}: ${h.is}`} /></li>)}</ul></>}>
      <div className="hm-ask-top">
        <Portrait who="odette" eyes={g.won ? 'shut' : last ? 'wide' : 'side'} mouth={g.won ? 'sad' : last ? 'o' : 'smirk'} />
        <p><i lang="fr">Odette</i><b lang="fr"><Held text={r.ask.fr}><Say text={r.ask.fr} voice={r.ask.v} /></Held></b><small>{typo(r.ask.en)}</small></p>
      </div>
      <div className="hm-ask-table">
        {g.won ? <div className="hm-given" key={at}><Card word={card.w} pic={card.pic} sign={card.sign} tone={card.tone} /></div> : <div className="hm-place" aria-hidden="true" />}
        <p role="status">{g.won ? <><b lang="fr">Voilà !</b> <span>{typo(card.is)}</span></> : last ? <><b lang="fr">Non, pas celle-là.</b> <span><Rich text={`*${last.w}*: ${last.is}.`} /></span></> : <span>Which of your cards is it?</span>}</p>
      </div>
      <ul className={`hm-hand n-${hand.length}`}>{hand.map((h, i) => { const out = gone.includes(h.pic); return (
        <li key={i}><button type="button" data-c={i} disabled={out} className={cx(out && 'is-gone', g.bad.includes(String(i)) && 'is-bad')} lang="fr" aria-label={`${h.w}, card ${i + 1}`} onClick={() => { if (h.pic === r.ok) g.win(); else g.miss(i); }}><Card word={h.w} sign={h.sign} tone={h.tone}><BigWord word={h.w} tone={h.tone} /></Card></button></li>
      ); })}</ul>
    </Rounded>
  );
}
