// A school student whose exams an administrator set up: the Exam pages of the
// website open the student portal's Exam Preparation straight away, where those
// exams, their dates and the AI corrections are. The page stays as a fallback
// (a refused pop-up, a session limit the student declined, an error).
import { useEffect, useRef } from 'react';
import { ExportOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { useAccount } from '../account/store';
import { habitPath } from '../paths';
import { LearnShell, useMounted } from '../shell';
import type { Lang } from '../types';
import { EmptyState, PageHead } from '../workspace/Page';
import { workspaceCopy } from '../workspace/copy';
import { examCopy } from './copy';
import ExamDashboardPage from './ExamDashboardPage';
import ExamPracticePage from './ExamPracticePage';
import { useSimulator } from './parts';
import './exam.css';

/** The Exam pages of the learner's space, or the portal's Exam Preparation for a student whose exams the school set up. */
export function ExamRoute({ lang, page }: { lang: Lang; page: 'examPractice' | 'examDashboard' }) {
  const account = useAccount();
  const mounted = useMounted();
  const portal = mounted && account.user ? account.access.exam_portal : undefined;
  if (portal && /^\/app\/[a-z-]+$/.test(portal)) {
    return <ExamPortalHandoff key={page} lang={lang} target={portal} page={page} path={(l) => habitPath(page, l)} />;
  }
  return page === 'examPractice' ? <ExamPracticePage lang={lang} /> : <ExamDashboardPage lang={lang} />;
}

export function ExamPortalHandoff({ lang, target, page, path }: {
  lang: Lang;
  /** The portal page, from the server (access.exam_portal). */
  target: string;
  page: 'examPractice' | 'examDashboard';
  path: (l: Lang) => string;
}) {
  const c = examCopy(lang);
  const w = workspaceCopy(lang);
  const simulator = useSimulator(lang);
  const { open } = simulator;
  const opened = useRef(false);

  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    void open(target);
  }, [open, target]);

  const title = page === 'examPractice' ? w.examPractice : c.dashboardLink;
  return (
    <LearnShell lang={lang} alternates={{ en: path('en'), fr: path('fr') }} seo={{ title: `${title} · TCF Canada`, description: c.portalText, path: path(lang), noindex: true }}>
      <section className="ex-page">
        <div className="lp-wrap ws-section">
          <PageHead title={title} />
          <EmptyState icon={<SafetyCertificateOutlined />} title={c.portalTitle} text={c.portalText}>
            <button type="button" className="ws-btn is-primary" disabled={simulator.busy} onClick={() => { void simulator.open(target); }}>
              <ExportOutlined aria-hidden /> {simulator.busy ? c.opening : c.portalOpen}
            </button>
          </EmptyState>
          {simulator.error && <p className="ex-alert" role="alert">{simulator.error}</p>}
        </div>
      </section>
    </LearnShell>
  );
}
