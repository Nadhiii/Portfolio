import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './motion.css';

// Drawing helpers for the product animations. The play/pause logic is in hooks.js.

export function PauseButton({ player, label, dark = false, inline = false }) {
  if (player.reduced) return null;
  const word = player.paused ? 'Play' : 'Pause';
  return (
    <button
      type="button"
      className={`mo-pause${dark ? ' mo-pause--dark' : ''}${inline ? ' mo-pause--inline' : ''}`}
      aria-pressed={player.paused}
      aria-label={`${word} the ${label} animation`}
      onClick={player.toggle}
    >
      <span aria-hidden="true" className={player.paused ? 'mo-pause__play' : 'mo-pause__bars'} />
      {word}
    </button>
  );
}

// Draws a fixed-size design (w x h) scaled to fit its box: 'width' fills the width,
// 'contain' fits inside both sides and centres. `narrow` ({ below, x, w }) shows only a slice
// of the design, from x and w wide, when the box is narrower than `below` (phones).
export function Fit({ w, h, mode = 'width', narrow, className = '', children }) {
  const box = useRef(null);
  const [view, setView] = useState({ scale: 0, x: 0 });
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const measure = () => {
      // offsetWidth ignores the desktop stage's own scale, which is what we want here.
      const bw = el.offsetWidth;
      const bh = el.offsetHeight;
      if (!bw) return;
      if (narrow && bw < narrow.below) setView({ scale: bw / narrow.w, x: narrow.x });
      else setView({ scale: mode === 'contain' ? Math.min(bw / w, bh / h) : bw / w, x: 0 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h, mode, narrow]);
  const { scale, x } = view;
  const height = mode === 'width' ? h * scale : undefined;
  return (
    <div ref={box} className={`mo-fit mo-fit--${mode} ${className}`} style={height ? { height } : undefined}>
      <div className="mo-fit__inner" style={{ width: w, height: h, transform: `scale(${scale || 0.0001}) translateX(${-x}px)` }}>
        {children}
      </div>
    </div>
  );
}

// A number that rolls to its new value instead of jumping.
export function Tick({ value, format = (n) => n.toLocaleString('en-IN'), ms = 500, animate = true }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (!animate) {
      from.current = value;
      setShown(value);
      return undefined;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const frame = (now) => {
      const t = Math.min(1, (now - start) / ms);
      const e = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(a + (value - a) * e));
      if (t < 1) raf = requestAnimationFrame(frame);
      else from.current = value;
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      from.current = value;
    };
  }, [value, ms, animate]);
  return format(shown);
}
