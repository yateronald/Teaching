// The email of a voucher or a gift: the occasion it is sent for (New Year, Christmas, Eid…)
// and what the person will read, made by the server that sends it.
// Server: backend/services/learnOccasions.js, POST /admin/offers/email-preview.
import { useEffect, useMemo, useState } from 'react';
import { Button, Input, Modal, Segmented, Select, Skeleton } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import { call } from '../../../Org/orgModel';
import { PLAN_LABEL, offerError, type EmailPreview, type Occasion, type OccasionChoice, type PlanTier } from './offersModel';
import { Field } from './parts';

type ApiCall = (path: string, init?: RequestInit) => Promise<Response>;

const STANDARD = 'standard';

/** "25 Dec", or "around 9 Mar 2027" for a day that moves or depends on the country. */
function dayOf(o: Occasion) {
  if (!o.date) return '';
  const d = new Date(`${o.date}T12:00:00Z`);
  const thisYear = d.getUTCFullYear() === new Date().getFullYear();
  const text = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(thisYear ? {} : { year: 'numeric' }), timeZone: 'UTC' });
  return o.around ? `around ${text}` : text;
}

/** The words of the name that fit in "Christmas gift", "New Year offer". */
export const occasionTitle = (o: Occasion, what: 'gift' | 'offer') => `${o.name.replace(/\s*\([^)]*\)/, '')} ${what}`;

export function OccasionField({ id, list, value, onChange, note }: {
  id: string;
  /** null: the database update has not been run yet, only the standard email exists. */
  list: Occasion[] | null;
  value: OccasionChoice; onChange: (v: OccasionChoice) => void; note?: string;
}) {
  const chosen = list?.find(o => o.key === value.occasion) || null;
  const options = useMemo(() => [
    { value: STANDARD, label: 'Standard email', search: 'standard default', day: '' },
    ...(list || []).map(o => ({ value: o.key, label: o.custom ? 'Another occasion, with your own greeting' : o.name, search: `${o.name} ${o.greeting || ''}`, day: dayOf(o) })),
  ], [list]);
  if (!list) return null;
  const greeting = chosen ? (chosen.custom ? value.greeting.trim() || 'Your greeting' : chosen.greeting) : '';
  return (
    <>
      <Field label="Occasion" htmlFor={id} help={note || 'With an occasion, the email opens with the wishes of the day and says the offer is made for it. The standard email stays as it is.'}>
        <Select id={id} value={value.occasion || STANDARD} options={options} showSearch listHeight={320}
          filterOption={(text, o) => `${o?.label} ${o?.search}`.toLowerCase().includes(text.trim().toLowerCase())}
          onChange={key => onChange({ occasion: key === STANDARD ? null : key, greeting: value.greeting })}
          optionRender={o => <span className="so-occ-opt"><span>{o.data.label}</span><small>{o.data.day}</small></span>} />
      </Field>
      {chosen?.custom && (
        <Field label="Greeting" htmlFor={`${id}-greeting`} help="The title of the email, and the start of its subject.">
          <Input id={`${id}-greeting`} value={value.greeting} maxLength={60} placeholder="Happy World Teachers’ Day" onChange={e => onChange({ occasion: value.occasion, greeting: e.target.value })} />
        </Field>
      )}
      {chosen && (
        <figure className="so-occ">
          <img src={`/assets/email/${chosen.picture}.png`} alt="" width={580} height={190} />
          <figcaption>{greeting}</figcaption>
        </figure>
      )}
    </>
  );
}

const READER_LABEL = (key: string) => (key === 'free' ? 'Free account' : PLAN_LABEL[key as PlanTier] || key);

/** The button under the offer, and the window with the email. body: what the form would send. */
export function EmailPreviewButton({ apiCall, body, isMobile }: { apiCall: ApiCall; body: () => Record<string, unknown>; isMobile: boolean }) {
  const [open, setOpen] = useState(false);
  const [emails, setEmails] = useState<EmailPreview[] | null>(null);
  const [key, setKey] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    let live = true;
    setEmails(null); setError('');
    call<{ emails: EmailPreview[] }>(apiCall, '/admin/offers/email-preview', 'POST', body())
      .then(x => { if (live) { setEmails(x.emails); setKey(x.emails[0]?.key || ''); } })
      .catch(e => { if (live) setError(offerError(e)); });
    return () => { live = false; };
    // Asked once each time the window opens: the form cannot change behind it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const shown = emails?.find(e => e.key === key) || null;
  return (
    <>
      <div><Button icon={<EyeOutlined />} onClick={() => setOpen(true)}>See the email</Button></div>
      <Modal open={open} onCancel={() => setOpen(false)} footer={null} title="The email" className="ol-modal so-mail" width={isMobile ? '100%' : 700} centered destroyOnHidden>
        {error ? <p className="so-foot-error" role="alert">{error}</p>
          : !emails ? <Skeleton active paragraph={{ rows: 8 }} />
            : !shown ? <p className="so-muted">Nobody would receive an email with these choices.</p>
              : (
                <>
                  {emails.length > 1 && (
                    <div className="so-mail-who">
                      <span className="so-muted">For somebody with</span>
                      <Segmented size={isMobile ? 'small' : 'middle'} value={key} onChange={v => setKey(String(v))} options={emails.map(e => ({ value: e.key, label: READER_LABEL(e.key) }))} />
                    </div>
                  )}
                  <p className="so-mail-subject"><span>Subject</span><strong>{shown.subject}</strong></p>
                  {/* Shown apart from the page: no script can run in it, and its links are taken out. */}
                  <iframe key={shown.key} title="The email as the person receives it" sandbox="allow-same-origin" srcDoc={shown.html.replace(/\shref="[^"]*"/g, '')} className="so-mail-frame" />
                  <p className="so-help">An example with a made-up person: the name, the dates and the code are theirs in the real email.</p>
                </>
              )}
      </Modal>
    </>
  );
}
