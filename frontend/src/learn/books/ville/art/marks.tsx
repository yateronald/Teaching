// Things that people hold: the brush and the pot of Lucien, the suitcase of Zélie, the key.
import { C } from './axo';

export const BRUSH = <g transform="rotate(36)"><path d="M-1 6L1 6L1.6 -12L-1.6 -12Z" className="f" fill={C.wood} /><path d="M-3 -12L3 -12L3 -17L-3 -17Z" className="f" fill={C.stone} /><path d="M-3 -17L3 -17L2 -24L-2.4 -23Z" className="f" fill={C.coral} /></g>;
export const POT = <g><path d="M-6 6Q0 -4 6 6" className="l" style={{ strokeWidth: 1.2 }} /><path d="M-7 6L7 6L6 19L-6 19Z" className="f" fill={C.stone} /><path d="M-7 6L7 6L6.6 9L3 9L2 13L-1 9L-6.6 9Z" className="f" fill={C.coral} /></g>;
export const CASE = <g transform="translate(-2 0)"><path d="M-3 6L-3 2Q-3 0 -1 0L3 0Q5 0 5 2L5 6" className="l" style={{ strokeWidth: 1.6 }} /><path d="M-15 6L17 6Q19 6 19 8L19 48L-17 48L-17 8Q-17 6 -15 6Z" className="f" fill={C.coral} /><path d="M-9 6L-9 48M11 6L11 48" className="l" /><circle cx="-10" cy="51" r="2.6" className="k n" /><circle cx="12" cy="51" r="2.6" className="k n" /></g>;
export const KEY = <g transform="rotate(70)"><circle cx="0" cy="-8" r="4.2" className="f" fill={C.sun} /><circle cx="0" cy="-8.6" r="1.6" className="f" fill="#fff" /><path d="M-1.1 -4L1.1 -4L1.1 6L4 6L4 8.4L1.1 8.4L1.1 11L-1.1 11Z" className="f" fill={C.sun} /></g>;
