// Share a certificate of completion: add it to a LinkedIn profile (the
// "Licenses & certifications" form, pre-filled), post it, or copy its public
// verification link. Only what the certificate already shows publicly is used.
import { useState } from 'react';
import { CheckOutlined, CopyOutlined, LinkedinFilled, ShareAltOutlined } from '@ant-design/icons';
import { certificateVerificationPath } from '../certificates/model';
import type { Lang, Level } from '../types';
import { habitsCopy } from './copy';
import './habits.css';

const ORG = 'Learn French with Natives';

export function ShareCertificate({ lang, id, pathTitle, level, issuedAt }: { lang: Lang; id: string; pathTitle: string; level: Level; issuedAt: string }) {
  const t = habitsCopy(lang).share;
  const [copied, setCopied] = useState(false);
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.learnfrenchwithnatives.com';
  const verifyUrl = `${origin}${certificateVerificationPath(id)}`;
  const issued = new Date(issuedAt);
  const addUrl = `https://www.linkedin.com/profile/add?${new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: t.certName(pathTitle, level),
    organizationName: ORG,
    issueYear: String(issued.getUTCFullYear()),
    issueMonth: String(issued.getUTCMonth() + 1),
    certUrl: verifyUrl,
    certId: id,
  }).toString()}`;
  const postUrl = `https://www.linkedin.com/sharing/share-offsite/?${new URLSearchParams({ url: verifyUrl }).toString()}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(verifyUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard refused */ }
  };
  const nativeShare = async () => {
    try { await navigator.share({ title: t.shareText(pathTitle, level), text: t.shareText(pathTitle, level), url: verifyUrl }); } catch { /* closed */ }
  };

  return (
    <div className="hb-share" style={{ marginTop: 10 }}>
      <a href={addUrl} target="_blank" rel="noopener noreferrer" className="hb-btn hb-btn-sm is-linkedin"><LinkedinFilled aria-hidden /> {t.linkedin}</a>
      <a href={postUrl} target="_blank" rel="noopener noreferrer" className="hb-btn hb-btn-ghost hb-btn-sm"><LinkedinFilled aria-hidden /> {t.linkedinPost}</a>
      <button type="button" className="hb-btn hb-btn-ghost hb-btn-sm" onClick={() => { void copy(); }}>
        {copied ? <CheckOutlined aria-hidden /> : <CopyOutlined aria-hidden />} {copied ? t.copied : t.copy}
      </button>
      {typeof navigator !== 'undefined' && 'share' in navigator && (
        <button type="button" className="hb-btn hb-btn-ghost hb-btn-sm" onClick={() => { void nativeShare(); }}><ShareAltOutlined aria-hidden /> {t.native}</button>
      )}
    </div>
  );
}
