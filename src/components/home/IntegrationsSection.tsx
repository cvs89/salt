"use client";

import { Reveal } from "@/components/motion/EditorialReveal";

const INTEGRATIONS = [
  {
    id: "norm",
    name: "NORM",
    logo: "/images/integrations/norm.png",
    caption:
      "Our one and only ORM solution that will soon be the new NORM for all brands!",
  },
  {
    id: "hypersalt",
    name: "HyperSALT",
    logo: "/images/integrations/hypersalt.png",
    caption:
      "Cover the localities that matter with our new Hyperlocal targeting solution HyperSALT.",
  },
] as const;

export function IntegrationsSection() {
  return (
    <section
      id="integrations"
      aria-labelledby="integrations-heading"
      className="relative scroll-mt-[74px] bg-[#0a0a0a] py-24 sm:py-32 lg:py-36 text-[#f8f7f4]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2
            id="integrations-heading"
            className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold uppercase leading-[1.02] tracking-[0.015em] text-[#f8f7f4]"
          >
            INTRODUCING OUR NEXT LEVEL INTEGRATIONS...
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-16 sm:mt-20 lg:mt-24">
          <div className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-white/15 md:grid-cols-2 md:divide-y-0 md:divide-x">
            {INTEGRATIONS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center justify-center px-4 py-12 text-center sm:px-8 md:px-12 md:py-10 lg:px-16"
              >
                <div className="flex h-24 sm:h-28 lg:h-32 w-full items-center justify-center">
                  <img
                    src={item.logo}
                    alt={item.name}
                    className="max-h-16 sm:max-h-20 lg:max-h-24 w-auto max-w-[260px] sm:max-w-[310px] object-contain"
                  />
                </div>
                <p className="mt-8 max-w-sm text-base sm:text-lg leading-relaxed text-[#f8f7f4]/80">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
