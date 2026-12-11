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
      className="relative overflow-hidden border-t border-[#f7f4ee]/10 bg-[#131211] py-28 sm:py-36 lg:py-44 text-[#f7f4ee]"
    >
      {/* Background Warm-Noir Parallax Atmosphere */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 scale-125 opacity-20 sepia-[.2] grayscale will-change-transform"
      >
        <img
          src="/images/neon-district.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0a0a]/80 via-[#131211]/75 to-[#0b0a0a]/95"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex items-center justify-between border-b border-[#f7f4ee]/14 pb-4 font-mono text-[11px] uppercase tracking-[0.26em] text-[#f7f4ee]/60">
          <span>03 / STUDIO CULTURE</span>
          <span className="text-[#fcb040]">#NOTWITHOUTUS</span>
        </div>

        {/* Inverted Cinema Composition: Media Frame Left + Editorial Manifesto Right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <motion.div
            style={{ y: fgY }}
            className="relative lg:col-span-6 will-change-transform"
          >
            <div className="overflow-hidden rounded-[2rem] border border-[#f7f4ee]/15 bg-[#0b0a0a] p-3">
              <div className="relative overflow-hidden rounded-[1.4rem]">
                <VerticalStripReveal
                  src="/images/collage-team.jpg"
                  alt="SALT Worldwide creative team inside the studio reviewing campaign work"
                  className="aspect-[4/3] w-full"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#0b0a0a]/85 to-transparent p-5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#f7f4ee]">
                  <span>MUMBAI · BANGALORE · DUBAI</span>
                  <span className="text-[#c0b498]">EST. CULTURE FIRST</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-6 lg:pl-6">
            <BlockReveal blockColor="#fcb040" stagger={0.14}>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f7f4ee]">
                Unfiltered makers.{" "}
                <span className="font-serif italic font-normal text-[#c0b498]">
                  Unignorable
                </span>{" "}
                brand worlds.
              </h2>
            </BlockReveal>

            <p className="mt-7 max-w-lg text-base sm:text-lg leading-relaxed text-[#f7f4ee]/75">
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
        </div>

        {/* 4-Phase Sprint Architecture ("HOW THE MIX HAPPENS") in Official S·A·L·T Spectrum */}
        <div className="mt-24 border-t border-[#f7f4ee]/12 pt-14">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c0b498]">
                OPERATING CADENCE
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#f7f4ee]">
                How the mix happens, from tension to market lift.
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f7f4ee]/50">
              4-PHASE STUDIO SPRINT
            </span>
          </div>

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_PROCESS.map((phase, idx) => (
              <motion.li
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-2xl border border-[#f7f4ee]/10 bg-[#0b0a0a]/75 p-6 transition-colors duration-300 hover:border-[#f7f4ee]/25"
              >
                <div
                  aria-hidden="true"
                  style={{ backgroundColor: phase.accentColor }}
                  className="absolute inset-x-0 top-0 h-[2px] opacity-80"
                />
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                  <span style={{ color: phase.accentColor }}>{phase.step}</span>
                  <span className="text-[#c0b498]/75">{phase.subtitle}</span>
                </div>
                <h4 className="mt-5 font-display text-xl font-bold tracking-[-0.025em] text-[#f7f4ee]">
                  {phase.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#f7f4ee]/68">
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
