"use client";

import { FOUNDER_QUOTE, STUDIO_PROCESS } from "@/data/saltData";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import {
  Reveal,
  SubtleParallaxImage,
} from "@/components/motion/EditorialReveal";

const PROCESS_TEXT_ACCENTS: Record<string, string> = {
  "#ec1078": "#c40b63",
  "#34c4f4": "#007399",
  "#fcb040": "#945700",
  "#a0cc38": "#49660a",
};

export function ManifestoSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-[76px] overflow-x-clip bg-[#f4efe6] py-20 sm:py-28 lg:py-32 text-[#11100f]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Editorial Header */}
        <Reveal className="mb-10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#524d46]">
          <span className="inline-flex items-center gap-2.5 text-[#11100f]">
            <span aria-hidden="true" className="h-2 w-2 bg-[#c40b63]" />
            <span>01 / WHO WE ARE</span>
          </span>
          <span>MUMBAI · BANGALORE · DUBAI · #NOTWITHOUTUS</span>
        </Reveal>
        <div className="stitch-rule mb-14 sm:mb-20" aria-hidden="true" />

        {/* Asymmetric Top Spread: Editorial Manifesto (Left) + Dark Founder Pull-Quote Monolith (Right) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <Reveal className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-[clamp(2.5rem,5.4vw,4.85rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.015em] text-[#11100f]">
                The right <span className="text-[#c40b63]">mix</span> can change
                everything.
              </h2>

              <div className="mt-7 max-w-2xl space-y-5 text-base sm:text-lg leading-relaxed text-[#11100f]/82">
                <p>
                  Every day, millions of people discover, compare, aspire,
                  share, choose, and buy. They connect with brands that
                  understand their needs, remember the ones that speak with
                  conviction, and choose the ones that add value to their lives.
                </p>
                <p>
                  When people see value, they choose. When they choose, markets
                  move. When markets move, businesses grow. At SALT Worldwide,
                  we fuse all eight verticals under one roof so strategy,
                  design, media, and creator culture never operate in silos.
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
              <AnimatedButton
                label="EXPLORE BRANDS"
                href="#brands"
                className="border border-[#11100f] bg-[#11100f] text-[#f4efe6] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em]"
                hoverClassName="bg-[#c40b63] text-[#ffffff]"
              />
              <AnimatedButton
                label="8 VERTICALS"
                href="#services"
                className="border border-[#11100f]/35 text-[#11100f] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em]"
                hoverClassName="bg-[#11100f] text-[#f4efe6]"
              />
            </div>
          </Reveal>

          {/* Contrasting Dark Obsidian Pull-Quote Card */}
          <Reveal delay={0.08} className="lg:col-span-5 flex">
            <aside
              aria-label="Founder Philosophy"
              className="relative flex w-full flex-col justify-between bg-[#11100f] p-7 sm:p-9 lg:p-10 text-[#f4efe6] shadow-[0_20px_50px_rgba(17,16,15,0.16)]"
            >
              <div
                aria-hidden="true"
                className="salt-spectrum-bar absolute top-0 left-0 right-0 h-[4px]"
              />

              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#ff479e]">
                  PHILOSOPHY
                </p>

                <blockquote className="mt-5">
                  <p className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.01em] text-[#f4efe6]">
                    <span aria-hidden="true" className="text-[#ec1078] mr-1">
                      &ldquo;
                    </span>
                    {FOUNDER_QUOTE.text}
                    <span aria-hidden="true" className="text-[#ec1078] ml-1">
                      &rdquo;
                    </span>
                  </p>
                </blockquote>
              </div>

              <div className="mt-8 border-t border-[#f4efe6]/16 pt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c0b498]">
                  — {FOUNDER_QUOTE.author} · {FOUNDER_QUOTE.role}
                </p>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#f4efe6]/60">
                  #NOTWITHOUTUS
                </span>
              </div>
            </aside>
          </Reveal>
        </div>

        {/* Overlapping Asymmetric Editorial Photography Collage + Thesis */}
        <div className="mt-18 sm:mt-24 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Overlapping Two-Image Architectural Stack */}
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <figure className="group">
                <SubtleParallaxImage
                  src="/images/creds/ooh-airport.jpg"
                  alt="Large-format illuminated Airport OOH corridor brand takeover"
                  aspectClassName="aspect-[16/10]"
                  range={16}
                />
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#524d46]">
                  <span>Airport OOH — Transit Takeover</span>
                  <span className="text-[#11100f]">Out-of-Home Media</span>
                </figcaption>
              </figure>
            </Reveal>

            {/* Overlapping Studio Inset Frame (Contained inside column — zero overflow) */}
            <Reveal
              delay={0.12}
              className="mt-8 sm:-mt-16 lg:-mt-20 sm:ml-auto sm:w-[68%] relative z-10"
            >
              <figure className="group bg-[#f4efe6] p-2.5 sm:p-3 shadow-[0_24px_54px_rgba(17,16,15,0.2)] border border-[#11100f]/12">
                <SubtleParallaxImage
                  src="/images/collage-team.jpg"
                  alt="SALT creative strategists and designers collaborating in the studio"
                  aspectClassName="aspect-[4/3]"
                  range={12}
                />
                <figcaption className="mt-3 flex items-center justify-between gap-2 px-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#524d46] transition-colors group-hover:text-[#11100f]">
                  <span>Mumbai Studio</span>
                  <span className="text-[#c40b63]">MUM · BLR · DXB</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Right: Retail Visual + Built for Outcomes Thesis */}
          <div className="lg:col-span-5 flex flex-col gap-9 lg:pt-6">
            <Reveal delay={0.08}>
              <figure className="group">
                <SubtleParallaxImage
                  src="/images/creds/surabhi-display.jpg"
                  alt="Surabhi flagship retail display and omnichannel campaign rollout"
                  aspectClassName="aspect-[16/10]"
                  range={14}
                />
                <figcaption className="mt-3 flex items-center justify-between border-b border-[#11100f]/16 pb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#524d46] transition-colors group-hover:border-[#c40b63]">
                  <span>Surabhi — Retail</span>
                  <span className="text-[#11100f]">Brand Experience</span>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="border-t-2 border-[#11100f] pt-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#524d46]">
                  BUILT FOR OUTCOMES
                </p>
                <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#c40b63]">
                  8 VERTICALS · 3 CITIES · 1 TEAM
                </p>
                <p className="mt-5 text-lg sm:text-xl font-bold leading-[1.38] tracking-[-0.01em] text-[#11100f]">
                  We partner with ambitious founders and category leaders to
                  engineer brand worlds that perform in the real world—from
                  unmissable transit corridors, retail displays, and earned
                  business press to high-velocity performance funnels, AI films,
                  and creator-led culture drops.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 4-Step Studio Mix Methodology (Existing Factual STUDIO_PROCESS Data) */}
        <Reveal className="mt-20 lg:mt-28 pt-12 border-t border-[#11100f]/16">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#524d46]">
                HOW WE MIX
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[0.98] tracking-[-0.015em] text-[#11100f]">
                Four stages from cultural truth to{" "}
                <span className="text-[#c40b63]">compounding outcomes.</span>
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_PROCESS.map((phase) => {
              const accessibleInk =
                PROCESS_TEXT_ACCENTS[phase.accentColor] ?? "#11100f";

              return (
                <div
                  key={phase.step}
                  className="group relative flex flex-col justify-between border border-[#11100f]/14 bg-[#f8f7f4] p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#11100f]/40 hover:shadow-[0_14px_30px_rgba(17,16,15,0.08)]"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: phase.accentColor }}
                    className="absolute top-0 left-0 right-0 h-[4px]"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span
                        style={{ color: accessibleInk }}
                        className="text-xs font-bold tracking-[0.22em]"
                      >
                        {phase.step}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#524d46]">
                        {phase.subtitle}
                      </span>
                    </div>

                    <h4 className="mt-4 font-display text-2xl sm:text-[1.75rem] font-bold uppercase leading-[1.02] tracking-[-0.01em] text-[#11100f]">
                      {phase.title}
                    </h4>

                    <p className="mt-3 text-sm leading-relaxed text-[#524d46]">
                      {phase.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
