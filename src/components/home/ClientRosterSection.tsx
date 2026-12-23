"use client";

import { useState } from "react";
import { CLIENT_SECTORS, TIER1_CLIENTS } from "@/data/saltData";

const DARK_CLIENT_LOGOS = TIER1_CLIENTS.map((client) => ({
  ...client,
  darkLogo: client.logo.replace("/images/clients/", "/images/clients-dark/"),
}));

export function ClientRosterSection() {
  const [activeSector, setActiveSector] = useState(0);
  const currentSector = CLIENT_SECTORS[activeSector] ?? CLIENT_SECTORS[0];

  return (
    <section
      id="brands"
      aria-label="Brands That Found Their SALT"
      className="relative scroll-mt-[74px] border-y border-[#11100f]/12 bg-[#efede8] py-24 sm:py-32 lg:py-36 text-[#11100f]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
            03 / 60+ BRANDS &amp; PARTNERS
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.98] tracking-[-0.015em] text-[#11100f]">
              Brands that found their{" "}
              <span className="text-[#c40b63]">SALT.</span>
            </h2>
          </div>
        </div>

        {/* Clean 4x2 Brand Logo Grid */}
        <div className="grid grid-cols-2 border-t border-l border-[#11100f]/14 bg-[#f8f7f4] sm:grid-cols-4">
          {DARK_CLIENT_LOGOS.map((client) => (
            <div
              key={client.name}
              className="group flex h-32 sm:h-40 items-center justify-center border-r border-b border-[#11100f]/14 px-8 transition-colors duration-250 hover:bg-white"
            >
              <img
                src={client.darkLogo}
                alt={client.name}
                loading="lazy"
                className="max-h-11 sm:max-h-13 w-auto max-w-[155px] object-contain opacity-90 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-100"
              />
            </div>
          ))}
        </div>

        {/* Clean Sector Index Directory */}
        <div className="mt-14 pt-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-baseline md:justify-between border-b border-[#11100f]/14 pb-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
              BRAND DIRECTORY BY SECTOR
            </span>

            <div
              role="group"
              aria-label="Filter client roster by sector"
              className="flex flex-wrap gap-x-7 gap-y-2.5"
            >
              {CLIENT_SECTORS.map((item, idx) => {
                const active = idx === activeSector;
                return (
                  <button
                    key={item.sector}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveSector(idx)}
                    className={`relative min-h-[32px] pb-1.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      active
                        ? "text-[#11100f]"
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

          <p className="mt-7 text-lg sm:text-xl lg:text-2xl font-bold leading-relaxed tracking-[-0.01em] text-[#11100f]/88">
            {currentSector.brands.map((brand, idx) => (
              <span key={brand}>
                <span className="hover:text-[#c40b63] transition-colors">
                  {brand}
                </span>
                {idx < currentSector.brands.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mx-3.5 text-sm font-normal text-[#11100f]/28"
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
