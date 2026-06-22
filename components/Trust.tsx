"use client";

import Reveal from "./Reveal";

const testimonials = [
  {
    quote:
      "Misti asked questions & listened to our issues and concerns until she had a good understanding of what we needed then she delivered exactly what she promised. The entire experience was smooth & stress free.",
    person: "Mark Howell",
    role: "Project Manager · MWH Construction",
  },
  {
    quote:
      "Design Studio's attention to detail is unmatched. From our first meeting through the launch everything was perfectly planned & executed. Very thorough and efficient process. Delivered an agency-grade site ahead of schedule. Very impressed and would love to work with them again on future projects.",
    person: "Mary Houston",
    role: "Owner · 365 Works",
  },
  {
    quote:
      "Such a pleasure to work with. Extremely knowledgeable & built a site better than anything we could have imagined when we started the process. Extremely responsive, professional, and courteous. Will recommend Misti to colleagues and friends that need her skills.",
    person: "Brett Everett",
    role: "Founder · SoloSystems",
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
          {testimonials.map((t, i) => {
            const hasContent = t.quote && t.person;
            return (
              <Reveal key={i} className="col-span-12 md:col-span-4 rule pt-8">
                <span className="reveal font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--claret)" }}>
                  Reference · 0{i + 1}
                </span>
                <blockquote
                  className="reveal mt-6 font-display"
                  style={{ fontSize: "clamp(22px, 1.9vw, 28px)", lineHeight: 1.18, color: "var(--ink)" }}
                >
                  {hasContent ? (
                    <>
                      <span className="font-display-italic" style={{ color: "var(--graphite)" }}>“</span>
                      {t.quote}
                      <span className="font-display-italic" style={{ color: "var(--graphite)" }}>”</span>
                    </>
                  ) : (
                    <span className="font-display-italic" style={{ color: "var(--graphite)" }}>
                      Reserved for a real client quote.
                    </span>
                  )}
                </blockquote>
                <div className="reveal mt-6 font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--graphite)" }}>
                  {hasContent ? (
                    <>
                      {t.person} <span style={{ color: "var(--claret)" }}>·</span> {t.role}
                    </>
                  ) : (
                    <span style={{ color: "var(--claret)" }}>Coming soon</span>
                  )}
                </div>
              </Reveal>
            );
          })}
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
