"use client";

import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

export function ImpactCtaSection() {
  return (
    <section className="relative bg-[#f2ede4] py-20 sm:py-28 lg:py-32 text-[#0b0a0a]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#141211] px-7 py-16 text-[#f7f3ec] sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          {/* Sculpted warm vermilion architectural wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#ff4d2e]/30 blur-[110px]"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-3 flex flex-col justify-between gap-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#ff4d2e]">
                06 / NEXT MOVE
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#d9c5a3]/80">
                MUMBAI · GLOBAL
                <span className="mt-1 block text-[#f7f3ec]/50">
                  #NOTWITHOUTUS
                </span>
              </p>
            </div>

            <div className="lg:col-span-9">
              <BlockReveal blockColor="#ff4d2e" stagger={0.14}>
                <h2 className="font-display text-5xl sm:text-6xl lg:text-[5rem] font-extrabold leading-[0.94] tracking-[-0.045em] text-[#f7f3ec]">
                  Work With{" "}
                  <span className="font-serif italic font-normal text-[#d9c5a3]">
                    Impact
                  </span>
                </h2>
              </BlockReveal>

              <BlockReveal
                blockColor="#d9c5a3"
                delay={0.15}
                stagger={0.12}
                className="mt-8"
              >
                <p className="max-w-3xl text-xl sm:text-2xl lg:text-[1.75rem] font-normal leading-[1.4] tracking-[-0.015em] text-[#f7f3ec]/82">
                  We&apos;re always excited to meet new people, hear new ideas,
                  and take on new challenges. If you have something you&apos;d
                  like to build, we&apos;d love to hear from you.
                </p>
              </BlockReveal>

              <div className="mt-11 flex flex-wrap items-center gap-4">
                <AnimatedButton
                  label="GET IN TOUCH"
                  href="#contact"
                  className="rounded-full bg-[#ff4d2e] text-[#0b0a0a] px-9 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em]"
                  hoverClassName="bg-[#f7f3ec] text-[#0b0a0a]"
                />
                <AnimatedButton
                  label="VIEW CASE STUDIES"
                  href="/work"
                  className="rounded-full border border-[#f7f3ec]/25 text-[#f7f3ec] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em]"
                  hoverClassName="bg-[#d9c5a3] text-[#0b0a0a]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
