"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useBriefMix } from "@/components/context/BriefMixContext";

const NAV_ITEMS = [
  { label: "ABOUT", href: "/#about", homeHash: "#about", accent: "#34c4f4" },
  {
    label: "SERVICES",
    href: "/#services",
    homeHash: "#services",
    accent: "#fcb040",
  },
  { label: "BRANDS", href: "/#brands", homeHash: "#brands", accent: "#a0cc38" },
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
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };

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
          { x: "0%", duration: 0.42, ease: "power4.out" }
        );
        if (linksRef.current) {
          gsap.fromTo(
            linksRef.current.children,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.38,
              stagger: 0.05,
              delay: 0.12,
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
          duration: 0.34,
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

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "bg-[#0c0b0a] text-[#f4efe6] border-b border-[#f4efe6]/12"
            : scrolled
              ? "bg-[#0c0b0a]/94 text-[#f4efe6] border-b border-[#f4efe6]/14 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
              : "bg-[#0c0b0a]/82 text-[#f4efe6] border-b border-[#f4efe6]/10 backdrop-blur-sm"
        }`}
      >
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-[80] bg-[#ec1078] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#f8f7f4]"
        >
          Skip to main content
        </a>

        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
          {/* Left: Official Dark-Surface SALT Logo + Studio Cities */}
          <div className="flex items-center gap-5 min-w-0">
            <Link
              href="/"
              aria-label="SALT Worldwide Home"
              onClick={() => setMenuOpen(false)}
              className="group inline-flex shrink-0 items-center"
            >
              <img
                src="/images/salt-logo-dark.png"
                alt="SALT Worldwide"
                width={386}
                height={284}
                className="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>

            <div className="hidden xl:flex items-center gap-3 border-l border-[#f4efe6]/18 pl-5">
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-1"
              >
                <span className="h-1.5 w-1.5 bg-[#ec1078]" />
                <span className="h-1.5 w-1.5 bg-[#34c4f4]" />
                <span className="h-1.5 w-1.5 bg-[#fcb040]" />
                <span className="h-1.5 w-1.5 bg-[#a0cc38]" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c0b498]">
                MUMBAI · BANGALORE · DUBAI
              </span>
            </div>
          </div>

          {/* Right: Editorial Dark Studio Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            <ul className="flex items-center gap-7 lg:gap-8 text-[12px] font-bold tracking-[0.18em] text-[#f4efe6]/90">
              {NAV_ITEMS.map((item) => {
                const targetHref = isHome ? item.homeHash : item.href;
                const isHash = targetHref.startsWith("#");
                const navLinkClasses =
                  "group relative py-1.5 transition-colors hover:text-[#ffffff] focus-visible:text-[#ffffff]";

                return (
                  <li key={item.label}>
                    {isHash ? (
                      <a
                        href={targetHref}
                        onClick={(e) => handleHashClick(e, targetHref)}
                        className={navLinkClasses}
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: item.accent }}
                          className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                        />
                      </a>
                    ) : (
                      <Link href={targetHref} className={navLinkClasses}>
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: item.accent }}
                          className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                        />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            {selectedDisciplines.length > 0 && (
              <a
                href="#contact"
                onClick={(e) => handleHashClick(e, "#contact")}
                aria-label={`Brief mix has ${selectedDisciplines.length} verticals selected`}
                className="hidden lg:inline-flex items-center gap-2 border border-[#ec1078]/60 bg-[#ec1078]/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f4efe6] transition-colors hover:border-[#ec1078] hover:bg-[#ec1078]/25"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 bg-[#ec1078]"
                />
                <span>MIX ({selectedDisciplines.length})</span>
              </a>
            )}

            <AnimatedButton
              label="LET'S TALK"
              href="#contact"
              className="border border-[#ec1078] bg-[#c40b63] text-[#ffffff] px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em]"
              hoverClassName="bg-[#f4efe6] text-[#11100f]"
            />
          </nav>

          {/* Mobile Trigger (< 768px) */}
          <button
            ref={menuBtnRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex min-h-[42px] shrink-0 items-center gap-2.5 border border-[#f4efe6]/30 bg-[#151311] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f4efe6] transition-colors hover:border-[#ec1078] active:scale-[0.98] cursor-pointer"
          >
            <span>{menuOpen ? "CLOSE" : "MENU"}</span>
            <span
              aria-hidden="true"
              className={`h-2 w-2 transition-colors ${
                menuOpen ? "bg-[#ec1078]" : "bg-[#f4efe6]"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer (Dark Editorial Studio) */}
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        style={{ transform: "translateX(100%)", visibility: "hidden" }}
        className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#0c0b0a] px-6 pt-24 pb-8 text-[#f4efe6] md:hidden"
      >
        <nav aria-label="Mobile Primary">
          <div className="salt-spectrum-bar mb-5 h-[2px] w-full" aria-hidden="true" />
          <div ref={linksRef} className="flex flex-col">
            {[
              { label: "HOME", href: "/", color: "#ec1078" },
              {
                label: "ABOUT",
                href: isHome ? "#about" : "/#about",
                color: "#34c4f4",
              },
              {
                label: "SERVICES",
                href: isHome ? "#services" : "/#services",
                color: "#fcb040",
              },
              {
                label: "BRANDS",
                href: isHome ? "#brands" : "/#brands",
                color: "#a0cc38",
              },
              { label: "LET'S TALK", href: "#contact", color: "#ec1078" },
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
                      const reduced = window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                      ).matches;
                      setTimeout(
                        () =>
                          target.scrollIntoView({
                            behavior: reduced ? "auto" : "smooth",
                          }),
                        reduced ? 0 : 240
                      );
                    }
                  }
                }}
                className="group flex items-baseline justify-between border-b border-[#f4efe6]/14 py-4"
              >
                <span className="font-display text-4xl font-bold uppercase tracking-[-0.01em] text-[#f4efe6] transition-transform duration-300 group-hover:translate-x-2">
                  {item.label}
                </span>
                <span
                  style={{ color: item.color }}
                  className="text-xs font-bold tracking-[0.2em]"
                >
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </div>
        </nav>

        <div className="mt-8 border-t border-[#f4efe6]/16 pt-5 text-[11px] font-bold uppercase tracking-[0.16em]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[#f4efe6]">SALT WORLDWIDE</p>
              <p className="mt-1 text-[10px] font-medium text-[#c0b498]">
                MUMBAI · BANGALORE · DUBAI
              </p>
              <p className="mt-0.5 text-[10px] font-medium text-[#f4efe6]/70">
                hello@saltworldwide.com
              </p>
            </div>
            <span className="border border-[#ec1078] bg-[#ec1078]/15 px-3 py-1 text-[10px] text-[#f4efe6]">
              #NOTWITHOUTUS
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
