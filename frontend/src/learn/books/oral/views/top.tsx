// The top of a scene or of a theme, the index of a chapter, and the five
// questions of a theme.
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { Icon } from '../art/Icons';
import { sceneOf, scenes, STRUCTURE_PAGE, themeOf, themes, useProgress } from './look';

export const SAY = { tu: ['On se tutoie', 'say *tu*'], vous: ['On se vouvoie', 'say *vous*'] } as const;

export function Top({ arg }: Given) {
  const s = sceneOf(arg), t = themeOf(arg);
  const { title, n } = (s ?? t)!;
  return (
    <header className="bk-topic">
      <Icon id={arg} />
      <div>
        <p className="bk-kicker">{s ? `Scene ${n} of ${scenes().length}` : `Theme ${n} of ${themes().length}`}</p>
        <h3 lang="fr">{typo(title[0])}</h3>
        <p className="bk-topic-en">{typo(title[1])}</p>
        {s && <p className="bk-topic-tag"><span lang="fr">{SAY[s.reg][0]}</span> <small><Rich text={SAY[s.reg][1]} />. The examiner is {s.who[1]}.</small></p>}
      </div>
    </header>
  );
}

/** Every scene or theme of a chapter: its picture, its title, its page. Two on each line. */
export function Index({ arg, part = 0 }: Given) {
  const { go, pageOf } = useNav();
  const progress = useProgress();
  const of = arg === 'scenes' ? scenes().map(s => ({ id: s.id, title: s.title, reg: s.reg })) : themes().map(t => ({ id: t.id, title: t.title, reg: '' }));
  return (
    <ul className="bk-index">{of.slice(part * 2, part * 2 + 2).map(({ id, title, reg }) => (
      <li key={id}><button type="button" className={progress(id).done ? 'is-done' : ''} onClick={() => go(id)}>
        <Icon id={id} /><span><b lang="fr">{typo(title[0])}</b><small>{title[1]}{reg && <>, <i lang="fr">{reg}</i></>}</small></span><i>{pageOf(id)}</i>
      </button></li>
    ))}</ul>
  );
}

/** The frequent questions of a theme, with a quick argument for and against; one touch turns them into English. One question is a part: on a phone they can go on to the next page. */
export function Questions({ arg, part }: Given) {
  const t = themeOf(arg)!;
  const { go, pageOf } = useNav();
  const [en, turn] = useDraft(`questions/${arg}`, '');
  const both = (pair: [string, string]) => <span className="bk-both">{pair.map((x, i) => <span key={i} lang={i ? undefined : 'fr'} aria-hidden={(i === 1) !== !!en}>{typo(x)}</span>)}</span>;
  return (
    <section className="bk-questions">
      {!part && <header><h4 className="bk-sub">Frequent questions, for and against</h4><button type="button" className="bk-link" aria-pressed={!!en} onClick={() => turn(en ? '' : '1')}>{en ? 'Back to French' : 'In English'}</button></header>}
      <ol>{(part === undefined ? t.asks : t.asks.slice(part, part + 1)).map(a => (
        <li key={a.ask[0]}>
          <h5>{both(a.ask)}</h5>
          <button type="button" className="bk-link" title={`Structure ${a.best}, page ${pageOf(STRUCTURE_PAGE[a.best]) ?? ''}`} aria-label={`Suggested structure: ${a.best}`} onClick={() => go(STRUCTURE_PAGE[a.best])}>{a.best}</button>
          <p className="is-for"><i aria-label="For">+</i>{both(a.yes)}</p>
          <p className="is-against"><i aria-label="Against">−</i>{both(a.no)}</p>
        </li>
      ))}</ol>
      {(part ?? t.asks.length - 1) === t.asks.length - 1 && <p className="bk-small">The letter is a structure that suits the question. Touch it to see its page.</p>}
    </section>
  );
}
