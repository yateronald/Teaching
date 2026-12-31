// A picture that takes the page, with numbers on it, as on the plan of a museum. The words are
// under it; hidden, they come back one by one when their number is touched.
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { say } from '../../inside/voice';
import { useDraft } from '../../store';
import { SCENES } from '../art/sceneList';
import type { PictureData } from '../types';
import { cx, Head, Page, saidOf, Say } from '../ui';

export function Picture({ data, arg }: Given) {
  const d = data as PictureData, Art = SCENES[d.art];
  const [open, setOpen] = useDraft(`${arg}/open`, '');
  const [bare, setBare] = useDraft(`${arg}/bare`, '');
  const [seen, setSeen] = useDraft(`${arg}/seen`, '');
  const shown = seen.split(',');
  // What the frame cuts at the top and at the bottom depends on the screen: a number near the edge moves inside.
  const frame = useRef<HTMLDivElement>(null), [cut, setCut] = useState([0, 0]);
  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const look = () => { const w = el.clientWidth, h = el.clientHeight, s = Math.max(w / 300, h / 250); if (s) setCut([Math.round((300 - w / s) / 2), Math.round((250 - h / s) / 2)]); };
    look();
    const watch = new ResizeObserver(look);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const inside = (v: number, size: number, c: number) => Math.min(size - c - 11, Math.max(c + 11, v));
  const touch = (i: number) => { setOpen(open === String(i) ? '' : String(i)); if (bare && !shown.includes(String(i))) setSeen([...shown, i].join()); void say(saidOf(d.spots[i]), d.spots[i].v); };
  return (
    <Page className={cx('vy-picture', !!bare && 'is-bare')}>
      <div className="vy-picture-art" ref={frame}><Art />
        <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" className="vy-marks">{d.spots.map((p, i) => (
          <g key={p.fr} role="button" tabIndex={0} aria-label={bare && !shown.includes(String(i)) ? `Number ${i + 1}` : `${p.fr}: ${p.en}`} aria-pressed={open === String(i)} transform={`translate(${inside(p.x, 300, cut[0])} ${inside(p.y, 250, cut[1])})`} onClick={() => touch(i)} onKeyDown={(e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); touch(i); } }}>
            <circle r="13" fill="transparent" /><circle r="7.6" className="vy-mark" /><text y="3.3" textAnchor="middle">{i + 1}</text>
          </g>
        ))}</svg>
      </div>
      <Head fr={d.fr} en={d.en} />
      <ol>{d.spots.map((p, i) => (
        <li key={p.fr} className={cx(open === String(i) && 'is-on', !!bare && !shown.includes(String(i)) && 'is-hidden')}><i>{i + 1}</i><span><b lang="fr">{typo(p.fr)}</b><small>{typo(p.en)}</small></span><Say text={saidOf(p)} voice={p.v} /></li>
      ))}</ol>
      <div className="vy-buttons"><button type="button" className="vy-link" aria-pressed={!!bare} onClick={() => { setBare(bare ? '' : '1'); setSeen(''); setOpen(''); }}>{bare ? 'Show all the words' : 'Hide the words, then touch the numbers'}</button></div>
    </Page>
  );
}
