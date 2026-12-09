"use client";

import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

export function ImpactCtaSection() {
  return (
    <section className="relative border-t border-[#0a0a0b]/15 bg-[#fafaf8] py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#0a0a0b]/60">
              06 / NEXT MOVE
            </p>
            {/* Signature SALT 4-Color Spectrum Swatch */}
            <div aria-hidden="true" className="flex items-center gap-2">
              <span className="h-4 w-4 bg-[#9fc93d]" />
              <span className="h-4 w-4 bg-[#f44b94]" />
              <span className="h-4 w-4 bg-[#60d1f7]" />
              <span className="h-4 w-4 bg-[#fdb951]" />
            </div>
          </div>

          <div className="lg:col-span-9">
            <BlockReveal blockColor="#9fc93d" stagger={0.14}>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-[4.75rem] font-bold leading-[0.95] tracking-[-0.045em] text-[#0a0a0b]">
                Work With Impact
              </h2>
            </BlockReveal>

            <BlockReveal blockColor="#0a0a0b" delay={0.15} stagger={0.12} className="mt-8">
              <p className="max-w-3xl font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-medium leading-[1.28] tracking-[-0.025em] text-[#0a0a0b]/90">
                We&apos;re always excited to meet new people, hear new ideas,
                and take on new challenges. If you have something you&apos;d
                like to build, we&apos;d love to hear from you.
              </p>
            </BlockReveal>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <AnimatedButton
                label="GET IN TOUCH"
                href="#contact"
                className="border border-[#0a0a0b] text-[#0a0a0b] px-9 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em]"
                hoverClassName="bg-[#0a0a0b] text-[#fafaf8]"
              />
              <AnimatedButton
                label="VIEW CASE STUDIES"
                href="/work"
                className="border border-[#0a0a0b]/25 text-[#0a0a0b] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em]"
                hoverClassName="bg-[#9fc93d] text-[#0a0a0b]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
