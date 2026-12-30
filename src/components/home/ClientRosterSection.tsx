"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { TIER1_CLIENTS } from "@/data/saltData";
import { Reveal } from "@/components/motion/EditorialReveal";
import styles from "./ClientRosterSection.module.css";

const CLIENT_LOGOS = TIER1_CLIENTS.map((client) => ({
  ...client,
  darkLogo: client.suppliedLogo
    ? client.logo
    : client.logo.replace("/images/clients/", "/images/clients-dark/"),
  colorLogo: client.suppliedLogo
    ? client.logo
    : client.logo.replace("/images/clients/", "/images/clients-color/"),
}));

/**
 * Each 12-tile wave advances three slots through the 15-logo roster.
 * Every wave is unique within the grid, every slot changes, and every
 * supplied and existing brand appears during the five-wave cycle.
 */
const LOGO_WAVES = Array.from(
  { length: Math.ceil(CLIENT_LOGOS.length / 3) },
  (_, wave) =>
    Array.from({ length: 12 }, (_, slot) =>
      (wave * 3 + slot) % CLIENT_LOGOS.length
    )
);

const ROTATION_INTERVAL_MS = 4200;
const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ClientRosterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.12 });
  const prefersReducedMotion = useReducedMotion();

  const [waveIndex, setWaveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const isAutoRotating =
    !prefersReducedMotion &&
    !isHovered &&
    !isFocused &&
    isInView &&
    isTabVisible;

  useEffect(() => {
    if (!isAutoRotating) return;
    const timer = window.setInterval(() => {
      setWaveIndex((prev) => (prev + 1) % LOGO_WAVES.length);
    }, ROTATION_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isAutoRotating]);

  const currentWave = LOGO_WAVES[waveIndex] ?? LOGO_WAVES[0];

  return (
    <section
      ref={sectionRef}
      id="brands"
      aria-label="Brands That Found Their SALT"
      className="relative scroll-mt-[74px] border-y border-[#11100f]/12 bg-[#efede8] py-24 sm:py-32 lg:py-36 text-[#11100f]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <Reveal className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
            03 / 60+ BRANDS &amp; PARTNERS
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.98] tracking-[-0.015em] text-[#11100f]">
              Brands that found their{" "}
              <span className="text-[#c40b63]">SALT.</span>
            </h2>
          </div>
        </Reveal>

        {/* 12 Fixed-Size Visible Logo Tiles: 4x3 Desktop, 2x6 Mobile */}
        <Reveal delay={0.08}>
          <div
            role="region"
            aria-label="Featured partner brands showcase"
            aria-live="off"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") {
                setIsHovered(true);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") {
                setIsHovered(false);
              }
            }}
            onFocusCapture={() => setIsFocused(true)}
            onBlurCapture={(e) => {
              if (
                !(e.relatedTarget instanceof Node) ||
                !e.currentTarget.contains(e.relatedTarget)
              ) {
                setIsFocused(false);
              }
            }}
          >
            <ul
              role="list"
              className="grid grid-cols-2 border-t border-l border-[#11100f]/14 bg-[#f8f7f4] md:grid-cols-4"
            >
              {currentWave.map((logoIdx, slotIdx) => {
                const client = CLIENT_LOGOS[logoIdx] ?? CLIENT_LOGOS[0];
                const col = slotIdx % 4;
                const row = Math.floor(slotIdx / 4);
                const staggerDelay = col * 0.055 + row * 0.075;

                return (
                  <li
                    key={slotIdx}
                    tabIndex={0}
                    className={`${styles.tile} h-32 sm:h-36 lg:h-40`}
                  >
                    {prefersReducedMotion ? (
                      <div className="absolute inset-0 flex items-center justify-center px-5 sm:px-8">
                        <div className={`${styles.logoStack} ${client.suppliedLogo ? styles.supplied : ""}`}>
                          <img
                            src={client.darkLogo}
                            alt={client.name}
                            loading="eager"
                            className={styles.darkLogo}
                          />
                          <img
                            src={client.colorLogo}
                            alt=""
                            aria-hidden="true"
                            loading="eager"
                            className={styles.colorLogo}
                          />
                        </div>
                      </div>
                    ) : (
                      <AnimatePresence initial={false} mode="sync">
                        <motion.div
                          key={`${slotIdx}-${waveIndex}-${client.name}`}
                          initial={{ opacity: 0, y: 5, scale: 0.97 }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: {
                              duration: 0.56,
                              delay: staggerDelay + 0.06,
                              ease: EDITORIAL_EASE,
                            },
                          }}
                          exit={{
                            opacity: 0,
                            y: -5,
                            scale: 0.97,
                            transition: {
                              duration: 0.44,
                              delay: staggerDelay,
                              ease: EDITORIAL_EASE,
                            },
                          }}
                          className="absolute inset-0 flex items-center justify-center px-5 sm:px-8"
                        >
                          <div className={`${styles.logoStack} ${client.suppliedLogo ? styles.supplied : ""}`}>
                            <img
                              src={client.darkLogo}
                              alt={client.name}
                              loading="eager"
                              className={styles.darkLogo}
                            />
                            <img
                              src={client.colorLogo}
                              alt=""
                              aria-hidden="true"
                              loading="eager"
                              className={styles.colorLogo}
                            />
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
