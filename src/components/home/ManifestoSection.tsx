"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

export function ManifestoSection() {
  const collageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: collageRef,
    offset: ["start end", "end start"],
  });

  // Multi-layer parallax depths inspired by RDA About section + SALT collage geometry
  const photoTopY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const photoMidY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const photoBotY = useTransform(scrollYProgress, [0, 1], ["-6%", "8%"]);
  const blockFastY = useTransform(scrollYProgress, [0, 1], ["28%", "-28%"]);
  const blockSlowY = useTransform(scrollYProgress, [0, 1], ["-22%", "22%"]);

  return (
    <section
      id="about"
      className="relative bg-[#fafaf8] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Eyebrow Row */}
        <div className="mb-12 flex items-center justify-between border-b border-[#0a0a0b]/12 pb-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#0a0a0b]/60">
          <span>01 / WHO WE ARE</span>
          <span className="hidden sm:inline"># N O T &nbsp; W I T H O U T &nbsp; U S</span>
        </div>

        {/* Asymmetric Split: Headline & Manifesto Left + Parallax Collage Right */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <BlockReveal blockColor="#9fc93d" stagger={0.14}>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-bold leading-[0.95] tracking-[-0.04em] text-[#0a0a0b]">
                The right mix can change everything.
              </h2>
            </BlockReveal>

            <div className="mt-8 space-y-5 text-base sm:text-lg leading-relaxed text-[#0a0a0b]/75">
              <p>
                Brands rarely stall because they lack ambition—they stall
                because strategy, design, media, and creator culture operate in
                disconnected silos.
              </p>
              <p>
                At SALT Worldwide, we fuse all five disciplines under one roof
                so every campaign lands with unmistakable clarity and cultural
                momentum.
              </p>
            </div>

            {/* Spaced Manifesto Pill + Animated CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <AnimatedButton
                label="EXPLORE WORK"
                href="/work"
                className="border border-[#0a0a0b] text-[#0a0a0b] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em]"
                hoverClassName="bg-[#0a0a0b] text-[#fafaf8]"
              />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.34em] text-[#0a0a0b]">
                #NOTWITHOUTUS
              </span>
            </div>
          </div>

          {/* Right Multi-Layer Parallax Visual Collage */}
          <div
            ref={collageRef}
            className="relative lg:col-span-7 min-h-[460px] sm:min-h-[580px] lg:min-h-[640px]"
          >
            {/* Geometric SALT Color Blocks with Counter-Parallax */}
            <motion.div
              aria-hidden="true"
              style={{ y: blockFastY }}
              className="absolute top-[10%] left-[44%] z-20 h-16 w-16 sm:h-24 sm:w-24 bg-[#9fc93d] will-change-transform"
            />
            <motion.div
              aria-hidden="true"
              style={{ y: blockSlowY }}
              className="absolute top-[20%] right-[2%] z-20 h-12 w-12 sm:h-16 sm:w-16 bg-[#60d1f7] will-change-transform"
            />
            <motion.div
              aria-hidden="true"
              style={{ y: blockFastY }}
              className="absolute top-[48%] left-[4%] z-20 h-20 w-20 sm:h-28 sm:w-28 bg-[#f44b94] will-change-transform"
            />
            <motion.div
              aria-hidden="true"
              style={{ y: blockSlowY }}
              className="absolute bottom-[10%] right-[10%] z-20 h-14 w-14 sm:h-20 sm:w-20 bg-[#fdb951] will-change-transform"
            />

            {/* Top-Left Photo: Studio Collaboration */}
            <motion.figure
              style={{ y: photoTopY }}
              className="absolute top-0 left-[2%] sm:left-[6%] z-10 w-[56%] sm:w-[50%] overflow-hidden bg-[#0a0a0b] shadow-[0_24px_50px_-20px_rgba(10,10,11,0.3)] will-change-transform"
            >
              <img
                src="/images/collage-team.jpg"
                alt="SALT creative strategists and designers collaborating in the studio"
                className="aspect-[3/2] w-full object-cover"
              />
            </motion.figure>

            {/* Middle-Right Photo: Digital Sentiment & Strategy */}
            <motion.figure
              style={{ y: photoMidY }}
              className="absolute top-[25%] right-0 sm:right-[4%] z-10 w-[58%] sm:w-[54%] overflow-hidden bg-[#0a0a0b] shadow-[0_28px_60px_-20px_rgba(10,10,11,0.38)] will-change-transform"
            >
              <img
                src="/images/collage-digital.jpg"
                alt="Digital social proof and five-star consumer interaction interface"
                className="aspect-[3/2] w-full object-cover"
              />
            </motion.figure>

            {/* Bottom-Center Photo: Architectural Transit Billboards */}
            <motion.figure
              style={{ y: photoBotY }}
              className="absolute bottom-0 left-[14%] sm:left-[18%] z-10 w-[58%] sm:w-[52%] overflow-hidden bg-[#0a0a0b] shadow-[0_28px_60px_-20px_rgba(10,10,11,0.32)] will-change-transform"
            >
              <img
                src="/images/billboard-corridor.jpg"
                alt="Large-format transit corridor billboard campaign space"
                className="aspect-[4/3] w-full object-cover"
              />
            </motion.figure>
          </div>
        </div>

        {/* Full-Width Editorial Thesis Band */}
        <div className="mt-24 lg:mt-32 border-t border-[#0a0a0b]/15 pt-12 lg:pt-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0b]/55">
              BUILT FOR VELOCITY
              <span className="mt-2 block text-[#0a0a0b]">
                5 DISCIPLINES · 1 TEAM
              </span>
            </div>
            <div className="lg:col-span-9">
              <BlockReveal blockColor="#0a0a0b" stagger={0.12}>
                <p className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-medium leading-[1.3] tracking-[-0.025em] text-[#0a0a0b]">
                  We partner with ambitious founders and category leaders to
                  engineer brand worlds that perform in the real world—from
                  unmissable transit corridors and flagship packaging to
                  high-velocity digital ecosystems and creator-led culture
                  drops.
                </p>
              </BlockReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
