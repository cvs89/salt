"use client";

import { OFFICES } from "@/data/saltData";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { Reveal } from "@/components/motion/EditorialReveal";

export function ImpactCtaSection() {
  return (
    <section className="relative overflow-x-clip border-t border-[#f4efe6]/12 bg-[#0c0b0a] py-20 sm:py-28 lg:py-32 text-[#f4efe6]">
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left: Bold Kinetic Headline & CTAs */}
          <Reveal className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#c0b498]">
                <span aria-hidden="true" className="h-2 w-2 bg-[#ec1078]" />
                <span>04 / NEXT MOVE</span>
              </p>

              <h2 className="mt-5 font-display text-[clamp(2.75rem,7.2vw,6.25rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[#f4efe6]">
                Work With{" "}
                <span className="inline-block bg-[#c40b63] px-3 py-0.5 text-[#ffffff] sm:px-4">
                  Impact
                </span>
              </h2>

              <p className="mt-7 max-w-2xl text-lg sm:text-2xl font-bold leading-[1.36] tracking-[-0.01em] text-[#f4efe6]/84">
                We&apos;re always excited to meet new people, hear new ideas,
                and take on new challenges. If you have something you&apos;d
                like to build, we&apos;d love to hear from you.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
              <AnimatedButton
                label="GET IN TOUCH"
                href="#contact"
                className="border border-[#ec1078] bg-[#c40b63] text-[#ffffff] px-9 py-4 text-xs font-bold uppercase tracking-[0.2em]"
                hoverClassName="bg-[#f4efe6] text-[#11100f]"
              />
              <AnimatedButton
                label="EXPLORE BRANDS"
                href="#brands"
                className="border border-[#f4efe6]/35 text-[#f4efe6] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em]"
                hoverClassName="bg-[#f4efe6] text-[#11100f]"
              />
            </div>
          </Reveal>

          {/* Right: Contrasting Warm Paper Studio Presence Color-Block Card */}
          <Reveal delay={0.08} className="lg:col-span-4 flex">
            <div className="relative flex w-full flex-col justify-between bg-[#f4efe6] p-7 sm:p-8 text-[#11100f]">
              <div
                aria-hidden="true"
                className="salt-spectrum-bar absolute top-0 left-0 right-0 h-[4px]"
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#524d46]">
                    STUDIO PRESENCE
                  </p>
                  <div
                    aria-hidden="true"
                    className="flex items-center gap-1.5"
                  >
                    <span className="h-2.5 w-2.5 bg-[#ec1078]" />
                    <span className="h-2.5 w-2.5 bg-[#34c4f4]" />
                    <span className="h-2.5 w-2.5 bg-[#fcb040]" />
                    <span className="h-2.5 w-2.5 bg-[#a0cc38]" />
                  </div>
                </div>

                <ul className="mt-6 divide-y divide-[#11100f]/14 border-y border-[#11100f]/14">
                  {OFFICES.map((office) => (
                    <li
                      key={office.city}
                      className="flex items-baseline justify-between gap-4 py-4"
                    >
                      <div>
                        <p className="font-display text-2xl font-bold uppercase leading-none text-[#11100f]">
                          {office.city}
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#524d46]">
                          {office.region}
                        </p>
                      </div>
                      <span className="border border-[#11100f]/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#c40b63]">
                        {office.tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.2em]">
                <span className="text-[#11100f]">#NOTWITHOUTUS</span>
                <span className="text-[#524d46]">8 VERTICALS · 1 TEAM</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
