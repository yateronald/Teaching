// /learn/my-mistakes/ and /fr/apprendre/mes-erreurs/: the questions missed in
// lessons, practised again with the lesson player itself until they are right.
import { dateTag } from '../../locale/core';
import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRightOutlined, CheckCircleFilled, LoadingOutlined, RedoOutlined } from '@ant-design/icons';
import { canOpen } from '../access';
import { ACCOUNT_COPY } from '../account/copy';
import { accountPath } from '../account/paths';
import { effectiveLevel, useAccount } from '../account/store';
import { getLessons, loadFullCourse, loadLessons } from '../content/registry';
import { habitPath, hubPath, progressPath } from '../paths';
import Player, { type PlayerOutcome } from '../player/Player';
import { Overlay, useScrollLock } from '../pages/LessonPage';
import { useProgress } from '../progress';
import { Crumbs, LearnShell, useMounted } from '../shell';
import { UI } from '../ui';
import type { Lang, Step } from '../types';
import { habitsCopy } from './copy';
import type { MistakeEntry } from './model';
import { dismissMistake, recordMistakePractice, stepsForMistakes } from './store';
import './habits.css';
import { ReviewSummary, ReviewTools } from '../workspace/Personal';
import { PageHead, ReviewTabs } from '../workspace/Page';
import { workspaceCopy } from '../workspace/copy';
import { PageSkeleton } from '../workspace/Skeleton';

interface PracticeSet { steps: Step[]; keys: string[] }

export default function MistakesPage({ lang }: { lang: Lang }) {
  const t = habitsCopy(lang).mistakes;
  const account = useAccount();
  const mounted = useMounted();
  const p = useProgress();
  const { pathname } = useLocation();
  const c = workspaceCopy(lang);
  const [filter, setFilter] = useState('open');
  const [query, setQuery] = useState('');
  const [size, setSize] = useState(15);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [practice, setPractice] = useState<PracticeSet | null>(null);
  const [result, setResult] = useState<{ ok: number; n: number } | null>(null);
  const [run, setRun] = useState(0);
  useScrollLock(!!practice);
  const ready = mounted && account.status !== 'unknown';
  const signedIn = ready && !!account.user;

  const entries = useMemo(() => Object.entries(p.mistakes ?? {}).sort((a, b) => b[1].t - a[1].t), [p.mistakes]);
  const open = useMemo(() => entries.filter(([, m]) => !m.fx), [entries]);
  const fixed = useMemo(() => entries.filter(([, m]) => !!m.fx), [entries]);
  const sizes = [5, 10, 15].filter(n => n < open.length && n < 15).concat(Math.min(open.length, 15));
  const active = filter === 'fixed' ? fixed : filter === 'all' ? entries : open;
  const batch = open.slice(0, size);
  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<string, { lesson: string; title: string; path: string; items: [string, MistakeEntry][] }>();
    for (const [k, m] of active) {
      if (q && ![m.q, m.lt ?? m.l].some(text => text.toLowerCase().includes(q))) continue;
      const g = map.get(m.l) ?? { lesson: m.l, title: m.lt || m.l, path: m.p, items: [] };
      g.items.push([k, m]);
      map.set(m.l, g);
    }
    return [...map.values()];
  }, [active, query]);

  /** Loads the lessons the mistakes come from and picks their steps again. */
  const start = async (items: [string, MistakeEntry][], tag: string) => {
    setNotice(null);
    setResult(null);
    setLoadingKey(tag);
    try {
      const steps: Step[] = [];
      const keys: string[] = [];
      let lockedOut = false;
      const byCourse = new Map<string, [string, MistakeEntry][]>();
      for (const it of items.slice(0, 15)) byCourse.set(it[1].c, [...(byCourse.get(it[1].c) ?? []), it]);
      for (const [courseId, list] of byCourse) {
        await loadLessons(courseId);
        let lessons = getLessons(courseId) ?? [];
        if (lessons.some(l => l.locked && list.some(([, m]) => m.l === l.id))) {
          const level = effectiveLevel(account);
          if (lessons.some(l => l.locked && canOpen(level, l.locked))) {
            await loadFullCourse(courseId);
            lessons = getLessons(courseId) ?? [];
          }
        }
        for (const [k, m] of list) {
          const lesson = lessons.find(l => l.id === m.l);
          if (!lesson) continue;
          if (lesson.locked) { lockedOut = true; continue; }
          const hit = stepsForMistakes(lesson, [m])[0];
          if (hit) { steps.push(hit.step); keys.push(k); }
        }
      }
      if (!steps.length) { setNotice(lockedOut ? t.locked : t.unavailable); return; }
      setRun(n => n + 1);
      setPractice({ steps, keys });
    } catch {
      setNotice(habitsCopy(lang).emails.error);
    } finally {
      setLoadingKey(null);
    }
  };

  const finish = (o: PlayerOutcome, set: PracticeSet) => {
    const missed = new Set(o.mistakes.map(m => m.index));
    const results = set.keys.map((key, i) => ({ key, correct: !missed.has(i) }));
    recordMistakePractice(results);
    setResult({ ok: results.filter(r => r.correct).length, n: results.length });
    setPractice(null);
  };

  return (
    <LearnShell
      lang={lang}
      alternates={{ en: habitPath('mistakes', 'en'), fr: habitPath('mistakes', 'fr') }}
      seo={{ title: t.metaTitle, description: t.metaDesc, path: habitPath('mistakes', lang), noindex: true }}
    >
      <section className={signedIn ? "ps-page" : "hb-page"}>
        <div className={signedIn ? "lp-wrap ws-section" : "lp-wrap"}>
          {signedIn ? <><PageHead title={c.review} sub={c.reviewSub} /><ReviewTabs lang={lang} active="mistakes" /></> : <div className="hb-page-head">
            <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [UI[lang].progress.title, progressPath(lang)], [t.crumb]]} />
            <h1>{t.title}</h1>
            <p>{t.sub}</p>
          </div>}

          {!ready ? <PageSkeleton lang={lang} kind="list" title={false} /> : !signedIn ? (
            <div className="hb-card">
              <p className="hb-sub" style={{ marginTop: 0 }}>{habitsCopy(lang).words.signIn}</p>
              <div className="hb-share" style={{ marginTop: 12 }}>
                <Link to={accountPath('signIn', lang, pathname)} className="hb-btn hb-btn-primary">{ACCOUNT_COPY[lang].signIn}</Link>
                <Link to={accountPath('signUp', lang, pathname)} className="hb-btn hb-btn-ghost">{ACCOUNT_COPY[lang].signUp}</Link>
              </div>
            </div>
          ) : (
            <>
              {result && (
                <div className="hb-card" role="status" style={{ marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
                  <CheckCircleFilled style={{ fontSize: 28, color: '#0f7a52' }} aria-hidden />
                  <div><strong>{t.resultTitle}</strong><p className="hb-sub">{t.resultText(result.ok, result.n)}</p></div>
                </div>
              )}
              {notice && <p className="hb-msg is-err" role="alert" style={{ marginBottom: 12 }}>{notice}</p>}

              <ReviewSummary kind="mistakes"
                heading={open.length ? c.fixTitle : t.none} detail={open.length ? c.fixHint : t.noneSub}
                stats={[[c.questions, entries.length], [c.toReview, open.length], [c.lessonCount, new Set(entries.map(([, m]) => m.l)).size]]}
                progress={{ label: c.corrected, done: fixed.length, total: entries.length }}>
                {open.length > 0 ? <>
                  {open.length > 5 && <select aria-label={c.questions} value={Math.min(size, open.length)}
                    onChange={e => setSize(Number(e.target.value))}>
                    {sizes.map(n => <option key={n} value={n}>{n}</option>)}
                  </select>}
                  <button type="button" className="hb-btn" disabled={!!loadingKey} onClick={() => start(batch, 'all')}>
                    {loadingKey === 'all' ? <LoadingOutlined /> : <RedoOutlined />} {t.practiseAll(batch.length)}
                  </button>
                </> : <Link to={hubPath(lang)} className="hb-btn">{c.resume} <ArrowRightOutlined /></Link>}
              </ReviewSummary>
              {entries.length > 0 && <>
                <ReviewTools filters={[['open', c.toReview, open.length], ['fixed', c.corrected, fixed.length], ['all', c.allItems, entries.length]]}
                  active={filter} select={setFilter} query={query} onQuery={setQuery} placeholder={c.findMistake} />
                {!groups.length && <p role="status" className="hb-card">{!query && filter === 'open' ? t.none : c.noMatches}</p>}
              </>}

              {groups.map(g => {
                const openItems = g.items.filter(([, m]) => !m.fx);
                return (
                  <section key={g.lesson} className="hb-card hb-mistake-group" style={{ padding: 0 }}>
                    <div className="hb-mistake-group-head">
                      <h2>{g.title}</h2>
                      <div className="hb-share">
                        {openItems.length > 1 && (
                          <button type="button" className="hb-btn hb-btn-primary hb-btn-sm" disabled={!!loadingKey} onClick={() => start(openItems, g.lesson)}>
                            {loadingKey === g.lesson ? <LoadingOutlined /> : <RedoOutlined />} {t.practiseLesson}
                          </button>
                        )}
                        <Link to={g.path} className="hb-btn hb-btn-ghost hb-btn-sm">{t.openLesson}</Link>
                      </div>
                    </div>
                    {g.items.map(([k, m]) => (
                      <div key={k} className={`hb-mistake${m.fx ? ' is-fixed' : ''}`}>
                        <div style={{ minWidth: 0 }}>
                          <p>{m.q}</p>
                          {m.ans && <details className="ps-answer">
                            <summary>{c.reveal}</summary>
                            <p className="hb-ans" lang="fr">{m.ans}</p>
                          </details>}
                          <p className="hb-meta">{t.missed(m.n)} · {new Date(m.t).toLocaleDateString(dateTag(lang, 'en-US'), { day: 'numeric', month: 'short' })}</p>
                        </div>
                        {m.fx ? <span className="hb-tag">{t.fixedTag}</span> : (
                          <div className="ps-question-actions">
                            <button type="button" className="hb-btn hb-btn-ghost hb-btn-sm" disabled={!!loadingKey}
                              onClick={() => start([[k, m]], k)}>{loadingKey === k ? <LoadingOutlined /> : <RedoOutlined />} {c.fixTitle}</button>
                            <button type="button" className="hb-link" onClick={() => dismissMistake(k)}><CheckCircleFilled /> {t.dismiss}</button>
                          </div>
                        )}
                      </div>
                    ))}
                  </section>
                );
              })}
            </>
          )}
        </div>
      </section>

      {practice && (
        <Overlay>
          <Player
            key={run}
            steps={practice.steps}
            lang={lang}
            seed={`mistakes-${run}`}
            title={t.title}
            onExit={() => setPractice(null)}
            onFinish={o => finish(o, practice)}
          />
        </Overlay>
      )}
    </LearnShell>
  );
}
