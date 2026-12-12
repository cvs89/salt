"use client";

import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

export function ImpactCtaSection() {
  return (
    <section className="relative border-t border-[#11100f]/15 bg-[#f7f4ed] py-28 sm:py-36 lg:py-44 text-[#11100f] paper-texture">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#5a554e]">
              07 / NEXT MOVE
            </p>
            <div className="space-y-2.5">
              {/* Crisp S·A·L·T 4-ink registration swatch (0px sharp print register) */}
              <div aria-hidden="true" className="flex items-center gap-1.5">
                <span className="h-3 w-3 bg-[#ec1078]" />
                <span className="h-3 w-3 bg-[#34c4f4]" />
                <span className="h-3 w-3 bg-[#fcb040]" />
                <span className="h-3 w-3 bg-[#a0cc38]" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5a554e]">
                MUMBAI · BANGALORE · DUBAI
              </p>
            </div>
          </div>

          <div className="lg:col-span-9">
            <BlockReveal blockColor="#ec1078" stagger={0.14}>
              <h2 className="font-display text-[clamp(2.6rem,7vw,5.25rem)] font-bold leading-[0.94] tracking-[-0.045em] text-[#11100f]">
                Work With{" "}
                <span className="font-serif italic font-normal text-[#c40b63]">
                  Impact
                </span>
              </h2>
            </BlockReveal>

            <BlockReveal
              blockColor="#11100f"
              delay={0.15}
              stagger={0.12}
              className="mt-8"
            >
              <p className="max-w-3xl font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-medium leading-[1.3] tracking-[-0.025em] text-[#11100f]/88">
                We&apos;re always excited to meet new people, hear new ideas,
                and take on new challenges. If you have something you&apos;d
                like to build, we&apos;d love to hear from you.
              </p>
            </BlockReveal>

            <div className="mt-12 flex flex-wrap items-center gap-5">
              <AnimatedButton
                label="GET IN TOUCH"
                href="#contact"
                className="border border-[#11100f] bg-[#11100f] text-[#f7f4ed] px-9 py-4 font-mono text-xs font-semibold uppercase tracking-[0.22em]"
                hoverClassName="bg-[#ec1078] text-[#f7f4ed]"
              />
              <AnimatedButton
                label="VIEW CASE STUDIES"
                href="/work"
                className="border border-[#11100f]/30 text-[#11100f] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.22em]"
                hoverClassName="bg-[#11100f] text-[#f7f4ed]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
