import React, { useEffect, useState } from 'react';

/**
 * Dot that travels along a straight line once after mounting.
 * (SMIL <animateMotion> inserted after page load starts at document time 0 and
 * would already be finished, so the motion is driven with requestAnimationFrame.)
 * Remount with a new `key` to replay.
 */
const MovingDot: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  r?: number;
  dur?: number;
  delay?: number;
}> = ({ x1, y1, x2, y2, color, r = 6, dur = 900, delay = 0 }) => {
  const [t, setT] = useState(-1);

  useEffect(() => {
    let raf = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const v = (now - start) / dur;
      setT(v < 0 ? -1 : Math.min(1, v));
      if (v < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [dur, delay]);

  if (t < 0) return null;
  const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
  return <circle cx={x1 + (x2 - x1) * e} cy={y1 + (y2 - y1) * e} r={r} fill={color} />;
};

export default MovingDot;
