"use client";

import { FOUNDER_QUOTE } from "@/data/saltData";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import {
  Reveal,
  SubtleParallaxImage,
} from "@/components/motion/EditorialReveal";

export function ManifestoSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-[74px] bg-[#f8f7f4] py-24 sm:py-32 lg:py-36 text-[#11100f]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <Reveal className="mb-10 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
          <span>01 / WHO WE ARE</span>
          <span className="hidden sm:inline">#NOTWITHOUTUS</span>
        </Reveal>
        <div className="stitch-rule mb-16 sm:mb-20" aria-hidden="true" />

        {/* Founder Pull-Quote */}
        <Reveal
          delay={0.05}
          className="mb-20 lg:mb-28 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#c40b63]">
            PHILOSOPHY
          </div>
          <blockquote className="lg:col-span-10">
            <p className="font-display text-[clamp(2rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.015em] text-[#11100f]">
              <span aria-hidden="true" className="text-[#ec1078] mr-1.5">
                &ldquo;
              </span>
              {FOUNDER_QUOTE.text}
              <span aria-hidden="true" className="text-[#ec1078] ml-1">
                &rdquo;
              </span>
            </p>
            <footer className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#5a554e]">
              — {FOUNDER_QUOTE.author} · {FOUNDER_QUOTE.role}
            </footer>
          </blockquote>
        </Reveal>

        {/* Clean Two-Column Spread */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Sticky Editorial Copy Column */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className="font-display text-[clamp(2.6rem,5.2vw,4.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.015em] text-[#11100f]">
              The right <span className="text-[#c40b63]">mix</span> can change
              everything.
            </h2>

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
                label="EXPLORE BRANDS"
                href="#brands"
                className="border border-[#11100f] text-[#11100f] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em]"
                hoverClassName="bg-[#11100f] text-[#f8f7f4]"
              />
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#11100f]">
                #NOTWITHOUTUS
              </span>
            </div>
          </Reveal>

          {/* Right: Editorial Photography Stack with Subtle Motion */}
          <div className="lg:col-span-7 space-y-10">
            <Reveal delay={0.06}>
              <figure className="group">
                <SubtleParallaxImage
                  src="/images/creds/ooh-airport.jpg"
                  alt="Large-format illuminated Airport OOH corridor brand takeover"
                  aspectClassName="aspect-[16/10]"
                  range={18}
                />
                <figcaption className="mt-3.5 flex items-center justify-between border-b border-[#11100f]/14 pb-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5a554e] transition-colors duration-300 group-hover:border-[#ec1078]/60">
                  <span>Airport OOH — Transit Takeover</span>
                  <span className="text-[#11100f]">Out-of-Home Media</span>
                </figcaption>
              </figure>
            </Reveal>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <Reveal delay={0.08}>
                <figure className="group">
                  <SubtleParallaxImage
                    src="/images/collage-team.jpg"
                    alt="SALT creative strategists and designers collaborating in the studio"
                    aspectClassName="aspect-[4/3]"
                    range={14}
                  />
                  <figcaption className="mt-3.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[#5a554e] transition-colors duration-300 group-hover:text-[#11100f]">
                    <span>Mumbai Studio</span>
                    <span>MUM · BLR · DXB</span>
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={0.14}>
                <figure className="group">
                  <SubtleParallaxImage
                    src="/images/creds/surabhi-display.jpg"
                    alt="Surabhi flagship retail display and omnichannel campaign rollout"
                    aspectClassName="aspect-[4/3]"
                    range={14}
                  />
                  <figcaption className="mt-3.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[#5a554e] transition-colors duration-300 group-hover:text-[#11100f]">
                    <span>Surabhi — Retail</span>
                    <span>Brand Experience</span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Clean Thesis Band */}
        <Reveal className="mt-24 lg:mt-32 pt-12 lg:pt-16">
          <div className="stitch-rule mb-12" aria-hidden="true" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3 text-xs font-bold uppercase tracking-[0.2em] text-[#5a554e]">
              BUILT FOR OUTCOMES
              <span className="mt-2.5 block text-[#c40b63]">
                8 VERTICALS · 3 CITIES · 1 TEAM
              </span>
            </div>
            <div className="lg:col-span-9">
              <p className="text-xl sm:text-2xl lg:text-[1.85rem] font-bold leading-[1.35] tracking-[-0.015em] text-[#11100f]">
                We partner with ambitious founders and category leaders to
                engineer brand worlds that perform in the real world—from
                unmissable transit corridors, retail displays, and earned
                business press to high-velocity performance funnels, AI films,
                and creator-led culture drops.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
