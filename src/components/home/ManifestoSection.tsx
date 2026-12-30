"use client";

import { FOUNDER_QUOTE } from "@/data/saltData";
import { Reveal } from "@/components/motion/EditorialReveal";

export function ManifestoSection() {
  return (
    <section
      id="founder"
      aria-label="Founder quote"
      className="relative scroll-mt-[74px] bg-[#f8f7f4] py-20 sm:py-28 lg:py-32 text-[#11100f]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center lg:gap-14">
          <div className="md:col-span-5 lg:col-span-4">
            <div className="mx-auto max-w-sm overflow-hidden border border-[#11100f]/12 bg-[#efede8] md:mx-0 md:max-w-none">
              <img
                src="/images/parag-pandya-owner.webp"
                alt="Parag Pandya, founder"
                className="aspect-[5/4] w-full object-contain object-bottom"
              />
            </div>
          </div>

          <blockquote className="md:col-span-7 lg:col-span-8">
            <p className="font-display text-[clamp(1.85rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.015em] text-[#11100f]">
              <span aria-hidden="true" className="mr-1.5 text-[#ec1078]">
                &ldquo;
              </span>
              {FOUNDER_QUOTE.text}
              <span aria-hidden="true" className="ml-1 text-[#ec1078]">
                &rdquo;
              </span>
            </p>
            <footer className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#5a554e]">
              {FOUNDER_QUOTE.author} · {FOUNDER_QUOTE.role}
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
