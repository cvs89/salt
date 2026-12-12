"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { FOUNDER_QUOTE } from "@/data/saltData";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { VerticalStripReveal } from "@/components/motion/VerticalStripReveal";

export function ManifestoSection() {
  const collageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: collageRef,
    offset: ["start end", "end start"],
  });

  const plateMainY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const plateLeftY = useTransform(scrollYProgress, [0, 1], ["9%", "-9%"]);
  const plateRightY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      id="about"
      className="relative bg-[#f7f4ed] py-24 sm:py-32 lg:py-40 text-[#11100f] paper-texture"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Folio Seam Header */}
        <div className="mb-14 flex items-center justify-between pb-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#5a554e]">
          <span>01 / WHO WE ARE</span>
          <span className="hidden sm:inline"># N O T &nbsp; W I T H O U T &nbsp; U S</span>
        </div>
        <div className="stitch-rule mb-16 sm:mb-20" aria-hidden="true" />

        {/* Unboxed Full-Width Founder Pull-Quote (Parag Pandya — SALT CREDS.pdf Page 2) */}
        <div className="mb-20 lg:mb-28 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#c40b63]">
            PHILOSOPHY
          </div>
          <blockquote className="lg:col-span-10">
            <p className="font-serif italic text-[clamp(1.85rem,4vw,3.45rem)] leading-[1.14] tracking-[-0.015em] text-[#11100f]">
              <span aria-hidden="true" className="text-[#ec1078] mr-2">
                &ldquo;
              </span>
              {FOUNDER_QUOTE.text}
              <span aria-hidden="true" className="text-[#ec1078] ml-1">
                &rdquo;
              </span>
            </p>
            <footer className="mt-5 font-mono text-[11px] uppercase tracking-[0.24em] text-[#5a554e]">
              — {FOUNDER_QUOTE.author} · {FOUNDER_QUOTE.role}
            </footer>
          </blockquote>
        </div>

        {/* Asymmetric Hand-Composed Editorial Spread — Zero Boxes, Zero Rounded Frames */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Sticky Editorial Copy Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <BlockReveal blockColor="#ec1078" stagger={0.13}>
              <h2 className="font-display text-[clamp(2.4rem,5vw,4.35rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[#11100f]">
                The right{" "}
                <span className="font-serif italic font-normal text-[#c40b63]">
                  mix
                </span>{" "}
                can change everything.
              </h2>
            </BlockReveal>

            <div className="mt-8 space-y-5 text-base sm:text-lg leading-relaxed text-[#11100f]/78">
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

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <AnimatedButton
                label="EXPLORE WORK"
                href="/work"
                className="border border-[#11100f] text-[#11100f] px-8 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.2em]"
                hoverClassName="bg-[#11100f] text-[#f7f4ed]"
              />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.32em] text-[#11100f]">
                #NOTWITHOUTUS
              </span>
            </div>
          </div>

          {/* Right: Unframed, Borderless Editorial Print Proofs with Organic Parallax */}
          <div ref={collageRef} className="lg:col-span-7 space-y-10">
            {/* Primary Unframed Airport OOH Plate with VerticalStripReveal */}
            <motion.figure
              style={{ y: plateMainY }}
              className="will-change-transform"
            >
              <div className="relative overflow-hidden bg-[#11100f]">
                <VerticalStripReveal
                  src="/images/creds/ooh-airport.jpg"
                  alt="Large-format illuminated Airport OOH corridor brand takeover"
                  className="aspect-[16/10] w-full"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between border-b border-[#11100f]/15 pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5a554e]">
                <span>Airport OOH — Transit Takeover</span>
                <span className="text-[#11100f]">Out-of-Home Media</span>
              </figcaption>
            </motion.figure>

            {/* Staggered Asymmetric Unframed Companion Plates */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-start">
              <motion.figure
                style={{ y: plateLeftY }}
                className="sm:col-span-6 will-change-transform"
              >
                <div className="overflow-hidden bg-[#11100f]">
                  <img
                    src="/images/collage-team.jpg"
                    alt="SALT creative strategists and designers collaborating in the studio"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#5a554e]">
                  <span>Mumbai Studio — Creative Strategy</span>
                  <span>MUM · BLR · DXB</span>
                </figcaption>
              </motion.figure>

              <motion.figure
                style={{ y: plateRightY }}
                className="sm:col-span-6 sm:mt-14 will-change-transform"
              >
                <div className="overflow-hidden bg-[#11100f]">
                  <img
                    src="/images/creds/surabhi-display.jpg"
                    alt="Surabhi flagship retail display and omnichannel campaign rollout"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#5a554e]">
                  <span>Surabhi — Retail &amp; Storefront</span>
                  <span>Brand Experience</span>
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>

        {/* Continuous Stitched Editorial Thesis Band (No Box!) */}
        <div className="mt-24 lg:mt-36 pt-12 lg:pt-16">
          <div className="stitch-rule mb-12" aria-hidden="true" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5a554e]">
              BUILT FOR OUTCOMES
              <span className="mt-2 block font-semibold text-[#c40b63]">
                8 VERTICALS · 3 CITIES · 1 TEAM
              </span>
            </div>
            <div className="lg:col-span-9">
              <BlockReveal blockColor="#11100f" stagger={0.12}>
                <p className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-medium leading-[1.32] tracking-[-0.025em] text-[#11100f]">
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
