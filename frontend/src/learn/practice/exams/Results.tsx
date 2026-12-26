// The end of a series: the score as the exam gives it, the levels, and every question with
// its explanation and what was read or heard.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightOutlined, CheckCircleFilled, CloseCircleFilled, ReloadOutlined, RetweetOutlined } from '@ant-design/icons';
import { LoginTrackReminder } from '../../account/LoginTrackReminder';
import { Rich } from '../../player/common';
import { ScoreRing } from '../../player/EndScreen';
import { LevelChip } from '../../shell';
import type { Lang } from '../../types';
import { errorParts } from '../drills/sentences';
import { timeText } from '../drills/score';
import { SERIES_COPY } from './copy';
import { DocView, Line } from './DocView';
import { Heard } from './Heard';
import { Scene } from './ItemView';
import { say, seriesPath } from './meta';
import { shareOf } from './names';
import { Sound } from './Sound';
import type { Correction, DictationPaper, Marked, MarkedText, PaperItem, PaperQuestion, QuestionPaper, Score, SeriesMeta } from './types';

const decimal = (n: number, lang: Lang) => (lang === 'fr' ? String(n).replace('.', ',') : String(n));

function Head({ lang, share, title, children, actions }: { lang: Lang; share: number; title: string; children: ReactNode; actions: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0 }); }, []);
  return (
    <div className="dr-end-head" data-lang={lang}>
      <ScoreRing score={share} size={124} />
      <div>
        <h2 ref={ref} tabIndex={-1}>{title}</h2>
        {children}
        <div className="dr-end-do">{actions}</div>
      </div>
    </div>
  );
}

function ScoreLines({ score, lang }: { score: Score; lang: Lang }) {
  const c = SERIES_COPY[lang];
  if (score.kind === 'tcf') {
    return (
      <>
        <p className="sx-score"><b>{score.points}</b> {c.outOf(score.max)}{' · '}{score.cefr ? c.tcfLevel(score.cefr) : c.tcfUnder}{score.nclc ? ` · ${c.tcfNclc(String(score.nclc))}` : ''}</p>
        <p className="sx-small">{c.tcfNote}</p>
      </>
    );
  }
  return (
    <>
      <p className="sx-score"><b>{decimal(score.points, lang)}</b> {c.outOf(score.max)}</p>
      {score.kind === 'delf' && <p className="sx-small">{c.delfNote(score.least)}</p>}
    </>
  );
}

function Bars({ title, rows, words }: { title: string; /** The labels are words, not levels: they need room. */ words?: boolean; rows: { label: ReactNode; key: string; got: number; of: number }[] }) {
  return (
    <div className="dr-end-part">
      <h3>{title}</h3>
      <ul className={`dr-levels sx-bars${words ? ' is-words' : ''}`}>
        {rows.map(x => <li key={x.key}><span className="sx-bar-label">{x.label}</span><span aria-hidden><i style={{ width: `${(x.got / x.of) * 100}%` }} /></span><b>{x.got}/{x.of}</b></li>)}
      </ul>
    </div>
  );
}

const LETTERS = 'ABCDEFGH';
function choice(item: PaperItem, q: PaperQuestion, fix: Correction, k: number | null) {
  if (k === null) return null;
  // « Image B » says its letter itself.
  if (item.layout === 'match') return item.picture ? item.choices?.[k] : `${LETTERS[k]}. ${item.choices?.[k] ?? ''}`;
  return (q.options ?? fix.options)?.[k] ?? LETTERS[k];
}
/** The question as one line of the correction. */
function Asked({ item, q, index, dialogue }: { item: PaperItem; q: PaperQuestion; index: number; dialogue: (n: number) => string }) {
  if (item.layout === 'match') return <>{item.doc?.kind === 'set' ? item.doc.docs[index]?.title : dialogue(index + 1)}</>;
  if (q.task === 'error') return <>{errorParts(q.fr ?? '').map((p, i) => (p.k < 0 ? <span key={i}>{p.part}</span> : <u key={i}>{p.part}</u>))}</>;
  if (q.fr) return <Rich text={q.fr.replace('___', ' … ')} />;
  return q.q ? <Line text={q.q} /> : null;
}

interface Common { lang: Lang; meta: SeriesMeta; next?: SeriesMeta; onRestart: () => void }

export function Results({ paper, result, seconds, late, trained, lang, next, onRedo, onRestart }: Common & {
  paper: QuestionPaper; result: Marked; seconds: number; late: boolean; /** After a training: no exam score. */ trained: boolean; onRedo: (only: Set<number>) => void;
}) {
  const c = SERIES_COPY[lang];
  const colon = lang === 'fr' ? '\u00a0:' : ':';
  // When the exam only counts the right answers, the score has already said how many.
  const count = result.score?.kind === 'count' ? '' : c.rightCount(result.got, result.of);
  const missed = result.questions.filter(q => !q.ok);
  const [filter, setFilter] = useState<'all' | 'missed'>(missed.length ? 'missed' : 'all');
  const fixes = new Map(result.questions.map(q => [q.no, q]));
  const share = shareOf(result);
  const review = [...new Set(missed.map(q => q.point).filter((x): x is string => !!x))];
  const parts = paper.parts.map((p, i) => {
    const rows = p.items.flatMap(it => it.qs).map(q => fixes.get(q.no)).filter((x): x is Correction => !!x);
    return { key: String(i), label: say(p.title, lang), got: rows.filter(r => r.ok).length, of: rows.length };
  }).filter(x => x.of);
  // When each level is found in one part only (TCF listening), the bars of the parts say the same thing again.
  const repeats = result.levels.length > 1 && result.levels.every(x => paper.parts.filter(p => p.items.some(it => it.level === x.level)).length === 1);
  return (
    <section className="dr-panel dr-end sx-end">
      <Head lang={lang} share={share} title={trained ? c.trainingDone : c.resultTitle}
        actions={(
          <>
            {missed.length > 0 && <button type="button" className="lp-btn lp-btn-primary" onClick={() => onRedo(new Set(missed.map(q => q.no)))}><RetweetOutlined aria-hidden /> {c.redo}</button>}
            {next && <Link to={seriesPath(next, lang)} className={`lp-btn ${missed.length ? 'lp-btn-ghost' : 'lp-btn-primary'}`}>{c.nextSeries} <ArrowRightOutlined aria-hidden /></Link>}
            <button type="button" className="lx-link" onClick={onRestart}><ReloadOutlined aria-hidden /> {c.restart}</button>
          </>
        )}>
        {result.score && <ScoreLines score={result.score} lang={lang} />}
        <p>{[count, seconds ? c.time(timeText(seconds, lang)) : ''].filter(Boolean).join(' · ')}</p>
        {late && <p className="sx-small">{c.timeUp}</p>}
      </Head>

      {result.levels.length > 1 && <Bars title={c.byLevel} rows={result.levels.map(x => ({ key: x.level, label: <LevelChip level={x.level} size="sm" />, got: x.got, of: x.of }))} />}
      {parts.length > 1 && !trained && !repeats && <Bars title={c.byPart} rows={parts} words />}
      {review.length > 0 && <div className="dr-end-part"><h3>{c.toReview}</h3><ul className="dr-points sx-points">{review.map(p => <li key={p}>{p}</li>)}</ul></div>}

      <div className="dr-end-part">
        <div className="sx-fix-head">
          <h3>{c.corrections}</h3>
          {missed.length > 0 && missed.length < result.questions.length && (
            <div className="dr-formats" role="group" aria-label={c.corrections}>
              {(['missed', 'all'] as const).map(f => <button key={f} type="button" className={filter === f ? 'is-on' : ''} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f === 'all' ? c.all : c.mistakes(missed.length)}</button>)}
            </div>
          )}
        </div>
        {!missed.length && <p className="dr-perfect">{c.noMistake}</p>}
        <div className="sx-fixes">
          {paper.parts.flatMap(p => p.items).map(item => {
            const shown = item.qs.map((q, index) => ({ q, index, fix: fixes.get(q.no) })).filter(x => x.fix && (filter === 'all' || !x.fix.ok));
            if (!shown.length) return null;
            const heard = result.heard[item.qs[0].no];
            return (
              <article key={item.qs[0].no} className="sx-fix">
                {item.picture && <Scene id={item.picture} item={item} small />}
                {item.sound && <Sound sound={item.sound} lang={lang} small />}
                {heard && heard.lines.length > 0 && <Heard heard={heard} lang={lang} />}
                {!item.sound && item.doc && <details className="sx-heard"><summary>{c.seeDocument}</summary><DocView doc={item.doc} /></details>}
                <ul>
                  {shown.map(({ q, index, fix }) => fix && (
                    <li key={q.no} className={fix.ok ? 'is-ok' : 'is-no'}>
                      <p className="sx-fix-q">{fix.ok ? <CheckCircleFilled aria-label={c.right} /> : <CloseCircleFilled aria-label={c.wrong} />} <span>{q.no}.</span> <b lang="fr"><Asked item={item} q={q} index={index} dialogue={c.dialogue} /></b></p>
                      {!fix.ok && <p>{c.yourAnswer}{colon} <span className="sx-yours" lang={fix.pick === null ? undefined : 'fr'}>{choice(item, q, fix, fix.pick) ?? c.noAnswer}</span></p>}
                      <p>{c.rightAnswer}{colon} <b className="sx-good" lang="fr">{choice(item, q, fix, fix.answer)}{fix.fix ? ` → ${fix.fix}` : ''}</b></p>
                      <p className="sx-because"><Rich text={fix.why} /></p>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
      <LoginTrackReminder lang={lang} context="practice" variant="compact" />
    </section>
  );
}

export function DictationResults({ paper, result, seconds, late, lang, next, onRestart }: Common & { paper: DictationPaper; result: MarkedText; seconds: number; late: boolean }) {
  const c = SERIES_COPY[lang];
  const { marks } = result;
  const kinds = (['accent', 'wrong', 'missing', 'extra'] as const).filter(k => result.tokens.some(t => t.status === k));
  return (
    <section className="dr-panel dr-end sx-end">
      <Head lang={lang} share={shareOf(result)} title={c.resultTitle}
        actions={(
          <>
            {next && <Link to={seriesPath(next, lang)} className="lp-btn lp-btn-primary">{c.nextSeries} <ArrowRightOutlined aria-hidden /></Link>}
            <button type="button" className="lx-link" onClick={onRestart}><ReloadOutlined aria-hidden /> {c.restart}</button>
          </>
        )}>
        <ScoreLines score={result.score} lang={lang} />
        <p>{c.marksLine(marks.right, marks.words)}{seconds ? ` · ${c.time(timeText(seconds, lang))}` : ''}</p>
        {late && <p className="sx-small">{c.timeUp}</p>}
      </Head>
      <div className="dr-end-part">
        <h3>{c.yourDictation}</h3>
        {kinds.length > 0 && <ul className="sx-legend">{kinds.map(k => <li key={k} className={`is-${k}`}><i aria-hidden />{c.legend[k]}</li>)}</ul>}
        <p className="sx-marked" lang="fr">
          {result.tokens.map((t, i) => (
            <span key={i} className={`is-${t.status}`}>
              {t.status !== 'ok' && t.typed && <s>{t.typed}</s>}{t.status !== 'ok' && t.typed && t.expected ? ' ' : ''}{t.expected && (t.status === 'ok' ? t.expected : <b>{t.expected}</b>)}{' '}
            </span>
          ))}
        </p>
      </div>
      <div className="dr-end-part">
        <h3>{c.fullText}</h3>
        <Sound sound={paper.sound.full} lang={lang} small />
        <p className="sx-dictated" lang="fr">{result.text}</p>
      </div>
      <div className="dr-end-part">
        <h3>{c.traps}</h3>
        <dl className="sx-traps">{result.traps.map(t => <div key={t.word}><dt lang="fr">{t.word}</dt><dd><Rich text={t.why} /></dd></div>)}</dl>
      </div>
      <LoginTrackReminder lang={lang} context="practice" variant="compact" />
    </section>
  );
}
