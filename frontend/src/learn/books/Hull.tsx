// The object: two boards covered in cloth, a block of paper, a spine and a
// ribbon. The pages come from inside/ and are put in its two halves.
import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { inOut, mix } from './animate';
import type { BookArt } from './catalog';
import type { Layout } from './layout';

export interface Slots { left: HTMLElement; right: HTMLElement; leaves: HTMLElement; book: HTMLElement }
export interface HullHandle {
  /** 0: closed, standing on the shelf. 1: open, flat, facing the reader. */
  pose: (open: number, x?: number, y?: number, peek?: number) => void;
  slots: () => Slots;
}

/** In em: how thick a board is. */
const BOARD = 0.34;
/** Height of a closed book for its width. The page of a phone is taller: its book is drawn back to this shape while it is closed. */
const SHAPE = 43.5 / 30.75;

export const Hull = forwardRef<HullHandle, { layout: Layout; /** Where the words under the closed book begin, on a phone. */ free: number; art: BookArt; /** In em: the closed book. */ thick: number; flat: boolean; /** What the reader has finished, for the drawing of the cover. */ won: boolean[]; onOpen: () => void }>(
  function Hull({ layout, free, art, thick: closed, flat, won, onOpen }, handle) {
    const obj = useRef<HTMLDivElement>(null);
    const half = useRef<HTMLDivElement>(null);
    const rightFace = useRef<HTMLDivElement>(null);
    const foot = useRef<HTMLDivElement>(null);
    const edge = useRef<HTMLDivElement>(null);
    const spine = useRef<HTMLDivElement>(null);
    const shadow = useRef<HTMLDivElement>(null);
    const ground = useRef<HTMLDivElement>(null);
    const cast = useRef<HTMLElement>(null);
    const under = useRef<HTMLElement>(null);
    const tail = useRef<HTMLDivElement>(null);
    const leaves = useRef<HTMLDivElement>(null);
    const left = useRef<HTMLDivElement>(null);
    const right = useRef<HTMLDivElement>(null);
    const last = useRef<[number, number, number, number]>([0, 0, 0, 0]);

    const pose = (open: number, x = 0, y = 0, peek = 0) => {
      last.current = [open, x, y, peek];
      const { em, w, h, vw, vh, mode } = layout;
      // The words are beside the book: a computer, or a phone lying on its side (books.css).
      const wide = vw >= vh && (vw > 900 || vh <= 480);
      const k = inOut(open);
      // How high the closed book is on the screen, and where the shelf is under it.
      const target = wide ? Math.min(vh * 0.68, vw * 0.44) : Math.min(free - 114, vw * 1.02);
      const floor = wide ? vh * 0.5 + target * 0.52 : free - 40;
      const low = (SHAPE * (w + 0.75 * em)) / (h + 1.5 * em);
      const s = mix(target / low / (h + 1.5 * em), 1, k);
      const sy = s * mix(low, 1, Math.min(1, k * 1.6));
      const shelfX = wide ? -vw * 0.2 : -vw * 0.01;
      const dx = mix(shelfX, mode === 'spread' ? w / 2 : 0, k);
      const dy = mix(floor - target / 2 - vh / 2 - (mode === 'spread' ? 14 : 11), 0, k);
      const rx = mix(-y * 3, 0, k);
      const ry = mix((wide ? 36 : 27) - x * 9, 0, k);
      const thick = mix(closed, 0.5, k) * em;
      const board = BOARD * em;
      const angle = mix(180 - 13 * peek, 0, inOut(Math.max(0, (open - 0.12) / 0.88)));
      const full = closed * em;
      obj.current!.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale3d(${s}, ${sy}, ${s}) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(${mix(-thick / 2, -thick, k)}px)`;
      half.current!.style.transform = `translateZ(${thick}px) rotateY(${angle}deg)`;
      rightFace.current!.style.transform = `translateZ(${thick}px)`;
      leaves.current!.style.transform = `translateZ(${thick + 0.5}px)`;
      const block = (thick - board) / full;
      foot.current!.style.transform = `translateZ(${board}px) rotateX(90deg) scaleY(${block})`;
      edge.current!.style.transform = `translateZ(${board}px) rotateY(-90deg) scaleX(${block})`;
      spine.current!.style.transform = `rotateY(-90deg) scaleX(${(thick + board) / full})`;
      spine.current!.style.opacity = open > 0.6 ? '0' : '1';
      shadow.current!.style.opacity = String(k);
      shadow.current!.style.transform = `translate(${mix(-1.2, 0, k)}em, ${mix(1.6, 1.4, k)}em) scaleX(${mode === 'spread' ? 1 + Math.max(0, Math.cos((angle * Math.PI) / 180)) : 1})`;
      tail.current!.style.opacity = String(Math.max(0, 1 - open * 3.2));
      // The shelf goes down while the book comes to the reader.
      const wide3d = target / SHAPE;
      ground.current!.style.opacity = String(Math.max(0, 1 - open * 2));
      ground.current!.style.transform = `translateY(${floor + k * vh * 0.2}px)`;
      cast.current!.style.cssText = `left:${vw / 2 + shelfX - wide3d * 0.36}px;width:${wide3d}px;height:${target * 0.94}px;top:${-target * 0.95}px`;
      under.current!.style.cssText = `left:${vw / 2 + shelfX - wide3d * 0.56}px;width:${wide3d * 1.14}px`;
      const foil = obj.current!.querySelector('.bk-foil');
      if (foil && open < 0.5) foil.setAttribute('gradientTransform', `translate(${(x * 90 + open * 160).toFixed(1)} ${(y * 70).toFixed(1)})`);
    };

    useImperativeHandle(handle, () => ({
      pose,
      slots: () => ({ left: left.current!, right: right.current!, leaves: leaves.current!, book: obj.current! }),
    }));
    // Another screen size: the same pose, at the new size.
    useLayoutEffect(() => { pose(...last.current); });

    return (
      <div className="bk-scene">
        <div ref={ground} className="bk-ground" aria-hidden="true"><i ref={cast} className="bk-ground-cast" /><i ref={under} className="bk-ground-under" /></div>
        <div ref={obj} tabIndex={-1} className={`bk-obj${flat ? ' is-flat' : ''}`} style={{ width: layout.w, height: layout.h, fontSize: layout.em }} onClick={flat ? undefined : onOpen}>
          <div ref={shadow} className="bk-shadow" aria-hidden="true" />
          <div className="bk-board is-back" aria-hidden="true" />
          <div className="bk-board-foot is-back" aria-hidden="true" />
          <div ref={foot} className="bk-block-foot" aria-hidden="true" style={{ height: `${closed}em` }} />
          <div ref={edge} className="bk-block-edge" aria-hidden="true" style={{ width: `${closed}em` }} />
          <div ref={spine} className="bk-spine" aria-hidden="true" style={{ width: `${closed}em` }}><art.Spine /></div>
          <div ref={tail} className="bk-tail" aria-hidden="true"><svg viewBox="0 0 60 130"><path d="M20 0C21 34 6 52 14 84C18 100 34 108 40 126L30 120L24 130C20 112 4 104 1 86C-5 56 9 36 8 0Z" className="is-under" /><path d="M20 0C21 34 6 52 14 84C18 100 34 108 40 126L36 123.600C30 108 14 100 11 84C4 54 18 34 17 0Z" className="is-over" /></svg></div>
          <div ref={half} className="bk-half is-left">
            <div className="bk-board is-inside" aria-hidden="true" />
            <div className="bk-pile is-left" aria-hidden="true" />
            <div ref={left} className="bk-slot is-left" />
            <div className="bk-board-foot is-front" aria-hidden="true" />
            <div className="bk-cover" aria-hidden="true"><art.Cover won={won} /></div>
          </div>
          <div ref={rightFace} className="bk-half is-right">
            <div className="bk-pile is-right" aria-hidden="true" />
            <div ref={right} className="bk-slot is-right" />
          </div>
          <div ref={leaves} className="bk-leaves" />
        </div>
      </div>
    );
  },
);
