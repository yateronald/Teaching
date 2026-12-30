// How the people of the book hold their arms.

/** Shoulder and elbow, in degrees: 0 hangs down, 90 points forward. */
export type Arm = [number, number];
export const A = Math.PI / 180;
/** Where the hand of an arm is, for what it holds. */
export const handAt = (side: 'left' | 'right', arm: Arm): [number, number] => { const x = side === 'left' ? -14 : 14; return [x + 25 * Math.sin(arm[0] * A) + 23 * Math.sin(arm[1] * A), -103 + 25 * Math.cos(arm[0] * A) + 23 * Math.cos(arm[1] * A)]; };
