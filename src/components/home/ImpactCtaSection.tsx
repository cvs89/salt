"use client";

import { AnimatedButton } from "@/components/motion/AnimatedButton";

export function ImpactCtaSection() {
  return (
    <section className="relative border-t border-[#11100f]/12 bg-[#efede8] py-24 sm:py-32 lg:py-36 text-[#11100f]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
              05 / NEXT MOVE
            </p>
            <div className="space-y-2.5">
              <div aria-hidden="true" className="flex items-center gap-1.5">
                <span className="h-3 w-3 bg-[#ec1078]" />
                <span className="h-3 w-3 bg-[#34c4f4]" />
                <span className="h-3 w-3 bg-[#fcb040]" />
                <span className="h-3 w-3 bg-[#a0cc38]" />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5a554e]">
                MUMBAI · BANGALORE · DUBAI
              </p>
            </div>
          </div>

          <div className="lg:col-span-9">
            <h2 className="font-display text-[clamp(3rem,7.2vw,6rem)] font-bold uppercase leading-[0.92] tracking-[-0.015em] text-[#11100f]">
              Work With <span className="text-[#c40b63]">Impact</span>
            </h2>

            <p className="mt-7 max-w-3xl text-xl sm:text-2xl lg:text-[1.75rem] font-bold leading-[1.35] tracking-[-0.01em] text-[#11100f]/82">
              We&apos;re always excited to meet new people, hear new ideas, and
              take on new challenges. If you have something you&apos;d like to
              build, we&apos;d love to hear from you.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <AnimatedButton
                label="GET IN TOUCH"
                href="#contact"
                className="border border-[#11100f] bg-[#11100f] text-[#f8f7f4] px-9 py-4 text-xs font-bold uppercase tracking-[0.2em]"
                hoverClassName="bg-[#ec1078] text-[#f8f7f4]"
              />
              <AnimatedButton
                label="VIEW CASE STUDIES"
                href="/work"
                className="border border-[#11100f]/30 text-[#11100f] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em]"
                hoverClassName="bg-[#11100f] text-[#f8f7f4]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
