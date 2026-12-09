"use client";

import Link from "next/link";
import { useScramble } from "@/hooks/useScramble";

interface ScrambleLinkProps {
  href: string;
  label: string;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  ariaLabel?: string;
}

export function ScrambleLink({
  href,
  label,
  className = "",
  onClick,
  ariaLabel,
}: ScrambleLinkProps) {
  const { display, trigger } = useScramble(label);

  const isHashOnly = href.startsWith("#");

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHashOnly) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
    onClick?.(e);
  };

  if (isHashOnly) {
    return (
      <a
        href={href}
        onMouseEnter={trigger}
        onFocus={trigger}
        onClick={handleClick}
        aria-label={ariaLabel ?? label}
        className={`inline-block transition-all hover:underline underline-offset-4 ${className}`}
      >
        {display}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onMouseEnter={trigger}
      onFocus={trigger}
      onClick={handleClick}
      aria-label={ariaLabel ?? label}
      className={`inline-block transition-all hover:underline underline-offset-4 ${className}`}
    >
      {display}
    </Link>
  );
}
