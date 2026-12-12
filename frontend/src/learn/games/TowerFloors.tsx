// On the page of La Tour: the six floors with the stars won so far, and
// today's tower. Light on purpose (no questions): the game loads on Play.
import { useEffect, useState } from 'react';
import { CheckCircleFilled, LockOutlined, PlayCircleFilled, StarFilled, TrophyOutlined } from '@ant-design/icons';
import { tx, type Lang } from '../types';
import { TOWER_FLOORS } from './meta';
import { TOWER } from './towerCopy';
import { dailyDoneToday, readTower, startableFloors, towerNumber, type TowerMemory } from './towerStore';

export function TowerFloors({ lang, onPlay }: { lang: Lang; onPlay: () => void }) {
  const t = TOWER[lang];
  // Read after the first paint: the page is pre-rendered without it.
  const [mem, setMem] = useState<TowerMemory | null>(null);
  useEffect(() => {
    setMem(readTower());
    const onStorage = () => setMem(readTower());
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', onStorage);
    return () => { window.removeEventListener('storage', onStorage); window.removeEventListener('focus', onStorage); };
  }, []);
  const open = mem ? startableFloors(mem).length : 1;
  const done = mem ? dailyDoneToday(mem) : false;
  return (
    <section className="gx-tower" aria-labelledby="gx-tower-title">
      <div className="gx-tower-head">
        <div>
          <h2 id="gx-tower-title" className="lx-h2">{t.pageFloors}</h2>
          <p>{t.pageFloorsSub}</p>
        </div>
        {mem && mem.best > 0 && <p className="gx-tower-best"><TrophyOutlined /> {t.bestScore} <b>{towerNumber(mem.best, lang)}</b></p>}
      </div>
      <ol className="gx-tower-floors">
        {[...TOWER_FLOORS].map((f, i) => ({ f, i })).reverse().map(({ f, i }) => {
          const stars = mem?.stars[i] ?? 0;
          const locked = i >= open;
          return (
            <li key={f.level} className={`is-${f.level[0].toLowerCase()}${locked ? ' is-locked' : ''}`}>
              <b className="gx-tower-lift">{f.lift}</b>
              <span className="gx-tower-level">{f.level}</span>
              <span className="gx-tower-room">{tx(f.room, lang)}<small>{tx(f.name, lang)}</small></span>
              <span className="gx-tower-state">
                {stars > 0
                  ? <span className="gx-stars is-sm" aria-label={`${stars} / 3`}>{[0, 1, 2].map(k => <StarFilled key={k} className={k < stars ? 'is-on' : ''} />)}</span>
                  : locked ? <LockOutlined aria-label={t.locked} /> : null}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="gx-tower-daily">
        {done && mem?.daily
          ? <p><CheckCircleFilled /> <b>{t.pageDaily}</b> · {t.pageDailyDone(towerNumber(mem.daily.score, lang))}</p>
          : <p><StarFilled /> <b>{t.pageDaily}</b> · {t.modeDailySub}</p>}
        <button type="button" className="lp-btn lp-btn-ghost" onClick={onPlay}><PlayCircleFilled />{t.start}</button>
      </div>
    </section>
  );
}
