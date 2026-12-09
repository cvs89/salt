"use client";

import { FormEvent, useState } from "react";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

export function Footer() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim()) return;
    setStatus("submitted");
    setFirstName("");
    setLastName("");
    setEmail("");
    setMessage("");
  };

  const footerContent = (
    <div className="mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-5 pt-14 pb-6 sm:px-8 lg:px-12 lg:pt-16">
      {/* Main 2-column Contact Row */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#131c2a]/75">
              START A CONVERSATION
            </p>
            <h2 className="mt-3 font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-bold leading-[0.94] tracking-[-0.03em] text-[#131c2a]">
              Get in
              <br />
              touch<span className="text-[#3c0169]">.</span>
            </h2>
            <div
              aria-hidden="true"
              className="mt-6 h-1 w-16 bg-[#131c2a]"
            />
            <p className="mt-6 max-w-md text-sm sm:text-base leading-relaxed text-[#131c2a]/85">
              Whether you are launching a category-defining brand, scaling an
              omnichannel campaign, or hunting for the right creative mix—our
              team is ready to build it with you.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#131c2a]/20 pt-6 text-sm text-[#131c2a]">
            <div>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#131c2a]/65">
                Email
              </dt>
              <dd className="mt-1 font-medium">
                <a
                  href="mailto:hello@saltworldwide.com"
                  className="hover:underline underline-offset-4"
                >
                  hello@saltworldwide.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#131c2a]/65">
                Website
              </dt>
              <dd className="mt-1 font-medium">saltworldwide.com</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#131c2a]/65">
                Phone
              </dt>
              <dd className="mt-1 font-medium">+91 22 4890 7210</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#131c2a]/65">
                Location
              </dt>
              <dd className="mt-1 font-medium">Bandra West, Mumbai</dd>
            </div>
          </dl>
        </div>

        {/* Right Architectural Form Card */}
        <div className="lg:col-span-7">
          <div className="rounded-[1.75rem] border border-white/65 bg-[#fafaff]/90 p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-20px_rgba(19,28,42,0.18)] backdrop-blur-md">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-first-name"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3c0169]"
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
                    className="mt-2 w-full border-b border-[#3c0169]/60 bg-transparent py-2.5 text-base text-[#131c2a] transition-colors focus:border-[#3c0169] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-last-name"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3c0169]"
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
                    className="mt-2 w-full border-b border-[#3c0169]/60 bg-transparent py-2.5 text-base text-[#131c2a] transition-colors focus:border-[#3c0169] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3c0169]"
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
                  className="mt-2 w-full border-b border-[#3c0169]/60 bg-transparent py-2.5 text-base text-[#131c2a] transition-colors focus:border-[#3c0169] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3c0169]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 w-full resize-none border-b border-[#3c0169]/60 bg-transparent py-2.5 text-base text-[#131c2a] transition-colors focus:border-[#3c0169] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <AnimatedButton
                  type="submit"
                  label="SUBMIT BRIEF"
                  className="w-full sm:w-auto bg-[#ea8ee4] text-[#131c2a] px-10 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] border border-[#3c0169]/20"
                  hoverClassName="bg-[#3c0169] text-[#fafaff]"
                />

                <div
                  role="status"
                  aria-live="polite"
                  className="min-h-[1.25rem] font-mono text-xs text-[#3c0169]"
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
      </div>

      {/* Monumental SALT Wordmark & Bottom Bar */}
      <div className="mt-8 flex flex-col gap-3 border-t border-[#131c2a]/20 pt-4 sm:flex-row sm:items-end sm:justify-between">
        <p className="font-display text-[clamp(4.25rem,13vw,9.5rem)] font-bold leading-[0.8] tracking-[-0.06em] text-[#0a0a0b] select-none">
          SALT
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#131c2a]/80">
          <span>#NOTWITHOUTUS</span>
          <span>© {new Date().getFullYear()} SALT WORLDWIDE</span>
        </div>
      </div>
    </div>
  );

  return (
    <footer id="contact" className="relative bg-[#60d1f7]">
      {/* Desktop Curtain Reveal Slot matching researchdesignagency.com */}
      <div
        className="hidden lg:block relative h-[760px]"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        <div className="fixed bottom-0 left-0 right-0 h-[760px] bg-[#60d1f7]">
          {footerContent}
        </div>
      </div>

      {/* Natural flow on mobile/tablet so form is always 100% accessible on shorter screens */}
      <div className="lg:hidden bg-[#60d1f7]">{footerContent}</div>
    </footer>
  );
}
