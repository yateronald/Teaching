// A dial with three hours: yesterday, today, tomorrow. A drawing of the first
// book, and the way to answer the « dial » exercises.
import { rosette, ticks } from '../art/geometry';

const DAYS = [['hier', 'yesterday', 'past'], ['aujourd’hui', 'today', 'now'], ['demain', 'tomorrow', 'next']] as const;

export function DayDial({ at, onSet, name }: { at: number; onSet: (i: number) => void; name: string }) {
  const place = (e: React.PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    onSet(x < 0.36 ? 0 : x > 0.64 ? 2 : 1);
  };
  const angle = at < 0 ? 0 : (at - 1) * 58;
  return (
    <div className="bk-daydial" data-still>
      <svg viewBox="0 0 220 112" aria-hidden="true"
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); place(e); }}
        onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) place(e); }}>
        <path d="M10 106A100 100 0 0 1 210 106Z" fill="#fffaf0" stroke="#c79a4a" strokeWidth="2" />
        <path d="M18 106A92 92 0 0 1 202 106" fill="none" stroke="#c79a4a" strokeWidth=".6" />
        <path d={ticks(110, 106, 84, 90, 72, i => i > 18 && i < 54)} stroke="#c79a4a" strokeWidth=".8" />
        <path d={rosette(110, 106, 40, { waves: 16, lines: 6, depth: 0.27 })} fill="none" stroke="#c79a4a" strokeWidth=".4" opacity=".7" clipPath="url(#bk-half)" />
        <clipPath id="bk-half"><path d="M0 0H220V105H0Z" /></clipPath>
        <g className="bk-daydial-hand" style={{ transform: `rotate(${angle}deg)`, transformOrigin: '110px 106px', opacity: at < 0 ? 0.35 : 1 }}>
          <path d="M107.6 106L108.6 46A6 6 0 1 1 111.4 46L112.4 106Z" fill="#14244b" />
        </g>
        <circle cx="110" cy="106" r="6" fill="#c79a4a" />
      </svg>
      <div className="bk-daydial-days" role="group" aria-label={name}>
        {DAYS.map(([fr, en, ink], i) => (
          <button key={fr} type="button" aria-pressed={at === i} className={`is-${ink}`} onClick={() => onSet(i)}><span lang="fr">{fr}</span><small>{en}</small></button>
        ))}
      </div>
    </div>
  );
}
