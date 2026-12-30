"use client";

import { ArrowDown } from "lucide-react";
import { AGENCY_SIGNALS } from "@/data/saltData";
import { ShowreelPlayer } from "@/components/media/ShowreelPlayer";
import { FolioTicker } from "@/components/home/FolioTicker";
import { CountUpMetric } from "@/components/motion/CountUpMetric";
import { Reveal } from "@/components/motion/EditorialReveal";

export function HeroSection() {
  const scrollPastHero = () => {
    const el = document.getElementById("hero-intro");
    if (el) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <section
      aria-label="SALT Worldwide Showreel and Overview"
      className="relative bg-[#f8f7f4] text-[#11100f]"
    >
      {/* First Fold: Full-Bleed Showreel Video (Nav Hidden Over First Fold) */}
      <ShowreelPlayer
        preload="auto"
        threshold={0.35}
        frameClassName="aspect-video lg:aspect-auto lg:h-[100svh] lg:min-h-[540px]"
        controlsContainerClassName="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14"
        leftSlot={
          <button
            type="button"
            onClick={scrollPastHero}
            className="group inline-flex min-h-[40px] items-center gap-2 border border-white/25 bg-black/48 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-[color,background-color,border-color,transform] duration-200 hover:border-white hover:bg-black/75 active:scale-[0.97] cursor-pointer"
          >
            <span>SCROLL</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        }
      />

      {/* Below-the-Fold Clean Positioning Statement */}
      <div
        id="hero-intro"
        className="scroll-mt-[74px] border-b border-[#11100f]/12 bg-[#f8f7f4]"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-14 lg:py-28">
          <Reveal className="flex flex-wrap items-center justify-between gap-3 pb-8 text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
            <span className="inline-flex items-center gap-2.5 text-[#11100f]">
              <span className="inline-block h-2 w-2 bg-[#ec1078]" />
              INDIA&apos;S OUTCOME-BASED MARKETING AGENCY
            </span>
            <span className="text-[#11100f]/75">#NOTWITHOUTUS · 2026</span>
          </Reveal>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal delay={0.06} className="lg:col-span-8">
              <h1 className="font-display text-[clamp(3rem,7.2vw,6.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.015em] text-[#11100f]">
                DON&apos;T JUST MAKE NOISE.{" "}
                <span className="text-[#c40b63]">MAKE YOUR BRAND MATTER.</span>
              </h1>
            </Reveal>

            <Reveal
              delay={0.14}
              className="lg:col-span-4 lg:border-l lg:border-[#11100f]/14 lg:pl-10"
            >
              <p className="text-base sm:text-lg leading-relaxed text-[#5a554e]">
                We unite brand strategy, PR, social, creators, content, OOH, and
                performance so brands matter, enter culture, and earn real
                commercial outcomes.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a
                  href="#about"
                  onClick={(e) => {
                    const target = document.querySelector("#about");
                    if (target) {
                      e.preventDefault();
                      const reduced = window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                      ).matches;
                      target.scrollIntoView({
                        behavior: reduced ? "auto" : "smooth",
                      });
                    }
                  }}
                  className="group inline-flex min-h-[36px] items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#11100f] transition-colors hover:text-[#c40b63]"
                >
                  <span>WHO WE ARE</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 group-hover:translate-y-0.5"
                  >
                    ↓
                  </span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Slim Horizontally Flowing Disciplines Ticker */}
      <FolioTicker />

      {/* Bigger & Bolder 4-Column Outcome Metrics Ledger with Count-Up */}
      <div className="border-b border-[#11100f]/12 bg-[#f8f7f4]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#11100f]/12 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {AGENCY_SIGNALS.map((signal, idx) => (
            <Reveal
              key={signal.label}
              delay={idx * 0.07}
              className="group relative px-6 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16 transition-colors duration-300 hover:bg-white/65"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: signal.accentColor }}
                className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
              />
              <p className="leading-[0.88]">
                <CountUpMetric
                  value={signal.value}
                  suffix={signal.suffix}
                  decimals={signal.decimals ?? 0}
                  suffixColor={signal.accentColor}
                  className="font-display text-6xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.25rem] font-extrabold leading-[0.88] tracking-[-0.02em] tabular-nums text-[#11100f]"
                />
              </p>
              <p className="mt-5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#11100f]">
                {signal.label}
              </p>
              {signal.detail ? (
                <p className="mt-2 text-sm leading-relaxed text-[#5a554e]">
                  {signal.detail}
                </p>
              ) : null}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
