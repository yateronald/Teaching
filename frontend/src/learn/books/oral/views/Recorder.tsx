// The reader's own voice. It stays in the memory of this page: nothing is sent,
// nothing is kept.
import { useEffect, useRef, useState } from 'react';
import { two, useElapsed } from '../../tcf/views/shared';

const able = () => typeof MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;

export function Recorder() {
  const [start, setStart] = useState('');
  const [url, setUrl] = useState('');
  const [no, setNo] = useState('');
  const machine = useRef<MediaRecorder | null>(null);
  const kept = useRef('');
  const secs = useElapsed(start);
  const drop = () => { if (kept.current) URL.revokeObjectURL(kept.current); kept.current = ''; };
  useEffect(() => () => { const m = machine.current; if (m && m.state !== 'inactive') { m.onstop = null; m.stop(); } m?.stream.getTracks().forEach(t => t.stop()); drop(); }, []);
  const record = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const m = new MediaRecorder(stream);
      const pieces: Blob[] = [];
      m.ondataavailable = e => { if (e.data.size) pieces.push(e.data); };
      m.onstop = () => { stream.getTracks().forEach(t => t.stop()); drop(); kept.current = URL.createObjectURL(new Blob(pieces, { type: m.mimeType })); setUrl(kept.current); };
      machine.current = m;
      m.start();
      setNo('');
      setUrl('');
      setStart(String(Date.now()));
    } catch { setNo('The microphone did not open. Allow it for this site in your browser, then try again.'); }
  };
  const stop = () => { machine.current?.stop(); setStart(''); };
  if (!able()) return null;
  return (
    <div className="bk-record">
      <button type="button" className={start ? 'is-on' : ''} onClick={start ? stop : record}><i aria-hidden="true" />{start ? `Stop, ${Math.floor(secs / 60)}:${two(secs % 60)}` : url ? 'Record again' : 'Record yourself'}</button>
      {url && !start ? <audio controls src={url} aria-label="Your recording" /> : <span className="bk-small" role="status">{no || 'Only on this device. Gone when you turn the page.'}</span>}
    </div>
  );
}
