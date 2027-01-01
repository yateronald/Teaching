// One thing of a picture, that can be touched: white, until its word has been found.
import { createContext, useContext, useId, type ReactNode } from 'react';

export interface Lit { /** Has this thing its colour? */ has: (id: string) => boolean; /** How many things of the picture have their colour: what is around them follows, bit by bit. */ n: number; /** The things of this picture that can be touched, and their name for a screen reader. */ name?: (id: string) => string | undefined; last?: string }
export const LitCtx = createContext<Lit>({ has: () => true, n: 999 });
/** `one`: made of several of the same thing; alone, only the first is shown. */
export function It({ id, children }: { id: string; one?: boolean; /** Its place, « x y w h », when what one sees is only a part of what is drawn. */ box?: string; children: ReactNode }) {
  const c = useContext(LitCtx), on = c.has(id), name = c.name?.(id);
  return <g className={`mv-it${on ? '' : ' w'}${c.last === id ? ' is-last' : ''}`} data-it={id} {...(name ? { role: 'button', tabIndex: 0, 'aria-label': name, 'aria-pressed': on } : {})}>{children}</g>;
}
/** What is not a word (the sky, the people, the far roofs): coloured after `from` words. */
export const Around = ({ children, from = 1 }: { children: ReactNode; from?: number }) => <g className={useContext(LitCtx).n >= from ? undefined : 'w'}>{children}</g>;
/** Seen through a hole. (Its name must be its own: the same picture may be on two pages, and a hidden page hides its holes.) */
export function Clip({ d, children }: { d: string; children: ReactNode }) {
  const id = `mv-c${useId().replace(/\W/g, '')}`;
  return <><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></>;
}
