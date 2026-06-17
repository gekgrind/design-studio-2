"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import IridescentSurface from "./IridescentSurface";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const lines = el.querySelectorAll<HTMLElement>(".hero-line");
      const meta = el.querySelectorAll<HTMLElement>(".hero-meta");
      const surface = el.querySelector<HTMLElement>(".hero-surface");

      if (prefersReduced) {
        gsap.set([lines, meta, surface], { clearProps: "all", opacity: 1, y: 0 });
        return;
      }

      gsap.set(lines, { yPercent: 110, opacity: 1 });
      gsap.set(meta, { opacity: 0, y: 16 });
      gsap.set(surface, { opacity: 0, scale: 1.04 });

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(surface, { opacity: 1, scale: 1, duration: 1.6, ease: "expo.out" }, 0)
        .to(
          lines,
          { yPercent: 0, duration: 1.25, stagger: 0.09, ease: "expo.out" },
          0.15
        )
        .to(meta, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.9);

      // Parallax on the surface as the user scrolls past the hero
      if (surface) {
        gsap.to(surface, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={root}
      className="relative w-full min-h-[100svh] overflow-hidden"
      style={{ background: "var(--ink)", color: "var(--bone)" }}
      aria-label="Entrepreneuria Design Studio"
    >
      {/* Full-bleed iridescent signature */}
      <div className="hero-surface absolute inset-0">
        <IridescentSurface />
      </div>

      {/* Editorial scrim — bottom-up ink to keep type readable over the film */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent 35%, rgba(27,33,39,0.55) 78%, rgba(27,33,39,0.92) 100%)",
        }}
      />

      <div className="wrap relative z-10 flex flex-col h-[100svh] pt-28 md:pt-32 pb-12 md:pb-16">
        {/* Top meta row */}
        <div className="hero-meta flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] opacity-90">
          <span style={{ color: "var(--mist)" }}>Est. 2021 · A boutique studio</span>
          <span className="hidden md:inline" style={{ color: "var(--mist)" }}>
            Available — Spring &apos;26 cohort
          </span>
        </div>

        {/* Headline pinned to bottom-left, massive editorial scale */}
        <div className="mt-auto" style={{ maxWidth: "min(100%, 1200px)" }}>
          <span className="hero-meta block eyebrow mb-6" style={{ color: "var(--iridescent-c)" }}>
            For salons that have outgrown their template
          </span>

          <h1
            className="font-display"
            style={{
              fontSize: "clamp(56px, 11.5vw, 184px)",
              lineHeight: 0.92,
              color: "var(--bone)",
            }}
          >
            <span className="block overflow-hidden">
              <span className="hero-line inline-block">Quiet</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line font-display-italic inline-block" style={{ color: "var(--mist)" }}>
                websites
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line inline-block">for loud</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line inline-block">businesses.</span>
            </span>
          </h1>
        </div>

        {/* Bottom meta row */}
        <div className="hero-meta mt-12 md:mt-16 grid grid-cols-12 gap-6 items-end">
          <p
            className="col-span-12 md:col-span-5 md:col-start-7"
            style={{ color: "var(--bone)", maxWidth: "44ch", fontSize: "clamp(15px, 1.15vw, 18px)", lineHeight: 1.55 }}
          >
            A small studio working with a handful of owner-led salons each year on the website,
            the booking experience, and the marketing system underneath — built like one piece, not
            three separate problems.
          </p>
          <div className="col-span-12 md:col-span-2 md:col-start-12 flex md:justify-end font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--mist)" }}>
            <span>↓ Scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
}
