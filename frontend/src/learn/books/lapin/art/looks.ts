/**
 * How the page of an expression is laid out, and the colour of its paper, which is the one
 * the drawing ends on: the picture has no frame.
 * `dark`: the drawing ends on a dark ground, where the number of the page is white.
 *   top: the drawing first; foot: the drawing last; band: the drawing in the middle.
 */
export type Look = ['top' | 'foot' | 'band', 'p' | 'a' | 'al' | 'b' | 'bl' | 'k', ('dark' | 'light')?];
export const LOOKS: Record<number, Look> = {
  11: ['foot', 'al', 'dark'], 12: ['top', 'bl'], 13: ['foot', 'bl'], 14: ['top', 'p'], 15: ['top', 'p'], 16: ['foot', 'bl'], 17: ['foot', 'al'], 18: ['top', 'p'], 19: ['foot', 'p', 'dark'], 20: ['foot', 'a'],
  21: ['foot', 'al', 'dark'], 22: ['top', 'bl'], 23: ['foot', 'a'], 24: ['foot', 'bl'], 25: ['foot', 'b'], 26: ['top', 'p'], 27: ['foot', 'bl'], 28: ['foot', 'al', 'dark'], 29: ['foot', 'b'], 30: ['top', 'p'],
  31: ['foot', 'al'], 32: ['foot', 'bl', 'dark'], 33: ['foot', 'b'], 34: ['top', 'p'], 35: ['top', 'al'], 36: ['foot', 'bl'], 37: ['foot', 'p'], 38: ['top', 'p'], 39: ['foot', 'al'], 40: ['foot', 'bl', 'dark'],
  41: ['top', 'a'], 42: ['foot', 'al'], 43: ['foot', 'a'], 44: ['top', 'bl'], 45: ['top', 'p'], 46: ['foot', 'bl'], 47: ['foot', 'bl'], 48: ['foot', 'al', 'dark'], 49: ['top', 'bl'], 50: ['foot', 'al', 'dark'],
  71: ['top', 'p'], 72: ['foot', 'al', 'dark'], 73: ['foot', 'b'], 74: ['top', 'bl'], 75: ['top', 'p'], 76: ['foot', 'b'], 77: ['foot', 'al'], 78: ['top', 'p'], 79: ['top', 'bl'], 80: ['foot', 'b'],
  81: ['foot', 'al', 'dark'], 82: ['top', 'p'], 83: ['foot', 'a', 'light'], 84: ['top', 'al'], 85: ['foot', 'al', 'dark'], 86: ['top', 'bl'], 87: ['foot', 'b'], 88: ['top', 'p'], 89: ['foot', 'b'], 90: ['top', 'al'],
  91: ['top', 'p'], 92: ['foot', 'b'], 93: ['foot', 'bl'], 94: ['top', 'al'], 95: ['foot', 'b', 'dark'], 96: ['top', 'p'], 97: ['top', 'b'], 98: ['foot', 'a', 'light'], 99: ['top', 'bl'], 100: ['foot', 'bl'],
  51: ['foot', 'a', 'light'], 52: ['top', 'b'], 53: ['foot', 'bl'], 54: ['top', 'al'], 55: ['foot', 'bl', 'dark'], 56: ['foot', 'al'], 57: ['top', 'a'], 58: ['foot', 'al'], 59: ['foot', 'bl'], 60: ['top', 'bl'],
  61: ['top', 'p'], 62: ['foot', 'al'], 63: ['foot', 'b'], 64: ['top', 'p'], 65: ['foot', 'bl'], 66: ['foot', 'al', 'dark'], 67: ['top', 'bl'], 68: ['foot', 'bl'], 69: ['foot', 'b'], 70: ['top', 'b'],
  1: ['top', 'bl'], 2: ['foot', 'a'], 3: ['foot', 'bl'], 4: ['top', 'p'], 5: ['top', 'p'], 6: ['foot', 'al'], 7: ['foot', 'bl'], 8: ['foot', 'b'], 9: ['top', 'b'], 10: ['foot', 'bl'],
};
