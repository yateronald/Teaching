import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightOutlined, CheckOutlined, DownloadOutlined, ReloadOutlined, SafetyCertificateOutlined, TrophyOutlined } from '@ant-design/icons';
import { BRAND_LOGO } from '../../components/Landing/landingContent';
import { apiUrl } from '../account/api';
import { useAccount } from '../account/store';
import { dateTag } from '../../locale/core';
import { certificateDate } from '../certificates/model';
import { ROADMAP_COPY } from '../components/pathCopy';
import { ShareCertificate } from '../habits/ShareCertificate';
import type { DashboardViewModel } from '../pages/progressModel';
import { hubPath } from '../paths';
import { tx, type Lang } from '../types';
import { workspaceCopy } from './copy';
import { ProgressHead } from './ProgressOverview';
import { PageSkeleton } from './Skeleton';

export function CertificateGallery({ vm, lang, loading, failed, refresh }: {
  vm: DashboardViewModel; lang: Lang; loading: boolean; failed: boolean; refresh: () => void;
}) {
  const [oldest, sort] = useState(false);
  const c = workspaceCopy(lang);
  const t = ROADMAP_COPY[lang];
  const awards = [...vm.vaultCertificates].sort((a,b) =>
    (Date.parse(a.cert.issuedAt) - Date.parse(b.cert.issuedAt)) * (oldest ? 1 : -1));
  const path = vm.pathCards.find(p => p.isActive && !p.certificate) ?? vm.pathCards.find(p => !p.certificate);
  const account = useAccount();
  const { user } = account;
  const me = user ? [user.first_name, user.last_name].filter(Boolean).join(' ').trim() : '';
  const toFinal = !!(path?.allModulesPassed && path.certificatesEnabled);
  // The step the learner is on: the module quizzes, then the final exam, then the download.
  const at = !path ? 0 : toFinal ? 1 : 0;
  return <div className="ws-section lp-wrap ws-report ws-gallery">
    <ProgressHead lang={lang} tab="certificates">
      {awards.length > 1 && <select value={oldest ? 'asc' : 'desc'} aria-label={c.certificates} onChange={e => sort(e.target.value === 'asc')}>
        <option value="desc">{c.newest}</option><option value="asc">{c.oldest}</option>
      </select>}
      <button className="ws-btn is-ghost" aria-label={c.retry} title={c.retry} onClick={refresh}><ReloadOutlined /></button>
    </ProgressHead>
    {loading && <PageSkeleton lang={lang} kind="awards" title={false} />}
    {failed && <p className="ws-gallery-error" role="alert">{c.missing} · <button onClick={refresh}>{c.retry}</button></p>}
    {!!awards.length && <div className="ws-awards">
      {awards.map(v => {
        const { cert } = v;
        const date = certificateDate(cert.issuedAt, dateTag(lang, 'en-US'));
        return <article key={cert.id} className="ws-panel ws-award">
          <div className="ws-diploma">
            <img src={BRAND_LOGO} alt="" width="60" height="60" />
            <span>Learn French with Natives</span>
            <strong>Certificate of Completion</strong>
            <h2>{cert.recipient}</h2>
            <p>{v.pathTitle} · {cert.level}</p>
            <small>{date}</small>
            <i><SafetyCertificateOutlined /></i>
          </div>
          <div className="ws-award-copy">
            <div className="ws-heading"><h2>{v.pathTitle} · {cert.level}</h2>
              <b>{cert.scorePercent ?? Math.round(100 * cert.correct / Math.max(1,cert.total))}%</b>
            </div>
            <p>{date} · ID {cert.id}</p>
            <div className="ws-actions">
              {cert.ready ? <a className="lp-btn lp-btn-primary" href={apiUrl(v.pdfEndpoint)} target="_blank" rel="noopener noreferrer">
                <DownloadOutlined /> {c.download}
              </a> : <span>{c.preparing}</span>}
              <Link className="lp-btn lp-btn-ghost" to={v.verifyHref}><SafetyCertificateOutlined /> {c.verify}</Link>
            </div>
            <details>
              <summary>{c.results} · {cert.correct}/{cert.total}</summary>
              {v.sectionBreakdown.map(s => <p key={s.id}>{tx(s.label,lang)} · {s.correct}/{s.total} ({s.percent}%)</p>)}
              <Link to={v.finalHref}>{c.viewExam} <ArrowRightOutlined /></Link>
            </details>
            <ShareCertificate lang={lang} id={cert.id} pathTitle={v.pathTitle} level={cert.level} issuedAt={cert.issuedAt} />
          </div>
        </article>;
      })}
    </div>}
    {/* No certificate yet, or one more to earn: what it looks like, and the steps to it. */}
    {!failed && !loading && (path || !awards.length) && <section className="ws-panel ws-earn" aria-labelledby="ws-earn-h">
      <div className="ws-diploma is-sample" aria-hidden>
        <em>{c.certSample}</em>
        <img src={BRAND_LOGO} alt="" width="60" height="60" />
        <span>Learn French with Natives</span>
        <strong>Certificate of Completion</strong>
        <h2>{me || c.yourName}</h2>
        <p>{path ? path.goalTitle + ' · ' + path.level : 'A1 – C2'}</p>
        <i><SafetyCertificateOutlined /></i>
      </div>
      <div className="ws-earn-copy">
        <small>{c.nextAward}</small>
        <h2 id="ws-earn-h">{path ? path.goalTitle + ' · ' + path.level : c.pick}</h2>
        {path && <div className="ws-earn-meter">
          <p><span>{t.passed(path.modulesPassed, path.totalModules)}</span>
            <b>{Math.round(path.modulesPassed * 100 / Math.max(1, path.totalModules))}%</b></p>
          <progress aria-label={c.passed} value={path.modulesPassed} max={Math.max(1, path.totalModules)} />
        </div>}
        {path && !path.certificatesEnabled ? <p className="ws-earn-note">{t.certPaused}</p> : <>
          <h3>{c.certHow}</h3>
          <ol className="ws-earn-steps">
            {c.certSteps(path?.modulePassPercent ?? account.modulePassPercent, path?.finalPassPercent ?? account.finalPassPercent)
              .map((text, i) => <li key={i} className={i < at ? 'is-done' : i === at ? 'is-now' : undefined}>
                <i aria-hidden>{i < at ? <CheckOutlined /> : i + 1}</i><span>{text}</span>
              </li>)}
          </ol>
        </>}
        <Link className="ws-btn is-primary" to={toFinal && path ? path.finalHref : hubPath(lang) + '#paths'}>
          {toFinal ? <><TrophyOutlined aria-hidden /> {t.finalExam}</> : <>{c.view} <ArrowRightOutlined aria-hidden /></>}
        </Link>
      </div>
    </section>}
  </div>;
}
