// The people of « Premier jour »: their busts, for the dialogues.
import type { ReactNode } from 'react';
import { Head, LOOK, shade, type Mood, type Who } from './heads';
export type { Mood, Who } from './heads';
import { C, mix } from './ink';

/** The shoulders and what is worn on them, under a head. */
const BUST: Record<Who, ReactNode> = {
  priya: <><path d="M-34 62C-33 46 -26 39 -11 34Q-2 40 8 34C22 38 30 46 31 62Z" fill={C.coral} /><path d="M-34 62C-33 46 -26 39 -11 34L-6 62Z" fill={C.coralD} /><path d="M-11 34Q-2 40 8 34L9 44L0 62L-8 45Z" fill={C.white} /><path d="M-12 33L-8 47L-1 62H-8L-19 41ZM9 33L9 47L1 62H8L18 40Z" fill={C.coralL} /></>,
  odette: <><path d="M-36 62C-35 47 -27 40 -11 35Q-2 41 8 35C23 39 32 47 33 62Z" fill={C.deep} /><g fill={C.lampL} opacity=".9"><path d="M-27 47l4 -4l4 4l-4 4zM-14 54l4 -4l4 4l-4 4zM14 46l4 -4l4 4l-4 4zM22 56l4 -4l4 4l-4 4zM4 57l4 -4l4 4l-4 4z" /></g><path d="M-36 62C-35 47 -27 40 -11 35L-13 62Z" fill={C.ink} opacity=".22" /><path d="M-11 34Q-2 48 8 34L10 37Q-1 55 -13 37Z" fill={C.white} /></>,
  helene: <><path d="M-35 62C-33 46 -25 40 -11 36H8C22 39 30 46 32 62Z" fill={C.cel} /><path d="M-35 62C-33 46 -25 40 -11 36L-8 62Z" fill={C.deep} /><path d="M-10 26Q-2 31 7 26L9 40L2 62H-6L-13 40Z" fill={C.ink} /><path d="M-13 37L-6 62H-12L-22 41ZM9 37L3 62H9L19 41Z" fill={C.cel1} /><path d="M-8 42Q-1 58 6 42" fill="none" stroke={C.lampL} strokeWidth=".9" /></>,
  solene: <><path d="M-33 62C-32 47 -25 40 -11 35Q-2 41 8 35C21 39 29 46 30 62Z" fill={C.white} /><g stroke={C.ink2} strokeWidth="2"><path d="M-21 46H21M-25 52.500H25M-28 59H28" /></g><path d="M-33 62C-32 47 -25 40 -13 36L-10 62ZM30 62C29 46 21 39 10 36L11 62Z" fill={C.cream} /><path d="M-33 62C-32 47 -25 40 -13 36L-19 62Z" fill={C.sand} /></>,
  karim: <><path d="M-38 62C-37 46 -28 39 -12 34Q-2 40 9 34C25 38 34 46 35 62Z" fill={C.dusk} /><path d="M-38 62C-37 46 -28 39 -12 34L-13 62Z" fill={C.ink2} /><path d="M-11 34Q-2 42 8 34L7 46Q-1 50 -9 46Z" fill={C.cream} /><path d="M-12 33L-1 45L-8 53L-19 40ZM9 33L-1 45L6 53L17 40Z" fill={C.deep} /><path d="M14 51H27V62H14Z" fill={C.ink2} /><path d="M18 45H20.500V56H18Z" fill={C.white} /></>,
  theo: <><path d="M-34 62C-33 46 -26 40 -12 35Q-2 44 9 35C22 39 30 46 31 62Z" fill={C.cel1} /><path d="M-34 62C-33 46 -26 40 -12 35L-10 62Z" fill={C.cel} /><path d="M-15 33Q-2 50 12 33L16 39Q-1 60 -20 40Z" fill={C.cel} /><path d="M-6 47V60M3 47V59" stroke={C.white} strokeWidth="1.800" strokeLinecap="round" /><path d="M-13 28C-17 34 -14 42 -9 44M9 28C14 33 12 41 8 44" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" /><path d="M-12 38L-6 41L-9 49L-15 46ZM12 38L6 41L8 49L14 46Z" fill={C.ink} /></>,
  vasseur: <><path d="M-38 62C-37 46 -28 40 -12 35H9C25 39 34 46 35 62Z" fill={C.ink2} /><path d="M-38 62C-37 46 -28 40 -12 35L-11 62Z" fill={C.ink} /><path d="M-11 33L-2 40L8 33L9 42L-1 62L-10 42Z" fill={C.white} /><path d="M-4 41H2L3 46L1 62H-3L-5 46Z" fill={C.deep} /><path d="M-12 34L-10 48L-2 62H-9L-21 41ZM9 34L8 48L0 62H7L19 41Z" fill={C.dusk} /></>,
  echarpe: <><path d="M-35 62C-34 46 -26 40 -12 35H9C23 39 31 46 32 62Z" fill={C.ink2} /><path d="M-15 32Q-2 42 13 32L15 42Q-1 52 -17 42Z" fill={C.white} /><path d="M-10 35L-13 44M-2 37V48M6 36L10 45" stroke={C.deep} strokeWidth="3.500" /><path d="M4 44L12 42L14 62H5Z" fill={C.white} /><path d="M4.500 51L13 49.500M5 58L13.600 57" stroke={C.deep} strokeWidth="3" /></>,
  daniel: <><path d="M-35 62C-34 46 -26 40 -12 35Q-2 42 9 35C23 39 31 46 32 62Z" fill={C.lampL} /><path d="M-35 62C-34 46 -26 40 -12 35L-10 62Z" fill={C.lamp} /><path d="M-12 34L-1 46L-9 53L-18 40ZM9 34L-1 46L7 53L16 40Z" fill={C.white} /><path d="M-1 46V62" stroke={C.woodD} strokeWidth="1.200" /></>,
  meera: <><path d="M-34 62C-33 47 -26 40 -11 35Q-2 40 8 35C22 39 30 46 31 62Z" fill={C.night} /><path d="M-34 62C-33 47 -26 40 -11 35L-10 62Z" fill={C.dusk} /><path d="M-14 32Q-2 42 12 32L14 43Q-1 52 -16 43Z" fill={C.lamp} /></>,
  lin: <><path d="M-32 62C-31 47 -24 40 -11 35Q-2 41 8 35C21 39 28 46 29 62Z" fill={C.coralL} /><path d="M-32 62C-31 47 -24 40 -11 35L-9 62Z" fill={C.coral} /></>,
  bruno: <><path d="M-38 62C-37 46 -28 39 -12 34Q-2 40 9 34C25 38 34 46 35 62Z" fill={C.wood} /><path d="M-38 62C-37 46 -28 39 -12 34L-12 62Z" fill={C.woodD} /><path d="M-10 35Q-2 43 8 35L7 62H-10Z" fill={C.white} /></>,
  luc: <><path d="M-37 62C-36 46 -28 39 -12 34Q-2 40 9 34C25 38 33 46 34 62Z" fill={C.lamp} /><path d="M-37 62C-36 46 -28 39 -12 34L-12 62Z" fill="#d9a42c" /></>,
  agnes: <><path d="M-34 62C-33 47 -26 40 -11 35Q-2 41 8 35C22 39 30 46 31 62Z" fill={C.coral} /><path d="M-34 62C-33 47 -26 40 -11 35L-12 62Z" fill={C.coralD} /></>,
  awa: <><path d="M-33 62C-32 47 -25 40 -11 35Q-2 43 8 35C21 39 29 46 30 62Z" fill={C.white} /><path d="M-33 62C-32 47 -25 40 -11 35L-9 62Z" fill={C.sand} /><path d="M-11 34L-13 62H-6L-7 40ZM8 34L6 41V62H12L12 38Z" fill={C.deep} /></>,
  casque: <><path d="M-33 62C-32 47 -25 40 -11 35Q-2 41 8 35C21 39 28 46 29 62Z" fill={C.cream} /><path d="M-33 62C-32 47 -25 40 -11 35L-10 62Z" fill={C.sand} /></>,
};
export const Bust = ({ who, mood, look }: { who: Who; mood?: Mood; look?: number }) => <><g>{BUST[who]}</g><g transform="translate(0 4)"><Head who={who} mood={mood} look={look} /></g></>;
/** The skin of somebody, and its shadow: for the hands. */
export const skins = (who: Who): [string, string] => [LOOK[who].skin, shade(LOOK[who].skin)];
export const Portrait = ({ who, mood, look, flip, bg }: { who: Who; mood?: Mood; look?: number; flip?: boolean; bg?: string }) => (
  <svg viewBox="-42 -42 84 104" aria-hidden="true">{bg && <path d="M-42 -42H42V62H-42Z" fill={bg} />}<g transform={flip ? 'scale(-1 1)' : undefined}><Bust who={who} mood={mood} look={look} /></g></svg>
);
export { mix };
