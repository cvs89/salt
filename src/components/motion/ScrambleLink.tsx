"use client";

import Link from "next/link";

interface ScrambleLinkProps {
  href: string;
  label: string;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  ariaLabel?: string;
}

/**
 * Clean editorial link (character scramble removed per client feedback).
 */
export function ScrambleLink({
  href,
  label,
  className = "",
  onClick,
  ariaLabel,
}: ScrambleLinkProps) {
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
        onClick={handleClick}
        aria-label={ariaLabel ?? label}
        className={`inline-block transition-colors hover:text-[#c40b63] ${className}`}
      >
        {label}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      aria-label={ariaLabel ?? label}
      className={`inline-block transition-colors hover:text-[#c40b63] ${className}`}
    >
      {label}
    </Link>
  );
}
