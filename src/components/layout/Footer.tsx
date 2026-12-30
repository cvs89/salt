"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, X } from "lucide-react";
import { OFFICES, SERVICES } from "@/data/saltData";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { Reveal } from "@/components/motion/EditorialReveal";
import { useBriefMix } from "@/components/context/BriefMixContext";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function Footer() {
  const { selectedDisciplines, toggleDiscipline, clearMix } = useBriefMix();
  const prefersReducedMotion = useReducedMotion();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const submittingRef = useRef(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!servicesOpen) return;

    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [servicesOpen]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current || !firstName.trim() || !email.trim()) return;

    const companyWebsite = new FormData(e.currentTarget).get("companyWebsite") ?? "";
    submittingRef.current = true;
    setStatus("sending");
    setStatusMessage("");
    setServicesOpen(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName, lastName, email, message, companyWebsite,
          services: selectedDisciplines,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        setStatus("error");
        setStatusMessage(typeof result.message === "string" ? result.message : "We couldn't send your enquiry. Please try again.");
        return;
      }
      setFirstName("");
      setLastName("");
      setEmail("");
      setMessage("");
      clearMix();
      setStatus("success");
      setStatusMessage(result.message);
    } catch {
      setStatus("error");
      setStatusMessage("We couldn't confirm your enquiry. Please try again.");
    } finally {
      submittingRef.current = false;
    }
  };

  const handleFooterAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    const target = document.querySelector(hash);
    if (target) {
      e.preventDefault();
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  const selectedSummaryText =
    selectedDisciplines.length === 0
      ? "Select services..."
      : selectedDisciplines.length <= 2
        ? selectedDisciplines.join(", ")
        : `${selectedDisciplines.slice(0, 2).join(", ")} +${
            selectedDisciplines.length - 2
          } more`;

  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-[74px] bg-[#11100f] text-[#f8f7f4]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-20 pb-12 sm:px-8 sm:pt-24 sm:pb-14 lg:px-14 lg:pt-28 lg:pb-16">
        {/* Cleanly Aligned 2-Column Contact & Brief Layout */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          {/* Left Column: Heading, Intro & Contact Details */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#ec1078]">
                START A CONVERSATION
              </p>
              <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[5.25rem] font-bold uppercase leading-[0.9] tracking-[-0.015em] text-[#f8f7f4]">
                Get in touch<span className="text-[#ec1078]">.</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#f8f7f4]/75">
                Let&apos;s create your next outcome. Whether you are launching a
                category-defining brand, scaling an omnichannel campaign, or
                hunting for the right creative mix, our team is ready to build
                it with you.
              </p>
            </div>

            {/* Clean Contact Ledger */}
            <div className="border-t border-[#f8f7f4]/15 pt-7">
              <dl className="grid grid-cols-1 gap-x-8 gap-y-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]/85">
                    Email
                  </dt>
                  <dd className="mt-1.5 font-bold text-[#f8f7f4]">
                    <a
                      href="mailto:getsalt@saltworldwide.in"
                      className="break-all hover:text-[#ec1078] transition-colors"
                    >
                      getsalt@saltworldwide.in
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]/85">
                    Location
                  </dt>
                  <dd className="mt-1.5 font-bold text-[#f8f7f4]">
                    {OFFICES.map((o) => o.city).join(" · ")}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]/85">
                    Phone
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-bold text-[#f8f7f4]">
                    <a
                      href="tel:+912247455444"
                      className="whitespace-nowrap hover:text-[#34c4f4] transition-colors"
                    >
                      +91 2247455444
                    </a>
                    <span className="text-[#f8f7f4]/50">/</span>
                    <a
                      href="tel:+919930008005"
                      className="whitespace-nowrap hover:text-[#34c4f4] transition-colors"
                    >
                      +91 99300 08005
                    </a>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]/85">
                    Address
                  </dt>
                  <dd className="mt-1.5 font-bold leading-relaxed text-[#f8f7f4]">
                    <address className="not-italic">
                      SALT Worldwide Pvt. Ltd., 702 - 9 Business Bay, Mindspace, Malad (W), Mumbai - 400064
                    </address>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Right Column: Brief Form Aligned at Exact Top Baseline */}
          <Reveal
            delay={0.08}
            className="lg:col-span-7 lg:border-l lg:border-[#f8f7f4]/15 lg:pl-14"
          >
            <form onSubmit={handleSubmit} aria-busy={status === "sending"} className="space-y-7">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company-website">Leave this field empty</label>
                <input id="contact-company-website" name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <fieldset disabled={status === "sending"} className="min-w-0 space-y-7 border-0 p-0">
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-first-name"
                    className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#c0b498]"
                  >
                    First Name *
                  </label>
                  <input
                    id="contact-first-name"
                    name="firstName"
                    maxLength={100}
                    type="text"
                    required
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      if (status !== "idle") setStatus("idle");
                    }}
                    className="mt-2 w-full border-b border-[#f8f7f4]/30 bg-transparent py-2.5 text-base text-[#f8f7f4] transition-colors focus:border-[#ec1078] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-last-name"
                    className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#c0b498]"
                  >
                    Last Name
                  </label>
                  <input
                    id="contact-last-name"
                    name="lastName"
                    maxLength={100}
                    type="text"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => { setLastName(e.target.value); if (status !== "idle") setStatus("idle"); }}
                    className="mt-2 w-full border-b border-[#f8f7f4]/30 bg-transparent py-2.5 text-base text-[#f8f7f4] transition-colors focus:border-[#ec1078] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#c0b498]"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  maxLength={254}
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  className="mt-2 w-full border-b border-[#f8f7f4]/30 bg-transparent py-2.5 text-base text-[#f8f7f4] transition-colors focus:border-[#ec1078] focus:outline-none"
                />
              </div>

              {/* Separate Labelled Accessible Multi-Select Dropdown / Checkbox Field */}
              <div ref={dropdownRef} className="relative">
                <label
                  id="contact-services-label"
                  htmlFor="contact-services-trigger"
                  className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#c0b498]"
                >
                  Services Interested In
                </label>

                <button
                  ref={triggerRef}
                  id="contact-services-trigger"
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="contact-services-panel"
                  aria-labelledby="contact-services-label contact-services-trigger"
                  title={
                    selectedDisciplines.length > 0
                      ? selectedDisciplines.join(", ")
                      : "Select services"
                  }
                  onClick={() => {
                    setServicesOpen((prev) => !prev);
                    if (status !== "idle") setStatus("idle");
                  }}
                  className={`mt-2 flex min-h-[46px] w-full items-center justify-between gap-4 border-b bg-transparent py-2.5 text-left text-base transition-colors cursor-pointer ${
                    servicesOpen
                      ? "border-[#ec1078]"
                      : "border-[#f8f7f4]/30 hover:border-[#f8f7f4]/65"
                  }`}
                >
                  <span
                    className={`truncate ${
                      selectedDisciplines.length === 0
                        ? "text-[#f8f7f4]/45"
                        : "text-[#f8f7f4]"
                    }`}
                  >
                    {selectedSummaryText}
                  </span>

                  <span className="flex shrink-0 items-center gap-3">
                    {selectedDisciplines.length > 0 && (
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#ec1078]">
                        {selectedDisciplines.length} selected
                      </span>
                    )}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 text-[#c0b498] transition-transform duration-200 ${
                        servicesOpen ? "rotate-180 text-[#ec1078]" : ""
                      }`}
                    />
                  </span>
                </button>

                {/* Compact Selected Summary Readout When Closed */}
                {!servicesOpen && selectedDisciplines.length > 0 && (
                  <div className="mt-2.5 flex items-start justify-between gap-4 text-xs text-[#f8f7f4]/70">
                    <p className="leading-relaxed">
                      <span className="font-bold uppercase tracking-[0.14em] text-[#c0b498]">
                        Selected:{" "}
                      </span>
                      {selectedDisciplines.join(" · ")}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        clearMix();
                      }}
                      className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#c0b498] transition-colors hover:text-[#ec1078] cursor-pointer"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  </div>
                )}

                {/* Accessible Checkbox Dropdown Panel */}
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      id="contact-services-panel"
                      role="group"
                      aria-labelledby="contact-services-label"
                      data-lenis-prevent
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: -6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -6 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.2,
                        ease: EDITORIAL_EASE,
                      }}
                      className="absolute left-0 right-0 top-full z-30 mt-2 border border-[#f8f7f4]/22 bg-[#191715] shadow-2xl"
                    >
                      <div className="max-h-72 overflow-y-auto divide-y divide-[#f8f7f4]/10 p-1.5">
                        {SERVICES.map((service) => {
                          const checked = selectedDisciplines.includes(
                            service.title
                          );
                          const checkboxId = `contact-service-option-${service.id}`;

                          return (
                            <label
                              key={service.id}
                              htmlFor={checkboxId}
                              className={`flex min-h-[44px] items-center justify-between gap-3 px-3 py-2.5 transition-colors cursor-pointer ${
                                checked
                                  ? "bg-[#f8f7f4]/[0.08] text-[#f8f7f4]"
                                  : "text-[#f8f7f4]/80 hover:bg-[#f8f7f4]/[0.04] hover:text-[#f8f7f4]"
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <input
                                  id={checkboxId}
                                  name="servicesInterestedIn"
                                  type="checkbox"
                                  value={service.title}
                                  checked={checked}
                                  onChange={() => {
                                    toggleDiscipline(service.title);
                                    if (status !== "idle") setStatus("idle");
                                  }}
                                  className="peer sr-only"
                                />
                                <span
                                  aria-hidden="true"
                                  style={
                                    checked
                                      ? {
                                          backgroundColor: service.accentColor,
                                          borderColor: service.accentColor,
                                          color: service.accentInk,
                                        }
                                      : undefined
                                  }
                                  className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#ec1078] ${
                                    checked
                                      ? ""
                                      : "border-[#f8f7f4]/35 bg-transparent"
                                  }`}
                                >
                                  {checked && (
                                    <Check className="h-3 w-3 stroke-[3]" />
                                  )}
                                </span>
                                <span className="text-[10px] font-bold tracking-[0.18em] text-[#c0b498]/80">
                                  {service.index}
                                </span>
                                <span className="text-sm font-bold tracking-[0.02em]">
                                  {service.title}
                                </span>
                              </span>

                              <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-[0.14em] text-[#f8f7f4]/45">
                                {service.shortTitle}
                              </span>
                            </label>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between border-t border-[#f8f7f4]/14 bg-[#141210] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em]">
                        <span className="text-[#c0b498]">
                          {selectedDisciplines.length} of {SERVICES.length}{" "}
                          selected
                        </span>
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            disabled={selectedDisciplines.length === 0}
                            onClick={() => clearMix()}
                            className="text-[#f8f7f4]/70 transition-colors hover:text-[#ec1078] disabled:opacity-35 cursor-pointer disabled:cursor-default"
                          >
                            Clear all
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setServicesOpen(false);
                              triggerRef.current?.focus();
                            }}
                            className="border border-[#f8f7f4]/30 px-3 py-1 text-[#f8f7f4] transition-colors hover:border-[#ec1078] hover:text-[#ec1078] cursor-pointer"
                          >
                            Done
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#c0b498]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  maxLength={4000}
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  className="mt-2 w-full resize-none border-b border-[#f8f7f4]/30 bg-transparent py-2.5 text-base text-[#f8f7f4] transition-colors focus:border-[#ec1078] focus:outline-none"
                />
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <AnimatedButton
                    type="submit"
                    label={status === "sending" ? "SENDING..." : "SUBMIT BRIEF"}
                    disabled={status === "sending"}
                    className="w-full sm:w-auto border border-[#ec1078] bg-[#ec1078] text-[#f8f7f4] px-10 py-3.5 text-xs font-bold uppercase tracking-[0.2em]"
                    hoverClassName="bg-[#f8f7f4] text-[#11100f]"
                  />
                </div>

                <div
                  role="status"
                  aria-live="polite"
                  className="min-h-[1.25rem] text-xs leading-relaxed"
                >
                  {status === "sending" && <p>Sending your brief…</p>}
                  {status === "success" && (
                    <p className="border-l-2 border-[#a0cc38] bg-[#f8f7f4]/[0.05] px-4 py-3 font-medium text-[#f8f7f4]/90">
                      {statusMessage}
                    </p>
                  )}
                  {status === "error" && (
                    <p className="border-l-2 border-[#fcb040] bg-[#f8f7f4]/[0.05] px-4 py-3 font-medium text-[#f8f7f4]/90">
                      {statusMessage}{" "}
                      <a href="mailto:getsalt@saltworldwide.in" className="underline decoration-[#ec1078] underline-offset-4 hover:text-[#ec1078]">
                        getsalt@saltworldwide.in
                      </a>
                    </p>
                  )}
                </div>
              </div>
              </fieldset>
            </form>
          </Reveal>
        </div>

        {/* Clean Bottom Colophon */}
        <div className="mt-16 pt-8 border-t border-[#f8f7f4]/15">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <img
              src="/images/salt-logo-dark.png"
              alt="SALT Worldwide — Not Without Us!"
              width={386}
              height={284}
              className="h-18 sm:h-22 lg:h-24 w-auto object-contain self-start"
            />

            <div className="flex flex-col gap-3 sm:items-end">
              <nav
                aria-label="Footer"
                className="flex flex-wrap gap-x-7 gap-y-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f8f7f4]/75"
              >
                <Link
                  href="/#services"
                  onClick={(e) => handleFooterAnchor(e, "#services")}
                  className="hover:text-[#34c4f4] transition-colors"
                >
                  Services
                </Link>
                <Link
                  href="/#brands"
                  onClick={(e) => handleFooterAnchor(e, "#brands")}
                  className="hover:text-[#fcb040] transition-colors"
                >
                  Brands
                </Link>
                <Link
                  href="/#about"
                  onClick={(e) => handleFooterAnchor(e, "#about")}
                  className="hover:text-[#ec1078] transition-colors"
                >
                  About Us
                </Link>
                <Link
                  href="/#contact"
                  onClick={(e) => handleFooterAnchor(e, "#contact")}
                  className="hover:text-[#a0cc38] transition-colors"
                >
                  Contact
                </Link>
              </nav>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#c0b498]/80">
                <span>#NOTWITHOUTUS</span>
                <span>© {new Date().getFullYear()} SALT WORLDWIDE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
