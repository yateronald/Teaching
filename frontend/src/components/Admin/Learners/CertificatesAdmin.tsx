import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert, App, Button, Card, Col, Input, InputNumber, Row,
  Select, Space, Statistic, Switch, Table, Tag, Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  CheckCircleOutlined, DownloadOutlined, ExportOutlined,
  PauseCircleOutlined, ReloadOutlined, SafetyCertificateOutlined,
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

export default function CertificatesAdmin() {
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
      <Card
        size="small"
        title={<Space><SafetyCertificateOutlined /> Certificate program controls</Space>}
        extra={
          data && (
            <Tag
              icon={data.certificatesEnabled ? <CheckCircleOutlined /> : <PauseCircleOutlined />}
              color={data.certificatesEnabled ? 'green' : 'warning'}
            >
              {data.certificatesEnabled ? 'Issuance Enabled' : 'Issuance Paused'}
            </Tag>
          )
        }
      >
        <Space direction="vertical" size={14} style={{ width: '100%' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <strong>Certificate & final exam availability</strong>
              <Typography.Paragraph type="secondary" style={{ margin: '2px 0 0' }}>
                {enabledDraft
                  ? 'Enabled: learners who pass all modules may sit the final path exam and earn certificates.'
                  : 'Paused: new final path exams and certificate issuance are temporarily disabled across the site (e.g. during maintenance).'}
              </Typography.Paragraph>
            </div>
            <Switch
              checked={Boolean(enabledDraft)}
              disabled={!data || saving}
              checkedChildren="ON"
              unCheckedChildren="PAUSED"
              onChange={setEnabledDraft}
            />
          </div>

          <Space size={24} wrap align="end">
            <div>
              <label htmlFor="module-pass-percent" style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
                Module quiz pass mark (%)
              </label>
              <InputNumber
                id="module-pass-percent"
                value={modPassDraft}
                min={1}
                max={100}
                precision={0}
                addonAfter="%"
                disabled={!data || saving}
                onChange={setModPassDraft}
              />
            </div>

            <div>
              <label htmlFor="certificate-pass-percent" style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
                Final exam pass mark (%)
              </label>
              <InputNumber
                id="certificate-pass-percent"
                value={finalPassDraft}
                min={1}
                max={100}
                precision={0}
                addonAfter="%"
                disabled={!data || saving}
                onChange={setFinalPassDraft}
              />
            </div>

            <Button
              type="primary"
              disabled={!data || !isDirty || !validModPass || !validFinalPass}
              loading={saving}
              onClick={() => void saveSettings()}
            >
              Save settings
            </Button>
          </Space>

          {data?.updatedAt && (
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              Last updated {certificateDate(data.updatedAt, 'en-GB')}
              {data.updatedBy ? ` by ${data.updatedBy}` : ''}
            </Typography.Text>
          )}
        </Space>
      </Card>

      {/* KPI Summary Row */}
      <Row gutter={[12, 12]}>
        <Col xs={12} md={6}>
          <Card size="small">
            <Statistic title="Certificates issued" value={stats?.total_issued ?? 0} loading={!data && !loaded} />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card size="small">
            <Statistic title="Certified learners" value={stats?.certified_learners ?? 0} loading={!data && !loaded} />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card size="small">
            <Statistic
              title="Final exam pass rate"
              value={`${passRate}%`}
              suffix={stats ? `(${stats.attempts_passed}/${stats.attempts_total})` : undefined}
              loading={!data && !loaded}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card size="small">
            <Statistic title="Modules mastered" value={stats?.modules_mastered_total ?? 0} loading={!data && !loaded} />
          </Card>
        </Col>
      </Row>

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
    </Space>
  );
}
