"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Props = {
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  delay?: number;
  y?: number;
  stagger?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

export default function Reveal({
  as = "div",
  className = "",
  delay = 0,
  y = 24,
  stagger = 0.06,
  style,
  children,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const targets = el.querySelectorAll<HTMLElement>(".reveal");
    if (targets.length === 0) return;

    if (prefersReduced) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(targets, { opacity: 0, y });

    const tween = gsap.to(targets, {
      opacity: 1,
      y: 0,
      duration: 1.05,
      ease: "expo.out",
      stagger,
      delay,
      scrollTrigger: {
        trigger: el,
        start: "top 82%",
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, y, stagger]);

  const Comp = as as React.ElementType;
  return (
    <Comp ref={ref as React.Ref<HTMLElement>} className={className} style={style}>
      {children}
    </Comp>
  );
}
