"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CLIENT_SECTORS, TIER1_CLIENTS } from "@/data/saltData";
import { BlockReveal } from "@/components/motion/BlockReveal";

export function ClientRosterSection() {
  const [activeSector, setActiveSector] = useState(0);
  const currentSector = CLIENT_SECTORS[activeSector] ?? CLIENT_SECTORS[0];

  return (
    <section
      aria-label="Brands That Found Their SALT"
      className="relative overflow-hidden border-y border-[#f7f4ee]/10 bg-[#0b0a0a] py-20 sm:py-28 text-[#f7f4ee]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-5 border-b border-[#f7f4ee]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#fcb040]">
              TRUSTED BY 60+ INDIAN &amp; INTERNATIONAL BRANDS
            </p>
            <BlockReveal blockColor="#fcb040" stagger={0.12} className="mt-3">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#f7f4ee]">
                Brands that found their{" "}
                <span className="font-serif italic font-normal text-[#c0b498]">
                  SALT.
                </span>
              </h2>
            </BlockReveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#f7f4ee]/65">
            From global icons and NSE-listed leaders to heritage Indian
            households and category challengers across FMCG, retail, tech,
            mobility, and finance.
          </p>
        </div>

        {/* Tier-1 Transparent White Logo Grid (extracted directly from SALT CREDS.pdf Page 73) */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
          {TIER1_CLIENTS.map((client, idx) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex h-24 sm:h-28 items-center justify-center rounded-2xl border border-[#f7f4ee]/10 bg-[#131211] px-6 transition-all duration-300 hover:border-[#f7f4ee]/28 hover:bg-[#1b1917]"
            >
              <img
                src={client.logo}
                alt={client.name}
                loading="lazy"
                className="max-h-10 sm:max-h-12 w-auto max-w-[145px] object-contain opacity-82 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
              />
            </motion.div>
          ))}
        </div>

        {/* Interactive Sector Directory (FMCG, Retail, Tech/Media/Edu, Mobility/Finance/Infra) */}
        <div className="mt-10 rounded-[1.75rem] border border-[#f7f4ee]/10 bg-[#131211]/80 p-5 sm:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c0b498]">
              FULL CLIENT ROSTER BY SECTOR
            </p>

            <div
              role="group"
              aria-label="Filter client roster by sector"
              className="flex flex-wrap gap-2"
            >
              {CLIENT_SECTORS.map((item, idx) => {
                const active = idx === activeSector;
                return (
                  <button
                    key={item.sector}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveSector(idx)}
                    style={
                      active
                        ? {
                            borderColor: item.accentColor,
                            backgroundColor: `${item.accentColor}22`,
                            color: "#f7f4ee",
                          }
                        : undefined
                    }
                    className={`min-h-[34px] rounded-full border px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      active
                        ? "font-semibold"
                        : "border-[#f7f4ee]/14 text-[#f7f4ee]/60 hover:border-[#f7f4ee]/35 hover:text-[#f7f4ee]"
                    }`}
                  >
                    {item.sector}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-5 flex flex-wrap gap-2.5 border-t border-[#f7f4ee]/10 pt-5">
            {currentSector.brands.map((brand) => (
              <li
                key={brand}
                className="inline-flex items-center gap-2 rounded-full border border-[#f7f4ee]/10 bg-[#0b0a0a]/75 px-4 py-2 font-sans text-xs sm:text-sm font-medium text-[#f7f4ee]/85"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: currentSector.accentColor }}
                  className="h-1.5 w-1.5 rounded-full"
                />
                <span>{brand}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
