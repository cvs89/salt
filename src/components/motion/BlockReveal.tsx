import { ReactNode } from "react";

interface BlockRevealProps {
  children: ReactNode;
  animateOnScroll?: boolean;
  delay?: number;
  blockColor?: string;
  mixBlend?: boolean;
  stagger?: number;
  duration?: number;
  className?: string;
}

/**
 * Clean pass-through wrapper (solid block wipe animation removed per client feedback).
 */
export function BlockReveal({ children, className = "" }: BlockRevealProps) {
  return <div className={className}>{children}</div>;
}
