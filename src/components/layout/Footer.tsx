"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { OFFICES, SERVICES } from "@/data/saltData";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useBriefMix } from "@/components/context/BriefMixContext";

export function Footer() {
  const {
    selectedDisciplines,
    briefNote,
    toggleDiscipline,
    setBriefNote,
  } = useBriefMix();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitted">("idle");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (briefNote) {
      setMessage((prev) => (prev ? prev : briefNote));
    }
  }, [briefNote]);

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
    setStatus("submitted");
    setFirstName("");
    setLastName("");
    setEmail("");
    setMessage("");
    setBriefNote("");
  };

  const footerContent = (
    <div className="mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-5 pt-14 pb-8 sm:px-8 lg:px-14 lg:pt-16">
      {/* Main 2-Column Unboxed Letterpress Studio Brief */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#ec1078]">
              FOLIO 07 / START A CONVERSATION
            </p>
            <h2 className="mt-4 font-serif italic text-6xl sm:text-7xl lg:text-[5rem] font-normal leading-[0.9] tracking-[-0.02em] text-[#f7f4ed]">
              Get in touch<span className="text-[#ec1078]">.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-[#f7f4ed]/72">
              Let&apos;s create your next outcome. Whether you are launching a
              category-defining brand, scaling an omnichannel campaign, or
              hunting for the right creative mix—our team is ready to build it
              with you.
            </p>

            {/* Bare Hairline Copy Email Control */}
            <div className="mt-5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[36px] items-center gap-2 border-b border-[#c0b498]/50 pb-1 font-mono text-xs tracking-[0.14em] text-[#c0b498] transition-colors hover:border-[#ec1078] hover:text-[#f7f4ed] cursor-pointer"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#a0cc38]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>
                  {copied ? "COPIED: hello@saltworldwide.com" : "COPY hello@saltworldwide.com"}
                </span>
              </button>
            </div>
          </div>

          {/* Hairline Contact & 3-Studio Ledger */}
          <div className="space-y-5 border-t border-[#f7f4ed]/15 pt-6">
            <dl className="grid grid-cols-1 gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]/80">
                  Email
                </dt>
                <dd className="mt-1 font-medium text-[#f7f4ed]">
                  <a
                    href="mailto:hello@saltworldwide.com"
                    className="hover:text-[#ec1078] transition-colors"
                  >
                    hello@saltworldwide.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]/80">
                  Phone
                </dt>
                <dd className="mt-1 font-medium text-[#f7f4ed]">
                  <a
                    href="tel:+912248907210"
                    className="hover:text-[#34c4f4] transition-colors"
                  >
                    +91 22 4890 7210
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]/80">
                  Website
                </dt>
                <dd className="mt-1 font-medium text-[#f7f4ed]">
                  saltworldwide.com
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]/80">
                  Studios
                </dt>
                <dd className="mt-1 font-medium text-[#f7f4ed]">
                  {OFFICES.map((o) => o.city).join(" · ")}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right Column: Raw Unboxed Letterpress Brief Form (Zero Glass Card / Zero Rounded Container) */}
        <div className="lg:col-span-7 lg:border-l lg:border-[#f7f4ed]/15 lg:pl-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Inline Hairline Vertical Selector */}
            <fieldset>
              <legend className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#c0b498]">
                VERTICALS IN YOUR MIX
              </legend>
              <div className="mt-3 flex flex-wrap gap-x-2 gap-y-2">
                {SERVICES.map((service) => {
                  const active = selectedDisciplines.includes(service.title);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleDiscipline(service.title)}
                      style={
                        active
                          ? {
                              backgroundColor: service.accentColor,
                              borderColor: service.accentColor,
                              color: service.accentInk,
                            }
                          : undefined
                      }
                      className={`min-h-[32px] border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                        active
                          ? "font-semibold"
                          : "border-[#f7f4ed]/22 text-[#f7f4ed]/70 hover:border-[#f7f4ed]/60 hover:text-[#f7f4ed]"
                      }`}
                    >
                      {service.shortTitle}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-first-name"
                  className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]"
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
                    if (status === "submitted") setStatus("idle");
                  }}
                  className="mt-1.5 w-full border-b border-[#f7f4ed]/30 bg-transparent py-2.5 text-base text-[#f7f4ed] transition-colors focus:border-[#ec1078] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-last-name"
                  className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]"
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
                  className="mt-1.5 w-full border-b border-[#f7f4ed]/30 bg-transparent py-2.5 text-base text-[#f7f4ed] transition-colors focus:border-[#ec1078] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]"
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
                  if (status === "submitted") setStatus("idle");
                }}
                className="mt-1.5 w-full border-b border-[#f7f4ed]/30 bg-transparent py-2.5 text-base text-[#f7f4ed] transition-colors focus:border-[#ec1078] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full resize-none border-b border-[#f7f4ed]/30 bg-transparent py-2.5 text-base text-[#f7f4ed] transition-colors focus:border-[#ec1078] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <AnimatedButton
                type="submit"
                label="SUBMIT BRIEF"
                className="w-full sm:w-auto border border-[#ec1078] bg-[#ec1078] text-[#f7f4ed] px-10 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.22em]"
                hoverClassName="bg-[#f7f4ed] text-[#11100f]"
              />

              <div
                role="status"
                aria-live="polite"
                className="min-h-[1.25rem] font-mono text-xs text-[#a0cc38]"
              >
                {status === "submitted" && (
                  <span>
                    Brief received — our producers will reply within 24 hours.
                  </span>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Stitched Colophon with Official White-Ink SALT Logo */}
      <div className="mt-10 pt-6">
        <div className="stitch-rule-light mb-6" aria-hidden="true" />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <img
            src="/images/salt-logo-dark.png"
            alt="SALT Worldwide — Not Without Us!"
            width={386}
            height={284}
            className="h-20 sm:h-24 lg:h-28 w-auto object-contain self-start"
          />

          <div className="flex flex-col gap-3 sm:items-end">
            <nav
              aria-label="Footer"
              className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#f7f4ed]/70"
            >
              <Link href="/#about" className="hover:text-[#ec1078] transition-colors">
                About
              </Link>
              <Link href="/#services" className="hover:text-[#34c4f4] transition-colors">
                Services
              </Link>
              <Link href="/work" className="hover:text-[#fcb040] transition-colors">
                Work
              </Link>
              <Link href="/#blog" className="hover:text-[#a0cc38] transition-colors">
                Blog
              </Link>
            </nav>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]/80">
              <span>#NOTWITHOUTUS</span>
              <span>© {new Date().getFullYear()} SALT WORLDWIDE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <footer id="contact" className="relative bg-[#11100f] text-[#f7f4ed]">
      {/* Desktop Curtain Reveal Slot (signature tactile reveal!) */}
      <div
        className="hidden lg:block relative h-[760px]"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        <div className="fixed bottom-0 left-0 right-0 h-[760px] bg-[#11100f]">
          {footerContent}
        </div>
      </div>

      {/* Natural flow on mobile/tablet */}
      <div className="lg:hidden bg-[#11100f]">{footerContent}</div>
    </footer>
  );
}
