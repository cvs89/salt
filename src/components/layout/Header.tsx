"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrambleLink } from "@/components/motion/ScrambleLink";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useBriefMix } from "@/components/context/BriefMixContext";

const NAV_ITEMS = [
  { label: "ABOUT", href: "/#about", homeHash: "#about" },
  { label: "SERVICES", href: "/#services", homeHash: "#services" },
  { label: "WORK", href: "/work", homeHash: "/work" },
  { label: "BLOG", href: "/#blog", homeHash: "#blog" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { selectedDisciplines } = useBriefMix();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      gsap.killTweensOf(drawer);
      if (reduced) {
        gsap.set(drawer, { x: "0%", visibility: "visible" });
      } else {
        gsap.fromTo(
          drawer,
          { x: "100%", visibility: "visible" },
          { x: "0%", duration: 0.52, ease: "power4.out" }
        );
        if (linksRef.current) {
          gsap.fromTo(
            linksRef.current.children,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.055,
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
          duration: 0.45,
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
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          menuOpen
            ? "bg-transparent text-[#11100f] border-b border-transparent"
            : scrolled
              ? "bg-[#f7f4ed]/95 text-[#11100f] border-b border-[#11100f]/15 backdrop-blur-sm"
              : "bg-[#f7f4ed] text-[#11100f] border-b border-[#11100f]/12"
        }`}
      >
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-[80] bg-[#11100f] px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#f7f4ed]"
        >
          Skip to main content
        </a>

        <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          {/* Left: Official Black-Ink SALT Logo + Editorial Dateline */}
          <div className="flex items-center gap-5">
            <Link
              href="/"
              aria-label="SALT Worldwide Home"
              onClick={() => setMenuOpen(false)}
              className="group inline-flex items-center"
            >
              <img
                src="/images/salt-logo-light.png"
                alt="SALT Worldwide"
                width={512}
                height={384}
                className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>

            <span className="hidden xl:inline-block border-l border-[#11100f]/20 pl-5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#5a554e]">
              MUMBAI · BANGALORE · DUBAI
            </span>
          </div>

          {/* Right: Raw Hairline Editorial Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            <ul className="flex items-center gap-6 lg:gap-8 font-mono text-[11px] tracking-[0.2em] text-[#11100f]">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/work" && pathname.startsWith("/work");
                return (
                  <li key={item.label}>
                    <ScrambleLink
                      href={isHome ? item.homeHash : item.href}
                      label={item.label}
                      className={`py-1 ${
                        isActive ? "text-[#c40b63] underline underline-offset-4" : ""
                      }`}
                    />
                  </li>
                );
              })}
            </ul>

            {selectedDisciplines.length > 0 && (
              <a
                href="#contact"
                onClick={(e) => {
                  const target = document.querySelector("#contact");
                  if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                aria-label={`Brief mix has ${selectedDisciplines.length} verticals selected`}
                className="hidden lg:inline-flex items-center gap-1.5 border-l border-[#11100f]/20 pl-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5a554e] hover:text-[#c40b63] transition-colors"
              >
                <span>BRIEF MIX</span>
                <span className="font-semibold text-[#c40b63]">
                  ({selectedDisciplines.length})
                </span>
              </a>
            )}

            <AnimatedButton
              label="LET'S TALK"
              href="#contact"
              className="border border-[#11100f] text-[#11100f] px-6 py-2.5 font-mono text-[11px] font-medium tracking-[0.2em]"
              hoverClassName="bg-[#11100f] text-[#f7f4ed]"
            />
          </nav>

          {/* Mobile Trigger (< 768px) — sharp architectural tab */}
          <button
            ref={menuBtnRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex min-h-[40px] items-center gap-3 border border-[#11100f] bg-[#f7f4ed] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#11100f] cursor-pointer"
          >
            <span>{menuOpen ? "CLOSE" : "INDEX"}</span>
            <span
              aria-hidden="true"
              className={`h-2 w-2 transition-colors ${
                menuOpen ? "bg-[#ec1078]" : "bg-[#11100f]"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Fullscreen Hand-Stitched Editorial Folio Drawer (Warm Mineral Stone #ede7db) */}
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        style={{ transform: "translateX(100%)", visibility: "hidden" }}
        className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#ede7db] px-6 pt-24 pb-8 text-[#11100f] md:hidden"
      >
        <nav aria-label="Mobile Primary">
          <div className="stitch-rule mb-4" aria-hidden="true" />
          <div ref={linksRef} className="flex flex-col">
            {[
              { label: "HOME", href: "/", color: "#c40b63" },
              { label: "ABOUT", href: isHome ? "#about" : "/#about", color: "#007fa8" },
              { label: "SERVICES", href: isHome ? "#services" : "/#services", color: "#b36b00" },
              { label: "WORK", href: "/work", color: "#5a7a14" },
              { label: "BLOG", href: isHome ? "#blog" : "/#blog", color: "#11100f" },
              { label: "LET'S TALK", href: "#contact", color: "#c40b63" },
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
                        280
                      );
                    }
                  }
                }}
                className="group flex items-baseline justify-between border-b border-[#11100f]/18 py-4"
              >
                <span className="font-serif italic text-4xl text-[#11100f] transition-transform duration-300 group-hover:translate-x-2">
                  {item.label}
                </span>
                <span
                  style={{ color: item.color }}
                  className="font-mono text-xs tracking-[0.2em]"
                >
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </div>
        </nav>

        <div className="mt-8 border-t border-[#11100f]/20 pt-5 font-mono text-[11px] uppercase tracking-[0.18em]">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-semibold text-[#11100f]">SALT WORLDWIDE</p>
              <p className="mt-1 text-[10px] text-[#5a554e]">
                MUMBAI · BANGALORE · DUBAI
              </p>
              <p className="mt-0.5 text-[10px] text-[#5a554e]">
                hello@saltworldwide.com
              </p>
            </div>
            <span className="border border-[#11100f] px-3 py-1 text-[10px] text-[#11100f]">
              #NOTWITHOUTUS
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
