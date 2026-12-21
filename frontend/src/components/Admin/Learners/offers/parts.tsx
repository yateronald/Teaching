// Small parts shared by the special offers panels (same look as the Learners page).
import type { ReactNode } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import { STATE_LABEL, type VoucherState } from './offersModel';

export function StateLabel({ state }: { state: VoucherState }) {
  return <span className={`so-state is-${state}`}><i aria-hidden />{STATE_LABEL[state]}</span>;
}

export function Field({ label, help, children, htmlFor }: { label: string; help?: ReactNode; children: ReactNode; htmlFor?: string }) {
  return (
    <div className="so-field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {help && <p className="so-help">{help}</p>}
    </div>
  );
}

export function Section({ title, children, aside }: { title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section className="so-section">
      <div className="so-section-head"><h4>{title}</h4>{aside}</div>
      {children}
    </section>
  );
}

export function PanelHead({ overline, title, sub, onClose }: { overline: string; title: ReactNode; sub?: ReactNode; onClose: () => void }) {
  return (
    <div className="so-dhead">
      <div>
        <div className="so-dhead-over">{overline}</div>
        <h3>{title}</h3>
        {sub && <p>{sub}</p>}
      </div>
      <button type="button" className="ol-dclose so-close" onClick={onClose} aria-label="Close"><CloseOutlined /></button>
    </div>
  );
}

