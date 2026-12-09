"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseScrambleOptions {
  duration?: number;
  tickMs?: number;
}

/**
 * Character scramble effect matching researchdesignagency.com:
 * 200ms duration, 30ms tick, deduplicated character pool drawn from the target string,
 * locking characters left-to-right while preserving whitespace.
 */
export function useScramble(
  text: string,
  { duration = 200, tickMs = 30 }: UseScrambleOptions = {}
) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [text]);

  const trigger = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (timerRef.current) clearInterval(timerRef.current);

    const pool = [...new Set(text.replace(/\s/g, "").split(""))];
    if (pool.length === 0) return;

    const totalTicks = Math.max(1, duration / tickMs);
    const step = text.length / totalTicks;
    let resolvedCount = 0;

    timerRef.current = setInterval(() => {
      resolvedCount += step;
      if (resolvedCount >= text.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = null;
        setDisplay(text);
        return;
      }

      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < resolvedCount) return char;
          return pool[Math.floor(Math.random() * pool.length)];
        })
        .join("");

      setDisplay(next);
    }, tickMs);
  }, [text, duration, tickMs]);

  return { display, trigger };
}
