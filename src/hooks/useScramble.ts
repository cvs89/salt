"use client";

import { useCallback } from "react";

interface UseScrambleOptions {
  duration?: number;
  tickMs?: number;
}

/**
 * No-op text hook (character scramble "coding" effect removed per client feedback).
 */
export function useScramble(text: string, _options: UseScrambleOptions = {}) {
  const trigger = useCallback(() => {}, []);
  return { display: text, trigger };
}
