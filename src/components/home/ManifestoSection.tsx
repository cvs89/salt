"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { FOUNDER_QUOTE } from "@/data/saltData";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { VerticalStripReveal } from "@/components/motion/VerticalStripReveal";

export function ManifestoSection() {
  const platesRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: platesRef,
    offset: ["start end", "end start"],
  });

  const leftPlateY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const rightPlateY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section
      id="about"
      className="relative bg-[#f4f0e8] py-24 sm:py-32 lg:py-40 text-[#0b0a0a]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Chapter Header */}
        <div className="mb-14 flex items-center justify-between border-b border-[#0b0a0a]/15 pb-4 font-mono text-[11px] uppercase tracking-[0.26em] text-[#0b0a0a]/60">
          <span>01 / WHO WE ARE</span>
          <span className="hidden sm:inline text-[#0b0a0a]/80">
            # N O T &nbsp; W I T H O U T &nbsp; U S
          </span>
        </div>

        {/* Sticky Left Manifesto + Architectural Editorial Contact Sheet Right */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <BlockReveal blockColor="#ec1078" stagger={0.13}>
              <h2 className="font-display text-[clamp(2.35rem,9vw,4.2rem)] font-extrabold leading-[0.94] tracking-[-0.045em] text-[#0b0a0a]">
                The right{" "}
                <span className="font-serif italic font-normal text-[#c40b63]">
                  mix
                </span>{" "}
                can change everything.
              </h2>
            </BlockReveal>

            <div className="mt-8 space-y-5 text-base sm:text-lg leading-relaxed text-[#0b0a0a]/78">
              <p>
                Every day, millions of people discover, compare, aspire, share,
                choose, and buy. They connect with brands that understand their
                needs, remember the ones that speak with conviction, and choose
                the ones that add value to their lives.
              </p>
              <p>
                When people see value, they choose. When they choose, markets
                move. When markets move, businesses grow. At SALT Worldwide, we
                fuse all eight verticals under one roof so strategy, design,
                media, and creator culture never operate in silos.
              </p>
            </div>

            {/* Official Parag Pandya Philosophy Quote */}
            <blockquote className="mt-8 rounded-2xl border-l-4 border-[#c40b63] bg-[#eae3d5]/85 p-5 sm:p-6">
              <p className="font-serif italic text-xl sm:text-2xl leading-snug text-[#0b0a0a]">
                &ldquo;{FOUNDER_QUOTE.text}&rdquo;
              </p>
              <footer className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0b0a0a]/65">
                — {FOUNDER_QUOTE.author} · {FOUNDER_QUOTE.role}
              </footer>
            </blockquote>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <AnimatedButton
                label="EXPLORE WORK"
                href="/work"
                className="rounded-full bg-[#0b0a0a] text-[#f7f4ee] px-8 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em]"
                hoverClassName="bg-[#ec1078] text-[#f7f4ee]"
              />
              <span className="rounded-full border border-[#0b0a0a]/20 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#0b0a0a]">
                #NOTWITHOUTUS
              </span>
            </div>
          </div>

          {/* Right: Museum-Style 3-Plate Architectural Contact Sheet */}
          <div ref={platesRef} className="lg:col-span-7 space-y-6">
            {/* Primary Plate 01: Real Airport OOH Architectural Corridor */}
            <figure className="overflow-hidden rounded-[1.75rem] border border-[#0b0a0a]/12 bg-[#0b0a0a] p-3">
              <div className="overflow-hidden rounded-[1.25rem]">
                <VerticalStripReveal
                  src="/images/creds/ooh-airport.jpg"
                  alt="Large-format illuminated Airport OOH corridor brand takeover"
                  className="aspect-[16/10] w-full"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f7f4ee]/70">
                <span>PLATE 01 · SPATIAL &amp; AIRPORT OOH</span>
                <span className="text-[#34c4f4]">ARCHITECTURAL SCALE</span>
              </figcaption>
            </figure>

            {/* Twin Staggered Parallax Plates 02 & 03 */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <motion.figure
                style={{ y: leftPlateY }}
                className="overflow-hidden rounded-[1.5rem] border border-[#0b0a0a]/12 bg-[#eae3d5] p-3 will-change-transform"
              >
                <div className="overflow-hidden rounded-[1rem] bg-[#0b0a0a]">
                  <img
                    src="/images/collage-team.jpg"
                    alt="SALT creative strategists and designers collaborating in the studio"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] hover:scale-105"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0b0a0a]/70">
                  <span>PLATE 02 · STUDIO</span>
                  <span>MUMBAI · BLR · DUBAI</span>
                </figcaption>
              </motion.figure>

              <motion.figure
                style={{ y: rightPlateY }}
                className="overflow-hidden rounded-[1.5rem] border border-[#0b0a0a]/12 bg-[#eae3d5] p-3 sm:mt-8 will-change-transform"
              >
                <div className="overflow-hidden rounded-[1rem] bg-[#0b0a0a]">
                  <img
                    src="/images/creds/surabhi-display.jpg"
                    alt="Surabhi flagship retail display and omnichannel campaign rollout"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] hover:scale-105"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0b0a0a]/70">
                  <span>PLATE 03 · RETAIL &amp; CONTENT</span>
                  <span>OUTCOME COMMERCE</span>
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Thesis Band */}
        <div className="mt-24 lg:mt-32 rounded-[2rem] border border-[#c0b498]/55 bg-[#eae3d5]/85 p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#0b0a0a]/60">
              BUILT FOR OUTCOMES
              <span className="mt-2 block font-semibold text-[#c40b63]">
                8 VERTICALS · 3 CITIES · 1 TEAM
              </span>
            </div>
            <div className="lg:col-span-9">
              <BlockReveal blockColor="#0b0a0a" stagger={0.12}>
                <p className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold leading-[1.3] tracking-[-0.025em] text-[#0b0a0a]">
                  We partner with ambitious founders and category leaders to
                  engineer brand worlds that perform in the real world—from
                  unmissable transit corridors, retail displays, and earned
                  business press to high-velocity performance funnels, AI films,
                  and creator-led culture drops.
                </p>
              </BlockReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
