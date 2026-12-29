"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

interface CountUpMetricProps {
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  color?: string;
  suffixColor?: string;
  className?: string;
}

export function CountUpMetric({
  value,
  prefix = "",
  suffix,
  decimals = 0,
  color,
  suffixColor,
  className = "font-display text-6xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-[-0.04em] leading-none tabular-nums",
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const [current, setCurrent] = useState<number>(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    if (
      prefersReducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCurrent(value);
      return;
    }

    const duration = 1150;
    const startTime = performance.now();
    let frameId = 0;

    setCurrent(0);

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
  }, [inView, prefersReducedMotion, value]);

  const formattedFinal = `${prefix}${value.toFixed(decimals)}${suffix}`;

  return (
    <span
      ref={ref}
      style={color ? { color } : undefined}
      className={className}
    >
      <span className="sr-only">{formattedFinal}</span>
      <span aria-hidden="true">
        {prefix}
        {current.toFixed(decimals)}
        {suffixColor ? (
          <span style={{ color: suffixColor }}>{suffix}</span>
        ) : (
          suffix
        )}
      </span>
    </span>
  );
}
