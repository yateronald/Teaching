// People added to a meeting by name: website learners and students of the school.
//   PeoplePicker      a search box that finds them (GET /meetings/people?q=)
//   MeetingPeopleModal the people of one meeting: who was told, who came; add or remove (administrators)
// Each person added receives an email; a learner then finds the meeting on the website's
// Meetings page and joins with a pass of their own, a student in the class platform.
import { useCallback, useEffect, useRef, useState } from 'react';
import { Button, Empty, Modal, Select, Spin, Tooltip, message } from 'antd';
import { CheckCircleOutlined, DeleteOutlined, MailOutlined, TeamOutlined, UserAddOutlined } from '@ant-design/icons';
import { nameOf, personLabel, roleWord, type PersonOption, type PickedPerson } from './meetingPeopleModel';

type ApiCall = (path: string, init?: RequestInit) => Promise<Response>;

/** Search learners and students by name or email; the chosen ones stay as chips. */
export function PeoplePicker({ apiCall, value, onChange, exclude = [], placeholder }: {
  apiCall: ApiCall; value?: PickedPerson[]; onChange?: (v: PickedPerson[]) => void; exclude?: number[]; placeholder?: string;
}) {
  const [options, setOptions] = useState<PersonOption[]>([]);
  const [busy, setBusy] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const seq = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  const search = useCallback((q: string) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(async () => {
      const mine = ++seq.current;
      setBusy(true);
      try {
        const res = await apiCall(`/meetings/people?q=${encodeURIComponent(q.trim().slice(0, 80))}`);
        if (res.status === 503) { setUnavailable(true); return; }
        const rows = res.ok ? await res.json() : [];
        if (mine === seq.current) setOptions(Array.isArray(rows) ? rows : []);
      } catch { /* keep the last list */ } finally {
        if (mine === seq.current) setBusy(false);
      }
    }, 250);
  }, [apiCall]);

  useEffect(() => { search(''); return () => window.clearTimeout(timer.current); }, [search]);

  const chosen = new Set((value || []).map(v => v.value));
  const shown = options.filter(o => !exclude.includes(o.id));
  return (
    <Select<PickedPerson[]>
      mode="multiple"
      labelInValue
      showSearch
      filterOption={false}
      value={value}
      onChange={v => onChange?.(v)}
      onSearch={search}
      onFocus={() => { if (!options.length) search(''); }}
      placeholder={unavailable ? 'Not available until the database update (051) is run' : placeholder || 'Search a learner or a student by name or email'}
      disabled={unavailable}
      notFoundContent={busy ? <Spin size="small" /> : <span className="ml-people-none">Nobody found</span>}
      optionLabelProp="chip"
      options={shown.map(p => ({
        value: p.id,
        title: nameOf(p),
        chip: personLabel(p).label,
        label: (
          <span className="ml-person-opt">
            <span>{nameOf(p)}{p.email && <small>{p.email}</small>}</span>
            <span className={`ml-role is-${p.role}`}>{roleWord(p.role)}</span>
          </span>
        ),
        disabled: false,
        className: chosen.has(p.id) ? 'is-picked' : undefined,
      }))}
      maxTagCount="responsive"
      style={{ width: '100%' }}
    />
  );
}

interface Participant {
  id: number; first_name: string; last_name: string; email: string; role: string;
  added_at: string; notified_at: string | null; joined_at: string | null; removed?: boolean;
}

/** The people of one meeting (administrators): who was told, who came; add more or take one out. */
export function MeetingPeopleModal({ open, meeting, apiCall, canEdit, onClose, onChanged }: {
  open: boolean;
  meeting: { id: number; title: string; status: string } | null;
  apiCall: ApiCall;
  canEdit: boolean;
  onClose: () => void;
  onChanged?: () => void;
}) {
  const [msg, msgHolder] = message.useMessage();
  const [modal, modalHolder] = Modal.useModal();
  const [rows, setRows] = useState<Participant[] | null>(null);
  const [adding, setAdding] = useState<PickedPerson[]>([]);
  const [busy, setBusy] = useState(false);
  const ended = meeting?.status === 'ended';

  const load = useCallback(async () => {
    if (!meeting) return;
    try {
      const res = await apiCall(`/meetings/${meeting.id}/participants`);
      setRows(res.ok ? await res.json() : []);
    } catch { setRows([]); }
  }, [apiCall, meeting]);

  useEffect(() => { if (open) { setRows(null); setAdding([]); void load(); } }, [open, load]);

  const add = async () => {
    if (!meeting || !adding.length) return;
    setBusy(true);
    try {
      const res = await apiCall(`/meetings/${meeting.id}/participants`, { method: 'POST', body: JSON.stringify({ user_ids: adding.map(p => p.value) }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { msg.error(data.error || 'Could not add these people'); return; }
      const n = Array.isArray(data.added) ? data.added.length : 0;
      msg.success(n ? `${n} ${n === 1 ? 'person' : 'people'} added and emailed` : 'They were already in the meeting');
      setAdding([]);
      await load();
      onChanged?.();
    } finally {
      setBusy(false);
    }
  };

  const remove = (p: Participant) => {
    if (!meeting) return;
    modal.confirm({
      title: `Remove ${nameOf(p)} from this meeting?`,
      content: p.role === 'learner'
        ? 'Their way in stops working at once, and if they are in the room they are put out.'
        : 'They no longer see the meeting, and if they are in the room they are put out.',
      okText: 'Remove',
      okButtonProps: { danger: true },
      centered: true,
      onOk: async () => {
        const res = await apiCall(`/meetings/${meeting.id}/participants/${p.id}`, { method: 'DELETE' });
        if (res.ok) { msg.success('Removed'); await load(); onChanged?.(); }
        else msg.error((await res.json().catch(() => ({}))).error || 'Could not remove this person');
      },
    });
  };

  const people = (rows || []).filter(r => !r.removed);
  return (
    <Modal open={open} onCancel={onClose} footer={null} width={600} centered className="ml-modal" destroyOnHidden>
      {msgHolder}
      {modalHolder}
      <div className="ml-md">
        <header className="ml-md-head">
          <span className="ml-md-icon"><TeamOutlined /></span>
          <div>
            <h3>People in this meeting</h3>
            <p>{meeting?.title}</p>
          </div>
        </header>
        <div className="ml-md-body">
          {rows === null ? (
            <div className="ml-people-wait"><Spin /></div>
          ) : people.length === 0 ? (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Nobody was added by name yet" />
          ) : (
            <ul className="ml-people">
              {people.map(p => (
                <li key={p.id}>
                  <span className="ml-people-ava" aria-hidden>{(p.first_name?.[0] || p.email?.[0] || '?').toUpperCase()}</span>
                  <span className="ml-people-who">
                    <strong>{nameOf(p)} <span className={`ml-role is-${p.role}`}>{roleWord(p.role)}</span></strong>
                    <small>{p.email}</small>
                  </span>
                  <span className="ml-people-state">
                    {p.joined_at
                      ? <span className="ml-pill is-live"><CheckCircleOutlined /> Joined</span>
                      : p.notified_at
                        ? <Tooltip title={`Emailed ${new Date(p.notified_at).toLocaleString()}`}><span className="ml-pill"><MailOutlined /> Emailed</span></Tooltip>
                        : <span className="ml-pill is-waiting">Not emailed yet</span>}
                  </span>
                  {canEdit && !ended && (
                    <Tooltip title="Remove from the meeting">
                      <Button type="text" danger className="ml-icon-btn" icon={<DeleteOutlined />} onClick={() => remove(p)} aria-label={`Remove ${nameOf(p)}`} />
                    </Tooltip>
                  )}
                </li>
              ))}
            </ul>
          )}
          {canEdit && !ended && (
            <div className="ml-people-add">
              <PeoplePicker apiCall={apiCall} value={adding} onChange={setAdding} exclude={people.map(p => p.id)} placeholder="Add a learner or a student" />
              <Button type="primary" icon={<UserAddOutlined />} disabled={!adding.length} loading={busy} onClick={add}>Add</Button>
            </div>
          )}
          <p className="ml-md-note">
            <MailOutlined />
            <span>Each person added receives an email with the day and time in their own time zone. Learners join from the website (Meetings page), students from their class platform, as soon as the host starts the meeting.</span>
          </p>
        </div>
      </div>
    </Modal>
  );
}
