import { useLayoutEffect, useState } from 'react';
import type { RefObject } from 'react';

/**
 * The menu always fits the height of the screen, with no scrollbar.
 *
 * Its lines share the room really left between the logo and the account line. On a tall screen
 * they are comfortable, with the names of the groups; with less room the names become thin lines,
 * then the lines get a little thinner, and the pages of a folder open beside the menu instead of
 * under it. The size does not depend on which folders are open, so nothing moves when one opens.
 */
export interface MenuFit {
    /** Height of a line, in px. */
    row: number;
    /** Height of the thin line between two groups, in px. */
    rule: number;
    /** The names of the groups are written (otherwise a thin line separates the groups). */
    names: boolean;
    /** The pages of a folder are listed under it (otherwise they open in a small panel). */
    inline: boolean;
}

interface MenuContent {
    /** Lines always shown. */
    lines: number;
    /** Pages inside folders. */
    pages: number;
    folders: number;
    groups: number;
    /** Groups that have a name to write. */
    named: number;
    /** Folded to its icons. */
    collapsed: boolean;
    /** The phone menu: lines for a finger. */
    touch: boolean;
}

// These sizes are the ones of Layout.css (.al-nav, .al-group-label, .al-group-rule, .al-sub).
const NAV_PADDING = 16;
const NAME_HEIGHT = 27;
const RULE_HEIGHT = 11;
const RULE_HEIGHT_TIGHT = 7;
const FOLDER_PADDING = 6;
/** A page of a folder is a little thinner than a line of the menu. */
export const PAGE_RATIO = 0.88;
/** Under this height a line cannot be read or clicked well: the list may then move, without a scrollbar. */
const ROW_FLOOR = 19;
const ROW_FLOOR_TOUCH = 24;

export function fitMenu(height: number, c: MenuContent): MenuFit {
    const room = height - NAV_PADDING;
    const breaks = Math.max(0, c.groups - 1);
    const rules = breaks * RULE_HEIGHT;
    const comfortable = c.touch ? 36 : 27;

    const allPages = c.lines + c.pages * PAGE_RATIO;
    const inline = !c.collapsed && c.pages > 0
        && (room - rules - c.folders * FOLDER_PADDING) / allPages >= comfortable;

    const rows = inline ? allPages : c.lines;
    const left = room - (inline ? c.folders * FOLDER_PADDING : 0);
    // A group without a name (the first one) still has its place; the others get a name instead of a thin line.
    const withNames = c.named * NAME_HEIGHT;
    const names = !c.collapsed && (left - withNames) / rows >= comfortable + 1;

    const tight = !names && (left - rules) / rows < comfortable - 2;
    const rule = tight ? RULE_HEIGHT_TIGHT : RULE_HEIGHT;
    const row = (left - (names ? withNames : breaks * rule)) / Math.max(1, rows);
    const max = c.touch ? 46 : 40;
    const floor = c.touch ? ROW_FLOOR_TOUCH : ROW_FLOOR;
    return { row: Math.max(floor, Math.min(max, Math.floor(row * 10) / 10)), rule, names, inline };
}

export default function useMenuFit(nav: RefObject<HTMLElement | null>, content: MenuContent): MenuFit {
    const { lines, pages, folders, groups, named, collapsed, touch } = content;
    const [fit, setFit] = useState<MenuFit>(() => fitMenu((typeof window === 'undefined' ? 900 : window.innerHeight) - 170, content));

    useLayoutEffect(() => {
        const el = nav.current;
        if (!el) return;
        const measure = () => {
            if (!el.clientHeight) return;
            const next = fitMenu(el.clientHeight, { lines, pages, folders, groups, named, collapsed, touch });
            setFit(now => (now.row === next.row && now.rule === next.rule && now.names === next.names && now.inline === next.inline ? now : next));
        };
        measure();
        const watch = new ResizeObserver(measure);
        watch.observe(el);
        return () => watch.disconnect();
    }, [nav, lines, pages, folders, groups, named, collapsed, touch]);

    return fit;
}
