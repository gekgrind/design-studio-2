"use client";

import Reveal from "./Reveal";

const testimonials = [
  {
    quote:
      "I'd been pricing studios for nine months. Misti was the only one who asked to sit at our front desk for an afternoon before quoting. We bought that day.",
    person: "Megan A.",
    role: "Founder · Indulge Salon",
  },
  {
    quote:
      "Our last site was beautiful and didn't sell anything. This one is beautiful and also reads new-guest, gift-card, membership, and rebook flows like the front-of-house actually thinks about them.",
    person: "Hannah V.",
    role: "Owner · Roseheart Beauty Bar",
  },
  {
    quote:
      "What I didn't expect: the photography day was the most fun our team had had in years. They direct it like a magazine shoot, not a content batch.",
    person: "Camille T.",
    role: "Creative Director · Vela Color House",
  },
];

const guarantees: [string, string][] = [
  ["Fixed price, fixed end date", "No retainers, no monthly creep. We quote the project, not the hour."],
  ["You own everything", "Code, copy, photography, accounts. Day one of week thirteen, it’s yours."],
  ["Twelve weeks, not eight months", "If we miss our launch date for a reason that’s on us, we eat the overrun."],
];

export default function Trust() {
  return (
    <section
      className="relative py-28 md:py-40"
      style={{ background: "var(--bone)" }}
    >
      <div className="wrap">
        <Reveal className="grid grid-cols-12 gap-6 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-4">
            <span className="reveal eyebrow">Why owners trust us · 05</span>
          </div>
          <div className="col-span-12 md:col-span-8">
            <h2 className="reveal font-display" style={{ fontSize: "clamp(38px, 5.6vw, 84px)", lineHeight: 1, color: "var(--ink)" }}>
              We hand your site back finished.{" "}
              <span className="font-display-italic" style={{ color: "var(--graphite)" }}>
                Not enrolled.
              </span>
            </h2>
          </div>
        </Reveal>

        {/* Three quotes — editorial column treatment */}
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          {testimonials.map((t, i) => (
            <Reveal key={t.person} className="col-span-12 md:col-span-4 rule pt-8">
              <span className="reveal font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--claret)" }}>
                Reference · 0{i + 1}
              </span>
              <blockquote
                className="reveal mt-6 font-display"
                style={{ fontSize: "clamp(22px, 1.9vw, 28px)", lineHeight: 1.18, color: "var(--ink)" }}
              >
                <span className="font-display-italic" style={{ color: "var(--graphite)" }}>“</span>
                {t.quote}
                <span className="font-display-italic" style={{ color: "var(--graphite)" }}>”</span>
              </blockquote>
              <div className="reveal mt-6 font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--graphite)" }}>
                {t.person} <span style={{ color: "var(--claret)" }}>·</span> {t.role}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Guarantees — three column promise */}
        <Reveal className="mt-24 md:mt-32 grid grid-cols-12 gap-6 md:gap-10 border-t pt-12" style={{ borderColor: "var(--rule)" }}>
          {guarantees.map(([h, b], i) => (
            <div key={h} className="col-span-12 md:col-span-4">
              <div className="reveal flex items-baseline gap-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--claret)" }}>
                  Promise · 0{i + 1}
                </span>
              </div>
              <h3 className="reveal font-display mt-4" style={{ fontSize: "clamp(22px, 2vw, 30px)", lineHeight: 1.1 }}>
                {h}
              </h3>
              <p
                className="reveal mt-3"
                style={{ color: "var(--graphite)", lineHeight: 1.65 }}
              >
                {b}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
