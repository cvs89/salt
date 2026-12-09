"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

interface CountUpMetricProps {
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  color: string;
}

export function CountUpMetric({
  value,
  prefix = "",
  suffix,
  decimals = 0,
  color,
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      // Cubic expo-like deceleration
      const eased = 1 - Math.pow(1 - progress, 4);
      setCurrent(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setCurrent(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <span
      ref={ref}
      style={{ color }}
      className="font-display text-6xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-[-0.04em] leading-none tabular-nums"
    >
      {prefix}
      {current.toFixed(decimals)}
      {suffix}
    </span>
  );
}
