// The training: the same paper without the clock. Each document is corrected as soon as its
// questions are answered; also used to work again on what was missed (`only`).
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRightOutlined } from '@ant-design/icons';
import { chime } from '../../audio';
import type { Lang } from '../../types';
import { checkAnswer } from './api';
import { SERIES_COPY } from './copy';
import { Heard } from './Heard';
import { ItemView } from './ItemView';
import { Room } from './Room';
import { Sound } from './Sound';
import type { Correction, Picks, QuestionPaper, Transcript } from './types';

export interface Trained { rows: Correction[]; heard: Record<string, Transcript> }
interface Props { paper: QuestionPaper; only?: Set<number>; title: string; lang: Lang; onExit: () => void; onFinish: (t: Trained) => void }

export function TrainRoom({ paper, only, title, lang, onExit, onFinish }: Props) {
  const c = SERIES_COPY[lang];
  const items = useMemo(() => paper.parts.flatMap(part => part.items.map(item => ({ part, item, qs: item.qs.filter(q => !only || only.has(q.no)) }))).filter(x => x.qs.length), [paper, only]);
  const [pos, setPos] = useState(0);
  const [picks, setPicks] = useState<Picks>({});
  const [fixes, setFixes] = useState<Record<number, Correction>>({});
  const [heard, setHeard] = useState<Record<string, Transcript>>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const { part, item, qs } = items[pos];
  const answered = qs.every(q => picks[q.no] !== undefined);
  const corrected = qs.every(q => fixes[q.no]);
  const last = pos + 1 >= items.length;

  const main = async () => {
    if (busy) return;
    if (corrected) {
      if (last) onFinish({ rows: Object.values(fixes).sort((a, b) => a.no - b.no), heard });
      else { setPos(pos + 1); setFailed(false); }
      return;
    }
    if (!answered) return;
    setBusy(true);
    setFailed(false);
    try {
      const rows = await Promise.all(qs.map(q => checkAnswer(paper.id, q.no, picks[q.no], lang)));
      chime(rows.every(r => r.ok) ? 'right' : 'wrong');
      setFixes(f => ({ ...f, ...Object.fromEntries(rows.map(r => [r.no, r])) }));
      const text = rows.find(r => r.heard)?.heard;
      if (text) setHeard(h => ({ ...h, [item.qs[0].no]: text }));
    } catch { setFailed(true); }
    setBusy(false);
  };
  const act = useRef(main);
  useEffect(() => { act.current = main; });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.shiftKey) return;
      if (e.target instanceof HTMLButtonElement && !e.target.closest('.lx-options, .sx-pick')) return;
      if ((e.target as HTMLElement).closest?.('summary')) return;
      e.preventDefault();
      void act.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const said = heard[item.qs[0].no];
  const media = item.sound && <><Sound key={item.sound} sound={item.sound} lang={lang} />{said && <Heard heard={said} lang={lang} />}</>;
  return (
    <Room title={title} lang={lang} at={pos + 1} of={items.length} step={pos} wide={paper.skill === 'reading'} onExit={onExit}
      foot={(
        <>
          {failed ? <p className="sx-failed" role="alert">{c.sendFailed}</p> : <span />}
          <button type="button" className="lx-pbtn" disabled={busy || (!corrected && !answered)} onClick={() => void main()}>
            <span>{corrected ? (last ? c.seeResults : c.next) : busy ? c.checking : c.check}</span>{corrected && <ArrowRightOutlined aria-hidden />}
          </button>
        </>
      )}>
      <div className="lx-stage-card sx-sheet">
        {paper.skill !== 'grammar' && paper.skill !== 'vocabulary' && <p className="sx-say" lang="fr">{part.say}</p>}
        <ItemView key={pos} item={item} only={only} lang={lang} picks={picks} fixes={fixes} onPick={(no, k) => { if (!busy && !fixes[no]) setPicks(p => ({ ...p, [no]: k })); }} media={media} keys />
      </div>
    </Room>
  );
}
