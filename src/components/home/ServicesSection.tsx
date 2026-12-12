"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useBriefMix } from "@/components/context/BriefMixContext";

interface ServiceRowProps {
  service: ServiceItem;
  isOpen: boolean;
  isInMix: boolean;
  onToggle: () => void;
  onToggleMix: () => void;
  onDiscuss: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

function ServiceRow({
  service,
  isOpen,
  isInMix,
  onToggle,
  onToggleMix,
  onDiscuss,
  onHoverStart,
  onHoverEnd,
}: ServiceRowProps) {
  const { display, trigger } = useScramble(service.title);

  return (
    <div
      className="group relative border-b border-[#11100f]/18"
      onMouseEnter={() => {
        trigger();
        onHoverStart();
      }}
      onMouseLeave={onHoverEnd}
    >
      {/* Signature Full-Width Left-Origin Carbon-Ink Wipe (0.5s expo ease) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 origin-left bg-[#11100f] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`service-panel-${service.id}`}
        onClick={onToggle}
        onFocus={trigger}
        className="relative z-10 flex w-full items-center justify-between gap-4 px-5 py-6 sm:px-8 sm:py-8 lg:px-14 lg:py-9 text-left cursor-pointer"
      >
        <div className="flex items-baseline gap-4 sm:gap-8 lg:gap-12">
          <span
            style={{
              color: isOpen ? service.accentColor : undefined,
            }}
            className={`font-mono text-xs sm:text-sm tracking-[0.22em] transition-colors duration-500 ${
              isOpen
                ? ""
                : "text-[#5a554e] group-hover:text-[#c0b498]"
            }`}
          >
            {service.index}
          </span>

          <h3
            className={`font-display text-3xl sm:text-5xl lg:text-[4.25rem] font-bold leading-none tracking-[-0.04em] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-3 group-hover:text-[#f7f4ed] ${
              isOpen ? "text-[#f7f4ed] translate-x-3" : "text-[#11100f]"
            }`}
          >
            {display}
          </h3>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          <span
            className={`hidden md:inline-block max-w-xs text-right font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-500 ${
              isOpen
                ? "text-[#f7f4ed]/75"
                : "text-[#5a554e] group-hover:text-[#f7f4ed]/80"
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
            className={`flex h-9 w-9 items-center justify-center border transition-all duration-500 ${
              isOpen
                ? ""
                : "border-[#11100f]/30 text-[#11100f] group-hover:border-[#f7f4ed]/50 group-hover:text-[#f7f4ed]"
            }`}
          >
            {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </span>
        </div>
      </button>

      {/* Inline Editorial Dossier Expand (Zero Card Box — Directly on Ink Sheet) */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`service-panel-${service.id}`}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="relative z-10 overflow-hidden"
          >
            <div className="grid grid-cols-1 gap-8 px-5 pb-10 pt-2 text-[#f7f4ed] sm:px-8 lg:grid-cols-12 lg:px-14 lg:pb-12">
              <div className="lg:col-span-5 lg:col-start-2">
                <p className="font-serif italic text-xl sm:text-2xl text-[#c0b498]">
                  {service.tagline}
                </p>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#f7f4ed]/78">
                  {service.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <AnimatedButton
                    label="DISCUSS THIS VERTICAL"
                    onClick={onDiscuss}
                    className="border border-[#f7f4ed]/55 text-[#f7f4ed] px-6 py-3 font-mono text-[10px] uppercase tracking-[0.2em]"
                    hoverClassName="bg-[#ec1078] text-[#f7f4ed]"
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
                    className={`inline-flex min-h-[40px] items-center gap-2 border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                      isInMix
                        ? ""
                        : "border-[#f7f4ed]/25 text-[#f7f4ed]/75 hover:border-[#f7f4ed]"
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
                    className="font-mono text-[10px] uppercase tracking-[0.24em]"
                  >
                    CORE DELIVERABLES
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-3 border-t border-[#f7f4ed]/15 pt-4 sm:grid-cols-2">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-[#f7f4ed]/88"
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: service.accentColor }}
                          className="mt-2 h-1.5 w-1.5 shrink-0"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {service.featuredCaseSlug && (
                  <div className="border-t border-[#f7f4ed]/15 pt-4">
                    <Link
                      href={`/work/${service.featuredCaseSlug}`}
                      className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498] hover:text-[#f7f4ed] transition-colors"
                    >
                      <span>SEE REAL PROOF CASE STUDY</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string | null>("brand-strategy");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [cursor, setCursor] = useState({ x: 460, y: 260 });
  const { selectedDisciplines, toggleDiscipline, addDisciplineAndScroll } =
    useBriefMix();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredIdx(null)}
      className="relative overflow-hidden bg-[#f7f4ed] py-24 sm:py-32 lg:py-36 text-[#11100f] paper-texture"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="mb-12 grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#5a554e]">
            03 / 8 OFFICIAL VERTICALS
          </div>
          <div className="lg:col-span-8">
            <BlockReveal blockColor="#11100f" stagger={0.14}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#11100f]">
                Eight specialized verticals sewn into{" "}
                <span className="font-serif italic font-normal text-[#c40b63]">
                  one seamless engine.
                </span>
              </h2>
            </BlockReveal>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Full-Width Interactive Wipe Rows */}
      <div className="mx-auto max-w-[1440px] border-t border-[#11100f]/18">
        {SERVICES.map((service, idx) => (
          <ServiceRow
            key={service.id}
            service={service}
            isOpen={openId === service.id}
            isInMix={selectedDisciplines.includes(service.title)}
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
            onHoverStart={() => setHoveredIdx(idx)}
            onHoverEnd={() =>
              setHoveredIdx((prev) => (prev === idx ? null : prev))
            }
          />
        ))}
      </div>

      {/* Desktop Cursor-Tracked Sharp-Corner Editorial Proof Print (Zero Rounded Modal Chrome) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute z-30"
        style={{
          left: cursor.x,
          top: cursor.y,
        }}
      >
        <AnimatePresence>
          {hoveredIdx !== null && (
            <motion.div
              key="floating-editorial-proof"
              initial={{ scale: 0.7, opacity: 0, x: "-50%", y: "-50%" }}
              animate={{
                scale: 1,
                opacity: 1,
                x: "-50%",
                y: "-50%",
                transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] },
              }}
              exit={{
                scale: 0.7,
                opacity: 0,
                x: "-50%",
                y: "-50%",
                transition: { duration: 0.3, ease: [0.32, 0, 0.67, 0] },
              }}
              className="relative h-[220px] w-[320px] lg:h-[250px] lg:w-[360px] overflow-hidden border border-[#f7f4ed]/25 bg-[#11100f] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
            >
              {SERVICES.map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={false}
                  animate={{
                    opacity: hoveredIdx === idx ? 1 : 0,
                    scale: hoveredIdx === idx ? 1 : 0.9,
                  }}
                  transition={{
                    duration: 0.22,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                  className="absolute inset-0"
                >
                  <img
                    src={service.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#11100f]/90 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.22em] text-[#f7f4ed]">
                    <span>
                      {service.index} / {service.title}
                    </span>
                    <span style={{ color: service.accentColor }}>
                      SALT STUDIO
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
