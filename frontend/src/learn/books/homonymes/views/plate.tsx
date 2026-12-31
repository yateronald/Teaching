// The page that opens a chapter: one giant card. Everybody of the first family is in the picture:
// a touch finds them, and gives their name. What has been found is kept.
import type { KeyboardEvent } from 'react';
import { typo } from '../../inside/typo';
import type { Chapter } from '../../inside/types';
import { say } from '../../inside/voice';
import { useDraft, useNote } from '../../store';
import { SCENES, SPOTS } from '../art/scenes/list';
import { signOf } from '../art/signs';
import { signFor } from '../chapters';
import { dataOf } from '../data';
import { cx, Held, Page, Say } from '../ui';

export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  const Art = SCENES[chapter.id], spots = SPOTS[chapter.id] ?? {}, d = dataOf(chapter.id), seek = d?.seek ?? [];
  const [note, setNote] = useNote(`seek:${chapter.id}`);
  const [open, setOpen] = useDraft(`seek:${chapter.id}/open`, '');
  const found = note.split(',').filter(k => seek.some(x => x.spot === k)), now = seek.find(x => x.spot === open);
  const touch = (k: string) => { const x = seek.find(q => q.spot === k)!; setOpen(k); if (!found.includes(k)) setNote([...found, k].join()); void say(x.fr, x.v); };
  const corner = <><b>{chapter.mark}</b><svg viewBox="-.6 -.6 13.2 13.2" aria-hidden="true"><path d={signOf(signFor(chapter.id))} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg></>;
  return (
    <Page on="tone" className="hm-plate">
      <div className="hm-giant">
        <header><span className="hm-corner" aria-hidden="true">{corner}</span><h2 lang="fr">{typo(chapter.name)}</h2></header>
        <div className="hm-plate-art">
          <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet" strokeLinecap="round" strokeLinejoin="round">
            {Art && <Art />}
            {seek.map(({ spot, fr, en: name }) => {
              const [x, y, w, h] = spots[spot] ?? [0, 0, 0, 0], got = found.includes(spot);
              return (
                <g key={spot} role="button" tabIndex={0} className={cx('hm-spot', got && 'is-found', open === spot && 'is-open')} aria-label={got ? `${fr}: ${name}` : 'Something in the picture'} onClick={() => touch(spot)} onKeyDown={(e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); touch(spot); } }}>
                  <rect x={x} y={y} width={w} height={h} rx="7" fill="transparent" />{got && <path d={signOf('star')} transform={`translate(${x + w - 14} ${y + 2})`} className="hm-spot-star" />}
                </g>
              );
            })}
          </svg>
        </div>
        <div className="hm-plate-text">
          <p lang="fr"><Held text={line}><Say text={line} voice={d?.v} /></Held></p><p className="hm-soft">{typo(en)}</p>
          {seek.length > 0 && <p className="hm-seek" role="status">{now ? <><b lang="fr"><Held text={now.fr}><Say text={now.fr} voice={now.v} /></Held></b> <span>{typo(now.en)}</span></> : <span>{found.length ? 'Touch them again to read their names.' : `Find ${seek.length} members of the family in the picture.`}</span>}<i>{found.length} / {seek.length}</i></p>}
        </div>
        <span className="hm-corner is-foot" aria-hidden="true">{corner}</span>
      </div>
    </Page>
  );
}
