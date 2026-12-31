// Things of every day that come back in several pictures. Each one stands on 0 0.
import type { ReactNode } from 'react';
import { C, F, L, X } from './ink';

export const Pot = ({ f = 'b', p }: { f?: string; p?: string }) => <><X d="M-15 -8Q-26 -8 -27 -24H-22Q-20 -16 -14 -17ZM14 -20Q24 -20 23 -12Q22 -6 13 -7V-10Q19 -10 19 -13Q19 -17 14 -16Z" f={f} /><X d="M-14 0Q-18 -12 -11 -22H11Q18 -12 14 0Z" f={f} p={p} /><F d="M5 -22H11Q18 -12 14 0H7Q12 -12 5 -22Z" p="h" /><X d="M-9 -22Q0 -29 9 -22Z" f={f} /><C y={-28} r={2.4} f="y" /></>;
export const Mug = ({ f = 'w', full = 'od' }: { f?: string; full?: string }) => <><X d="M9 -13Q18 -13 17 -7Q16 -2 8 -3V-6Q13 -5.6 13 -8Q13 -10.4 9 -10Z" f={f} /><X d="M-10 -16H10L8 0H-8Z" f={f} /><F d="M3 -16H10L8 0H3Z" p="h" /><C y={-16} r={10} ry={2.8} f={full} /></>;
export const Key = ({ f = 'y' }: { f?: string }) => <><X d="M8 -2.4H34V2.4H31V8H27V2.4H23V7H19V2.4H8Z" f={f} /><C x={0} y={0} r={9} f={f} /><C x={0} y={0} r={4} f="w" /></>;
export const Glasses = () => <><C x={-8} y={0} r={7} f="bl" w={2} /><C x={9} y={0} r={7} f="bl" w={2} /><L w={2} d="M-1 -1Q.5 -3 2 -1M-15 -1L-20 -7M16 -1L21 -7" /></>;
/** A sofa, 110 wide. */
export const Sofa = ({ f = 'r', p }: { f?: string; p?: string }) => <><X d="M-44 -10V-44Q-44 -52 -34 -52H34Q44 -52 44 -44V-10Z" f={f} p={p} /><X d="M-42 -8V-24H0V-8ZM0 -8V-24H42V-8Z" f={f} p={p} /><X d="M-55 -30Q-55 -36 -48 -36T-41 -30V0H-55ZM41 -30Q41 -36 48 -36T55 -30V0H41Z" f={f} /><X d="M-41 -9H41V0H-41Z" f={f} /><F d="M20 -52H34Q44 -52 44 -44V-24H34Q34 -44 20 -52ZM49 -36Q55 -36 55 -30V0H49Z" p="h" /><L w={2.6} d="M-50 0V5M50 0V5" /></>;
/** A picture in its frame. */
export const Frame = ({ w = 40, h = 30, children, f = 'y' }: { w?: number; h?: number; children?: ReactNode; f?: string }) => <><X d={`M${-w / 2 - 4} ${-h / 2 - 4}H${w / 2 + 4}V${h / 2 + 4}H${-w / 2 - 4}Z`} f={f} /><X d={`M${-w / 2} ${-h / 2}H${w / 2}V${h / 2}H${-w / 2}Z`} f="w" />{children}</>;
export const Suitcase = ({ f = 'r', p }: { f?: string; p?: string }) => <><X d="M-7 -30V-36H7V-30H4V-33H-4V-30Z" f="k" w={1} /><X d="M-20 -30H20V0H-20Z" f={f} p={p} /><F d="M8 -30H20V0H8Z" p="h" /><X d="M-14 -30H-10V0H-14ZM10 -30H14V0H10Z" f="o" w={1} /><X d="M-4 -30H4V-25H-4Z" f="y" w={1} /></>;
