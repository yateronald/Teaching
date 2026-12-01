import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button, ConfigProvider, Tooltip } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import { apiAsset } from '../../utils/apiAsset';
import { examFrameVars, normalizePortalBranding, portalAntdTheme } from '../../utils/portalTheme';
import brandLogo from '../../assets/brand/logo-128.webp';
import { clock } from './examModel';
import './ExamSim.css';

const ExamRootContext = createContext<HTMLDivElement | null>(null);
export const useExamRoot = () => useContext(ExamRootContext);

export interface FrameStep { key: string | number; label: string; state: 'done' | 'current' | 'todo' }
interface Props {
  skill: 'eo' | 'ee' | 'ce' | 'co';
  title: string;
  subtitle?: string;
  steps?: FrameStep[];
  /** Seconds left; `total` drives the thin progress line under the bar. */
  timer?: { seconds: number; total: number; label?: string } | null;
  right?: React.ReactNode;
  onExit: () => void;
  exitLabel?: string;
  /** `'locked'` pins the main stage to the viewport height for split-pane rooms with a docked footer. */
  stageMode?: 'scroll' | 'locked';
  children: React.ReactNode;
}

const SKILL_NAME: Record<Props['skill'], string> = {
  ce: 'Compréhension écrite',
  co: 'Compréhension orale',
  ee: 'Expression écrite',
  eo: 'Expression orale',
};

/** Full-screen exam room: branded header, quiet timer/actions, and a configurable stage. */
export default function ExamFrame({
  skill,
  title,
  subtitle,
  steps,
  timer,
  right,
  onExit,
  exitLabel = 'Quitter',
  stageMode = 'scroll',
  children,
}: Props) {
  const { user } = useAuth();
  const [rootEl, setRootEl] = useState<HTMLDivElement | null>(null);
  const org = user?.organization || null;
  const orgBranding = useMemo(() => (org ? normalizePortalBranding(org.branding) : null), [org]);
  const brandStyle = useMemo(() => (orgBranding ? examFrameVars(orgBranding) : undefined), [orgBranding]);
  const antdTheme = useMemo(() => (orgBranding ? portalAntdTheme(orgBranding) : undefined), [orgBranding]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const urgency = timer ? (timer.seconds <= 10 ? ' is-critical' : timer.seconds <= Math.min(60, timer.total * 0.15) ? ' is-warn' : '') : '';
  const hasSteps = !!(steps && steps.length > 0);
  const brandName = org ? org.name : 'Learn French with Natives';
  const fullSubtitle = subtitle ? `${brandName} · ${subtitle}` : `${brandName} · ${SKILL_NAME[skill]}`;

  const frame = (
    <div
      ref={setRootEl}
      className={`xs-root xs-${skill}${orgBranding ? ' is-company-branded' : ''}`}
      style={brandStyle}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <header className={`xs-bar${hasSteps ? ' has-steps' : ''}`}>
        <div className="xs-bar-id">
          <span className={`xs-brand-tile${org ? ' is-company' : ''}`} aria-hidden="true">
            {org ? (
              org.logo_url ? <img src={apiAsset(org.logo_url)} alt="" /> : <b>{org.name.slice(0, 1).toUpperCase()}</b>
            ) : (
              <img src={brandLogo} alt="" />
            )}
          </span>
          <span className="xs-brand-sep" aria-hidden="true" />
          <div className="xs-bar-text">
            <div className="xs-bar-title-row">
              <strong>{title}</strong>
              <span className="xs-skill-pill">{skill.toUpperCase()}</span>
            </div>
            <span className="xs-bar-sub" title={fullSubtitle}>{fullSubtitle}</span>
          </div>
        </div>
        {hasSteps && (
          <ol className="xs-steps" aria-label="Progression">
            {steps.map((s, i) => (
              <li key={s.key} className={`is-${s.state}`} aria-current={s.state === 'current' ? 'step' : undefined}>
                <span className="xs-step-dot">{s.state === 'done' ? '✓' : i + 1}</span>
                <span className="xs-step-label">{s.label}</span>
              </li>
            ))}
          </ol>
        )}
        <div className="xs-bar-end">
          {timer && (
            <div className={`xs-timer${urgency}`} role="timer" aria-live="off">
              <span>{timer.label || 'Temps restant'}</span>
              <strong>{clock(timer.seconds)}</strong>
            </div>
          )}
          {right}
          <Tooltip title={exitLabel}>
            <Button type="text" className="xs-exit" icon={<CloseOutlined />} onClick={onExit} aria-label={exitLabel} />
          </Tooltip>
        </div>
        {timer && <span className={`xs-bar-progress${urgency}`} style={{ width: `${Math.max(0, Math.min(100, (timer.seconds / Math.max(1, timer.total)) * 100))}%` }} aria-hidden />}
      </header>
      <main className={`xs-stage${stageMode === 'locked' ? ' is-locked' : ''}`}>
        <ExamRootContext.Provider value={rootEl}>{children}</ExamRootContext.Provider>
      </main>
    </div>
  );

  return createPortal(
    antdTheme ? <ConfigProvider theme={antdTheme}>{frame}</ConfigProvider> : frame,
    document.body,
  );
}
