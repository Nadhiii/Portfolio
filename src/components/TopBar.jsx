import { useState } from 'react';
import { trackEvent } from '../utils/analytics.js';
import { useTheme } from '../theme.js';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
];

const WORK_STOPS = ['work', 'nandini', 'nexus', 'team'];

export default function TopBar({ current: stop, onGo }) {
  const current = WORK_STOPS.includes(stop) ? 'work' : stop;
  const [open, setOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const dark = theme === 'dark';

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    onGo(id);
  };

  return (
    <header className="topbar">
      <a
        href="#home"
        className="topbar__brand"
        onClick={(e) => {
          trackEvent('logo_click', 'Navigation', 'Header logo');
          go(e, 'home');
        }}
      >
        <span className="topbar__mark">MP</span>
        <span>Mahanadhi Parisara</span>
      </a>
      <div className="topbar__end">
        <button
          type="button"
          className="topbar__theme"
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={dark ? 'Light mode' : 'Dark mode'}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            trackEvent('theme_toggle', 'Engagement', dark ? 'light' : 'dark');
            toggleTheme(r.left + r.width / 2, r.top + r.height / 2);
          }}
        >
          {dark ? (
            // Sun
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            // Moon
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
            </svg>
          )}
        </button>
        <button
          type="button"
          className="topbar__menu"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => {
            if (!open) trackEvent('mobile_menu_open', 'Navigation', 'Mobile menu opened');
            setOpen((o) => !o);
          }}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="main-nav" aria-label="Main" className={`topbar__nav${open ? ' is-open' : ''}`}>
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`topbar__link${current === l.id ? ' is-current' : ''}`}
              aria-current={current === l.id ? 'page' : undefined}
              onClick={(e) => {
                trackEvent('nav_click', 'Navigation', l.label);
                go(e, l.id);
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="topbar__cta"
            onClick={(e) => {
              trackEvent('nav_click', 'Navigation', "Let's talk");
              go(e, 'contact');
            }}
          >
            Let&rsquo;s talk
          </a>
        </nav>
      </div>
    </header>
  );
}
