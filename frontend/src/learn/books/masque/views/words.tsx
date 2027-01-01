// Two words on a page, each in its small theatre: touch the mask, and it comes off.
import { useDraft } from '../../store';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Sign, Theatre } from '../art/words';
import type { Said, Word, WordsData } from '../types';
import { cx, Page, Say, Spoken } from '../ui';

const LOOKS = { full: 'It looks like', half: 'It looks like', twin: 'It looks like' };
const Line = ({ s }: { s: Said }) => <p className="mq-line"><span lang="fr"><Spoken s={s} /></span><small>{typo(s.en)}</small></p>;
function One({ w, side }: { w: Word; side: boolean }) {
  const [open, set] = useDraft(`mask/${w.id}`, '');
  return (
    <section className={cx('mq-word', side && 'is-flipped')}>
      <button type="button" className="mq-word-pic" aria-pressed={!!open} aria-label={open ? `Put the mask back on « ${w.fr} »` : `Take the mask off « ${w.fr} »`} onClick={() => set(open ? '' : '1')}><Theatre id={w.id} open={!!open} /></button>
      <div className="mq-word-name">
        <h4 lang="fr">{typo(w.fr)}<Say s={{ fr: w.fr, en: '', v: w.v }} /></h4>
        <p className="mq-word-like"><Sign kind={w.kind} /><span>{LOOKS[w.kind]} <i>{typo(w.like)}</i>.<br />It means</span></p>
        <p className="mq-word-means">{typo(w.means)}</p>
      </div>
      <div className="mq-word-more">
        <Line s={w.ex} />
        <p className="mq-word-other"><i>{typo(w.other.en)}</i><b lang="fr">{typo(w.other.fr)}</b></p>
        {w.other.ex && <Line s={w.other.ex} />}
      </div>
      <p className="mq-word-note"><Rich text={w.n} /></p>
    </section>
  );
}
export function Words({ data, arg }: Given) {
  const { list } = data as WordsData;
  return <Page of={arg} className="mq-words">{list.map((w, i) => <One key={w.id} w={w} side={!!(i % 2)} />)}</Page>;
}
