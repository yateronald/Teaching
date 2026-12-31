// The words, drawn; and what one says beside what one hears.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { canSay, say, useSaying } from '../../inside/voice';
import { useDraft } from '../../store';
import { Thing } from '../art/things';
import type { Said, TalkData, WordsData } from '../types';
import { cx, Head, Page, saidOf, Say } from '../ui';

export function Words({ data, arg }: Given) {
  const d = data as WordsData, on = useSaying();
  const [bare, setBare] = useDraft(`${arg}/bare`, '');
  const [seen, setSeen] = useDraft(`${arg}/seen`, '');
  const list = seen.split(',');
  return (
    <Page className={cx('vy-words', `is-${d.look ?? 'index'}`, !!bare && 'is-bare')}>
      <Head fr={d.fr} en={d.en} />
      <ul>{d.words.map((w, i) => {
        const text = saidOf(w), heard = canSay(text, w.v);
        return (
          <li key={w.fr} className={d.look === 'tags' && w.fr.split(' ').some(x => x.length > 13) ? 'is-long' : undefined}><button type="button" className={cx(on === text && 'is-on', list.includes(String(i)) && 'is-seen')} aria-label={`${w.fr}: ${w.en}`} onClick={() => { if (bare && !list.includes(String(i))) setSeen([...list, i].join()); if (heard) void say(text, w.v); }}>
            <Thing id={w.pic} /><b lang="fr">{typo(w.fr)}</b><small>{typo(w.en)}</small>
          </button></li>
        );
      })}</ul>
      <div className="vy-buttons"><button type="button" className="vy-link" aria-pressed={!!bare} onClick={() => { setBare(bare ? '' : '1'); setSeen(''); }}>{bare ? 'Show all the words' : 'Hide the words, and test yourself'}</button></div>
    </Page>
  );
}

const Half = ({ s, side }: { s?: Said; side: 'you' | 'they' }) => (
  <div className={`is-${side}`}>{s && <><Say text={saidOf(s)} voice={s.v} /><p><span lang="fr"><Rich text={s.fr} /></span><small>{typo(s.en)}</small></p></>}</div>
);
/** A ticket with its stub: what you say on one side, what comes back on the other. */
export function Talk({ data, arg }: Given) {
  const d = data as TalkData;
  const [hide, setHide] = useDraft(`${arg}/hide`, '');
  const [you, they] = d.who ?? ['You say', 'You hear'];
  return (
    <Page className={cx('vy-talk', hide && `is-${hide}`)}>
      <Head fr={d.fr} en={d.en} />
      <div className="vy-coupon">
        <div className="vy-coupon-row is-head"><span>{you}</span><span>{they}</span></div>
        {d.rows.map((r, i) => <div className="vy-coupon-row" key={i}><Half s={r.you} side="you" /><Half s={r.they} side="they" /></div>)}
      </div>
      <div className="vy-buttons">
        <button type="button" className="vy-link" aria-pressed={hide === 'no-fr'} onClick={() => setHide(hide === 'no-fr' ? '' : 'no-fr')}>{hide === 'no-fr' ? 'Show your French' : 'Hide your French, and say it'}</button>
        <button type="button" className="vy-link" aria-pressed={hide === 'no-en'} onClick={() => setHide(hide === 'no-en' ? '' : 'no-en')}>{hide === 'no-en' ? 'Show the English' : 'Hide the English'}</button>
      </div>
    </Page>
  );
}

/** The examples of a page of grammar. */
export function SaidRows({ data }: Given) {
  const { rows } = data as { rows: Said[] };
  return <dl className="vy-said">{rows.map(r => <div key={r.fr}><dt lang="fr"><Rich text={r.fr} /></dt><dd>{typo(r.en)}</dd><Say text={saidOf(r)} voice={r.v} /></div>)}</dl>;
}
