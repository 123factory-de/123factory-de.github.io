import React, { useEffect, useRef, useState } from 'react';

/**
 * Animated stat counter that defaults to the final target number before the
 * scroll-triggered animation starts (and in static/no-JS/reduced-motion renders),
 * avoiding an initial "0+" state.
 */
export default function StatCounter({ value, suffix = '+', active = false, duration = 1500 }) {
  const target = Number(value) || 0;
  const [displayValue, setDisplayValue] = useState(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!active && !hasAnimatedRef.current) {
      setDisplayValue(target);
    }
  }, [target, active]);

  useEffect(() => {
    if (!active || hasAnimatedRef.current) return;

    if (
      typeof window === 'undefined' ||
      typeof window.requestAnimationFrame !== 'function' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      hasAnimatedRef.current = true;
      setDisplayValue(target);
      return;
    }

    let rafId = null;
    let startTime = null;

    const tick = (now) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * ease));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        hasAnimatedRef.current = true;
        setDisplayValue(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      setDisplayValue(target);
    };
  }, [active, target, duration]);

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
}
