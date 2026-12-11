// Admin mode deck at the top of Online courses:
// 1) Website Courses Mode (Free courses vs Paid Courses: Standard & Premium)
// 2) Exam Simulator Store toggle (separate switch opening direct Exam Simulator Only purchases)
import { useCallback, useEffect, useState } from 'react';
import { App, Segmented, Skeleton } from 'antd';
import { CrownFilled, ExperimentOutlined, GiftOutlined, LockOutlined } from '@ant-design/icons';
import { useAuth } from '../../../contexts/AuthContext';
import { call, fmtDate } from '../../Org/orgModel';

type Mode = 'free' | 'premium';
interface ModeInfo {
  mode: Mode;
  updated_at: string | null;
  updated_by: string | null;
  exam_sales_enabled?: boolean;
  exam_sales_updated_at?: string | null;
  exam_sales_updated_by?: string | null;
}

export default function CoursesModeSwitch({ onModeChange }: { onModeChange?: (mode: Mode) => void }) {
  const { apiCall } = useAuth();
  const { message, modal } = App.useApp();
  const [info, setInfo] = useState<ModeInfo | null>(null);
  const [busy, setBusy] = useState(false);
  const [examBusy, setExamBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await call<ModeInfo>(apiCall, '/admin/learners/mode');
      setInfo(data);
      onModeChange?.(data.mode);
    } catch (e) {
      message.error((e as Error).message);
    }
  }, [apiCall, message, onModeChange]);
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
          <li>Standalone Exam Simulator Only purchases stay controlled separately by the <strong>Exam Simulator Store</strong> toggle beside this panel.</li>
        </ul>
      ) : (
        <ul style={{ paddingLeft: 18, margin: '10px 0 0', display: 'grid', gap: 6 }}>
          <li>Every website lesson, exercise, game and certificate opens to everyone for free.</li>
          <li>Online checkout for Standard and Premium course plans closes while courses are free.</li>
          <li>Exam Simulator Portal access still stays locked for unpaid learners (free courses never unlock the Exam Simulator).</li>
          <li>You can still open or close standalone <strong>Exam Simulator Only</strong> purchases independently using the Exam Simulator Store toggle.</li>
        </ul>
      ),
      okText: mode === 'premium' ? 'Enable Paid Courses' : 'Make courses free',
      onOk: async () => {
        setBusy(true);
        try {
          const next = await call<ModeInfo>(apiCall, '/admin/learners/mode', 'PUT', { mode });
          setInfo(next);
          onModeChange?.(next.mode);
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
          const next = await call<ModeInfo>(apiCall, '/admin/learners/exam-sales', 'PUT', { enabled });
          setInfo(next);
          message.success(enabled ? 'Online Exam Simulator purchases are now live' : 'Online Exam Simulator purchases paused (demo request only)');
        } catch (e) { message.error((e as Error).message); } finally { setExamBusy(false); }
      },
    });
  };

  if (!info) return <Skeleton.Input active style={{ width: '100%', height: 84, borderRadius: 16 }} />;
  const free = info.mode === 'free';
  const examLive = Boolean(info.exam_sales_enabled);

  return (
    <div className="ol-mode-deck">
      <section className={`ol-mode-banner ${free ? 'is-free' : 'is-premium'}`} aria-label="Website courses access mode">
        <div className="ol-mode-left">
          <span className="ol-mode-ic" aria-hidden>{free ? <GiftOutlined /> : <CrownFilled />}</span>
          <div className="ol-mode-copy">
            <div className="ol-mode-head">
              <strong>Website courses mode</strong>
              <span className="ol-mode-pill">
                <i aria-hidden />
                {free ? 'Courses free' : 'Paid Courses Live'}
              </span>
            </div>
            <p className="ol-mode-desc">
              {free
                ? 'All 844+ courses are open for free. Course checkout is off (Exam Simulator stays gated).'
                : 'Free: Module 1 · Standard: all courses · Premium: all courses + Exam Simulator & monthly AI credits.'}
              {info.updated_at && (
                <span className="ol-mode-changed">
                  {' '}· Changed {fmtDate(info.updated_at, 'en-CA')}{info.updated_by ? ` by ${info.updated_by}` : ''}
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="ol-mode-switch-wrap">
          <Segmented
            value={info.mode}
            disabled={busy}
            onChange={v => changeMode(v as Mode)}
            options={[
              { label: 'Free courses', value: 'free', icon: <GiftOutlined /> },
              { label: 'Paid Courses', value: 'premium', icon: <CrownFilled /> },
            ]}
          />
        </div>
      </section>

      <section className={`ol-mode-banner ${examLive ? 'is-exam-on' : 'is-exam-off'}`} aria-label="Exam Simulator store toggle">
        <div className="ol-mode-left">
          <span className="ol-mode-ic" aria-hidden>{examLive ? <ExperimentOutlined /> : <LockOutlined />}</span>
          <div className="ol-mode-copy">
            <div className="ol-mode-head">
              <strong>Exam Simulator store</strong>
              <span className="ol-mode-pill">
                <i aria-hidden />
                {examLive ? 'Purchase Live' : 'Demo Only'}
              </span>
            </div>
            <p className="ol-mode-desc">
              {examLive
                ? 'Users can buy standalone Exam Simulator passes (1-12 mo) on the main & dedicated /exam-simulator/ pages.'
                : 'Standalone Exam Simulator checkout is off. Visitors see "Request demo access" instead of direct checkout.'}
              {info.exam_sales_updated_at && (
                <span className="ol-mode-changed">
                  {' '}· Changed {fmtDate(info.exam_sales_updated_at, 'en-CA')}{info.exam_sales_updated_by ? ` by ${info.exam_sales_updated_by}` : ''}
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="ol-mode-switch-wrap">
          <Segmented<'off' | 'on'>
            value={examLive ? 'on' : 'off'}
            disabled={examBusy}
            onChange={v => changeExamSales(v === 'on')}
            options={[
              { label: 'Demo Only', value: 'off', icon: <LockOutlined /> },
              { label: 'Exam Purchase On', value: 'on', icon: <ExperimentOutlined /> },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
