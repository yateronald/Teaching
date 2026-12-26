// The listening exam: the recording leads. Time to read, the recording (once or twice), time to
// answer, then the next one, without a pause and without going back.
import { useMemo, useRef, useState } from 'react';
import { ArrowRightOutlined } from '@ant-design/icons';
import { stop } from '../../audio';
import type { Lang } from '../../types';
import { soundUrl, wakePlayer } from './api';
import { useConductor } from './conductor';
import { SERIES_COPY } from './copy';
import { ItemView } from './ItemView';
import { GetReady, Lead } from './Lead';
import { say } from './meta';
import { Room } from './Room';
import type { PaperItem, PaperPart, Picks, QuestionPaper } from './types';

type Phase = 'say' | 'read' | 'play' | 'gap' | 'answer';
interface Props { paper: QuestionPaper; title: string; lang: Lang; onExit: () => void; onFinish: (picks: Picks, late: boolean) => void }

/** Seconds between two listenings of the same recording: with several questions, time to answer the first ones. */
const between = (item: PaperItem) => item.gap ?? (item.qs.length > 2 ? 30 : 10);

export function ListeningRoom({ paper, title, lang, onExit, onFinish }: Props) {
  const c = SERIES_COPY[lang];
  const [on, setOn] = useState(false);
  const [at, setAt] = useState<{ part: PaperPart; item: PaperItem | null }>({ part: paper.parts[0], item: null });
  const [phase, setPhase] = useState<Phase>('say');
  const [turn, setTurn] = useState(1);
  const [picks, setPicks] = useState<Picks>({});
  const latest = useRef(picks);
  const sounds = useMemo(() => paper.parts.flatMap(p => [p.sound, ...p.items.map(i => i.sound)]).filter((x): x is string => !!x), [paper]);

  const { left, played, stuck, retry, skip } = useConductor(async ({ play, wait }) => {
    // The next recording is asked for while the present one plays.
    const ahead = (key: string | undefined) => { const next = sounds[sounds.indexOf(key ?? '') + 1]; if (next) soundUrl(next).catch(() => {}); };
    for (const part of paper.parts) {
      setAt({ part, item: null });
      setPhase('say');
      ahead(part.sound);
      if (part.sound) await play(part.sound);
      await wait(part.sound ? 1 : 4);
      for (const item of part.items) {
        setAt({ part, item });
        setPhase('read');
        ahead(item.sound);
        await wait(item.before ?? 3);
        const plays = item.plays ?? 1;
        for (let n = 1; n <= plays; n++) {
          if (n > 1) { setPhase('gap'); await wait(between(item)); }
          setTurn(n);
          setPhase('play');
          await play(item.sound!);
        }
        setPhase('answer');
        await wait(item.after ?? 10, true);
      }
    }
    onFinish(latest.current, false);
  }, on);

  const pick = (no: number, k: number) => setPicks(p => (latest.current = { ...p, [no]: k }));
  const { part, item } = at;
  const complete = !!item && item.qs.every(q => picks[q.no] !== undefined);
  const label = phase === 'say' ? c.phaseSay : phase === 'read' ? ((item?.qs.length ?? 1) > 1 ? c.phaseReadAll : c.phaseRead) : phase === 'gap' ? c.phaseGap : phase === 'answer' ? c.phaseAnswer : (item?.plays ?? 1) > 1 ? c.phasePlay(turn, item!.plays!) : c.phasePlayOnce;
  const lead = <Lead label={label} left={left} played={played} stuck={stuck} onRetry={retry} lang={lang} />;
  const no = item ? item.qs[item.qs.length - 1].no : part.items[0].qs[0].no - 1;

  return (
    <Room title={title} lang={lang} at={on ? no : 0} of={paper.questions} step={item?.qs[0].no ?? 'part'} onExit={onExit}
      foot={!on ? (
        <><span /><button type="button" className="lx-pbtn" onClick={() => { stop(); wakePlayer(); setOn(true); }}><span>{c.begin}</span> <ArrowRightOutlined aria-hidden /></button></>
      ) : (
        <>
          <span />
          <button type="button" className="lx-pbtn" disabled={phase !== 'answer' || !complete} onClick={skip}><span>{no === paper.questions ? c.finish : c.next}</span> <ArrowRightOutlined aria-hidden /></button>
        </>
      )}>
      {!on ? <GetReady lang={lang} lines={c.readyText} /> : (
        <div className="lx-stage-card sx-sheet is-heard">
          {lead}
          {item ? <ItemView key={item.qs[0].no} item={item} lang={lang} picks={picks} onPick={pick} keys /> : (
            <div className="sx-part"><h2 className="lx-prompt">{say(part.title, lang)}</h2><p className="sx-say" lang="fr">{part.say}</p></div>
          )}
        </div>
      )}
    </Room>
  );
}
