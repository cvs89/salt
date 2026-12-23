"use client";

interface VerticalStripRevealProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Clean full-frame image component (slatted strip blind reveal removed per client feedback).
 */
export function VerticalStripReveal({
  src,
  alt,
  className = "",
}: VerticalStripRevealProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  );
}
