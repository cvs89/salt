"use client";

import { ReactNode, useEffect, useRef } from "react";
import {
  motion,
  useAnimationControls,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

/**
 * Lightweight GPU-composited scroll reveal for SALT editorial typography and blocks.
 * Uses `amount: "some"` so tall content is never trapped invisible, and disables motion
 * completely when `prefers-reduced-motion` is active.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  duration = 0.65,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const controls = useAnimationControls();
  const prefersReducedMotion = useReducedMotion();
  const hasAnimated = useRef(false);

  // Keep SSR and no-JavaScript content visible. Only enhance blocks once they enter view.
  useEffect(() => {
    if (prefersReducedMotion) {
      controls.stop();
      controls.set({ opacity: 1, y: 0 });
      return;
    }
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;
    void controls.start({
      opacity: [0.2, 1],
      y: [y, 0],
      transition: { duration, delay, ease: EDITORIAL_EASE },
    });
  }, [controls, inView, prefersReducedMotion, y, duration, delay]);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={controls}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SubtleParallaxImageProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  range?: number;
}

/**
 * Subtle vertical scroll parallax + refined hover scale for editorial photography.
 * Stays light on CPU (transform-only) and falls back to a crisp static image on reduced motion.
 */
export function SubtleParallaxImage({
  src,
  alt,
  aspectClassName = "aspect-[16/10]",
  className = "",
  range = 18,
}: SubtleParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);

  return (
    <div
      ref={containerRef}
      className={`group/img relative overflow-hidden bg-[#11100f] ${className}`}
    >
      {prefersReducedMotion ? (
        <img
          src={src}
          alt={alt}
          className={`${aspectClassName} w-full object-cover`}
        />
      ) : (
        <motion.div style={{ y }} className="will-change-transform">
          <img
            src={src}
            alt={alt}
            className={`${aspectClassName} w-full scale-[1.08] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/img:scale-[1.11]`}
          />
        </motion.div>
      )}
    </div>
  );
}
