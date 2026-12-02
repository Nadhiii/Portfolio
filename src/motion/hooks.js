import { useEffect, useState } from 'react';

// Small helpers shared by the product animations on the project stops.
// Rules: play only while on screen and the tab is visible, stop for good with reduced motion,
// and always offer a pause button (anything that moves for more than 5 seconds needs one).

const mq = () => window.matchMedia?.('(prefers-reduced-motion: reduce)');

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => Boolean(mq()?.matches));
  useEffect(() => {
    const m = mq();
    if (!m) return undefined;
    const on = (e) => setReduced(e.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return reduced;
}

// True while at least `amount` of the element is on screen and the tab is visible.
export function useOnScreen(el, amount = 0.35) {
  const [seen, setSeen] = useState(false);
  const [visible, setVisible] = useState(() => document.visibilityState !== 'hidden');
  useEffect(() => {
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: amount });
    io.observe(el);
    return () => io.disconnect();
  }, [el, amount]);
  useEffect(() => {
    const on = () => setVisible(document.visibilityState !== 'hidden');
    document.addEventListener('visibilitychange', on);
    return () => document.removeEventListener('visibilitychange', on);
  }, []);
  return seen && visible;
}

// Walks through `durations` (ms per step) in a loop while `playing`. Returns the current step.
// With reduced motion it sits on `still` (the step that tells the whole story in one frame).
export function useTimeline(durations, player, still) {
  const [step, setStep] = useState(0);
  const { playing } = player;
  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step]);
    return () => clearTimeout(t);
  }, [playing, step, durations]);
  return player.reduced ? still : step;
}

// Everything one animation needs: a ref for the frame, whether it plays, and a pause control.
export function usePlayer() {
  // A callback ref, so the observer follows the frame when it mounts later (a tab switch).
  const [el, ref] = useState(null);
  const reduced = useReducedMotion();
  const onScreen = useOnScreen(el);
  const [paused, setPaused] = useState(false);
  return {
    ref,
    reduced,
    paused,
    playing: onScreen && !paused && !reduced,
    toggle: () => setPaused((p) => !p),
  };
}
