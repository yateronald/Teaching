// A house cut open like a doll's house: one room for each thing that people do in it. 500 x 700.
import type { ComponentType } from 'react';
import { C, tone } from './axo';
import { Around, It } from './it';
import { flat, line } from './solid';
import { Pigeon } from './town';

const WALLS = ['#e4f1f8', C.cream, '#ece4f6', '#fbe3dd', '#e6f3dc', '#fdeec2'];
interface Look { cols?: number; from?: number; to?: number; /** How big a figure is. */ k?: number; roof?: string }
/** Eleven rooms and the pigeon's, on three columns; the roof is behind the title. */
export const rooms = (figs: Record<string, ComponentType>, { cols = 3, from = 106, to = 578, k = 1.07, roof = C.brick }: Look = {}) => function Rooms() {
  const list = Object.entries(figs), rows = Math.ceil(list.length / cols), W = 500 / cols, H = (to - from) / rows;
  return (
    <>
      <Around from={2}><path d={`M0 0H500V${from - 8}H0Z`} className="t" fill={C.sky} /></Around>
      <Around from={4}><path d={`M392 ${from - 14}V${from - 58}H430V${from - 14}Z`} className="f" fill={roof} /><path d={`M430 ${from - 14}V${from - 58}L446 ${from - 52}V${from - 14}Z`} className="r" fill={tone(roof, 'r')} />{line(`M392 ${from - 47}H430M392 ${from - 36}H430M392 ${from - 25}H430M404 ${from - 47}v11M418 ${from - 36}v11M408 ${from - 25}v11M422 ${from - 58}v11`)}<path d={`M398 ${from - 58}v-9h9v9zM414 ${from - 58}v-9h9v9z`} className="f" fill={C.sand} /><path d={`M464 ${from - 14}V${from - 76}M452 ${from - 76}H478M455 ${from - 68}H475M458 ${from - 60}H472`} className="o" /><path d={`M-5 ${from - 14}H505V${from - 6}H-5Z`} className="t" fill={C.sand} /></Around>
      <path d={`M-5 ${from - 8}H505V${to + 130}H-5Z`} className="k" />
      {Array.from({ length: rows * cols }, (_, i) => {
        const x = (i % cols) * W, y = from + Math.floor(i / cols) * H, w = W - 7, h = H - 7, one = list[i], c = WALLS[(i * 5 + Math.floor(i / cols)) % 6];
        if (!one) return <g key={i}>{flat(`M${x + 3.5} ${y}h${w}v${h}h${-w}Z`, C.stone, 't')}<path d={`M${x + 3.5} ${y + h - 10}h${w}v10h${-w}Z`} className="r" fill={tone(C.wood, 'r')} /><Pigeon x={x + W / 2} y={y + h - 6} s={2} /></g>;
        const [id, Draw] = one;
        return (
          <It key={id} id={id}>
            <path d={`M${x + 3.5} ${y}h${w}v${h}h${-w}Z`} className="t" fill={c} />
            <path d={`M${x + 3.5} ${y + h - 23}l${w} 13v10h${-w}Z`} className="f n" fill={C.sand} />
            <svg x={x + 3.5} y={y} width={w} height={h} viewBox={`${60 - w / k / 2} ${101 - h / k} ${w / k} ${h / k}`} overflow="hidden"><Draw /></svg>
          </It>
        );
      })}
    </>
  );
};
