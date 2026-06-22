"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CONTACT_EMAIL = "hello@entrepreneuria.io";

export default function Contact() {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Letter-by-letter giant headline reveal, scrubbed on scroll
      const letters = el.querySelectorAll<HTMLElement>(".reveal-char");
      if (letters.length === 0) return;
      gsap.set(letters, { yPercent: 110, opacity: 0 });
      gsap.to(letters, {
        yPercent: 0,
        opacity: 1,
        ease: "expo.out",
        duration: 0.9,
        stagger: { each: 0.025, from: "start" },
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const headline = "Let's begin.";

  return (
    <section
      id="contact"
      ref={root}
      className="relative py-28 md:py-40"
      style={{ background: "var(--ink)", color: "var(--bone)" }}
    >
      <div className="wrap">
        <div className="grid grid-cols-12 gap-6 mb-16 md:mb-20">
          <Reveal className="col-span-12 md:col-span-4">
            <span className="reveal eyebrow" style={{ color: "var(--iridescent-c)" }}>
              Start a project · 06
            </span>
          </Reveal>
          <Reveal className="col-span-12 md:col-span-8">
            <p
              className="reveal font-display"
              style={{ fontSize: "clamp(22px, 2.2vw, 32px)", lineHeight: 1.2, maxWidth: "32ch" }}
            >
              <span className="font-display-italic" style={{ color: "var(--mist)" }}>
                If you can describe your salon in three sentences, I can tell you whether we&apos;re
                the right studio inside a week.
              </span>
            </p>
          </Reveal>
        </div>

        {/* Massive headline with per-letter reveal */}
        <h2
          className="font-display select-none"
          style={{
            fontSize: "clamp(64px, 14vw, 240px)",
            lineHeight: 0.88,
            letterSpacing: "-0.045em",
          }}
          aria-label={headline}
        >
          {Array.from(headline).map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.2em] -mb-[0.2em]">
              <span className="reveal-char inline-block">
                {ch === " " ? " " : ch}
              </span>
            </span>
          ))}
        </h2>

        <div className="mt-16 md:mt-20 grid grid-cols-12 gap-6 md:gap-10 items-start border-t pt-12" style={{ borderColor: "rgba(236,230,220,0.18)" }}>
          <Reveal className="col-span-12 md:col-span-5">
            <div className="reveal font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--mist)" }}>
              The right way to reach us
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Project inquiry`}
              className="reveal block font-display mt-4 link-u cursor-pointer"
              style={{ fontSize: "clamp(28px, 3.2vw, 44px)", lineHeight: 1.1 }}
            >
              {CONTACT_EMAIL}
            </a>
            <p className="reveal mt-6" style={{ color: "var(--mist)", maxWidth: "44ch", lineHeight: 1.6 }}>
              A real human reads everything. Estimates come back inside seventy-two hours, even if
              the answer is &ldquo;not this season.&rdquo;
            </p>
          </Reveal>

          <Reveal className="col-span-12 md:col-span-3 md:col-start-7">
            <div className="reveal font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--mist)" }}>
              In your note, tell us
            </div>
            <ul className="reveal mt-4 space-y-2 font-mono text-[13px]" style={{ color: "var(--bone)" }}>
              <li>· How many chairs, how many locations</li>
              <li>· What you sell at the top of the menu</li>
              <li>· Your soft-open window, if you have one</li>
              <li>· One sentence on what isn&apos;t working</li>
            </ul>
          </Reveal>

          <Reveal className="col-span-12 md:col-span-3 md:col-start-10">
            <div className="reveal font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--mist)" }}>
              Or — the slow way
            </div>
            <p className="reveal mt-4 font-mono text-[13px]" style={{ color: "var(--bone)" }}>
              Entrepreneuria Design Studio<br />
              109 Tabor Drive<br />
              Eatonton, GA 31024<br />
              706-466-0250
            </p>
            <p className="reveal mt-4 font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--iridescent-c)" }}>
              Currently booking Fall 2026
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
