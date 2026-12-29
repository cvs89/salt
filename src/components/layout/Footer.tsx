"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, Copy, X } from "lucide-react";
import { OFFICES, SERVICES } from "@/data/saltData";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { Reveal } from "@/components/motion/EditorialReveal";
import { useBriefMix } from "@/components/context/BriefMixContext";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function Footer() {
  const { selectedDisciplines, briefNote, toggleDiscipline, clearMix } =
    useBriefMix();
  const prefersReducedMotion = useReducedMotion();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "preview">("idle");
  const [previewSummary, setPreviewSummary] = useState("");
  const [copied, setCopied] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (briefNote) {
      setMessage((prev) => (prev ? prev : briefNote));
      setStatus("idle");
    }
  }, [briefNote]);

  useEffect(() => {
    if (selectedDisciplines.length > 0) {
      setStatus("idle");
    }
  }, [selectedDisciplines]);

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@saltworldwide.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim()) return;

    const serviceList =
      selectedDisciplines.length > 0
        ? ` (${selectedDisciplines.join(", ")})`
        : "";
    setPreviewSummary(` for ${firstName.trim()}${serviceList}`);
    setStatus("preview");
    setServicesOpen(false);
    setFirstName("");
    setLastName("");
    setEmail("");
    setMessage("");
    clearMix();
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
      className="relative z-10 scroll-mt-[76px] overflow-x-clip border-t border-[#f4efe6]/14 bg-[#0c0b0a] text-[#f4efe6]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-20 pb-12 sm:px-8 sm:pt-24 sm:pb-14 lg:px-14 lg:pt-28 lg:pb-16">
        {/* Asymmetric Studio Contact & Brief Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Heading, Intro & Contact Details */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#ff479e]">
                <span aria-hidden="true" className="h-2 w-2 bg-[#ec1078]" />
                <span>START A CONVERSATION</span>
              </p>

              <h2 className="mt-4 font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[#f4efe6]">
                Get in touch<span className="text-[#ec1078]">.</span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-relaxed text-[#f4efe6]/76">
                Let&apos;s create your next outcome. Whether you are launching a
                category-defining brand, scaling an omnichannel campaign, or
                hunting for the right creative mix—our team is ready to build it
                with you.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] items-center gap-2.5 border border-[#f4efe6]/22 bg-[#151311] px-4 py-2 text-xs font-bold tracking-[0.14em] text-[#c0b498] transition-colors hover:border-[#ec1078] hover:text-[#f4efe6] cursor-pointer"
                >
                  {copied ? (
                    <Check
                      className="h-3.5 w-3.5 text-[#a0cc38]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copied
                      ? "COPIED: hello@saltworldwide.com"
                      : "COPY hello@saltworldwide.com"}
                  </span>
                </button>
              </div>
            </div>

            {/* Clean 2x2 Contact Ledger */}
            <div className="border-t border-[#f4efe6]/16 pt-7">
              <dl className="grid grid-cols-1 gap-x-8 gap-y-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]">
                    Email
                  </dt>
                  <dd className="mt-1.5 font-bold text-[#f4efe6]">
                    <a
                      href="mailto:hello@saltworldwide.com"
                      className="hover:text-[#ec1078] transition-colors"
                    >
                      hello@saltworldwide.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]">
                    Phone
                  </dt>
                  <dd className="mt-1.5 font-bold text-[#f4efe6]">
                    <a
                      href="tel:+912248907210"
                      className="hover:text-[#34c4f4] transition-colors"
                    >
                      +91 22 4890 7210
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]">
                    Website
                  </dt>
                  <dd className="mt-1.5 font-bold text-[#f4efe6]">
                    saltworldwide.com
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]">
                    Studios
                  </dt>
                  <dd className="mt-1.5 font-bold text-[#f4efe6]">
                    {OFFICES.map((o) => o.city).join(" · ")}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Right Column: Elevated Studio Brief Card */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="relative border border-[#f4efe6]/16 bg-[#141210] p-6 sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="salt-spectrum-bar absolute top-0 left-0 right-0 h-[3px]"
              />

              <form onSubmit={handleSubmit} className="space-y-7">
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
                      type="text"
                      required
                      autoComplete="given-name"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (status === "preview") setStatus("idle");
                      }}
                      className="mt-2 w-full border-b border-[#f4efe6]/30 bg-transparent py-2.5 text-base text-[#f4efe6] transition-colors focus:border-[#ec1078] focus:outline-none"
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
                      type="text"
                      autoComplete="family-name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="mt-2 w-full border-b border-[#f4efe6]/30 bg-transparent py-2.5 text-base text-[#f4efe6] transition-colors focus:border-[#ec1078] focus:outline-none"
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
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "preview") setStatus("idle");
                    }}
                    className="mt-2 w-full border-b border-[#f4efe6]/30 bg-transparent py-2.5 text-base text-[#f4efe6] transition-colors focus:border-[#ec1078] focus:outline-none"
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
                      if (status === "preview") setStatus("idle");
                    }}
                    className={`mt-2 flex min-h-[46px] w-full items-center justify-between gap-4 border-b bg-transparent py-2.5 text-left text-base transition-colors cursor-pointer ${
                      servicesOpen
                        ? "border-[#ec1078]"
                        : "border-[#f4efe6]/30 hover:border-[#f4efe6]/65"
                    }`}
                  >
                    <span
                      className={`truncate ${
                        selectedDisciplines.length === 0
                          ? "text-[#f4efe6]/48"
                          : "text-[#f4efe6]"
                      }`}
                    >
                      {selectedSummaryText}
                    </span>

                    <span className="flex shrink-0 items-center gap-3">
                      {selectedDisciplines.length > 0 && (
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#ff479e]">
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
                    <div className="mt-2.5 flex items-start justify-between gap-4 text-xs text-[#f4efe6]/75">
                      <p className="leading-relaxed">
                        <span className="font-bold uppercase tracking-[0.14em] text-[#c0b498]">
                          Selected:{" "}
                        </span>
                        {selectedDisciplines.join(" · ")}
                      </p>
                      <button
                        type="button"
                        onClick={() => clearMix()}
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
                        className="absolute left-0 right-0 top-full z-30 mt-2 border border-[#f4efe6]/22 bg-[#1c1a17] shadow-2xl"
                      >
                        <div className="max-h-72 overflow-y-auto divide-y divide-[#f4efe6]/10 p-1.5">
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
                                    ? "bg-[#f4efe6]/[0.09] text-[#f4efe6]"
                                    : "text-[#f4efe6]/82 hover:bg-[#f4efe6]/[0.04] hover:text-[#f4efe6]"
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
                                      if (status === "preview")
                                        setStatus("idle");
                                    }}
                                    className="peer sr-only"
                                  />
                                  <span
                                    aria-hidden="true"
                                    style={
                                      checked
                                        ? {
                                            backgroundColor:
                                              service.accentColor,
                                            borderColor: service.accentColor,
                                            color: service.accentInk,
                                          }
                                        : undefined
                                    }
                                    className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#ec1078] ${
                                      checked
                                        ? ""
                                        : "border-[#f4efe6]/35 bg-transparent"
                                    }`}
                                  >
                                    {checked && (
                                      <Check className="h-3 w-3 stroke-[3]" />
                                    )}
                                  </span>
                                  <span className="text-[10px] font-bold tracking-[0.18em] text-[#c0b498]/85">
                                    {service.index}
                                  </span>
                                  <span className="text-sm font-bold tracking-[0.02em]">
                                    {service.title}
                                  </span>
                                </span>

                                <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-[0.14em] text-[#f4efe6]/50">
                                  {service.shortTitle}
                                </span>
                              </label>
                            );
                          })}
                        </div>

                        <div className="flex items-center justify-between border-t border-[#f4efe6]/14 bg-[#141210] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em]">
                          <span className="text-[#c0b498]">
                            {selectedDisciplines.length} of {SERVICES.length}{" "}
                            selected
                          </span>
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              disabled={selectedDisciplines.length === 0}
                              onClick={() => clearMix()}
                              className="text-[#f4efe6]/75 transition-colors hover:text-[#ec1078] disabled:opacity-35 cursor-pointer disabled:cursor-default"
                            >
                              Clear all
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setServicesOpen(false);
                                triggerRef.current?.focus();
                              }}
                              className="border border-[#f4efe6]/30 px-3 py-1 text-[#f4efe6] transition-colors hover:border-[#ec1078] hover:text-[#ec1078] cursor-pointer"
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
                    rows={3}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (status === "preview") setStatus("idle");
                    }}
                    className="mt-2 w-full resize-none border-b border-[#f4efe6]/30 bg-transparent py-2.5 text-base text-[#f4efe6] transition-colors focus:border-[#ec1078] focus:outline-none"
                  />
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <AnimatedButton
                      type="submit"
                      label="SUBMIT BRIEF"
                      className="w-full sm:w-auto border border-[#ec1078] bg-[#c40b63] text-[#ffffff] px-10 py-3.5 text-xs font-bold uppercase tracking-[0.2em]"
                      hoverClassName="bg-[#f4efe6] text-[#11100f]"
                    />

                    <p className="text-[11px] font-medium tracking-[0.04em] text-[#f4efe6]/62">
                      Design preview — backend &amp; email delivery pending.
                    </p>
                  </div>

                  <div
                    role="status"
                    aria-live="polite"
                    className="min-h-[1.25rem] text-xs leading-relaxed"
                  >
                    {status === "preview" && (
                      <p className="border-l-2 border-[#fcb040] bg-[#f4efe6]/[0.06] px-4 py-3 font-medium text-[#f4efe6]/92">
                        <span className="font-bold uppercase tracking-[0.14em] text-[#fcb040]">
                          Design Preview Only (No Email Sent):{" "}
                        </span>
                        Brief preview captured locally{previewSummary}. Backend
                        and email delivery are deferred—please reach us directly
                        at{" "}
                        <a
                          href="mailto:hello@saltworldwide.com"
                          className="underline decoration-[#ec1078] underline-offset-4 hover:text-[#ec1078]"
                        >
                          hello@saltworldwide.com
                        </a>
                        .
                      </p>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </Reveal>
        </div>

        {/* Engaging Dark Studio Colophon */}
        <div className="mt-16 pt-10 border-t border-[#f4efe6]/16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-8">
              <img
                src="/images/salt-logo-dark.png"
                alt="SALT Worldwide — Not Without Us!"
                width={386}
                height={284}
                className="h-20 sm:h-24 w-auto object-contain self-start"
              />
              <p className="font-display text-3xl sm:text-4xl font-extrabold uppercase leading-none tracking-[-0.01em] text-[#f4efe6]/22 select-none">
                #NOTWITHOUTUS
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:items-end">
              <nav
                aria-label="Footer"
                className="flex flex-wrap gap-x-7 gap-y-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f4efe6]/80"
              >
                <Link
                  href="/#about"
                  className="hover:text-[#ec1078] transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/#services"
                  className="hover:text-[#34c4f4] transition-colors"
                >
                  Services
                </Link>
                <Link
                  href="/#brands"
                  className="hover:text-[#fcb040] transition-colors"
                >
                  Brands
                </Link>
                <Link
                  href="/#contact"
                  className="hover:text-[#a0cc38] transition-colors"
                >
                  Contact
                </Link>
              </nav>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#c0b498]/85">
                <span>MUMBAI · BANGALORE · DUBAI</span>
                <span>© {new Date().getFullYear()} SALT WORLDWIDE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
