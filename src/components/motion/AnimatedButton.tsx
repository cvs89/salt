"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";

interface AnimatedButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  hoverClassName?: string;
  disabled?: boolean;
}

const ROLL_TRANSITION = {
  duration: 0.3,
  ease: [0.33, 1, 0.68, 1] as const,
};

/**
 * Dual-layer vertical roll-up CTA matching researchdesignagency.com:
 * Default label rolls up to -100% while the contrasting overlay rolls in from +100% -> 0%.
 */
export function AnimatedButton({
  label,
  href,
  onClick,
  type = "button",
  className = "border border-[#0a0a0b] text-[#0a0a0b] px-7 py-3.5 text-sm font-medium uppercase tracking-[0.14em]",
  hoverClassName = "bg-[#0a0a0b] text-[#fafaf8]",
  disabled = false,
}: AnimatedButtonProps) {
  const [hovered, setHovered] = useState(false);

  const inner = (
    <>
      <span className="block overflow-hidden">
        <motion.span
          className="block"
          animate={{ y: hovered ? "-100%" : "0%" }}
          transition={ROLL_TRANSITION}
        >
          {label}
        </motion.span>
      </span>
      <motion.span
        aria-hidden="true"
        initial={{ y: "100%" }}
        animate={{ y: hovered ? "0%" : "100%" }}
        transition={ROLL_TRANSITION}
        className={`pointer-events-none absolute inset-0 flex items-center justify-center ${hoverClassName}`}
      >
        {label}
      </motion.span>
    </>
  );

  const baseClasses = `relative inline-flex items-center justify-center overflow-hidden cursor-pointer select-none transition-colors ${className}`;

  const handlers = {
    onMouseEnter: () => !disabled && setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => !disabled && setHovered(true),
    onBlur: () => setHovered(false),
  };

  if (href) {
    if (href.startsWith("#")) {
      return (
        <a
          href={href}
          className={baseClasses}
          {...handlers}
          onClick={(e) => {
            const target = document.querySelector(href);
            if (target) {
              e.preventDefault();
              target.scrollIntoView({ behavior: "smooth" });
            }
            onClick?.();
          }}
        >
          {inner}
        </a>
      );
    }

    return (
      <Link href={href} className={baseClasses} {...handlers} onClick={onClick}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseClasses} disabled:opacity-50 disabled:cursor-not-allowed`}
      {...handlers}
    >
      {inner}
    </button>
  );
}
