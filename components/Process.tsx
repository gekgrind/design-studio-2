"use client";

import Reveal from "./Reveal";

/**
 * The process is genuinely sequential, so the numbered structure is honest.
 * We add an interior column that names the deliverable, which is the part
 * salon owners actually want to see.
 */
const steps = [
  {
    week: "Week 0 — 1",
    title: "Listening trip",
    body: "We come to one of your locations. We sit in the chairs. We talk to your front-of-house. By the end of week one we know what you sell, who buys it, and what the work feels like at your best appointment of the day.",
    out: "A short, honest brief",
  },
  {
    week: "Week 2 — 3",
    title: "Direction",
    body: "Two distinct visual directions, presented in context — not on a mood board. We design real homepage, real booking flow, real stylist profile in each direction so the choice is concrete.",
    out: "Two routes, one chosen",
  },
  {
    week: "Week 4 — 7",
    title: "Build",
    body: "We design and build in the same week, in public. You see the staging URL Monday and again Friday. Photography is shot in this window — not bolted on after.",
    out: "Working site, every Friday",
  },
  {
    week: "Week 8 — 9",
    title: "Soft open",
    body: "Quiet launch to existing guests first. We watch real bookings come in, fix what only shows up in the wild, and tune the system before press goes out.",
    out: "Booking, live and observed",
  },
  {
    week: "Week 10 — 12",
    title: "Hand-off",
    body: "Training session with whoever runs the day-to-day. A six-month editorial calendar. A ninety-day check-in already on the calendar. You own everything.",
    out: "A site your team can run",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative py-28 md:py-40"
      style={{ background: "var(--bone)" }}
    >
      <div className="wrap">
        <Reveal className="grid grid-cols-12 gap-6 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-4">
            <span className="reveal eyebrow">How it goes · 03</span>
          </div>
          <div className="col-span-12 md:col-span-8">
            <h2 className="reveal font-display" style={{ fontSize: "clamp(38px, 5.6vw, 84px)", lineHeight: 1, color: "var(--ink)" }}>
              Twelve weeks, in the open.{" "}
              <span className="font-display-italic" style={{ color: "var(--graphite)" }}>
                No sprint theater.
              </span>
            </h2>
            <p className="reveal mt-8 max-w-[60ch]" style={{ color: "var(--graphite)", lineHeight: 1.6 }}>
              You see the staging URL on Monday of week three and every Friday after that.
              We hold a single weekly review at a time of your choosing. That is the cadence.
            </p>
          </div>
        </Reveal>

        <ol className="border-t" style={{ borderColor: "var(--rule)" }}>
          {steps.map((s, i) => (
            <Reveal key={s.title} as="li" className="block">
              <div className="grid grid-cols-12 gap-4 md:gap-8 py-10 md:py-14 border-b" style={{ borderColor: "var(--rule)" }}>
                <div className="col-span-12 md:col-span-1">
                  <span className="reveal font-mono text-[11px] tracking-[0.22em] uppercase" style={{ color: "var(--claret)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="col-span-12 md:col-span-3">
                  <div className="reveal font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--graphite)" }}>
                    {s.week}
                  </div>
                  <h3 className="reveal font-display mt-3" style={{ fontSize: "clamp(28px, 2.6vw, 40px)", lineHeight: 1.05, color: "var(--ink)" }}>
                    {s.title}
                  </h3>
                </div>
                <div className="col-span-12 md:col-span-5">
                  <p className="reveal" style={{ color: "var(--graphite)", lineHeight: 1.65, maxWidth: "52ch" }}>
                    {s.body}
                  </p>
                </div>
                <div className="col-span-12 md:col-span-3">
                  <div className="reveal font-mono text-[11px] uppercase tracking-[0.22em] mb-2" style={{ color: "var(--claret)" }}>
                    You leave with
                  </div>
                  <div className="reveal font-display-italic" style={{ fontSize: 22, lineHeight: 1.15, color: "var(--ink)" }}>
                    {s.out}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
