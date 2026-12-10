"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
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
      className="relative bg-[#f2ede4] py-24 sm:py-32 lg:py-40 text-[#0b0a0a]"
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
            <BlockReveal blockColor="#ff4d2e" stagger={0.13}>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-[4.2rem] font-extrabold leading-[0.94] tracking-[-0.045em] text-[#0b0a0a]">
                The right{" "}
                <span className="font-serif italic font-normal text-[#d9381c]">
                  mix
                </span>{" "}
                can change everything.
              </h2>
            </BlockReveal>

            <div className="mt-8 space-y-5 text-base sm:text-lg leading-relaxed text-[#0b0a0a]/75">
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

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <AnimatedButton
                label="EXPLORE WORK"
                href="/work"
                className="rounded-full bg-[#0b0a0a] text-[#f7f3ec] px-8 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em]"
                hoverClassName="bg-[#ff4d2e] text-[#0b0a0a]"
              />
              <span className="rounded-full border border-[#0b0a0a]/20 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#0b0a0a]">
                #NOTWITHOUTUS
              </span>
            </div>
          </div>

          {/* Right: Museum-Style 3-Plate Architectural Contact Sheet (Zero PDF floating color squares) */}
          <div ref={platesRef} className="lg:col-span-7 space-y-6">
            {/* Primary Plate 01 with Scroll-Driven VerticalStripReveal */}
            <figure className="overflow-hidden rounded-[1.75rem] border border-[#0b0a0a]/12 bg-[#0b0a0a] p-3">
              <div className="overflow-hidden rounded-[1.25rem]">
                <VerticalStripReveal
                  src="/images/billboard-corridor.jpg"
                  alt="Large-format transit corridor billboard campaign space"
                  className="aspect-[16/10] w-full"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f7f3ec]/70">
                <span>PLATE 01 · SPATIAL MEDIA</span>
                <span className="text-[#d9c5a3]">ARCHITECTURAL SCALE</span>
              </figcaption>
            </figure>

            {/* Twin Staggered Parallax Plates 02 & 03 */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <motion.figure
                style={{ y: leftPlateY }}
                className="overflow-hidden rounded-[1.5rem] border border-[#0b0a0a]/12 bg-[#e7dfd1] p-3 will-change-transform"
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
                  <span>ONE TABLE</span>
                </figcaption>
              </motion.figure>

              <motion.figure
                style={{ y: rightPlateY }}
                className="overflow-hidden rounded-[1.5rem] border border-[#0b0a0a]/12 bg-[#e7dfd1] p-3 sm:mt-8 will-change-transform"
              >
                <div className="overflow-hidden rounded-[1rem] bg-[#0b0a0a]">
                  <img
                    src="/images/collage-digital.jpg"
                    alt="Digital social proof and five-star consumer interaction interface"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] hover:scale-105"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0b0a0a]/70">
                  <span>PLATE 03 · DIGITAL</span>
                  <span>PERFORMANCE</span>
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Thesis Band */}
        <div className="mt-24 lg:mt-32 rounded-[2rem] border border-[#0b0a0a]/12 bg-[#e7dfd1]/75 p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#0b0a0a]/60">
              BUILT FOR VELOCITY
              <span className="mt-2 block font-semibold text-[#d9381c]">
                5 DISCIPLINES · 1 TEAM
              </span>
            </div>
            <div className="lg:col-span-9">
              <BlockReveal blockColor="#0b0a0a" stagger={0.12}>
                <p className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold leading-[1.3] tracking-[-0.025em] text-[#0b0a0a]">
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
