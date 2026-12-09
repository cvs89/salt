"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { VerticalStripReveal } from "@/components/motion/VerticalStripReveal";
import { ScrambleLink } from "@/components/motion/ScrambleLink";

/**
 * Culture Spotlight inspired by researchdesignagency.com's NO AGENDA section:
 * Dual-parallax dark canvas with VerticalStripReveal clip-path strips opening
 * progressively as you scroll, paired with mix-blend-difference typography.
 */
export function CultureStripSection() {
  const outerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const fgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={outerRef}
      aria-label="SALT Culture Manifesto"
      className="relative overflow-hidden bg-[#0a0a0b] py-28 sm:py-36 lg:py-44 text-white"
    >
      {/* Background Grayscale Parallax Atmosphere */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 scale-125 opacity-25 grayscale will-change-transform"
      >
        <img
          src="/images/neon-district.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex items-center justify-between border-b border-white/15 pb-4 font-mono text-[11px] uppercase tracking-[0.24em] text-white/65">
          <span>03 / STUDIO CULTURE</span>
          <span className="text-[#9fc93d]">#NOTWITHOUTUS</span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <BlockReveal blockColor="#9fc93d" stagger={0.14}>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-bold leading-[0.98] tracking-[-0.04em] text-white">
                Unfiltered makers. Unignorable brand worlds.
              </h2>
            </BlockReveal>

            <p className="mt-7 max-w-lg text-base sm:text-lg leading-relaxed text-white/75">
              Great campaigns don&apos;t come from rigid agency assembly lines.
              They happen when strategists, directors, designers, and media
              planners sit at the exact same table and obsess over every detail.
            </p>

            <div className="mt-9 flex items-center gap-8 font-mono text-xs uppercase tracking-[0.22em]">
              <ScrambleLink
                href="/work"
                label="EXPLORE FULL ARCHIVE →"
                className="text-[#9fc93d]"
              />
            </div>
          </div>

          {/* Foreground Parallax Frame with Stacked Vertical Clip-Path Strip Reveal */}
          <motion.div
            style={{ y: fgY }}
            className="relative lg:col-span-6 will-change-transform"
          >
            <div className="relative overflow-hidden border border-white/15 bg-[#131c2a]">
              <VerticalStripReveal
                src="/images/collage-team.jpg"
                alt="SALT Worldwide creative team inside the studio reviewing campaign work"
                className="aspect-[4/3] w-full"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-5 mix-blend-difference text-white font-mono text-[11px] uppercase tracking-[0.22em]">
                <span>SALT STUDIO · MUMBAI</span>
                <span>EST. CULTURE FIRST</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
