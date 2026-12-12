"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { STUDIO_PROCESS } from "@/data/saltData";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { VerticalStripReveal } from "@/components/motion/VerticalStripReveal";
import { ScrambleLink } from "@/components/motion/ScrambleLink";

export function CultureStripSection() {
  const outerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const fgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      ref={outerRef}
      aria-label="SALT Culture Manifesto"
      className="relative overflow-hidden bg-[#11100f] py-28 sm:py-36 lg:py-44 text-[#f7f4ed]"
    >
      {/* Subtle Grayscale Atmospheric Parallax Backdrop */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 scale-125 opacity-18 grayscale will-change-transform"
      >
        <img
          src="/images/neon-district.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="mb-14 flex items-center justify-between pb-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#c0b498]">
          <span>04 / STUDIO CULTURE</span>
          <span className="text-[#fcb040]">#NOTWITHOUTUS</span>
        </div>
        <div className="stitch-rule-light mb-16" aria-hidden="true" />

        {/* Unframed Split Composition */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <BlockReveal blockColor="#fcb040" stagger={0.14}>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-bold leading-[0.98] tracking-[-0.04em] text-[#f7f4ed]">
                Unfiltered makers.{" "}
                <span className="font-serif italic font-normal text-[#c0b498]">
                  Unignorable
                </span>{" "}
                brand worlds.
              </h2>
            </BlockReveal>

            <p className="mt-7 max-w-lg text-base sm:text-lg leading-relaxed text-[#f7f4ed]/75">
              Great campaigns don&apos;t come from rigid agency assembly lines.
              They happen when strategists, directors, designers, and media
              planners sit at the exact same table and obsess over every detail.
            </p>

            <div className="mt-9 flex items-center gap-8 font-mono text-xs uppercase tracking-[0.22em]">
              <ScrambleLink
                href="/work"
                label="EXPLORE FULL ARCHIVE →"
                className="text-[#a0cc38]"
              />
            </div>
          </div>

          {/* Unframed Full-Edge Foreground Plate with VerticalStripReveal */}
          <motion.div
            style={{ y: fgY }}
            className="relative lg:col-span-6 will-change-transform"
          >
            <div className="relative overflow-hidden border border-[#f7f4ed]/15 bg-[#11100f]">
              <VerticalStripReveal
                src="/images/collage-team.jpg"
                alt="SALT Worldwide creative team inside the studio reviewing campaign work"
                className="aspect-[4/3] w-full"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-5 mix-blend-difference font-mono text-[10px] uppercase tracking-[0.22em] text-[#f7f4ed]">
                <span>MUMBAI · BANGALORE · DUBAI</span>
                <span>EST. CULTURE FIRST</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Continuous Stitched 4-Phase Process Thread (Zero Card Boxes!) */}
        <div className="mt-24 pt-12">
          <div className="stitch-rule-light mb-10" aria-hidden="true" />

          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c0b498]">
                OPERATING CADENCE
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#f7f4ed]">
                How the mix happens, from tension to outcome.
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#f7f4ed]/45">
              01 → 04 CONTINUOUS SPRINT
            </span>
          </div>

          <ol className="grid grid-cols-1 divide-y divide-[#f7f4ed]/15 border-y border-[#f7f4ed]/15 sm:grid-cols-2 lg:grid-cols-4 lg:divide-y-0 lg:divide-x">
            {STUDIO_PROCESS.map((phase, idx) => (
              <motion.li
                key={phase.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="py-7 sm:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                  <span style={{ color: phase.accentColor }}>{phase.step}</span>
                  <span className="text-[#c0b498]/70">{phase.subtitle}</span>
                </div>
                <h4 className="mt-5 font-display text-xl font-bold tracking-[-0.025em] text-[#f7f4ed]">
                  {phase.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#f7f4ed]/68">
                  {phase.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
