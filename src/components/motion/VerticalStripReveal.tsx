"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionValue, useScroll, useTransform } from "motion/react";

interface StripLayerProps {
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  src: string;
  alt: string;
}

function StripLayer({
  index,
  total,
  scrollYProgress,
  src,
  alt,
}: StripLayerProps) {
  const start = 0.12 + (index / total) * 0.22;
  const end = start + 0.16;

  const stripHeightPct = 100 / total;
  const targetTop = index * stripHeightPct;
  const targetBottom = 100 - (index + 1) * stripHeightPct;
  const centerTop = targetTop + stripHeightPct / 2;
  const centerBottom = targetBottom + stripHeightPct / 2;

  const clipPath = useTransform(scrollYProgress, [start, end], [
    `inset(${centerTop}% 0% ${centerBottom}% 0%)`,
    `inset(${Math.max(0, targetTop - 0.15)}% 0% ${Math.max(0, targetBottom - 0.15)}% 0%)`,
  ]);

  return (
    <motion.div
      style={{ clipPath }}
      className="absolute inset-0 will-change-[clip-path]"
      aria-hidden={index > 0}
    >
      <img
        src={src}
        alt={index === 0 ? alt : ""}
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
}

interface VerticalStripRevealProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Stacked horizontal strip clip-path reveal matching researchdesignagency.com:
 * Each strip opens vertically outward from its center line as the visual enters the viewport.
 */
export function VerticalStripReveal({
  src,
  alt,
  className = "",
}: VerticalStripRevealProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stripCount, setStripCount] = useState(0);

  useEffect(() => {
    const update = () => {
      if (
        window.innerWidth < 768 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        setStripCount(0);
        return;
      }
      setStripCount(Math.min(22, Math.max(12, Math.ceil(window.innerHeight / 44))));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  return (
    <div ref={stageRef} className={`relative overflow-hidden ${className}`}>
      {stripCount === 0 ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <>
          {/* Subtle dim backdrop behind the opening blinds */}
          <img
            src={src}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-15 scale-105"
          />
          {Array.from({ length: stripCount }, (_, i) => (
            <StripLayer
              key={i}
              index={i}
              total={stripCount}
              scrollYProgress={scrollYProgress}
              src={src}
              alt={alt}
            />
          ))}
        </>
      )}
    </div>
  );
}
