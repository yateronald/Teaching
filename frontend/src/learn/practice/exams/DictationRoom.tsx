// The dictation: read once in full, then group by group (each one twice, with the punctuation),
// then once more. In training, the learner decides when to go on.
import { useEffect, useRef, useState } from 'react';
import { ArrowRightOutlined } from '@ant-design/icons';
import { stop } from '../../audio';
import { AccentKeys } from '../../player/common';
import type { Lang } from '../../types';
import { soundUrl, wakePlayer } from './api';
import { useConductor } from './conductor';
import { SERIES_COPY } from './copy';
import { GetReady, Lead } from './Lead';
import { Room } from './Room';
import { Sound } from './Sound';
import type { DictationPaper } from './types';

interface Props { paper: DictationPaper; timed: boolean; title: string; lang: Lang; onExit: () => void; onFinish: (text: string, late: boolean) => void }

/** Seconds to write a group after its first and its second reading: an average hand, or two thumbs. */
const TO_WRITE = 2.1;

export function DictationRoom({ paper, timed, title, lang, onExit, onFinish }: Props) {
  const c = SERIES_COPY[lang];
  const { full, groups } = paper.sound;
  const [on, setOn] = useState(false);
  const [phase, setPhase] = useState<'full' | 'group' | 'write' | 'last' | 'review'>('full');
  const [group, setGroup] = useState(0);
  const [text, setText] = useState('');
  const field = useRef<HTMLTextAreaElement>(null);
  const per = paper.words / groups.length;

  const { left, played, stuck, retry } = useConductor(async ({ play, wait }) => {
    groups.slice(0, 4).forEach(k => { soundUrl(k).catch(() => {}); });
    setPhase('full');
    await play(full);
    await wait(4);
    for (let i = 0; i < groups.length; i++) {
      setGroup(i);
      if (groups[i + 3]) soundUrl(groups[i + 3]).catch(() => {});
      for (const share of [0.45, 0.75]) {
        setPhase('group');
        await play(groups[i]);
        setPhase('write');
        await wait(Math.max(2.5, 1.2 + per * TO_WRITE * share));
      }
    }
    setPhase('last');
    await wait(3);
    await play(full);
    setPhase('review');
  }, on && timed);

  // The whole exam has its length too; the text is handed in when it is over.
  const [clock, setClock] = useState(paper.seconds);
  const now = useRef({ text, onFinish });
  useEffect(() => { now.current = { text, onFinish }; });
  useEffect(() => {
    if (!on || !timed) return;
    const end = Date.now() + paper.seconds * 1000;
    const t = window.setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setClock(s);
      if (s === 0) { window.clearInterval(t); now.current.onFinish(now.current.text, true); }
    }, 500);
    return () => window.clearInterval(t);
  }, [on, timed, paper.seconds]);
  useEffect(() => { if (on) field.current?.focus(); }, [on]);

  const label = phase === 'full' ? c.dictFull : phase === 'last' ? c.dictLast : phase === 'review' ? c.dictReview : phase === 'write' ? `${c.dictGroup(group + 1, groups.length)} · ${c.dictWrite}` : c.dictGroup(group + 1, groups.length);
  const given = paper.given.length > 0 && <p className="sx-given"><span>{c.givenWords}</span> <b lang="fr">{paper.given.join(', ')}</b></p>;
  const canHandIn = !timed || phase === 'review';

  return (
    <Room title={title} lang={lang} at={on ? timed && phase === 'full' ? 0 : group + 1 : 0} of={groups.length} left={on && timed ? clock : undefined} step={on ? 'on' : 'ready'} onExit={onExit}
      foot={!on ? (
        <><span /><button type="button" className="lx-pbtn" onClick={() => { stop(); wakePlayer(); setOn(true); }}><span>{c.begin}</span> <ArrowRightOutlined aria-hidden /></button></>
      ) : (
        <><span /><button type="button" className="lx-pbtn" disabled={!canHandIn || !text.trim()} onClick={() => onFinish(text, false)}>{c.handIn}</button></>
      )}>
      {!on ? <GetReady lang={lang} lines={timed ? c.dictationReady : c.dictationReady.slice(0, 1)}>{given}</GetReady> : (
        <div className="lx-stage-card sx-sheet is-dictation">
          {timed ? (
            phase === 'review' ? <div className="sx-lead"><p role="status">{label}</p></div>
              : <Lead label={label} left={left} played={played} stuck={stuck} onRetry={retry} lang={lang} />
          ) : (
            <div className="sx-steps">
              <p className="sx-ask">{c.playAll}</p>
              <Sound sound={full} lang={lang} />
              <p className="sx-ask">{c.dictGroup(group + 1, groups.length)}</p>
              <Sound key={group} sound={groups[group]} lang={lang} auto={group > 0} />
              <div className="sx-steps-do">
                <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" disabled={group === 0} onClick={() => setGroup(group - 1)}>{c.previous}</button>
                <button type="button" className="lp-btn lp-btn-primary lp-btn-sm" disabled={group + 1 >= groups.length} onClick={() => { setGroup(group + 1); field.current?.focus(); }}>{c.nextGroup} <ArrowRightOutlined aria-hidden /></button>
              </div>
            </div>
          )}
          {given}
          <label className="sx-ask" htmlFor="sx-dictation">{c.yourText}</label>
          <textarea id="sx-dictation" ref={field} className="sx-paper" lang="fr" rows={9} maxLength={5000} value={text} onChange={e => setText(e.target.value)} placeholder={c.dictPlaceholder}
            spellCheck={false} autoCorrect="off" autoCapitalize="off" autoComplete="off" data-gramm="false" />
          <AccentKeys target={field} lang={lang} />
        </div>
      )}
    </Room>
  );
}
