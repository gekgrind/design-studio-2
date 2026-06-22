"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CaseStudy() {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Parallax always (cheap, transform-only)
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const frame = el.querySelector<HTMLElement>(".cs-frame-inner");
      if (!frame) return;
      gsap.fromTo(
        frame,
        { yPercent: -6, scale: 1.05 },
        {
          yPercent: 6,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    });

    // Pin only at lg+. matchMedia tears down + recreates on resize.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const pinTrigger = el.querySelector<HTMLElement>(".cs-pin");
      const pinTarget = el.querySelector<HTMLElement>(".cs-pin-target");
      if (!pinTrigger || !pinTarget) return;
      ScrollTrigger.create({
        trigger: pinTrigger,
        start: "top 12%",
        end: "bottom 80%",
        pin: pinTarget,
        pinSpacing: false,
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      ref={root}
      className="relative py-28 md:py-40"
      style={{ background: "var(--bone)" }}
    >
      <div className="wrap">
        <Reveal className="grid grid-cols-12 gap-6 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-4">
            <span className="reveal eyebrow">Featured · 01</span>
          </div>
          <div className="col-span-12 md:col-span-8">
            <h2
              className="reveal font-display"
              style={{
                fontSize: "clamp(40px, 6.4vw, 96px)",
                lineHeight: 0.96,
                color: "var(--ink)",
              }}
            >
              Luxury multi-location salon,{" "}
              <span className="font-display-italic" style={{ color: "var(--graphite)" }}>
                refreshed end-to-end.
              </span>
            </h2>
            <p
              className="reveal mt-8 max-w-[58ch]"
              style={{ color: "var(--graphite)", fontSize: "clamp(16px, 1.2vw, 19px)", lineHeight: 1.6 }}
            >
              A long-running salon opening a second location in a very different market needed one
              brand that could hold both rooms — without flattening either. Their site, three booking
              tools, and one Instagram couldn&apos;t carry both at once.
            </p>
          </div>
        </Reveal>
      </div>

      {/* The editorial spread — pinned frame + scrolling read column */}
      <div className="cs-pin wrap">
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-start">
          {/* Left: pinned frame with a procedural editorial visual */}
          <div className="col-span-12 lg:col-span-7 cs-pin-target">
            <div
              className="relative aspect-video overflow-hidden"
              style={{ background: "var(--ink)", borderRadius: 2 }}
            >
              <div className="absolute inset-0 cs-frame-inner">
                {/* Procedural gradient — acts as poster/fallback until the screen-recording is dropped in */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(70% 60% at 25% 30%, rgba(212,166,227,0.55) 0%, transparent 60%), radial-gradient(60% 70% at 80% 70%, rgba(155,190,219,0.45) 0%, transparent 65%), linear-gradient(135deg, #1B2127 0%, #2a2a36 100%)",
                  }}
                />
                <video
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                >
                  <source src="/work/sugarcolor-walkthrough.mp4" type="video/mp4" />
                </video>
                {/* Type overlay — masthead for the spread. Hidden: SugarColor recording has its own UI in the same corners, so the overlay collides visually. */}
                <div className="hidden absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                  <div className="flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--bone)" }}>
                    <div>
                      <div style={{ color: "var(--iridescent-c)" }}>Volume I</div>
                      <div className="mt-1 opacity-70">Fall · 2026</div>
                    </div>
                    <div className="text-right">
                      <div style={{ color: "var(--iridescent-c)" }}>Vol. 01</div>
                      <div className="mt-1 opacity-70">Two locations</div>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] mb-2" style={{ color: "var(--iridescent-c)" }}>
                      A two-location refresh
                    </div>
                    <p
                      className="font-display"
                      style={{
                        fontSize: "clamp(22px, 3.2vw, 44px)",
                        lineHeight: 0.95,
                        letterSpacing: "-0.03em",
                        color: "var(--bone)",
                      }}
                    >
                      Two rooms.{" "}
                      <span className="font-display-italic" style={{ color: "var(--mist)" }}>
                        One voice.
                      </span>
                    </p>
                  </div>
                </div>

                {/* Hairline frame */}
                <div className="absolute inset-3 md:inset-4 pointer-events-none" style={{ border: "1px solid rgba(236,230,220,0.18)" }} />
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--graphite)" }}>
              <span>Fig. 01 — Site walkthrough</span>
              <span>Luxury salon · 2026</span>
            </div>
          </div>

          {/* Right: scrolling editorial read */}
          <div className="col-span-12 lg:col-span-5 lg:pl-6">
            <Reveal className="space-y-16 lg:space-y-20 py-4">
              <div>
                <div className="reveal eyebrow mb-4">The brief</div>
                <h3 className="reveal font-display mb-5" style={{ fontSize: "clamp(26px, 2.4vw, 36px)", lineHeight: 1.05 }}>
                  Hold both rooms without flattening either one.
                </h3>
                <p className="reveal" style={{ color: "var(--graphite)", maxWidth: "44ch", lineHeight: 1.65 }}>
                  The original location was a long-standing institution with stylists who&apos;d outlasted
                  three location moves. The second was new — a resort-market room that needed to read
                  upscale, not strip mall. One brand, two distinct climates, no compromise on either.
                </p>
              </div>

              <div>
                <div className="reveal eyebrow mb-4">What we did</div>
                <ul className="space-y-5">
                  {[
                    [
                      "Editorial site, one CMS",
                      "A custom Next.js build with a location switcher that quietly reskins the rhythm — a softer palette for the resort room, deeper ink for the original.",
                    ],
                    [
                      "Booking, unified",
                      "Two properties, one front-of-house. Guests pick stylist or chair without learning which back-end we use.",
                    ],
                    [
                      "Photography direction",
                      "Stylist-led portraiture instead of stock. Each chair gets a real face, real bio, real link to their book.",
                    ],
                    [
                      "Press + season campaign",
                      "A pre-launch zine, a soft-open guest list, and an SEO foundation aimed at the resort market's travel windows.",
                    ],
                  ].map(([h, b]) => (
                    <li key={h} className="reveal grid grid-cols-12 gap-4 rule pt-5">
                      <div className="col-span-1 font-mono text-[11px] pt-1" style={{ color: "var(--claret)" }}>
                        →
                      </div>
                      <div className="col-span-11">
                        <div className="font-display" style={{ fontSize: 22, lineHeight: 1.15, color: "var(--ink)" }}>
                          {h}
                        </div>
                        <p className="mt-2" style={{ color: "var(--graphite)", lineHeight: 1.6 }}>
                          {b}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="reveal pt-4">
                <a
                  href="#contact"
                  className="link-u inline-flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.22em] cursor-pointer"
                  style={{ color: "var(--ink)" }}
                >
                  Discuss a similar project
                  <span aria-hidden>→</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
