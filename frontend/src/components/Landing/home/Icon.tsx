// The line icons of the home page (the classroom's buttons, arrows, ticks).
import React from 'react';

const DRAWINGS = {
  go: <path d="M4 12h16M13 5l7 7-7 7" />,
  down: <path d="M5 9l7 7 7-7" />,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3" /></>,
  camera: <><rect x="3" y="6" width="12" height="12" rx="2.5" /><path d="M15 10.5l6-3v9l-6-3" /></>,
  hand: <path d="M8 12V6a1.5 1.5 0 013 0v5V4.5a1.5 1.5 0 013 0V11V6.5a1.5 1.5 0 013 0V14a7 7 0 01-7 7c-3 0-4.5-1.600-6-4.5L4.5 13a1.5 1.5 0 012.600-1.400z" />,
  pen: <path d="M4 20l1-4L16 5l3 3L8 19z" />,
  screen: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 13V8M9.5 10L12 7.5 14.5 10" /></>,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  leave: <path d="M3 14c5-4.5 13-4.5 18 0l-2 3-4-1.500v-2.200a12 12 0 00-6 0v2.200L5 17z" />,
  play: <path d="M8 5l11 7-11 7z" fill="currentColor" />,
};

export type IconName = keyof typeof DRAWINGS;

export const Icon: React.FC<{ of: IconName }> = ({ of }) => (
  <svg className="hp-ic" viewBox="0 0 24 24" aria-hidden focusable="false">{DRAWINGS[of]}</svg>
);
