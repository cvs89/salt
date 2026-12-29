"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Minus, Plus } from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/saltData";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { Reveal } from "@/components/motion/EditorialReveal";
import { useBriefMix } from "@/components/context/BriefMixContext";

interface ServiceRowProps {
  service: ServiceItem;
  isOpen: boolean;
  isInMix: boolean;
  prefersReducedMotion: boolean;
  onToggle: () => void;
  onToggleMix: () => void;
  onDiscuss: () => void;
}

function ServiceRow({
  service,
  isOpen,
  isInMix,
  prefersReducedMotion,
  onToggle,
  onToggleMix,
  onDiscuss,
}: ServiceRowProps) {
  return (
    <div className="group relative border-b border-[#11100f]/14">
      {/* Subtle Clean Background State */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[#11100f] transition-opacity duration-300 ${
          isOpen
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
        }`}
      />

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`service-panel-${service.id}`}
        onClick={onToggle}
        className="relative z-10 flex w-full items-center justify-between gap-4 px-5 py-7 sm:px-8 sm:py-8 lg:px-14 lg:py-9 text-left cursor-pointer"
      >
        <div className="flex items-baseline gap-5 sm:gap-8 lg:gap-12">
          <span
            style={{
              color: isOpen ? service.accentColor : undefined,
            }}
            className={`text-xs sm:text-sm font-bold tracking-[0.2em] transition-colors duration-300 ${
              isOpen
                ? ""
                : "text-[#5a554e] group-hover:text-[#c0b498] group-focus-within:text-[#c0b498]"
            }`}
          >
            {service.index}
          </span>

          <h3
            className={`font-display text-3xl sm:text-5xl lg:text-[4.25rem] font-bold uppercase leading-none tracking-[-0.01em] transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#f8f7f4] group-focus-within:text-[#f8f7f4] ${
              prefersReducedMotion
                ? ""
                : "group-hover:translate-x-1.5 group-focus-within:translate-x-1.5"
            } ${isOpen ? "text-[#f8f7f4]" : "text-[#11100f]"}`}
          >
            {service.title}
          </h3>
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <span
            className={`hidden md:inline-block max-w-xs text-right text-[11px] font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${
              isOpen
                ? "text-[#f8f7f4]/75"
                : "text-[#5a554e] group-hover:text-[#f8f7f4]/80 group-focus-within:text-[#f8f7f4]/80"
            }`}
          >
            {service.tagline}
          </span>

          <span
            aria-hidden="true"
            style={
              isOpen
                ? {
                    borderColor: service.accentColor,
                    backgroundColor: service.accentColor,
                    color: service.accentInk,
                  }
                : undefined
            }
            className={`flex h-10 w-10 items-center justify-center border transition-[color,background-color,border-color,transform] duration-300 ${
              isOpen
                ? ""
                : "border-[#11100f]/28 text-[#11100f] group-hover:border-[#f8f7f4]/50 group-hover:text-[#f8f7f4] group-focus-within:border-[#f8f7f4]/50 group-focus-within:text-[#f8f7f4]"
            }`}
          >
            {isOpen ? (
              <Minus className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
            )}
          </span>
        </div>
      </button>

      {/* Clean Unobstructed Expanded Panel */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`service-panel-${service.id}`}
            key="content"
            initial={
              prefersReducedMotion
                ? { opacity: 1, height: "auto" }
                : { height: 0, opacity: 0 }
            }
            animate={{ height: "auto", opacity: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, height: 0 }
                : { height: 0, opacity: 0 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 overflow-hidden"
          >
            <div className="grid grid-cols-1 gap-10 px-5 pb-12 pt-3 text-[#f8f7f4] sm:px-8 lg:grid-cols-12 lg:px-14 lg:pb-14">
              <div className="lg:col-span-5 lg:col-start-2">
                <p className="text-lg sm:text-xl font-bold text-[#c0b498]">
                  {service.tagline}
                </p>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#f8f7f4]/82">
                  {service.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <AnimatedButton
                    label="DISCUSS THIS VERTICAL"
                    onClick={onDiscuss}
                    className="border border-[#f8f7f4]/55 text-[#f8f7f4] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em]"
                    hoverClassName="bg-[#ec1078] text-[#f8f7f4]"
                  />

                  <button
                    type="button"
                    aria-pressed={isInMix}
                    onClick={onToggleMix}
                    style={
                      isInMix
                        ? {
                            borderColor: service.accentColor,
                            color: service.accentColor,
                          }
                        : undefined
                    }
                    className={`inline-flex min-h-[42px] items-center gap-2 border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-[color,border-color,transform] duration-200 active:scale-[0.98] cursor-pointer ${
                      isInMix
                        ? ""
                        : "border-[#f8f7f4]/25 text-[#f8f7f4]/80 hover:border-[#f8f7f4]"
                    }`}
                  >
                    {isInMix ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>IN BRIEF MIX</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>ADD TO MIX</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-between gap-6">
                <div>
                  <p
                    style={{ color: service.accentColor }}
                    className="text-[11px] font-bold uppercase tracking-[0.22em]"
                  >
                    CORE DELIVERABLES
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-3.5 border-t border-[#f8f7f4]/15 pt-5 sm:grid-cols-2">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm leading-snug text-[#f8f7f4]/90"
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: service.accentColor }}
                          className="mt-1.5 h-1.5 w-1.5 shrink-0"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ServicesSection() {
  const [openId, setOpenId] = useState<string | null>("brand-strategy");
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { selectedDisciplines, toggleDiscipline, addDisciplineAndScroll } =
    useBriefMix();

  return (
    <section
      id="services"
      className="relative scroll-mt-[74px] border-t border-[#11100f]/12 bg-[#f8f7f4] py-24 sm:py-32 lg:py-36 text-[#11100f]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="mb-14 grid grid-cols-1 gap-6 pb-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
            02 / 8 OFFICIAL VERTICALS
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.98] tracking-[-0.015em] text-[#11100f]">
              Eight specialized verticals sewn into{" "}
              <span className="text-[#c40b63]">one seamless engine.</span>
            </h2>
          </div>
        </Reveal>
      </div>

      {/* Clean Full-Width Expandable Verticals List */}
      <Reveal
        delay={0.08}
        className="mx-auto max-w-[1440px] border-t border-[#11100f]/14"
      >
        {SERVICES.map((service) => (
          <ServiceRow
            key={service.id}
            service={service}
            isOpen={openId === service.id}
            isInMix={selectedDisciplines.includes(service.title)}
            prefersReducedMotion={prefersReducedMotion}
            onToggle={() =>
              setOpenId((prev) => (prev === service.id ? null : service.id))
            }
            onToggleMix={() => toggleDiscipline(service.title)}
            onDiscuss={() =>
              addDisciplineAndScroll(
                service.title,
                `Interested in ${service.title}: ${service.tagline}`
              )
            }
          />
        ))}
      </Reveal>
    </section>
  );
}
