// One document (or recording) of a paper with its questions, in every state: to answer,
// answered, corrected. Shared by the exam rooms and the training.
import type { CSSProperties, ReactNode } from 'react';
import { CheckCircleFilled, CloseCircleFilled } from '@ant-design/icons';
import { imageUrl } from '../../categories';
import { Rich } from '../../player/common';
import { tx, type Lang } from '../../types';
import { DRILL_COPY } from '../drills/copy';
import { afterWord, errorParts } from '../drills/sentences';
import { useDigits } from '../drills/useDigits';
import { SERIES_COPY } from './copy';
import { DocView, Line } from './DocView';
import type { Correction, PaperItem, PaperQuestion, Picks } from './types';

const LETTERS = 'ABCDEFGH';

interface Base { lang: Lang; picks: Picks; fixes?: Record<number, Correction>; onPick: (no: number, k: number) => void; /** Number keys answer: one question alone on the screen. */ keys?: boolean }

const stateOf = (k: number, pick: number | undefined, fix: Correction | undefined) =>
  (fix ? (k === fix.answer ? 'is-right' : k === fix.pick ? 'is-wrong' : 'is-dim') : pick === k ? 'is-picked' : '');

function Why({ fix, lang }: { fix: Correction; lang: Lang }) {
  const c = SERIES_COPY[lang];
  return (
    <div className={`sx-why ${fix.ok ? 'is-ok' : 'is-no'}`} role="status">
      <strong>{fix.ok ? <CheckCircleFilled aria-hidden /> : <CloseCircleFilled aria-hidden />} {fix.ok ? c.right : c.wrong}{fix.fix && <span lang="fr"> → {fix.fix}</span>}</strong>
      <p><Rich text={fix.why} /></p>
    </div>
  );
}

function Prompt({ q, pick, lang }: { q: PaperQuestion; pick: number | undefined; lang: Lang }) {
  const c = SERIES_COPY[lang];
  if (q.task) {
    const [before, after] = (q.fr ?? '').split('___');
    return (
      <>
        <p className="sx-task">{tx(DRILL_COPY[lang].examTask[q.task], lang)}</p>
        {q.task !== 'error' && (
          <p className="dr-q-fr" lang="fr">
            {q.task === 'gap' && after !== undefined
              ? <>{before}<b className={`lx-gap${pick !== undefined ? ' is-filled' : ''}`}>{pick !== undefined ? q.options![pick] : '\u00a0'}</b>{pick !== undefined ? afterWord(q.options![pick], after) : after}</>
              : <Rich text={q.fr ?? ''} />}
          </p>
        )}
      </>
    );
  }
  const gap = /^\((\d+)\)$/.exec(q.q ?? '');
  if (gap) return <p className="sx-ask">{c.missingWord(gap[1])}</p>;
  return q.q ? <p className="sx-ask" lang="fr"><Line text={q.q} /></p> : null;
}

function Choices({ item, q, lang, pick, fix, onPick, keys }: { item: PaperItem; q: PaperQuestion; lang: Lang; pick: number | undefined; fix?: Correction; onPick: (k: number) => void; keys: boolean }) {
  const texts = q.options ?? fix?.options;
  const count = texts?.length ?? q.size ?? 0;
  useDigits(count, onPick, keys && !fix);
  if (q.task === 'error') {
    return (
      <p className="dr-q-fr is-error" lang="fr" role="radiogroup">
        {errorParts(q.fr ?? '').map((p, i) => (p.k < 0 ? <span key={i}>{p.part}</span> : (
          <button key={i} type="button" role="radio" aria-checked={pick === p.k} disabled={!!fix} className={stateOf(p.k, pick, fix)} onClick={() => onPick(p.k)}>
            {p.part}<small aria-hidden>{LETTERS[p.k]}</small>
          </button>
        )))}
      </p>
    );
  }
  // Choices that are only heard: their letters, then their text with the correction. The six drawings: always their letters.
  const drawn = !!item.picture && count === 6;
  const bare = drawn || (item.heard && !texts);
  return (
    <div className={`lx-options${bare ? ' sx-letters' : ''}${drawn ? ' is-drawn' : ''}`} role="radiogroup" lang="fr" aria-label={SERIES_COPY[lang].question(q.no)}>
      {Array.from({ length: count }, (_, k) => (
        <button key={k} type="button" role="radio" aria-checked={pick === k} disabled={!!fix} className={`lx-option ${stateOf(k, pick, fix)}`} onClick={() => onPick(k)}>
          <kbd aria-hidden={!bare}>{LETTERS[k]}</kbd>{texts && !drawn && <span>{texts[k]}</span>}
        </button>
      ))}
    </div>
  );
}

/** The picture of a question. Six drawings: on a phone each is shown on its own, with its letter under it (the drawn ones are too small). */
export function Scene({ id, item, small = false }: { id: string; item: PaperItem; small?: boolean }) {
  const six = (item.choices ?? item.qs[0].options)?.length === 6;
  const img = small && !six ? <img className="sx-scene is-small" src={imageUrl(id, 640)} alt="" width="640" height="360" loading="lazy" /> : <img className="sx-scene" src={imageUrl(id, 1200)} alt="" width="1200" height="675" loading={small ? 'lazy' : undefined} />;
  return six ? <div className={`sx-panel${small ? ' is-small' : ''}`} style={{ '--drawings': `url("${imageUrl(id, 1200)}")` } as CSSProperties}>{img}<span aria-hidden>{[...LETTERS.slice(0, 6)].map(l => <b key={l}>{l}</b>)}</span></div> : img;
}

/** Which one goes with each? Six documents and eight people, or little dialogues and the situations (or drawings) they fit. */
function Match({ item, only, lang, picks, fixes, onPick, media }: Base & { item: PaperItem; only?: Set<number>; media?: ReactNode }) {
  const c = SERIES_COPY[lang];
  const docs = item.doc?.kind === 'set' ? item.doc.docs : [];
  const people = item.choices ?? [];
  const taken = new Set(item.qs.map(q => picks[q.no]).filter(k => k !== undefined));
  return (
    <div className={`sx-item is-split is-match${item.sound ? ' is-heard-match' : ''}${item.sound && fixes ? ' is-told' : ''}`}>
      <div className="sx-side">
        {item.picture ? <Scene id={item.picture} item={item} /> : (
          <>
            <h3>{item.sound ? c.situations : c.people}</h3>
            <ul className="sx-people" lang="fr">
              {people.map((p, k) => <li key={k} className={taken.has(k) && !fixes ? 'is-taken' : ''}><b aria-hidden>{LETTERS[k]}</b><span>{p}</span></li>)}
            </ul>
          </>
        )}
        {media}
      </div>
      <div className="sx-main">
        {item.qs.map((q, i) => {
          if (only && !only.has(q.no)) return null;
          const fix = fixes?.[q.no];
          const title = docs[i]?.title ?? c.dialogue(i + 1);
          return (
            <article key={q.no} className="sx-doc is-small sx-pair">
              <h3><span>{q.no}</span> <span lang={docs[i] ? 'fr' : undefined}>{title}</span></h3>
              {docs[i]?.text && <p lang="fr"><Rich text={docs[i].text} /></p>}
              <div className="sx-pick" role="radiogroup" aria-label={item.sound ? title : c.chooseFor(title)}>
                {people.map((p, k) => (
                  <button key={k} type="button" role="radio" aria-checked={picks[q.no] === k} aria-label={`${LETTERS[k]}. ${p}`} title={p} disabled={!!fix}
                    className={stateOf(k, picks[q.no], fix)} onClick={() => onPick(q.no, k)}>{LETTERS[k]}</button>
                ))}
              </div>
              {fix && <Why fix={fix} lang={lang} />}
            </article>
          );
        })}
      </div>
    </div>
  );
}

interface Props extends Base {
  item: PaperItem;
  /** The questions to show (the missed ones); all of them when not set. */
  only?: Set<number>;
  /** What stands in the place of the document: the player, the state of the listening. */
  media?: ReactNode;
}

export function ItemView({ item, only, lang, picks, fixes, onPick, media, keys = false }: Props) {
  if (item.layout === 'match') return <Match {...{ item, only, lang, picks, fixes, onPick, media }} />;
  const c = SERIES_COPY[lang];
  const doc = item.sound ? undefined : item.doc;
  const questions = item.qs.filter(q => !only || only.has(q.no));
  const picture = item.picture && <Scene id={item.picture} item={item} />;
  const split = !!doc || !!item.picture;
  return (
    <div className={`sx-item${split ? ' is-split' : ''}${doc?.kind === 'set' ? ' is-set' : ''}`}>
      {split && <div className="sx-side">{doc && <DocView doc={doc} />}{picture}{item.picture && media}</div>}
      <div className="sx-main">
        {!item.picture && media}
        {questions.map(q => {
          const fix = fixes?.[q.no];
          return (
            <section key={q.no} className="sx-q" aria-label={c.question(q.no)}>
              <p className="sx-no">{c.question(q.no)}</p>
              <Prompt q={q} pick={picks[q.no]} lang={lang} />
              {item.heard && !fix && !q.q && <p className="sx-ask">{c.heardChoices}</p>}
              <Choices item={item} q={q} lang={lang} pick={picks[q.no]} fix={fix} onPick={k => onPick(q.no, k)} keys={keys && questions.length === 1} />
              {fix && <Why fix={fix} lang={lang} />}
            </section>
          );
        })}
      </div>
    </div>
  );
}
