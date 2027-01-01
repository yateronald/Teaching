// What a child of six draws with four crayons: a pot that is too big, his great-aunt and her glasses, a sun, and
// the pasta, one by one. The strokes go beyond the lines.
import { dots, flecks, inBox, inDisc, line, rnd, type Pt } from './pen';

/** Colouring in: a line that goes back and forth inside a box, and a little outside it. */
const scribble = (seed: number, x: number, y: number, w: number, h: number, step = 4): string => { const k = rnd(seed), p: Pt[] = []; for (let i = 0; i * step < w; i++) p.push([x + i * step + k(-1, 1), i % 2 ? y + k(-3, 2) : y + h + k(-2, 3)]); return line(p); };
export const Crayons = () => (
  <svg viewBox="0 0 260 116" className="rc-torn-art" aria-hidden="true"><g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 20Q34 10 42 22T32 40Q18 40 20 26Q22 16 34 17" stroke="#f0a91c" strokeWidth="3.4" /><path d="M31 4V-2M50 12L57 6M54 28L62 29M46 42L52 49M12 12L6 6M10 30L2 32" stroke="#f0a91c" strokeWidth="3.2" />
    <path d={scribble(4, 93, 54, 74, 40)} stroke="#5b86c9" strokeWidth="3" opacity=".75" /><path d="M88 50Q90 98 96 99Q130 104 164 98Q172 96 172 49M82 52Q128 45 178 51M82 60L70 58M176 59L190 56" stroke="#1f4fb0" strokeWidth="3.4" />
    <path d={flecks(5, 26, q => { const [x, y] = inBox(96, 28, 66, 20)(q); return [x, y, q(0, 3)]; }, [5, 9])} stroke="#e0a52a" strokeWidth="4" /><path d={flecks(8, 12, q => { const [x, y] = inBox(96, 20, 66, 22)(q); return [x, y, q(0, 3)]; }, [4, 8])} stroke="#f7c92f" strokeWidth="3.6" />
    <path d="M110 14q-8 -8 0 -14M128 12q-8 -8 0 -16M146 14q-8 -8 0 -14" stroke="#a9adb8" strokeWidth="2.6" />
    <path d="M208 40Q206 20 224 19Q242 20 240 40Q238 54 224 54Q210 54 208 40Z" stroke="#c8743a" strokeWidth="3" /><path d="M207 32Q200 14 224 11Q250 14 241 33" stroke="#a9adb8" strokeWidth="6" /><path d="M213 36a5.5 5.5 0 1 0 .1 0M233 36a5.5 5.5 0 1 0 .1 0M219 41h9" stroke="#d9391f" strokeWidth="3" /><path d="M214 46Q224 54 234 45" stroke="#d9391f" strokeWidth="2.8" /><path d={scribble(9, 210, 60, 30, 34, 3.6)} stroke="#d9391f" strokeWidth="3" opacity=".8" /><path d="M210 58L204 96H246L238 58M208 66L192 58M240 66L252 54M216 97V110M234 97V110" stroke="#d9391f" strokeWidth="3.2" />
    <path d="M60 66Q58 52 70 52M46 62a10 10 0 1 0 .1 0" stroke="#c8743a" strokeWidth="2.8" opacity="0" /><path d="M38 66a9.5 9.5 0 1 0 .1 0" stroke="#c8743a" strokeWidth="3" /><path d="M29 72Q30 62 40 64Q48 64 47 74" stroke="#7a4a24" strokeWidth="5" /><path d="M34 77h.1M42 77h.1" stroke="#22182c" strokeWidth="3.6" /><path d="M34 81Q38 85 42 81" stroke="#d9391f" strokeWidth="2.6" /><path d="M38 86V104M38 91L26 86M38 91L60 80M38 104L31 114M38 104L45 114" stroke="#2f7d62" strokeWidth="3.6" /><path d="M58 88H72V76H58Z" stroke="#f0a91c" strokeWidth="3" /><path d={scribble(3, 60, 78, 12, 8, 3)} stroke="#f7c92f" strokeWidth="3" />
    <path d={dots(7, 9, inDisc(110, 130, 60))} stroke="#e0a52a" strokeWidth="2.4" opacity=".6" />
  </g></svg>
);
