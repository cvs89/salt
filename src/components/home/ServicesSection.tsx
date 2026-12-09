"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

interface ServiceRowProps {
  service: ServiceItem;
  isOpen: boolean;
  onToggle: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

function ServiceRow({
  service,
  isOpen,
  onToggle,
  onHoverStart,
  onHoverEnd,
}: ServiceRowProps) {
  const { display, trigger } = useScramble(service.title);

  return (
    <div
      className="group relative border-b border-[#0a0a0b]/18"
      onMouseEnter={() => {
        trigger();
        onHoverStart();
      }}
      onMouseLeave={onHoverEnd}
    >
      {/* RDA Signature 0.5s cubic-bezier(0.76,0,0.24,1) scaleX Left-Origin Black Wipe */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 origin-left bg-[#0a0a0b] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpen
            ? "scale-x-100"
            : "scale-x-0 group-hover:scale-x-100"
        }`}
      />

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`service-panel-${service.id}`}
        onClick={onToggle}
        onFocus={trigger}
        className="relative z-10 flex w-full items-center justify-between px-4 py-7 sm:px-6 sm:py-9 lg:px-10 lg:py-10 text-left cursor-pointer"
      >
        <div className="flex items-baseline gap-5 sm:gap-8 lg:gap-12">
          <span
            className={`font-mono text-xs sm:text-sm tracking-[0.22em] transition-colors duration-500 ${
              isOpen
                ? "text-[#9fc93d]"
                : "text-[#0a0a0b]/50 group-hover:text-[#9fc93d]"
            }`}
          >
            {service.index}
          </span>

          <h3
            className={`font-display text-4xl sm:text-6xl lg:text-[5rem] font-bold leading-none tracking-[-0.04em] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-3 group-hover:text-white ${
              isOpen ? "text-white translate-x-3" : "text-[#0a0a0b]"
            }`}
          >
            {display}
          </h3>
        </div>

        <div className="flex items-center gap-6">
          <span
            className={`hidden md:inline-block max-w-xs text-right font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-500 ${
              isOpen
                ? "text-white/75"
                : "text-[#0a0a0b]/55 group-hover:text-white/80"
            }`}
          >
            {service.tagline}
          </span>
          <span
            aria-hidden="true"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 ${
              isOpen
                ? "border-[#9fc93d] bg-[#9fc93d] text-[#0a0a0b]"
                : "border-[#0a0a0b]/25 text-[#0a0a0b] group-hover:border-white/50 group-hover:text-white"
            }`}
          >
            {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </span>
        </div>
      </button>

      {/* Accordion Expand/Collapse matching RDA 0.4s [0.76, 0, 0.24, 1] */}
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
            <div className="grid grid-cols-1 gap-8 px-4 pb-10 pt-2 text-[#fafaf8] sm:px-6 lg:grid-cols-12 lg:px-10 lg:pb-12">
              <div className="lg:col-span-5 lg:col-start-2">
                <p className="text-base sm:text-lg leading-relaxed text-white/80">
                  {service.description}
                </p>
                <div className="mt-6">
                  <AnimatedButton
                    label="DISCUSS THIS DISCIPLINE"
                    href="#contact"
                    className="border border-white/50 text-white px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em]"
                    hoverClassName="bg-[#9fc93d] text-[#0a0a0b]"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9fc93d]">
                  CORE DELIVERABLES
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-sm text-white/85"
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          backgroundColor:
                            service.accentColor === "#0a0a0b"
                              ? "#9fc93d"
                              : service.accentColor,
                        }}
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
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
  const [openId, setOpenId] = useState<string | null>("strategy");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [cursor, setCursor] = useState({ x: 420, y: 260 });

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
      className="relative overflow-hidden bg-[#fafaf8] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-[#0a0a0b]/18 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#0a0a0b]/60">
            02 / CAPABILITIES
          </div>
          <div className="lg:col-span-8">
            <BlockReveal blockColor="#0a0a0b" stagger={0.14}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.06] tracking-[-0.03em] text-[#0a0a0b]">
                Five disciplines engineered to move in lockstep.
              </h2>
            </BlockReveal>
          </div>
        </div>
      </div>

      {/* Full-bleed Interactive Service Rows (PDF: Content, Strategy, Media, Design, Influencer) */}
      <div className="mx-auto max-w-[1440px] border-t border-[#0a0a0b]/18">
        {SERVICES.map((service, idx) => (
          <ServiceRow
            key={service.id}
            service={service}
            isOpen={openId === service.id}
            onToggle={() =>
              setOpenId((prev) => (prev === service.id ? null : service.id))
            }
            onHoverStart={() => setHoveredIdx(idx)}
            onHoverEnd={() =>
              setHoveredIdx((prev) => (prev === idx ? null : prev))
            }
          />
        ))}
      </div>

      {/* Desktop/Tablet Cursor-Tracked Floating Image Preview Modal (exact RDA spec) */}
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
              key="floating-service-modal"
              initial={{ scale: 0, opacity: 0, x: "-50%", y: "-50%" }}
              animate={{
                scale: 1,
                opacity: 1,
                x: "-50%",
                y: "-50%",
                transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
              }}
              exit={{
                scale: 0,
                opacity: 0,
                x: "-50%",
                y: "-50%",
                transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] },
              }}
              className="relative h-[220px] w-[300px] lg:h-[260px] lg:w-[340px] overflow-hidden rounded-xl border border-white/20 bg-[#0a0a0b] shadow-[0_32px_70px_-15px_rgba(0,0,0,0.55)]"
            >
              {SERVICES.map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={false}
                  animate={{
                    opacity: hoveredIdx === idx ? 1 : 0,
                    scale: hoveredIdx === idx ? 1 : 0.85,
                  }}
                  transition={{
                    duration: 0.22,
                    ease: [0.76, 0, 0.24, 1],
                    delay: hoveredIdx === idx ? 0.08 : 0,
                  }}
                  className="absolute inset-0"
                >
                  <img
                    src={service.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                    <span>
                      {service.index} / {service.title}
                    </span>
                    <span className="text-[#9fc93d]">SALT STUDIO</span>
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
