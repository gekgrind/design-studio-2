"use client";

import Reveal from "./Reveal";

export default function Studio() {
  return (
    <section
      id="studio"
      className="relative py-28 md:py-40"
      style={{ background: "var(--bone-2)" }}
    >
      <div className="wrap">
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-start">
          <Reveal className="col-span-12 lg:col-span-5">
            <span className="reveal eyebrow">The studio · 04</span>

            <h2 className="reveal font-display mt-6" style={{ fontSize: "clamp(38px, 5.4vw, 80px)", lineHeight: 0.98, color: "var(--ink)" }}>
              Small on purpose.{" "}
              <span className="font-display-italic" style={{ color: "var(--graphite)" }}>
                Founder-led, every project.
              </span>
            </h2>

            <p className="reveal mt-8" style={{ color: "var(--graphite)", maxWidth: "44ch", lineHeight: 1.65 }}>
              I&apos;m Misti — I built my first website in 2005 at a consulting firm in Memphis,
              where building the site was usually the smallest part of the engagement. Two decades
              on, the tools have changed completely; the shape of the work hasn&apos;t.
            </p>

            <p className="reveal mt-5" style={{ color: "var(--graphite)", maxWidth: "44ch", lineHeight: 1.65 }}>
              I&apos;ll be on every call. I&apos;ll write the first draft of your homepage. I&apos;ll
              be the one who flies in for the listening trip. That is not a sales line — it&apos;s the
              reason there are only ever six to eight clients a year.
            </p>

            <div className="reveal mt-10 grid grid-cols-2 gap-6" style={{ color: "var(--ink)" }}>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--claret)" }}>
                  Based
                </div>
                <div className="font-display mt-1" style={{ fontSize: 22 }}>
                  Eatonton, Georgia
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--claret)" }}>
                  Founded
                </div>
                <div className="font-display mt-1" style={{ fontSize: 22 }}>
                  2026
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--claret)" }}>
                  Projects a year
                </div>
                <div className="font-display mt-1" style={{ fontSize: 22 }}>
                  Six to eight
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--claret)" }}>
                  Industry, only
                </div>
                <div className="font-display mt-1" style={{ fontSize: 22 }}>
                  Salons & beauty
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right column — quoted credo + spec list */}
          <Reveal className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div
              className="reveal relative aspect-[5/6] overflow-hidden"
              style={{ background: "var(--ink)" }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(80% 60% at 30% 30%, rgba(241,222,194,0.5) 0%, transparent 60%), radial-gradient(60% 50% at 70% 75%, rgba(155,190,219,0.45) 0%, transparent 65%), linear-gradient(160deg, #1B2127, #281f31)",
                }}
              />
              <div className="absolute inset-0 p-8 md:p-14 flex flex-col justify-between" style={{ color: "var(--bone)" }}>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--iridescent-c)" }}>
                  Studio credo · 2026
                </span>

                <div>
                  <p
                    className="font-display"
                    style={{
                      fontSize: "clamp(28px, 3.6vw, 52px)",
                      lineHeight: 1.05,
                      letterSpacing: "-0.025em",
                    }}
                  >
                    Quiet on the page,{" "}
                    <span className="font-display-italic" style={{ color: "var(--mist)" }}>
                      loud at the till.
                    </span>
                  </p>
                  <p className="mt-6" style={{ color: "var(--mist)", maxWidth: "40ch", lineHeight: 1.6 }}>
                    A website is not the work. The work is the third client who told her sister, the
                    Sunday no-show that didn&apos;t happen, the new stylist who took the job because of
                    the bio page. We build for that.
                  </p>
                </div>

                <div className="font-mono text-[10px] uppercase tracking-[0.22em] flex items-center justify-between" style={{ color: "var(--mist)" }}>
                  <span>Entrepreneuria</span>
                  <span>Eatonton / GA</span>
                </div>
              </div>
              <div className="absolute inset-3 md:inset-4 pointer-events-none" style={{ border: "1px solid rgba(236,230,220,0.18)" }} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
