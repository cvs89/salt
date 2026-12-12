"use client";

import { useState } from "react";
import { CLIENT_SECTORS, TIER1_CLIENTS } from "@/data/saltData";
import { BlockReveal } from "@/components/motion/BlockReveal";

const DARK_CLIENT_LOGOS = TIER1_CLIENTS.map((client) => ({
  ...client,
  darkLogo: client.logo.replace("/images/clients/", "/images/clients-dark/"),
}));

export function ClientRosterSection() {
  const [activeSector, setActiveSector] = useState(0);
  const currentSector = CLIENT_SECTORS[activeSector] ?? CLIENT_SECTORS[0];

  return (
    <section
      aria-label="Brands That Found Their SALT"
      className="relative border-y border-[#11100f]/15 bg-[#ede7db] py-20 sm:py-28 text-[#11100f]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Folio Header */}
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#5a554e]">
            02 / 60+ BRANDS &amp; PARTNERS
          </div>
          <div className="lg:col-span-8">
            <BlockReveal blockColor="#11100f" stagger={0.12}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.04] tracking-[-0.035em] text-[#11100f]">
                Brands that found their{" "}
                <span className="font-serif italic font-normal text-[#c40b63]">
                  SALT.
                </span>
              </h2>
            </BlockReveal>
          </div>
        </div>

        {/* Raw Hairline 4x2 Print Ledger (Zero Boxes / Zero Gaps / Zero Rounded Corners) */}
        <div className="grid grid-cols-2 border-t border-l border-[#11100f]/18 sm:grid-cols-4">
          {DARK_CLIENT_LOGOS.map((client) => (
            <div
              key={client.name}
              className="group flex h-28 sm:h-36 items-center justify-center border-r border-b border-[#11100f]/18 px-6 transition-colors duration-300 hover:bg-[#f7f4ed]"
            >
              <img
                src={client.darkLogo}
                alt={client.name}
                loading="lazy"
                className="max-h-10 sm:max-h-12 w-auto max-w-[150px] object-contain opacity-85 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
              />
            </div>
          ))}
        </div>

        {/* Unboxed Gallery Colophon Sector Directory */}
        <div className="mt-12 pt-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-baseline md:justify-between border-b border-[#11100f]/15 pb-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#5a554e]">
              ARCHIVE INDEX BY SECTOR
            </span>

            <div
              role="group"
              aria-label="Filter client roster by sector"
              className="flex flex-wrap gap-x-6 gap-y-2"
            >
              {CLIENT_SECTORS.map((item, idx) => {
                const active = idx === activeSector;
                return (
                  <button
                    key={item.sector}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveSector(idx)}
                    className={`relative min-h-[32px] pb-1 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                      active
                        ? "font-semibold text-[#11100f]"
                        : "text-[#5a554e] hover:text-[#11100f]"
                    }`}
                  >
                    {item.sector}
                    {active && (
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: item.accentColor }}
                        className="absolute inset-x-0 bottom-0 h-[2px]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-6 font-display text-lg sm:text-xl lg:text-2xl font-medium leading-relaxed tracking-[-0.02em] text-[#11100f]/88">
            {currentSector.brands.map((brand, idx) => (
              <span key={brand}>
                <span className="hover:text-[#c40b63] transition-colors">
                  {brand}
                </span>
                {idx < currentSector.brands.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mx-3 font-mono text-xs text-[#11100f]/30"
                  >
                    /
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
