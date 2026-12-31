// The expressions of the chapters that are open to this reader, in a line each. They come with the pages.
import type { Short } from './types';

const LIST = new Map<number, Short>();
export const takeList = (list: Short[]) => { for (const e of list) LIST.set(e.n, e); };
export const shortOf = (n: number) => LIST.get(n);
