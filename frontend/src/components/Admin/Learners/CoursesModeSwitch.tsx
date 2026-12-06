// The courses' mode selector at the top of Online courses: free courses for everyone
// (every lesson open, with or without an account, no payment for courses), or Paid Plans
// (Free · Standard · Exam Simulator · Premium). Takes effect on the website at once.
import { useCallback, useEffect, useState } from 'react';
import { App, Segmented, Skeleton } from 'antd';
import { CrownFilled, GiftOutlined } from '@ant-design/icons';
import { useAuth } from '../../../contexts/AuthContext';
import { call, fmtDate } from '../../Org/orgModel';

type Mode = 'free' | 'premium';
interface ModeInfo { mode: Mode; updated_at: string | null; updated_by: string | null }

export default function CoursesModeSwitch({ onModeChange }: { onModeChange?: (mode: Mode) => void }) {
  const { apiCall } = useAuth();
  const { message, modal } = App.useApp();
  const [info, setInfo] = useState<ModeInfo | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await call<ModeInfo>(apiCall, '/admin/learners/mode');
      setInfo(data);
      onModeChange?.(data.mode);
    } catch (e) {
      message.error((e as Error).message);
    }
  }, [apiCall, message, onModeChange]);
  useEffect(() => { load(); }, [load]);

  const change = (mode: Mode) => {
    if (!info || mode === info.mode) return;
    modal.confirm({
      title: mode === 'premium' ? 'Turn on Paid Plans (Free · Standard · Exam · Premium)?' : 'Make every course free for everyone?',
      icon: mode === 'premium' ? <CrownFilled style={{ color: '#b45309' }} /> : <GiftOutlined style={{ color: '#047857' }} />,
      width: 560,
      className: 'ol-modal',
      content: mode === 'premium' ? (
        <ul style={{ paddingLeft: 18, margin: '10px 0 0', display: 'grid', gap: 6 }}>
          <li><strong>Free:</strong> Visitors get A1 Module 1; signed-in free accounts get Module 1 of every path.</li>
          <li><strong>Standard:</strong> Unlocks all 844+ guided courses, practice library, dictations and certificates.</li>
          <li><strong>Exam Simulator Only:</strong> Standalone portal pass with 1, 3, 6 or 12 month validity and upfront AI EE/EO credits (courses stay on Free tier).</li>
          <li><strong>Premium:</strong> Unlocks all courses plus Exam Simulator Portal and monthly renewing AI EE/EO credits every 30 days.</li>
          <li>Changes go live immediately across the landing page pricing, Demo Checkout and Subscription portal.</li>
        </ul>
      ) : (
        <ul style={{ paddingLeft: 18, margin: '10px 0 0', display: 'grid', gap: 6 }}>
          <li>Every website lesson, exercise, game and certificate opens to everyone for free.</li>
          <li>The Landing Page keeps its original layout and Exam Simulator inquiry modal, while online course checkout closes.</li>
          <li>Exam Simulator Portal access still requires an Exam Simulator Only, Premium, or Staff pass (free courses never unlock the exam simulator).</li>
          <li>Running subscriptions keep renewing on Paystack unless cancelled in Paystack.</li>
        </ul>
      ),
      okText: mode === 'premium' ? 'Enable Paid Plans' : 'Make courses free',
      onOk: async () => {
        setBusy(true);
        try {
          const next = await call<ModeInfo>(apiCall, '/admin/learners/mode', 'PUT', { mode });
          setInfo(next);
          onModeChange?.(next.mode);
          message.success(mode === 'premium' ? 'Paid plans enabled (Free · Standard · Exam · Premium)' : 'Website courses are now free for everyone');
        } catch (e) { message.error((e as Error).message); } finally { setBusy(false); }
      },
    });
  };

  if (!info) return <Skeleton.Input active style={{ width: '100%', height: 72, borderRadius: 16 }} />;
  const free = info.mode === 'free';
  return (
    <section className={`ol-mode-banner ${free ? 'is-free' : 'is-premium'}`} aria-label="Website courses access mode">
      <div className="ol-mode-left">
        <span className="ol-mode-ic" aria-hidden>{free ? <GiftOutlined /> : <CrownFilled />}</span>
        <div className="ol-mode-copy">
          <div className="ol-mode-head">
            <strong>Website courses mode</strong>
            <span className="ol-mode-pill">
              <i aria-hidden />
              {free ? 'Courses free' : '4 Paid Tiers Live'}
            </span>
          </div>
          <p className="ol-mode-desc">
            {free
              ? 'Courses are free for everyone (original landing page). Exam Simulator access still requires an Exam or Premium pass.'
              : 'Free: Module 1 · Standard: all courses · Exam Only: simulator portal · Premium: courses + simulator & renewing credits.'}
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
          onChange={v => change(v as Mode)}
          options={[
            { label: 'Free courses', value: 'free', icon: <GiftOutlined /> },
            { label: 'Paid Plans (All 4 Tiers)', value: 'premium', icon: <CrownFilled /> },
          ]}
        />
      </div>
    </section>
  );
}
