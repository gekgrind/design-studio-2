"use client";

import Reveal from "./Reveal";

const services = [
  {
    n: "01",
    title: "The Website",
    sub: "Custom design + build",
    body: "Editorial, fast, and built around how guests actually choose a salon. Next.js, custom CMS, your photography treated like work.",
    items: [
      "Brand & visual direction",
      "Custom Next.js build",
      "Headless CMS your team can run",
      "Performance + Core Web Vitals",
      "Accessibility (WCAG 2.2 AA)",
    ],
  },
  {
    n: "02",
    title: "The Booking Experience",
    sub: "Unifying the back-of-house",
    body: "Most salons leak revenue at the booking handoff. We design the seam between your site, your scheduler, and your stylist book so guests don't feel it.",
    items: [
      "Boulevard / Vagaro / Mindbody integrations",
      "Stylist-led discovery flows",
      "First-visit guest forms that convert",
      "Membership + package pages",
      "Gift card + waitlist surfaces",
    ],
  },
  {
    n: "03",
    title: "The Marketing System",
    sub: "Underneath the site",
    body: "The reason your last website didn't pay back. A small, owned system that compounds — email, local SEO, the rituals around launches.",
    items: [
      "Local SEO + Google Business",
      "Email lifecycle (Klaviyo)",
      "Launch + season campaigns",
      "Editorial photoshoots, directed",
      "Quarterly review with the owner",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-28 md:py-40"
      style={{ background: "var(--ink)", color: "var(--bone)" }}
    >
      <div className="wrap">
        <Reveal className="grid grid-cols-12 gap-6 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-4">
            <span className="reveal eyebrow" style={{ color: "var(--iridescent-c)" }}>
              What we do · 02
            </span>
          </div>
          <div className="col-span-12 md:col-span-8">
            <h2 className="reveal font-display" style={{ fontSize: "clamp(38px, 5.6vw, 84px)", lineHeight: 1 }}>
              Three things, sold as one.{" "}
              <span className="font-display-italic" style={{ color: "var(--mist)" }}>
                Because that&apos;s how they pay back.
              </span>
            </h2>
            <p className="reveal mt-8 max-w-[58ch]" style={{ color: "var(--mist)", lineHeight: 1.6 }}>
              We don&apos;t take on the website without the booking flow, and we don&apos;t take on the
              booking flow without the marketing system. Picking one out of three has been the most
              expensive mistake we&apos;ve watched salons make.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-12 gap-6 md:gap-10">
          {services.map((s) => (
            <Reveal
              key={s.n}
              className="col-span-12 lg:col-span-4 rule pt-8"
            >
              <div className="reveal flex items-baseline justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--iridescent-c)" }}>
                  {s.n}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-70">
                  {s.sub}
                </span>
              </div>
              <h3 className="reveal font-display mt-5" style={{ fontSize: "clamp(28px, 2.6vw, 40px)", lineHeight: 1.05 }}>
                {s.title}
              </h3>
              <p className="reveal mt-4" style={{ color: "var(--mist)", lineHeight: 1.65 }}>
                {s.body}
              </p>
              <ul className="reveal mt-8 space-y-3">
                {s.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-baseline gap-3 font-mono text-[12px] tracking-[0.02em]"
                    style={{ color: "var(--bone)" }}
                  >
                    <span aria-hidden style={{ color: "var(--iridescent-a)" }}>·</span>
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24 md:mt-32 grid grid-cols-12 gap-6 rule pt-10">
          <div className="col-span-12 md:col-span-6">
            <p
              className="reveal font-display"
              style={{ fontSize: "clamp(24px, 2.4vw, 34px)", lineHeight: 1.15 }}
            >
              <span className="font-display-italic" style={{ color: "var(--mist)" }}>From — </span>
              $18k for a single-location website. <br />
              <span style={{ color: "var(--mist)" }}>
                Full systems engagements begin at $42k.
              </span>
            </p>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <p className="reveal" style={{ color: "var(--mist)", lineHeight: 1.6 }}>
              We take on six to eight projects a year. Estimates come back inside seventy-two hours
              with a fixed scope, a fixed price, and a fixed end date — no retainers, no monthly
              creep.
            </p>
            <a
              href="#contact"
              className="reveal link-u inline-flex items-center gap-2 mt-6 font-mono text-[11px] uppercase tracking-[0.22em] cursor-pointer"
              style={{ color: "var(--iridescent-c)" }}
            >
              Request an estimate <span aria-hidden>→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
