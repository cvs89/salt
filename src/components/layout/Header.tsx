"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useBriefMix } from "@/components/context/BriefMixContext";

const NAV_ITEMS = [
  { label: "ABOUT", href: "/#about", homeHash: "#about" },
  { label: "SERVICES", href: "/#services", homeHash: "#services" },
  { label: "BRANDS", href: "/#brands", homeHash: "#brands" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { selectedDisciplines } = useBriefMix();
  const [menuOpen, setMenuOpen] = useState(false);
  const [pastHero, setPastHero] = useState(!isHome);
  const drawerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isHome) {
      setPastHero(true);
      return;
    }

    const onScroll = () => {
      const threshold = Math.max(240, window.innerHeight * 0.72);
      setPastHero(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  const headerVisible = !isHome || pastHero || menuOpen;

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
          { x: "0%", duration: 0.45, ease: "power4.out" }
        );
        if (linksRef.current) {
          gsap.fromTo(
            linksRef.current.children,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              stagger: 0.05,
              delay: 0.14,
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
          duration: 0.38,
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
        aria-hidden={!headerVisible}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          headerVisible
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-full opacity-0 pointer-events-none"
        } ${
          menuOpen
            ? "bg-transparent text-[#11100f] border-b border-transparent"
            : "bg-[#f8f7f4]/95 text-[#11100f] border-b border-[#11100f]/12 backdrop-blur-md"
        }`}
      >
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-[80] bg-[#11100f] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#f8f7f4]"
        >
          Skip to main content
        </a>

        <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          {/* Left: Official Black-Ink SALT Logo + Studio Cities */}
          <div className="flex items-center gap-5">
            <Link
              href="/"
              aria-label="SALT Worldwide Home"
              tabIndex={headerVisible ? 0 : -1}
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

            <span className="hidden xl:inline-block border-l border-[#11100f]/20 pl-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5a554e]">
              MUMBAI · BANGALORE · DUBAI
            </span>
          </div>

          {/* Right: Clean Helvetica Bold Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            <ul className="flex items-center gap-7 lg:gap-8 text-[12px] font-bold tracking-[0.16em] text-[#11100f]">
              {NAV_ITEMS.map((item) => {
                const targetHref = isHome ? item.homeHash : item.href;
                const isHash = targetHref.startsWith("#");
                const navLinkClasses =
                  "group relative py-1 transition-colors hover:text-[#c40b63] focus-visible:text-[#c40b63]";

                return (
                  <li key={item.label}>
                    {isHash ? (
                      <a
                        href={targetHref}
                        tabIndex={headerVisible ? 0 : -1}
                        onClick={(e) => handleHashClick(e, targetHref)}
                        className={navLinkClasses}
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#ec1078] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                        />
                      </a>
                    ) : (
                      <Link
                        href={targetHref}
                        tabIndex={headerVisible ? 0 : -1}
                        className={navLinkClasses}
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#ec1078] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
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
                tabIndex={headerVisible ? 0 : -1}
                onClick={(e) => handleHashClick(e, "#contact")}
                aria-label={`Brief mix has ${selectedDisciplines.length} verticals selected`}
                className="hidden lg:inline-flex items-center gap-1.5 border-l border-[#11100f]/20 pl-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5a554e] hover:text-[#c40b63] transition-colors"
              >
                <span>BRIEF MIX</span>
                <span className="text-[#c40b63]">
                  ({selectedDisciplines.length})
                </span>
              </a>
            )}

            <AnimatedButton
              label="LET'S TALK"
              href="#contact"
              tabIndex={headerVisible ? 0 : -1}
              className="border border-[#11100f] text-[#11100f] px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em]"
              hoverClassName="bg-[#11100f] text-[#f8f7f4]"
            />
          </nav>

          {/* Mobile Trigger (< 768px) */}
          <button
            ref={menuBtnRef}
            type="button"
            tabIndex={headerVisible ? 0 : -1}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex min-h-[40px] items-center gap-3 border border-[#11100f] bg-[#f8f7f4] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#11100f] transition-colors active:scale-[0.98] cursor-pointer"
          >
            <span>{menuOpen ? "CLOSE" : "MENU"}</span>
            <span
              aria-hidden="true"
              className={`h-2 w-2 transition-colors ${
                menuOpen ? "bg-[#ec1078]" : "bg-[#11100f]"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        style={{ transform: "translateX(100%)", visibility: "hidden" }}
        className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#efede8] px-6 pt-24 pb-8 text-[#11100f] md:hidden"
      >
        <nav aria-label="Mobile Primary">
          <div className="stitch-rule mb-4" aria-hidden="true" />
          <div ref={linksRef} className="flex flex-col">
            {[
              { label: "HOME", href: "/", color: "#c40b63" },
              {
                label: "ABOUT",
                href: isHome ? "#about" : "/#about",
                color: "#007fa8",
              },
              {
                label: "SERVICES",
                href: isHome ? "#services" : "/#services",
                color: "#b36b00",
              },
              {
                label: "BRANDS",
                href: isHome ? "#brands" : "/#brands",
                color: "#5a7a14",
              },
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
                      const reduced = window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                      ).matches;
                      setTimeout(
                        () =>
                          target.scrollIntoView({
                            behavior: reduced ? "auto" : "smooth",
                          }),
                        reduced ? 0 : 260
                      );
                    }
                  }
                }}
                className="group flex items-baseline justify-between border-b border-[#11100f]/15 py-4"
              >
                <span className="font-display text-4xl font-bold uppercase tracking-[-0.01em] text-[#11100f] transition-transform duration-300 group-hover:translate-x-2">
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

        <div className="mt-8 border-t border-[#11100f]/18 pt-5 text-[11px] font-bold uppercase tracking-[0.16em]">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[#11100f]">SALT WORLDWIDE</p>
              <p className="mt-1 text-[10px] font-medium text-[#5a554e]">
                MUMBAI · BANGALORE · DUBAI
              </p>
              <p className="mt-0.5 text-[10px] font-medium text-[#5a554e]">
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
