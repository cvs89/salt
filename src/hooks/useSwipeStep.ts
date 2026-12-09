"use client";

import { useRef } from "react";

interface UseSwipeStepOptions {
  onNext: () => void;
  onPrev: () => void;
  threshold?: number;
}

export function useSwipeStep({
  onNext,
  onPrev,
  threshold = 40,
}: UseSwipeStepOptions) {
  const startX = useRef<number | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (startX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? startX.current;
    const delta = startX.current - endX;
    startX.current = null;

    if (Math.abs(delta) >= threshold) {
      if (delta > 0) onNext();
      else onPrev();
    }
  };

  return { onTouchStart, onTouchEnd };
}
