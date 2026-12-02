import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

// Light and dark mode. index.html sets <html data-theme> before the first paint; this keeps it
// in sync: a choice made with the toggle is saved, otherwise the page follows the system setting.
const KEY = 'theme';
const media = () => window.matchMedia?.('(prefers-color-scheme: dark)');

function saved() {
  try {
    const t = localStorage.getItem(KEY);
    return t === 'light' || t === 'dark' ? t : null;
  } catch {
    return null;
  }
}

function apply(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
    m.setAttribute('content', theme === 'dark' ? '#121110' : '#F4F3EF');
  });
}

export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || (media()?.matches ? 'dark' : 'light'),
  );

  // No saved choice: follow the system when it changes (for example at sunset).
  useEffect(() => {
    const mq = media();
    if (!mq) return undefined;
    const onChange = (e) => {
      if (saved()) return;
      const t = e.matches ? 'dark' : 'light';
      apply(t);
      setTheme(t);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Flip the theme. With View Transitions, the new theme spreads out in a circle from (x, y).
  const toggle = useCallback(
    (x, y) => {
      const next = theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* storage blocked: the choice lasts for this visit only */
      }
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const swap = () => {
        apply(next);
        flushSync(() => setTheme(next));
      };
      if (!document.startViewTransition || reduced) {
        swap();
        return;
      }
      const root = document.documentElement.style;
      root.setProperty('--tx', `${x}px`);
      root.setProperty('--ty', `${y}px`);
      root.setProperty('--tr', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
      document.startViewTransition(swap);
    },
    [theme],
  );

  return [theme, toggle];
}
