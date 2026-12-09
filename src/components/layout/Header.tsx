"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrambleLink } from "@/components/motion/ScrambleLink";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

const NAV_ITEMS = [
  { label: "ABOUT", href: "/#about", homeHash: "#about" },
  { label: "SERVICES", href: "/#services", homeHash: "#services" },
  { label: "WORK", href: "/work", homeHash: "/work" },
  { label: "BLOG", href: "/#blog", homeHash: "#blog" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      gsap.killTweensOf(drawer);
      if (reduced) {
        gsap.set(drawer, { x: "0%", visibility: "visible" });
      } else {
        gsap.fromTo(
          drawer,
          { x: "100%", visibility: "visible" },
          { x: "0%", duration: 0.5, ease: "power3.out" }
        );
        if (linksRef.current) {
          gsap.fromTo(
            linksRef.current.children,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.06,
              delay: 0.16,
              ease: "power3.out",
            }
          );
        }
      }
    } else {
      document.body.style.overflow = "";
      gsap.killTweensOf(drawer);
      if (reduced) {
        gsap.set(drawer, { x: "100%", visibility: "hidden" });
      } else {
        gsap.to(drawer, {
          x: "100%",
          duration: 0.5,
          ease: "power3.in",
          onComplete: () => {
            gsap.set(drawer, { visibility: "hidden" });
          },
        });
      }
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          menuOpen
            ? "bg-transparent text-[#0a0a0b] border-b border-transparent"
            : scrolled
              ? "bg-[#fafaf8]/92 text-[#0a0a0b] border-b border-[#0a0a0b]/12 backdrop-blur-md"
              : "bg-[#fafaf8]/95 text-[#0a0a0b] border-b border-[#0a0a0b]/10 backdrop-blur-sm"
        }`}
      >
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-[60] bg-[#0a0a0b] px-4 py-2 text-xs font-mono uppercase tracking-widest text-[#fafaf8]"
        >
          Skip to main content
        </a>

        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Bespoke SALT Brand Wordmark */}
          <Link
            href="/"
            aria-label="SALT Worldwide Home"
            className="group inline-flex items-center gap-3"
            onClick={() => setMenuOpen(false)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 116 32"
              className="h-7 w-auto fill-current transition-transform duration-300 group-hover:scale-[1.03]"
            >
              <text
                x="0"
                y="26"
                fontFamily="var(--font-display), sans-serif"
                fontWeight="700"
                fontSize="29"
                letterSpacing="-0.06em"
              >
                SALT
              </text>
              <rect x="81" y="6" width="7" height="7" fill="#9fc93d" />
              <text
                x="92"
                y="13"
                fontFamily="var(--font-mono), monospace"
                fontWeight="500"
                fontSize="8"
              >
                ®
              </text>
            </svg>
            <span className="hidden lg:inline-block border-l border-[#0a0a0b]/25 pl-3 font-mono text-[10px] tracking-[0.26em] uppercase text-[#0a0a0b]/65">
              #NOTWITHOUTUS
            </span>
          </Link>

          {/* Desktop Navigation (shown from md >= 768px so laptop/tablet widths get full nav) */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            <ul className="flex items-center gap-6 lg:gap-8 font-mono text-xs tracking-[0.18em]">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <ScrambleLink
                    href={isHome ? item.homeHash : item.href}
                    label={item.label}
                    className="py-1"
                  />
                </li>
              ))}
            </ul>

            <AnimatedButton
              label="LET'S TALK"
              href="#contact"
              className="border border-[#0a0a0b] text-[#0a0a0b] px-5 py-2.5 font-mono text-xs font-medium tracking-[0.16em]"
              hoverClassName="bg-[#0a0a0b] text-[#fafaf8]"
            />
          </nav>

          {/* Mobile Menu Trigger (< 768px) */}
          <button
            ref={menuBtnRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center gap-2.5 border border-[#0a0a0b] bg-[#fafaf8] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-[#0a0a0b] cursor-pointer"
          >
            <span>{menuOpen ? "CLOSE" : "MENU"}</span>
            <span
              aria-hidden="true"
              className={`inline-block h-2 w-2 rounded-full bg-[#0a0a0b] transition-transform duration-300 ${
                menuOpen ? "scale-125 bg-[#f44b94]" : "scale-100"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Fullscreen GSAP Mobile Drawer in SALT Acid Lime (matching RDA drawer physics) */}
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        style={{ transform: "translateX(100%)", visibility: "hidden" }}
        className="fixed inset-0 z-40 flex flex-col justify-between bg-[#9fc93d] px-6 pt-28 pb-10 text-[#0a0a0b] md:hidden"
      >
        <nav aria-label="Mobile Primary">
          <div ref={linksRef} className="flex flex-col gap-3">
            {[
              { label: "HOME", href: "/" },
              ...NAV_ITEMS.map((item) => ({
                label: item.label,
                href: isHome ? item.homeHash : item.href,
              })),
              { label: "LET'S TALK", href: "#contact" },
            ].map((item, idx) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  setMenuOpen(false);
                  if (item.href.startsWith("#")) {
                    const target = document.querySelector(item.href);
                    if (target) {
                      e.preventDefault();
                      setTimeout(
                        () => target.scrollIntoView({ behavior: "smooth" }),
                        300
                      );
                    }
                  }
                }}
                className="group flex items-baseline justify-between border-b border-[#0a0a0b]/20 py-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em]"
              >
                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  {item.label}
                </span>
                <span className="font-mono text-xs tracking-[0.2em] opacity-60">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </div>
        </nav>

        <div className="flex items-end justify-between border-t border-[#0a0a0b]/25 pt-5 font-mono text-xs uppercase tracking-[0.2em]">
          <div>
            <p className="font-semibold">SALT WORLDWIDE</p>
            <p className="mt-1 opacity-75">hello@saltworldwide.com</p>
          </div>
          <span className="bg-[#0a0a0b] px-3 py-1.5 text-[#9fc93d]">
            #NOTWITHOUTUS
          </span>
        </div>
      </div>
    </>
  );
}
