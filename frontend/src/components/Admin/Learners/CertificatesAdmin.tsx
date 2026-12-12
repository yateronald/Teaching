import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert, App, Button, Card, Input, InputNumber,
  Select, Space, Switch, Table, Tag, Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  CheckCircleOutlined, DownloadOutlined, ExportOutlined,
  PauseCircleOutlined, ReadOutlined, ReloadOutlined, SafetyCertificateOutlined, TrophyOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../../contexts/AuthContext';
import { call } from '../../Org/orgModel';
import { certificateDate, certificateVerificationPath, type EarnedCertificate } from '../../../learn/certificates/model';

type RowItem = EarnedCertificate & { learnerId: number | null };

interface CertStats {
  total_issued: number;
  certified_learners: number;
  attempts_total: number;
  attempts_passed: number;
  modules_mastered_total: number;
}

interface SectionBreakdown {
  id: string;
  label?: { en: string; fr: string };
  correct: number;
  total: number;
  percent: number;
}

interface AttemptRow {
  id: string;
  userId: number;
  recipient: string;
  goal: string;
  pathTitle: string;
  level: string;
  correct: number;
  total: number;
  scorePercent: number;
  passPercent: number;
  passed: boolean;
  sectionBreakdown: SectionBreakdown[];
  submittedAt: string;
}

interface PageData {
  rows: RowItem[];
  total: number;
  pageSize: number;
  stats: CertStats;
  attempts: AttemptRow[];
  certificatesEnabled: boolean;
  passPercent: number;
  modulePassPercent: number;
  updatedAt: string | null;
  updatedBy: string | null;
}

const GOAL_OPTIONS = [
  { value: '', label: 'All study paths' },
  { value: 'complete', label: 'Complete French' },
  { value: 'exams', label: 'TEF / TCF Preparation' },
  { value: 'diploma', label: 'DELF / DALF Preparation' },
  { value: 'fluency', label: 'Everyday Fluency & Speaking' },
];

const LEVEL_OPTIONS = [
  { value: '', label: 'All levels' },
  ...['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(lvl => ({ value: lvl, label: lvl })),
];

const SHORT_SEC: Record<string, string> = {
  grammar: 'Gram',
  vocabulary: 'Vocab',
  reading: 'Read',
  applied: 'Appl',
};

/** `settings`: the program switch and pass marks (Configuration page).
 *  `records`: figures, issued certificates and recent final exams (Learners page). */
export default function CertificatesAdmin({ part = 'all' }: { part?: 'all' | 'settings' | 'records' }) {
  const showSettings = part !== 'records';
  const showRecords = part !== 'settings';
  const { apiCall } = useAuth();
  const { message } = App.useApp();

  const [data, setData] = useState<PageData | null>(null);
  const [search, setSearch] = useState('');
  const [goalFilter, setGoalFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [page, setPage] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [revision, setRevision] = useState(0);
  const [error, setError] = useState('');

  const [enabledDraft, setEnabledDraft] = useState<boolean | null>(null);
  const [modPassDraft, setModPassDraft] = useState<number | null>(null);
  const [finalPassDraft, setFinalPassDraft] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoaded(false);
    setError('');
    const query = new URLSearchParams({
      q: search,
      page: String(page),
      ...(goalFilter ? { goal: goalFilter } : {}),
      ...(levelFilter ? { level: levelFilter } : {}),
    });
    call<PageData>(apiCall, `/admin/learners/certificates?${query}`).then(
      next => {
        if (!active) return;
        setData(next);
        setEnabledDraft(cur => cur ?? next.certificatesEnabled);
        setModPassDraft(cur => cur ?? next.modulePassPercent);
        setFinalPassDraft(cur => cur ?? next.passPercent);
      },
      () => { if (active) setError('Could not load certificates. Try refreshing.'); },
    ).finally(() => { if (active) setLoaded(true); });
    return () => { active = false; };
  }, [apiCall, search, goalFilter, levelFilter, page, revision]);

  const downloadPdf = useCallback(async (certId: string) => {
    setDownloadingId(certId);
    try {
      const res = await apiCall(`/admin/learners/certificates/${encodeURIComponent(certId)}/pdf`);
      if (!res.ok) throw new Error('Could not download certificate PDF.');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${certId}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch (e) {
      void message.error((e as Error).message || 'Could not download certificate PDF.');
    } finally {
      setDownloadingId(null);
    }
  }, [apiCall, message]);

  const certColumns: ColumnsType<RowItem> = useMemo(() => [
    {
      title: 'Learner',
      dataIndex: 'recipient',
      width: 185,
      render: name => <strong>{name}</strong>,
    },
    {
      title: 'Learning path',
      width: 215,
      render: (_, row) => (
        <Space size={6} wrap>
          <span>{row.pathTitle}</span>
          <Tag color="blue">{row.level}</Tag>
        </Space>
      ),
    },
    {
      title: 'Final score',
      align: 'right',
      width: 115,
      render: (_, row) => {
        const pct = row.scorePercent ?? Math.round((row.correct * 100) / Math.max(1, row.total));
        return (
          <Space direction="vertical" size={0} style={{ textAlign: 'right' }}>
            <strong>{pct}%</strong>
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              {row.correct}/{row.total}
            </Typography.Text>
          </Space>
        );
      },
    },
    {
      title: 'Modules',
      align: 'right',
      width: 115,
      render: (_, row) => row.modulesTotal != null ? (
        <Space direction="vertical" size={0} style={{ textAlign: 'right' }}>
          <span>{row.modulesPassed ?? row.modulesTotal}/{row.modulesTotal}</span>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            {row.modulePassPercent ?? 80}%+
          </Typography.Text>
        </Space>
      ) : (
        <Typography.Text type="secondary">Legacy</Typography.Text>
      ),
    },
    {
      title: 'Pass mark',
      align: 'right',
      width: 95,
      render: (_, row) => `${row.passPercent}%`,
    },
    {
      title: 'Issued on',
      width: 135,
      render: (_, row) => certificateDate(row.issuedAt, 'en-GB'),
    },
    {
      title: 'Certificate',
      width: 225,
      render: (_, row) => (
        <Space direction="vertical" size={4}>
          <code>{row.id}</code>
          <Space size={8} wrap>
            {row.ready ? (
              <>
                <a href={certificateVerificationPath(row.id)} target="_blank" rel="noreferrer">
                  Verify <ExportOutlined />
                </a>
                <Button
                  size="small"
                  icon={<DownloadOutlined />}
                  loading={downloadingId === row.id}
                  onClick={() => void downloadPdf(row.id)}
                >
                  PDF
                </Button>
              </>
            ) : (
              <Tag color="gold">PDF pending</Tag>
            )}
          </Space>
        </Space>
      ),
    },
  ], [downloadingId, downloadPdf]);

  const attemptColumns: ColumnsType<AttemptRow> = useMemo(() => [
    {
      title: 'Learner',
      dataIndex: 'recipient',
      width: 170,
      render: name => <strong>{name}</strong>,
    },
    {
      title: 'Path',
      width: 205,
      render: (_, r) => (
        <Space size={6} wrap>
          <span>{r.pathTitle}</span>
          <Tag>{r.level}</Tag>
        </Space>
      ),
    },
    {
      title: 'Score',
      width: 120,
      render: (_, r) => `${r.scorePercent}% (${r.correct}/${r.total})`,
    },
    {
      title: 'Outcome',
      width: 115,
      render: (_, r) => (
        <Tag color={r.passed ? 'green' : 'volcano'}>
          {r.passed ? `Passed (${r.passPercent}%+)` : `Below ${r.passPercent}%`}
        </Tag>
      ),
    },
    {
      title: 'Sections',
      width: 240,
      render: (_, r) => (
        <Space size={4} wrap>
          {(r.sectionBreakdown ?? []).map(sec => (
            <Tag key={sec.id}>
              {SHORT_SEC[sec.id] || sec.id}: {sec.percent}%
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: 'Submitted',
      width: 140,
      render: (_, r) => certificateDate(r.submittedAt, 'en-GB'),
    },
  ], []);

  const validModPass = modPassDraft !== null && Number.isInteger(modPassDraft) && modPassDraft >= 1 && modPassDraft <= 100;
  const validFinalPass = finalPassDraft !== null && Number.isInteger(finalPassDraft) && finalPassDraft >= 1 && finalPassDraft <= 100;
  const isDirty = Boolean(
    data
    && (enabledDraft !== data.certificatesEnabled
      || modPassDraft !== data.modulePassPercent
      || finalPassDraft !== data.passPercent),
  );

  const saveSettings = async () => {
    if (!data || enabledDraft === null || !validModPass || !validFinalPass) return;
    setSaving(true);
    try {
      const saved = await call<{
        certificatesEnabled: boolean;
        passPercent: number;
        modulePassPercent: number;
        updatedAt: string | null;
        updatedBy: string | null;
      }>(apiCall, '/admin/learners/certificates/settings', 'PUT', {
        certificatesEnabled: enabledDraft,
        modulePassPercent: modPassDraft,
        passPercent: finalPassDraft,
      });
      setData(cur => (cur ? { ...cur, ...saved } : cur));
      setEnabledDraft(saved.certificatesEnabled);
      setModPassDraft(saved.modulePassPercent);
      setFinalPassDraft(saved.passPercent);
      void message.success('Certificate program settings saved and broadcast live.');
    } catch {
      void message.error('Could not save certificate settings.');
    } finally {
      setSaving(false);
    }
  };

  const stats = data?.stats;
  const passRate = stats && stats.attempts_total > 0
    ? Math.round((stats.attempts_passed * 100) / stats.attempts_total)
    : 0;

  return (
    <Space direction="vertical" size={16} style={{ display: 'flex' }}>
      {error && <Alert type="error" showIcon message={error} />}

      {/* Program Controls */}
      {showSettings && (
      <section className="oc-card" aria-label="Certificate program settings">
        <div className="oc-card-head">
          <div>
            <h3><SafetyCertificateOutlined /> Certificate program</h3>
            <p>Learners who pass every module of a path can sit its final exam and earn a certificate that anyone can verify.</p>
          </div>
          {data && (
            <Tag
              icon={data.certificatesEnabled ? <CheckCircleOutlined /> : <PauseCircleOutlined />}
              color={data.certificatesEnabled ? 'green' : 'warning'}
              style={{ margin: 0 }}
            >
              {data.certificatesEnabled ? 'Issuing certificates' : 'Paused'}
            </Tag>
          )}
        </div>

        <div className="oc-rows">
          <div className="oc-row">
            <div className="oc-row-text">
              <strong>Final exams and certificates</strong>
              <span>
                {enabledDraft
                  ? 'On: learners who pass all modules may sit the final path exam and earn a certificate.'
                  : 'Paused: no new final exams or certificates (for example during maintenance). Issued certificates stay valid.'}
              </span>
            </div>
            <Switch
              checked={Boolean(enabledDraft)}
              disabled={!data || saving}
              checkedChildren="On"
              unCheckedChildren="Paused"
              onChange={setEnabledDraft}
              aria-label="Final exams and certificates"
            />
          </div>
          <div className="oc-row">
            <div className="oc-row-text">
              <label htmlFor="module-pass-percent"><strong>Module quiz pass mark</strong></label>
              <span>Score needed on each module quiz to count the module as passed.</span>
            </div>
            <InputNumber
              id="module-pass-percent"
              value={modPassDraft}
              min={1}
              max={100}
              precision={0}
              addonAfter="%"
              style={{ width: 120 }}
              disabled={!data || saving}
              onChange={setModPassDraft}
            />
          </div>
          <div className="oc-row">
            <div className="oc-row-text">
              <label htmlFor="certificate-pass-percent"><strong>Final exam pass mark</strong></label>
              <span>Score needed on the final path exam to receive the certificate.</span>
            </div>
            <InputNumber
              id="certificate-pass-percent"
              value={finalPassDraft}
              min={1}
              max={100}
              precision={0}
              addonAfter="%"
              style={{ width: 120 }}
              disabled={!data || saving}
              onChange={setFinalPassDraft}
            />
          </div>
        </div>

        <div className="oc-card-foot">
          <span className="oc-changed">
            {data?.updatedAt
              ? `Last changed ${certificateDate(data.updatedAt, 'en-GB')}${data.updatedBy ? ` by ${data.updatedBy}` : ''}`
              : 'Default settings'}
          </span>
          <Space>
            {isDirty && (
              <Button
                disabled={saving}
                onClick={() => {
                  if (!data) return;
                  setEnabledDraft(data.certificatesEnabled);
                  setModPassDraft(data.modulePassPercent);
                  setFinalPassDraft(data.passPercent);
                }}
              >
                Discard
              </Button>
            )}
            <Button
              type="primary"
              disabled={!data || !isDirty || !validModPass || !validFinalPass}
              loading={saving}
              onClick={() => void saveSettings()}
            >
              Save changes
            </Button>
          </Space>
        </div>
      </section>
      )}

      {showRecords && (<>
      {/* KPI Summary Row */}
      <section className="ol-kpis" aria-label="Certificate figures">
        {([
          ['Certificates issued', stats?.total_issued ?? 0, 'All learning paths', 'indigo', <SafetyCertificateOutlined key="i" />],
          ['Certified learners', stats?.certified_learners ?? 0, 'At least one certificate', 'green', <CheckCircleOutlined key="i" />],
          ['Final exam pass rate', `${passRate}%`, stats ? `${stats.attempts_passed} of ${stats.attempts_total} attempts passed` : 'No attempts yet', 'blue', <TrophyOutlined key="i" />],
          ['Modules mastered', stats?.modules_mastered_total ?? 0, 'Module quizzes passed', 'amber', <ReadOutlined key="i" />],
        ] as const).map(([label, value, sub, tone, icon]) => (
          <div key={label} className={`ol-tile ol-k-${tone} is-static`}>
            <div className="ol-tile-top"><span className="ol-tile-ic" aria-hidden>{icon}</span></div>
            <div className="ol-tile-body">
              <span className="ol-tile-label">{label}</span>
              <strong className="ol-tile-val">{!data && !loaded ? '…' : typeof value === 'number' ? value.toLocaleString('en-US') : value}</strong>
              <span className="ol-tile-sub">{sub}</span>
            </div>
          </div>
        ))}
      </section>

      {/* Issued Certificates Directory */}
      <Card size="small" title="Issued learning path certificates">
        <Space wrap style={{ marginBottom: 16 }}>
          <Input.Search
            aria-label="Search certificates"
            placeholder="Learner, path, or certificate ID"
            allowClear
            maxLength={120}
            style={{ width: 250 }}
            onSearch={value => { setSearch(value.trim()); setPage(1); }}
          />
          <Select
            aria-label="Filter by study path"
            value={goalFilter}
            options={GOAL_OPTIONS}
            style={{ width: 210 }}
            onChange={v => { setGoalFilter(v); setPage(1); }}
          />
          <Select
            aria-label="Filter by CEFR level"
            value={levelFilter}
            options={LEVEL_OPTIONS}
            style={{ width: 130 }}
            onChange={v => { setLevelFilter(v); setPage(1); }}
          />
          <Button
            icon={<ReloadOutlined />}
            onClick={() => {
              setEnabledDraft(null);
              setModPassDraft(null);
              setFinalPassDraft(null);
              setRevision(n => n + 1);
            }}
          >
            Refresh
          </Button>
        </Space>
        <Table
          columns={certColumns}
          rowKey="id"
          dataSource={data?.rows ?? []}
          loading={!loaded}
          size="middle"
          scroll={{ x: 1050 }}
          locale={{ emptyText: search || goalFilter || levelFilter ? 'No certificates match these filters.' : 'Learners who pass a final path exam will appear here.' }}
          pagination={{
            current: page,
            pageSize: data?.pageSize ?? 25,
            total: data?.total ?? 0,
            showSizeChanger: false,
            onChange: setPage,
          }}
        />
      </Card>

      {/* Recent Final Exam Attempts */}
      <Card size="small" title="Recent final path exam attempts (latest 20)">
        <Table
          columns={attemptColumns}
          rowKey="id"
          dataSource={data?.attempts ?? []}
          loading={!loaded}
          size="small"
          scroll={{ x: 960 }}
          pagination={false}
          locale={{ emptyText: 'No final path exam attempts have been submitted yet.' }}
        />
      </Card>
      </>)}
    </Space>
  );
}
