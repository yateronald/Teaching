// Configuration → Access & sales:
// 1) Website courses: free for everyone, or paid plans (Standard & Premium)
// 2) Exam Simulator store: demo requests only, or online purchase of standalone passes
// Each change asks for confirmation first, then saves at once.
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { App, Skeleton } from 'antd';
import { CheckCircleFilled, CrownFilled, ExperimentOutlined, GiftOutlined, LockOutlined } from '@ant-design/icons';
import { useAuth } from '../../../contexts/AuthContext';
import { call, fmtDate } from '../../Org/orgModel';

type Mode = 'free' | 'premium';
export interface ModeInfo {
  mode: Mode;
  updated_at: string | null;
  updated_by: string | null;
  exam_sales_enabled?: boolean;
  exam_sales_updated_at?: string | null;
  exam_sales_updated_by?: string | null;
}

interface Choice<V extends string> {
  value: V;
  icon: ReactNode;
  title: string;
  points: string[];
}

function ChoiceGroup<V extends string>({ label, value, busy, choices, onPick }: {
  label: string;
  value: V;
  busy: boolean;
  choices: Choice<V>[];
  onPick: (v: V) => void;
}) {
  return (
    <div className="oc-choices" role="radiogroup" aria-label={label}>
      {choices.map(c => {
        const on = c.value === value;
        return (
          <button
            key={c.value}
            type="button"
            role="radio"
            aria-checked={on}
            disabled={busy}
            className={`oc-choice${on ? ' is-on' : ''}`}
            onClick={() => { if (!on) onPick(c.value); }}
          >
            <span className="oc-choice-top">
              <span className="oc-choice-ic" aria-hidden>{c.icon}</span>
              <strong>{c.title}</strong>
              {on
                ? <span className="oc-choice-state"><CheckCircleFilled /> Current</span>
                : <span className="oc-choice-state is-pick">Switch</span>}
            </span>
            <ul>
              {c.points.map(p => <li key={p}>{p}</li>)}
            </ul>
          </button>
        );
      })}
    </div>
  );
}

export default function CoursesModeSwitch({ onChange }: { onChange?: (info: ModeInfo) => void }) {
  const { apiCall } = useAuth();
  const { message, modal } = App.useApp();
  const [info, setInfo] = useState<ModeInfo | null>(null);
  const [busy, setBusy] = useState(false);
  const [examBusy, setExamBusy] = useState(false);

  const keep = useCallback((next: ModeInfo) => { setInfo(next); onChange?.(next); }, [onChange]);

  const load = useCallback(async () => {
    try {
      keep(await call<ModeInfo>(apiCall, '/admin/learners/mode'));
    } catch (e) {
      message.error((e as Error).message);
    }
  }, [apiCall, message, keep]);
  useEffect(() => { void load(); }, [load]);

  const changeMode = (mode: Mode) => {
    if (!info || mode === info.mode) return;
    modal.confirm({
      title: mode === 'premium' ? 'Turn on Paid Courses (Standard & Premium)?' : 'Make every website course free for everyone?',
      icon: mode === 'premium' ? <CrownFilled style={{ color: '#b45309' }} /> : <GiftOutlined style={{ color: '#047857' }} />,
      width: 560,
      className: 'ol-modal',
      content: mode === 'premium' ? (
        <ul style={{ paddingLeft: 18, margin: '10px 0 0', display: 'grid', gap: 6 }}>
          <li><strong>Free:</strong> Visitors get A1 Module 1; signed-in free accounts get Module 1 of every path.</li>
          <li><strong>Standard:</strong> Unlocks all 844+ guided courses, practice library, dictations and certificates.</li>
          <li><strong>Premium:</strong> Unlocks all courses plus Exam Simulator Portal and monthly renewing AI EE/EO credits every 30 days.</li>
          <li>Standalone Exam Simulator Only purchases stay controlled separately by the <strong>Exam Simulator store</strong> setting below.</li>
        </ul>
      ) : (
        <ul style={{ paddingLeft: 18, margin: '10px 0 0', display: 'grid', gap: 6 }}>
          <li>Every website lesson, exercise, game and certificate opens to everyone for free.</li>
          <li>Online checkout for Standard and Premium course plans closes while courses are free.</li>
          <li>Exam Simulator Portal access still stays locked for unpaid learners (free courses never unlock the Exam Simulator).</li>
          <li>You can still open or close standalone <strong>Exam Simulator Only</strong> purchases independently with the Exam Simulator store setting.</li>
        </ul>
      ),
      okText: mode === 'premium' ? 'Enable Paid Courses' : 'Make courses free',
      onOk: async () => {
        setBusy(true);
        try {
          keep(await call<ModeInfo>(apiCall, '/admin/learners/mode', 'PUT', { mode }));
          message.success(mode === 'premium' ? 'Paid course plans enabled (Standard & Premium)' : 'Website courses are now free for everyone');
        } catch (e) { message.error((e as Error).message); } finally { setBusy(false); }
      },
    });
  };

  const changeExamSales = (enabled: boolean) => {
    if (!info || enabled === Boolean(info.exam_sales_enabled)) return;
    modal.confirm({
      title: enabled ? 'Enable Online Exam Simulator Purchases?' : 'Pause Online Exam Simulator Purchases?',
      icon: <ExperimentOutlined style={{ color: enabled ? '#0f766e' : '#475569' }} />,
      width: 560,
      className: 'ol-modal',
      content: enabled ? (
        <ul style={{ paddingLeft: 18, margin: '10px 0 0', display: 'grid', gap: 6 }}>
          <li><strong>Main Page &amp; Exam Simulator Page:</strong> Displays live TCF &amp; TEF Exam Simulator pass pricing and direct checkout buttons on <code>/exam-simulator/</code> and the landing page spotlight.</li>
          <li><strong>Instant Activation:</strong> Learners can sign up or sign in, complete Paystack checkout for 1, 3, 6 or 12 month passes, receive their upfront EE &amp; EO AI credits, and launch the Exam Simulator Portal automatically.</li>
          <li><strong>Works in Free Courses Mode too:</strong> Buying an Exam Simulator Only pass stays active even when website courses are free.</li>
        </ul>
      ) : (
        <ul style={{ paddingLeft: 18, margin: '10px 0 0', display: 'grid', gap: 6 }}>
          <li>Closes self-serve Paystack checkout for standalone Exam Simulator Only passes (blocked at API level too).</li>
          <li>Switches the dedicated <code>/exam-simulator/</code> page and Demo modal back to manual demo requests.</li>
          <li>Existing Exam Simulator subscribers keep their active access until expiration.</li>
        </ul>
      ),
      okText: enabled ? 'Enable Exam Purchases' : 'Pause Exam Purchases',
      onOk: async () => {
        setExamBusy(true);
        try {
          keep(await call<ModeInfo>(apiCall, '/admin/learners/exam-sales', 'PUT', { enabled }));
          message.success(enabled ? 'Online Exam Simulator purchases are now live' : 'Online Exam Simulator purchases paused (demo request only)');
        } catch (e) { message.error((e as Error).message); } finally { setExamBusy(false); }
      },
    });
  };

  if (!info) {
    return (
      <div className="oc-stack">
        <div className="oc-card"><Skeleton active paragraph={{ rows: 4 }} /></div>
        <div className="oc-card"><Skeleton active paragraph={{ rows: 4 }} /></div>
      </div>
    );
  }
  const examLive = Boolean(info.exam_sales_enabled);
  const changed = (at?: string | null, by?: string | null) =>
    at ? `Last changed ${fmtDate(at, 'en-CA')}${by ? ` by ${by}` : ''}` : 'Never changed';

  return (
    <div className="oc-stack">
      <section className="oc-card" aria-label="Website courses">
        <div className="oc-card-head">
          <div>
            <h3>Website courses</h3>
            <p>Who can open the guided courses, lessons and certificates on the website.</p>
          </div>
          <span className={`oc-status ${info.mode === 'free' ? 'is-green' : 'is-gold'}`}>
            <i aria-hidden />{info.mode === 'free' ? 'Free for everyone' : 'Paid plans live'}
          </span>
        </div>
        <ChoiceGroup<Mode>
          label="Website courses mode"
          value={info.mode}
          busy={busy}
          onPick={changeMode}
          choices={[
            {
              value: 'free',
              icon: <GiftOutlined />,
              title: 'Free courses',
              points: [
                'Every course, lesson, game and certificate is open to everyone.',
                'Checkout for Standard and Premium is closed.',
                'The Exam Simulator stays locked without a pass.',
              ],
            },
            {
              value: 'premium',
              icon: <CrownFilled />,
              title: 'Paid courses',
              points: [
                'Free accounts get Module 1 of every path.',
                'Standard unlocks all courses and certificates.',
                'Premium adds the Exam Simulator and monthly AI credits.',
              ],
            },
          ]}
        />
        <div className="oc-card-foot"><span className="oc-changed">{changed(info.updated_at, info.updated_by)}</span></div>
      </section>

      <section className="oc-card" aria-label="Exam Simulator store">
        <div className="oc-card-head">
          <div>
            <h3>Exam Simulator store</h3>
            <p>Standalone TCF and TEF Exam Simulator passes, sold separately from the courses.</p>
          </div>
          <span className={`oc-status ${examLive ? 'is-teal' : 'is-slate'}`}>
            <i aria-hidden />{examLive ? 'Purchases live' : 'Demo requests only'}
          </span>
        </div>
        <ChoiceGroup<'off' | 'on'>
          label="Exam Simulator store"
          value={examLive ? 'on' : 'off'}
          busy={examBusy}
          onPick={v => changeExamSales(v === 'on')}
          choices={[
            {
              value: 'off',
              icon: <LockOutlined />,
              title: 'Demo requests only',
              points: [
                'Visitors ask for a demo instead of buying.',
                'No online checkout for Exam Simulator passes.',
                'Current pass holders keep their access.',
              ],
            },
            {
              value: 'on',
              icon: <ExperimentOutlined />,
              title: 'Online purchase',
              points: [
                '1, 3, 6 or 12 month passes on /exam-simulator/ and the home page.',
                'Paystack checkout with instant access and AI credits.',
                'Works even while the courses are free.',
              ],
            },
          ]}
        />
        <div className="oc-card-foot"><span className="oc-changed">{changed(info.exam_sales_updated_at, info.exam_sales_updated_by)}</span></div>
      </section>
    </div>
  );
}
