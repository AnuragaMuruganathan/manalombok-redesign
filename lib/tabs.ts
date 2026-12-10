import type { KeyboardEvent } from "react";

/**
 * Keyboard support for the ARIA tabs pattern: only the selected tab is in the Tab order,
 * and the arrow keys, Home and End move between tabs and select them.
 */
export function tabNav(n: number, current: number, count: number, select: (n: number) => void) {
  return {
    tabIndex: n === current ? 0 : -1,
    onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      let next: number | null = null;
      if (step) next = (n + step + count) % count;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = count - 1;
      if (next === null) return;
      e.preventDefault();
      select(next);
      const tabs = e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]');
      tabs?.[next]?.focus();
    },
  };
}
