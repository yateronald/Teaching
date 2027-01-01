// A clue: what does the French say, and who, among the eight guests, cannot be the thief?
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { O, P, S } from '../art/kit';
import { GUESTS, GuestFigure, type Guest } from '../art/people';
import type { ClueData } from '../types';
import { cx, GameFrame, Spoken } from '../ui';
import { Shadow } from '../art/scenes/small';
import { Bust, NAMES } from '../views/pages';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
export const TITLES: Record<Guest, string> = { theiere: 'Mme Théière', carpe: 'M. Carpe', lune: 'Mlle Lune', coq: 'le colonel Coq', hibou: 'le Dr Hibou', zebre: 'M. Zèbre', citron: 'Mme Citron', renard: 'M. Renard' };
/** An armchair: the one who sits in it is drawn over it, and it has to be seen that she sits. */
const Chair = () => (
  <>
    <P d="M-66 -28H-54V-6H-68ZM54 -28H66L68 -6H54Z" f="d" />
    <S d="M-64 -270Q-58 -312 0 -316Q58 -312 64 -270L58 -110H-58Z" f="x" /><P d="M-53 -266Q-48 -300 0 -304Q48 -300 53 -266L48 -110H-48Z" f="v" /><P d="M0 -304Q48 -300 53 -266L48 -110H0Z" f="q" />
    <O x={-28} y={-262} r={3} f="l" /><O x={28} y={-262} r={3} f="l" /><O x={0} y={-276} r={3} f="l" />
    <S d="M-78 -168Q-78 -184 -64 -184Q-50 -184 -50 -168V-26H-78Z" f="x" /><S d="M78 -168Q78 -184 64 -184Q50 -184 50 -168V-26H78Z" f="d" /><P d="M-72 -160H-56V-34H-72Z" f="v" /><P d="M72 -160H56V-34H72Z" f="q" />
  </>
);
/** The eight guests in two rows. `gone`: those who are no longer suspects; without `pick`, it is only a picture. */
export const Lineup = ({ gone, bad = [], won, pick }: { gone: string[]; bad?: string[]; won?: string; pick?: (who: Guest) => void }) => (
  <div className={cx('mq-lineup', !pick && 'is-after')} role="group" aria-label="The eight guests">{GUESTS.map(who => {
    const out = gone.includes(who), sit = who === 'theiere';
    const pic = <><svg viewBox={who === 'zebre' ? '-88 -350 176 362' : '-84 -350 168 362'} aria-hidden="true">{sit ? <g transform="translate(0 58)"><g transform="translate(0 -52)"><Chair /></g><GuestFigure who={who} sit /></g> : <GuestFigure who={who} />}</svg><span lang="fr">{typo(TITLES[who])}</span></>;
    return !pick || out ? <div key={who} className={cx(out && 'is-gone')}>{pic}</div> : <button key={who} type="button" className={cx(bad.includes(who) && 'is-bad', won === who && 'is-won')} onClick={() => pick(who)}>{pic}</button>;
  })}</div>
);
export function Clue({ data }: Given) {
  const ex = data as Play, d = ex.data as ClueData;
  const g = useRounds(ex.id, 2);
  const Quote = ({ en }: { en?: boolean }) => <blockquote className="mq-clue-quote"><Bust who={d.who} mood="doubt" /><div><p lang="fr"><Spoken s={{ ...d.line, fr: `« ${d.line.fr} »`, say: d.line.fr }} /></p>{en && <small>{typo(d.options[d.ok])}</small>}<cite>{NAMES[d.who]}</cite></div></blockquote>;
  return (
    <GameFrame g={g} of={ex.id} title={ex.title} how={g.at === 0 ? ex.how : undefined} bravo="Un suspect de moins !" className="mq-clue" after={<><Lineup gone={[...d.gone, d.out]} /><p className="mq-clue-proof"><Rich text={d.proof} /></p></>}>
      <Quote en={g.at > 0} />
      {g.at === 0 ? (
        <>
          <Shadow />
          <p className="mq-clue-ask">What does {NAMES[d.who]} say?</p>
          <div className="mq-options" role="group" aria-label="What it means">{d.options.map((o, i) => <button key={o} type="button" className={cx(g.bad.includes(String(i)) && 'is-bad', g.won && i === d.ok && 'is-won')} onClick={() => (i === d.ok ? void g.win(d.line) : g.miss(i))}>{typo(o)}</button>)}</div>
          <Tell bad={!g.won && g.bad.length > 0} text={g.won ? d.why : g.bad.length ? 'Not quite. One word in the sentence is a false friend.' : 'A clue is worth something only if it is understood.'} />
        </>
      ) : <><p className="mq-clue-ask">{typo(d.ask)}</p><Lineup gone={d.gone} bad={g.bad} won={g.won ? d.out : undefined} pick={who => (who === d.out ? void g.win() : g.miss(who))} /><Tell bad={!g.won && g.bad.length > 0} text={g.won ? d.proof : g.bad.length ? 'This one does what the sentence says, and is still a suspect.' : d.why} /></>}
    </GameFrame>
  );
}
