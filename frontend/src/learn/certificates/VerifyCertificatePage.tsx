import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircleFilled, SearchOutlined } from '@ant-design/icons';
import { BRAND_LOGO } from '../../components/Landing/landingContent';
import '../../components/Landing/LandingPage.css';
import SEO from '../../components/SEO/SEO';
import { siteApi, type ApiError } from '../account/api';
import { CERTIFICATES_API, certificateDate, type PublicCertificate } from './model';
import './certificates.css';

type Lookup = { id: string } & (
  { state: 'loading' } | { state: 'missing' } | { state: 'error' } | { state: 'found'; record: PublicCertificate }
);

export default function VerifyCertificatePage() {
  const [params, setParams] = useSearchParams();
  const id = (params.get('id') ?? '').trim().slice(0, 90).toUpperCase();
  const [input, setInput] = useState(id);
  const [lookup, setLookup] = useState<Lookup | null>(null);
  const [revision, setRevision] = useState(0);
  useEffect(() => { setInput(id); }, [id]);
  useEffect(() => {
    if (!id) return;
    let active = true;
    setLookup({ id, state: 'loading' });
    siteApi<{ certificate: PublicCertificate }>(`${CERTIFICATES_API}/verify/${encodeURIComponent(id)}`).then(
      ({ certificate }) => { if (active) setLookup({ id, state: 'found', record: certificate }); },
      (error: ApiError) => { if (active) setLookup({ id, state: error.status === 404 ? 'missing' : 'error' }); },
    );
    return () => { active = false; };
  }, [id, revision]);

  const visible = id && lookup?.id === id ? lookup : null;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const number = input.trim().toUpperCase();
    if (number === id) setRevision(n => n + 1);
    else setParams(number ? { id: number } : {});
  };
  return (
    <div className="lp lfc-public" lang="en">
      <SEO lang="en" title="Verify a certificate | Learn French with Natives" description="Check a learning path completion certificate issued by Learn French with Natives." path="/verify/" noindex />
      <header className="lfc-public-header">
        <Link to="/" className="lfc-brand"><img src={BRAND_LOGO} alt="" width="48" height="48" /><span>Learn French <b>with Natives</b></span></Link>
        <Link className="lx-link" to="/learn/">Academy</Link>
      </header>
      <main className="lfc-public-inner">
        <h1>Verify a certificate</h1>
        <p>Enter the certificate number printed at the top of the document.</p>
        <form className="lfc-panel lfc-verify-form" onSubmit={submit}>
          <label htmlFor="certificate-number">Certificate number</label>
          <div className="lfc-input-row">
            <input id="certificate-number" type="text" value={input} onChange={e => setInput(e.target.value)} autoComplete="off" spellCheck={false} maxLength={90} required placeholder="LFWN-7K3QM-9XMDW" />
            <button type="submit" className="lp-btn lp-btn-primary"><SearchOutlined /> Verify certificate</button>
          </div>
        </form>
        {id && <div aria-live="polite" aria-atomic="true" className="lfc-verification-result">
          {!visible || visible.state === 'loading' ? <p className="lfc-panel">Checking the certificate…</p>
            : visible.state === 'missing' ? <section className="lfc-panel"><h2>Certificate not found</h2><p>Check the number on the document and try again.</p></section>
            : visible.state === 'error' ? <section className="lfc-panel"><h2>Verification is temporarily unavailable</h2><button className="lp-btn lp-btn-ghost" onClick={() => setRevision(n => n + 1)}>Try again</button></section>
            : <section className="lfc-panel lfc-record">
              <p className="lfc-result is-verified"><CheckCircleFilled /> Verified certificate</p>
              <h2>{visible.record.recipient}</h2>
              <dl className="lfc-facts">
                <div><dt>Learning path</dt><dd>{visible.record.pathTitle}</dd></div>
                <div><dt>Level</dt><dd>{visible.record.level}</dd></div>
                <div><dt>Issue date</dt><dd>{certificateDate(visible.record.issuedAt, 'en-GB')}</dd></div>
                <div><dt>Certificate number</dt><dd>{visible.record.id}</dd></div>
              </dl>
              <p className="lfc-subtle">Issued by Learn French with Natives for completion of an online learning path.</p>
            </section>}
        </div>}
      </main>
    </div>
  );
}
