"use client";

import { ReactNode, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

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
 * GSAP SplitText + ScrollTrigger line-mask wipe reveal matching researchdesignagency.com:
 * Each visual line is wrapped in overflow:hidden, hidden at opacity 0, wiped over by a solid
 * color block (scaleX 0 -> 1 from left, 0.75s power4.inOut), revealed, then uncovered
 * (scaleX 1 -> 0 to right, 0.75s power4.inOut) with 0.15s line stagger.
 */
export function BlockReveal({
  children,
  animateOnScroll = true,
  delay = 0,
  blockColor = "#0a0a0b",
  mixBlend = false,
  stagger = 0.15,
  duration = 0.75,
  className = "",
}: BlockRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      // Match RDA desktop-first threshold (run full SplitText block wipe >= 768px for wide polish)
      if (window.innerWidth < 768) {
        return;
      }

      const targets = Array.from(container.children).filter(
        (el): el is HTMLElement => el instanceof HTMLElement
      );
      if (targets.length === 0) return;

      const splits: SplitText[] = [];
      const createdWrappers: {
        wrapper: HTMLDivElement;
        line: HTMLElement;
        revealer: HTMLDivElement;
      }[] = [];

      const runSetup = () => {
        targets.forEach((el) => {
          const split = SplitText.create(el, {
            type: "lines",
            linesClass: "block-line",
            lineThreshold: 0.1,
          });
          splits.push(split);

          split.lines.forEach((lineNode) => {
            const line = lineNode as HTMLElement;
            const parent = line.parentNode;
            if (!parent) return;

            const wrapper = document.createElement("div");
            wrapper.className = "block-line-wrapper";

            const revealer = document.createElement("div");
            revealer.className = "block-revealer";
            revealer.style.backgroundColor = blockColor;
            if (mixBlend) {
              revealer.style.mixBlendMode = "difference";
            }

            parent.insertBefore(wrapper, line);
            wrapper.appendChild(line);
            wrapper.appendChild(revealer);

            gsap.set(line, { opacity: 0 });
            gsap.set(revealer, { scaleX: 0, transformOrigin: "left center" });

            createdWrappers.push({ wrapper, line, revealer });
          });
        });

        if (createdWrappers.length === 0) return;

        const master = gsap.timeline({ paused: animateOnScroll });

        createdWrappers.forEach(({ line, revealer }, idx) => {
          const lineStart = delay + idx * stagger;
          master
            .to(
              revealer,
              {
                scaleX: 1,
                duration,
                ease: "power4.inOut",
              },
              lineStart
            )
            .set(line, { opacity: 1 }, lineStart + duration)
            .set(
              revealer,
              { transformOrigin: "right center" },
              lineStart + duration
            )
            .to(
              revealer,
              {
                scaleX: 0,
                duration,
                ease: "power4.inOut",
              },
              lineStart + duration
            );
        });

        if (animateOnScroll) {
          ScrollTrigger.create({
            trigger: container,
            start: "top 82%",
            once: true,
            onEnter: () => master.play(),
          });
        } else {
          master.play();
        }
      };

      if (document.fonts && document.fonts.ready) {
        let cancelled = false;
        document.fonts.ready.then(() => {
          if (!cancelled) runSetup();
        });
        return () => {
          cancelled = true;
          createdWrappers.forEach(({ wrapper, line, revealer }) => {
            revealer.remove();
            if (wrapper.parentNode) {
              wrapper.parentNode.insertBefore(line, wrapper);
              wrapper.remove();
            }
            gsap.set(line, { clearProps: "opacity" });
          });
          splits.forEach((s) => s.revert());
        };
      } else {
        runSetup();
        return () => {
          createdWrappers.forEach(({ wrapper, line, revealer }) => {
            revealer.remove();
            if (wrapper.parentNode) {
              wrapper.parentNode.insertBefore(line, wrapper);
              wrapper.remove();
            }
            gsap.set(line, { clearProps: "opacity" });
          });
          splits.forEach((s) => s.revert());
        };
      }
    },
    {
      scope: containerRef,
      dependencies: [animateOnScroll, delay, blockColor, mixBlend, stagger, duration],
    }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
