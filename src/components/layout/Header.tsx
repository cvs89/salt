"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { ScrambleLink } from "@/components/motion/ScrambleLink";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useBriefMix } from "@/components/context/BriefMixContext";

const NAV_ITEMS = [
  { label: "ABOUT", href: "/#about", homeHash: "#about" },
  { label: "SERVICES", href: "/#services", homeHash: "#services" },
  { label: "WORK", href: "/work", homeHash: "/work" },
  { label: "BLOG", href: "/#blog", homeHash: "#blog" },
];

function useMumbaiClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date();
        const ist = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setTime(`${ist} IST`);
      } catch {
        setTime("MUMBAI");
      }
    };
    format();
    const id = setInterval(format, 30000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { selectedDisciplines } = useBriefMix();
  const mumbaiTime = useMumbaiClock();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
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
        gsap.set(drawer, { y: "0%", visibility: "visible" });
      } else {
        gsap.fromTo(
          drawer,
          { y: "-100%", visibility: "visible" },
          { y: "0%", duration: 0.55, ease: "power4.out" }
        );
        if (linksRef.current) {
          gsap.fromTo(
            linksRef.current.children,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.06,
              delay: 0.18,
              ease: "power3.out",
            }
          );
        }
      }
    } else {
      document.body.style.overflow = "";
      gsap.killTweensOf(drawer);
      if (reduced) {
        gsap.set(drawer, { y: "-100%", visibility: "hidden" });
      } else {
        gsap.to(drawer, {
          y: "-100%",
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
      <header className="fixed top-0 left-0 right-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-[80] rounded-full bg-[#ff4d2e] px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#f7f3ec] pointer-events-auto"
        >
          Skip to main content
        </a>

        {/* Floating Obsidian Glass Pill Bar — radically distinct from v1 full-bleed white header */}
        <div
          className={`pointer-events-auto mx-auto flex max-w-[1400px] items-center justify-between rounded-full border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "h-14 border-[#f7f3ec]/14 bg-[#0b0a0a]/88 px-4 sm:px-6 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7)] backdrop-blur-xl"
              : "h-16 border-[#f7f3ec]/10 bg-[#141211]/75 px-5 sm:px-7 backdrop-blur-md"
          }`}
        >
          {/* Left: Atelier Wordmark + Live Mumbai Pulse */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              aria-label="SALT Worldwide Home"
              onClick={() => setMenuOpen(false)}
              className="group inline-flex items-center gap-2.5"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ff4d2e] font-display text-xs font-extrabold tracking-tighter text-[#0b0a0a] transition-transform duration-300 group-hover:rotate-12">
                S
              </span>
              <span className="font-display text-lg sm:text-xl font-extrabold tracking-[-0.04em] text-[#f7f3ec]">
                SALT
                <sup className="ml-0.5 font-mono text-[9px] font-normal text-[#d9c5a3]">
                  ®
                </sup>
              </span>
            </Link>

            <div className="hidden xl:flex items-center gap-2.5 border-l border-[#f7f3ec]/15 pl-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#d9c5a3]/80">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#ff4d2e]"
              />
              <span>#NOTWITHOUTUS</span>
              {mumbaiTime && (
                <>
                  <span className="text-[#f7f3ec]/25">·</span>
                  <span className="text-[#f7f3ec]/65">MUMBAI {mumbaiTime}</span>
                </>
              )}
            </div>
          </div>

          {/* Center: Desktop Pill Nav Links */}
          <nav aria-label="Primary" className="hidden md:flex items-center">
            <ul className="flex items-center gap-1 rounded-full border border-[#f7f3ec]/10 bg-[#0b0a0a]/60 px-2 py-1 font-mono text-[11px] tracking-[0.18em] text-[#f7f3ec]/85">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/work" && pathname.startsWith("/work");
                return (
                  <li key={item.label}>
                    <ScrambleLink
                      href={isHome ? item.homeHash : item.href}
                      label={item.label}
                      className={`rounded-full px-4 py-1.5 no-underline hover:no-underline transition-colors ${
                        isActive
                          ? "bg-[#f7f3ec]/12 text-[#ff4d2e]"
                          : "hover:bg-[#f7f3ec]/8 hover:text-[#f7f3ec]"
                      }`}
                    />
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right: Interactive Brief Counter + Let's Talk CTA */}
          <div className="hidden md:flex items-center gap-3">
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
                aria-label={`Brief mix has ${selectedDisciplines.length} disciplines selected`}
                className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-[#d9c5a3]/25 bg-[#d9c5a3]/8 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#d9c5a3] transition-colors hover:border-[#ff4d2e] hover:text-[#f7f3ec]"
              >
                <span>MIX</span>
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ff4d2e] px-1 font-mono text-[9px] font-semibold text-[#0b0a0a]">
                  {selectedDisciplines.length}
                </span>
              </a>
            )}

            <AnimatedButton
              label="LET'S TALK"
              href="#contact"
              className="rounded-full bg-[#f7f3ec] text-[#0b0a0a] px-5 py-2 font-mono text-[11px] font-semibold tracking-[0.18em]"
              hoverClassName="bg-[#ff4d2e] text-[#f7f3ec]"
            />
          </div>

          {/* Mobile Menu Trigger (< 768px) */}
          <button
            ref={menuBtnRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#f7f3ec]/20 bg-[#1c1917] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#f7f3ec] cursor-pointer"
          >
            <span>{menuOpen ? "CLOSE" : "MENU"}</span>
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full transition-colors ${
                menuOpen ? "bg-[#ff4d2e]" : "bg-[#d9c5a3]"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Fullscreen Top-Drop Editorial Mobile Drawer in Deep Obsidian & Vermilion */}
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        style={{ transform: "translateY(-100%)", visibility: "hidden" }}
        className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#0b0a0a] px-6 pt-24 pb-8 text-[#f7f3ec] md:hidden"
      >
        <nav aria-label="Mobile Primary">
          <div ref={linksRef} className="flex flex-col">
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
                        280
                      );
                    }
                  }
                }}
                className="group flex items-center justify-between border-b border-[#f7f3ec]/12 py-3.5 sm:py-4"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#ff4d2e]">
                    0{idx + 1}
                  </span>
                  <span className="font-serif italic text-3xl sm:text-5xl text-[#f7f3ec] transition-transform duration-300 group-hover:translate-x-2">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 text-[#d9c5a3] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            ))}
          </div>
        </nav>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[#f7f3ec]/15 pt-5 font-mono text-[11px] uppercase tracking-[0.18em]">
          <div>
            <p className="font-semibold text-[#f7f3ec]">SALT WORLDWIDE</p>
            <p className="mt-1 text-[#d9c5a3]/80">hello@saltworldwide.com</p>
          </div>
          <span className="rounded-full border border-[#ff4d2e]/40 bg-[#ff4d2e]/15 px-3 py-1.5 text-[#ff4d2e]">
            #NOTWITHOUTUS
          </span>
        </div>
      </div>
    </>
  );
}
