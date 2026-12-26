// One series: what it is and how it works, then the exam or the training full screen, then the
// result. The paper comes from the server without its answers; the server marks it.
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftOutlined, CheckOutlined, ClockCircleOutlined, LoadingOutlined } from '@ant-design/icons';
import { AccessGate } from '../../account/AccessGate';
import { canOpen } from '../../access';
import type { ApiError } from '../../account/api';
import { effectiveLevel, useAccount } from '../../account/store';
import { chime, stop } from '../../audio';
import { imageUrl } from '../../categories';
import { absoluteMediaUrl } from '../../mediaUrl';
import { minutesText } from '../../minutes';
import { hubPath } from '../../paths';
import { Overlay, useScrollLock } from '../../pages/LessonPage';
import { celebrate } from '../../player/EndScreen';
import { recordPracticeActivity } from '../../progress';
import { Crumbs, LearnShell, LevelChip } from '../../shell';
import { LEVELS, tx, type Lang } from '../../types';
import { UI } from '../../ui';
import { trackLearning } from '../../../utils/siteAnalytics';
import { P } from '../copy';
import { pctOf, readDrills, saveDrill } from '../drills/store';
import { SKILLS, practicePath, skillPath } from '../meta';
import { handIn, handInText, usePaper } from './api';
import { SERIES_COPY } from './copy';
import { DictationRoom } from './DictationRoom';
import { ListeningRoom } from './ListeningRoom';
import { coverKey, levelsOf, say, seriesListPath, seriesOf, seriesPath } from './meta';
import { seriesTitle, shareOf, sizeText } from './names';
import { PaperRoom } from './PaperRoom';
import { DictationResults, Results } from './Results';
import { SeriesCard } from './SeriesCard';
import { TrainRoom, type Trained } from './TrainRoom';
import type { DictationPaper, Marked, MarkedText, Picks, QuestionPaper, Score, SeriesMeta } from './types';

type Phase = 'page' | 'exam' | 'train' | 'sending' | 'failed' | 'done';
/** What the learner's record keeps: whole numbers, the score as the exam counts it. */
const kept = (r: { got: number; of: number; score?: Score }) => (r.score && (r.score.kind === 'delf' || r.score.kind === 'dictation') ? { got: Math.round(r.score.points * 2), of: r.score.max * 2 } : { got: r.got, of: r.of });

export function SeriesPage({ lang, meta }: { lang: Lang; meta: SeriesMeta }) {
  const c = SERIES_COPY[lang];
  const list = c.list[meta.skill];
  const account = useAccount();
  const known = account.status !== 'unknown';
  const entitled = known && canOpen(effectiveLevel(account), meta.tier);
  const { paper, error, retry } = usePaper(meta.id, entitled);
  // The server decides: a session that has just ended is asked to sign in, not to check its connection.
  const allowed = entitled && error?.code !== 'SIGN_IN' && error?.code !== 'PREMIUM';
  const [phase, setPhase] = useState<Phase>('page');
  const [only, setOnly] = useState<Set<number> | undefined>();
  const [marked, setMarked] = useState<Marked | null>(null);
  const [text, setText] = useState<MarkedText | null>(null);
  const [trained, setTrained] = useState(false);
  const [end, setEnd] = useState({ seconds: 0, late: false });
  const [signedOut, setSignedOut] = useState(false);
  const started = useRef(0);
  const sent = useRef<Picks | string>({});
  const room = phase !== 'page' && phase !== 'done';
  useScrollLock(room);

  const title = seriesTitle(meta, lang);
  const href = seriesPath(meta, lang);
  const area = SKILLS.find(x => x.id === meta.skill)!;
  const best = readDrills()[meta.id];
  const all = seriesOf(meta.skill);
  const others = useMemo(() => {
    const i = all.findIndex(x => x.id === meta.id);
    return [...all.slice(i + 1), ...all.slice(0, i)];
  }, [all, meta.id]);
  const next = others.find(x => canOpen(effectiveLevel(account), x.tier) && !readDrills()[x.id]) ?? others[0];

  const open = (mode: 'exam' | 'train', missed?: Set<number>) => {
    stop();
    started.current = Date.now();
    setOnly(missed);
    setPhase(mode);
    if (!missed) trackLearning({ kind: 'lesson', action: 'start', course: `practice-${meta.skill}`, item: meta.id, title: tx(area.name, lang), itemTitle: title });
  };
  const quit = () => setPhase(marked || text ? 'done' : 'page');
  const close = (result: { got: number; of: number; score?: Score }, wasTraining: boolean) => {
    setPhase('done');
    chime('done');
    if (shareOf(result) >= 0.85) void celebrate();
    // The mistakes worked on again are for learning: only a whole series counts.
    if (only) return;
    const { got, of } = kept(result);
    const better = !wasTraining && saveDrill(meta.id, got, of);
    // An empty paper earns nothing; the big reward is for a real try.
    const xp = !got ? 0 : better && shareOf(result) >= 0.3 ? 40 : 10;
    recordPracticeActivity(
      { id: meta.id, kind: 'drill', title, subtitle: levelsOf(meta), path: href, score: got, maxScore: of, pct: pctOf({ got, of }), xp },
      xp,
      { path: href, title, course: tx(area.name, lang), at: Date.now() },
    );
    trackLearning({ kind: 'lesson', action: 'finish', course: `practice-${meta.skill}`, item: meta.id, score: shareOf(result), passed: shareOf(result) >= 0.5, title: tx(area.name, lang), itemTitle: title });
  };

  const send = async (answers: Picks | string) => {
    sent.current = answers;
    setPhase('sending');
    try {
      if (typeof answers === 'string') {
        const r = await handInText(meta.id, answers, lang);
        setText(r);
        close(r, false);
      } else {
        const r = await handIn(meta.id, answers, lang);
        setMarked(r);
        setTrained(false);
        close(r, false);
      }
    } catch (e) {
      setSignedOut((e as ApiError).code === 'SIGN_IN');
      setPhase('failed');
    }
  };
  const finish = (answers: Picks | string, late: boolean) => {
    setEnd({ seconds: Math.round((Date.now() - started.current) / 1000), late });
    void send(answers);
  };
  const finishTraining = ({ rows, heard }: Trained) => {
    const levels = LEVELS.map(level => ({ level, of: rows.filter(r => r.level === level).length, got: rows.filter(r => r.level === level && r.ok).length })).filter(x => x.of);
    const r: Marked = { got: rows.filter(x => x.ok).length, of: rows.length, levels, questions: rows, heard };
    setEnd({ seconds: Math.round((Date.now() - started.current) / 1000), late: false });
    setMarked(r);
    setTrained(true);
    close(r, true);
  };

  const questions = paper && paper.skill !== 'dictation' ? paper as QuestionPaper : null;
  const dictation = paper?.skill === 'dictation' ? paper as DictationPaper : null;
  const cover = coverKey(meta);
  const facts = [sizeText(meta, lang), minutesText(Math.round(meta.seconds / 60), lang), best ? c.best(pctOf(best)) : ''].filter(Boolean).join(' · ');

  return (
    <LearnShell lang={lang} alternates={{ en: seriesListPath(meta.skill, 'en'), fr: seriesListPath(meta.skill, 'fr') }}
      seo={{ title: list.metaTitle, description: list.metaDescription, path: seriesListPath(meta.skill, lang), image: absoluteMediaUrl(imageUrl(cover)) }}>
      <div className="dr-page">
        <div className="lp-wrap">
          <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [P[lang].crumb, practicePath(lang)], [tx(area.name, lang), skillPath(area, lang)], [c.crumb, seriesListPath(meta.skill, lang)], [title]]} />
          <Link to={seriesListPath(meta.skill, lang)} className="dr-back"><ArrowLeftOutlined aria-hidden /> {list.back}</Link>

          {phase === 'done' && questions && marked ? (
            <Results key={end.seconds} paper={questions} result={marked} seconds={end.seconds} late={end.late} trained={trained} lang={lang} meta={meta} next={next}
              onRedo={missed => open('train', missed)} onRestart={() => { setMarked(null); setPhase('page'); window.scrollTo({ top: 0 }); }} />
          ) : phase === 'done' && dictation && text ? (
            <DictationResults paper={dictation} result={text} seconds={end.seconds} late={end.late} lang={lang} meta={meta} next={next} onRestart={() => { setText(null); setPhase('page'); window.scrollTo({ top: 0 }); }} />
          ) : (
            <>
              <header className="dr-head">
                <figure><img src={imageUrl(cover, 1200)} srcSet={`${imageUrl(cover, 640)} 640w, ${imageUrl(cover, 1200)} 1200w`} sizes="(min-width: 900px) 520px, calc(100vw - 36px)" alt="" width="1200" height="675" /></figure>
                <div>
                  <p className="dr-kicker"><LevelChip level={levelsOf(meta)} size="sm" /> {tx(area.name, lang)}</p>
                  <h1>{title}</h1>
                  <p>{tx(meta.theme, lang)}</p>
                  <p className="dr-facts">{facts}</p>
                  {!allowed ? null : paper ? (
                    <>
                      <div className="dr-start">
                        <button type="button" className="lp-btn lp-btn-primary" onClick={() => open('exam')}><ClockCircleOutlined aria-hidden /> {c.startExam}</button>
                        <button type="button" className="lp-btn lp-btn-ghost" onClick={() => open('train')}>{c.startTraining}</button>
                      </div>
                      <p className="sx-how">{c.examHow}<br />{meta.skill === 'dictation' ? c.trainingDictation : c.trainingHow}</p>
                    </>
                  ) : error ? (
                    <div className="dr-start sx-trouble" role="alert"><p>{error.code === 'TOO_MANY' ? c.tooMany : c.failed}</p><button type="button" className="lp-btn lp-btn-ghost" onClick={retry}>{c.retry}</button></div>
                  ) : <p className="dr-wait" role="status"><LoadingOutlined aria-hidden /> {c.opening}</p>}
                </div>
              </header>
              {known && !allowed && <AccessGate lang={lang} tier={meta.tier} kind="item" next={href} />}
              <div className={`dr-body${questions && questions.parts.length > 1 ? '' : ' is-one'}`}>
                <section className="dr-panel dr-inside">
                  <h2>{c.rulesTitle}</h2>
                  <ul>{c.rules(meta).map(r => <li key={r}><CheckOutlined aria-hidden /> {r}</li>)}</ul>
                  <p className="sx-small">{c.note}</p>
                </section>
                {questions && questions.parts.length > 1 && (
                  <aside className="dr-panel sx-inside">
                    <h2>{c.insideTitle}</h2>
                    <ol>{questions.parts.map((p, i) => <li key={i}><span>{say(p.title, lang)}</span><b>{p.points ? c.points(lang === 'fr' ? String(p.points).replace('.', ',') : String(p.points)) : c.questions(p.items.reduce((n, it) => n + it.qs.length, 0))}</b></li>)}</ol>
                  </aside>
                )}
              </div>
            </>
          )}

          {others.length > 0 && (
            <section className="dr-more" aria-labelledby="sx-more">
              <h2 id="sx-more">{c.moreSeries}</h2>
              <ul className="dr-cards">{others.slice(0, 3).map(x => <li key={x.id}><SeriesCard s={x} lang={lang} /></li>)}</ul>
            </section>
          )}
        </div>
      </div>

      {room && paper && (
        <Overlay>
          {phase === 'exam' && questions && (meta.skill === 'listening'
            ? <ListeningRoom paper={questions} title={title} lang={lang} onExit={quit} onFinish={finish} />
            : <PaperRoom paper={questions} title={title} lang={lang} onExit={quit} onFinish={finish} />)}
          {phase === 'train' && questions && <TrainRoom paper={questions} only={only} title={title} lang={lang} onExit={quit} onFinish={finishTraining} />}
          {(phase === 'exam' || phase === 'train') && dictation && <DictationRoom paper={dictation} timed={phase === 'exam'} title={title} lang={lang} onExit={quit} onFinish={finish} />}
          {(phase === 'sending' || phase === 'failed') && (
            <div className="sx-sending" role={phase === 'failed' ? 'alert' : 'status'}>
              {phase === 'sending' ? <p><LoadingOutlined aria-hidden /> {c.sending}</p> : (
                <>
                  <p>{signedOut ? c.sendSignIn : c.sendFailed}</p>
                  <button type="button" className="lp-btn lp-btn-primary" onClick={() => void send(sent.current)}>{c.retry}</button>
                </>
              )}
            </div>
          )}
        </Overlay>
      )}
    </LearnShell>
  );
}
