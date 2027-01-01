"use client";

import { ShowreelPlayer } from "@/components/media/ShowreelPlayer";
import { Reveal } from "@/components/motion/EditorialReveal";

/**
 * Relocated About Us section with visible editorial heading and inset secondary
 * showreel on light paper background directly above the footer.
 */
export function PreFooterVideoSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-[74px] border-t border-[#11100f]/12 bg-[#f8f7f4] py-24 sm:py-32 lg:py-36 text-[#11100f]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="mb-10 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
          <span>WHO WE ARE</span>
          <span className="hidden sm:inline">#NOTWITHOUTUS</span>
        </Reveal>

        <Reveal delay={0.04} className="mb-10 sm:mb-14">
          <h2
            id="about-heading"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[-0.015em] text-[#11100f]"
          >
            About <span className="text-[#c40b63]">Us</span>
          </h2>
        </Reveal>

        {/* Inset Video Frame with Generous Desktop & Mobile Gutters */}
        <Reveal delay={0.08} className="mx-auto max-w-[1200px]">
          <ShowreelPlayer
            src="/videos/salt-brandfilm-3.mp4"
            poster="/videos/salt-brandfilm-3-poster.jpg"
            preload="metadata"
            overlayPlayback
            threshold={0.35}
            ariaLabel="SALT Worldwide About Us showreel"
            frameClassName="aspect-[320/169] lg:min-h-[220px] lg:max-h-[680px] border border-[#11100f]/12"
            controlsContainerClassName="px-4 sm:px-6 lg:px-8"
            leftSlot={
              <div className="inline-flex min-w-0 items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#f8f7f4]/90">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 shrink-0 bg-[#ec1078]"
                />
                <span className="truncate">SALT WORLDWIDE</span>
              </div>
            }
          />
        </Reveal>
      </div>
    </section>
  );
}
