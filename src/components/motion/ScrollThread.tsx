"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * Continuous hand-stitched margin thread running vertically down the viewport
 * on wide screens, physically binding every section into one unbroken monograph.
 */
export function ScrollThread() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 bottom-0 left-3.5 z-30 hidden xl:flex flex-col items-center py-24 mix-blend-difference"
    >
      <span className="h-1.5 w-1.5 bg-[#f7f4ed]" />
      <div className="relative my-3 w-px flex-1 bg-[#f7f4ed]/25">
        <motion.div
          style={{ scaleY: smoothProgress }}
          className="h-full w-full origin-top bg-[#ec1078]"
        />
      </div>
      <span className="font-mono text-[8px] tracking-[0.26em] uppercase text-[#f7f4ed]/70 [writing-mode:vertical-rl] rotate-180">
        SALT WORLDWIDE
      </span>
    </div>
  );
}
