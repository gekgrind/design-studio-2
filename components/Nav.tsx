"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion as useRM } from "framer-motion";

const links = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#studio", label: "Studio" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const rm = useRM();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={rm ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1], delay: 0.2 }}
      className="fixed top-0 inset-x-0 z-50 transition-colors duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(236, 230, 220, 0.78)" : "transparent",
        backdropFilter: scrolled ? "blur(14px) saturate(1.05)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px) saturate(1.05)" : "none",
        borderBottom: scrolled ? "1px solid var(--rule)" : "1px solid transparent",
      }}
    >
      <div
        className="wrap flex items-center justify-between py-5 transition-colors duration-500"
        style={{
          color: scrolled ? "var(--ink)" : "var(--bone)",
        }}
      >
        <a
          href="#top"
          className="flex items-baseline gap-2 cursor-pointer"
          aria-label="Entrepreneuria Design Studio — home"
        >
          <span
            className="font-display"
            style={{
              fontSize: 22,
              lineHeight: 1,
              fontVariationSettings: '"opsz" 144, "SOFT" 100, "wght" 420',
              letterSpacing: "-0.025em",
            }}
          >
            Entrepreneur<span className="font-display-italic">ia</span>
          </span>
          <span
            className="font-mono"
            style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", opacity: 0.7 }}
          >
            Design Studio
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] uppercase tracking-[0.18em] link-u cursor-pointer"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] cursor-pointer"
        >
          <span className="link-u">Start a project</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-500 group-hover:translate-x-0.5"
          >
            →
          </span>
        </a>
      </div>
    </motion.header>
  );
}
