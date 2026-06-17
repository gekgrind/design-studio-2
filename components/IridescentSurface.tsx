"use client";

/**
 * IridescentSurface — decides whether to load the heavy three.js shader
 * or fall back to the static CSS poster.
 *
 * Fallback paths:
 *   - prefers-reduced-motion → poster only
 *   - viewport ≤ 768px → poster only
 *   - !WebGL → poster only
 *
 * The three.js bundle is dynamic-imported client-side only and deferred
 * with requestIdleCallback so it never blocks LCP.
 */
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useIsMobile, useReducedMotion } from "@/lib/useReducedMotion";

const IridescentCanvas = dynamic(() => import("./IridescentCanvas"), {
  ssr: false,
  loading: () => null,
});

export default function IridescentSurface() {
  const reduced = useReducedMotion();
  const mobile = useIsMobile(768);
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl2") || c.getContext("webgl");
      setHasWebGL(!!gl);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  // Defer the canvas to idle so it never competes with LCP.
  useEffect(() => {
    if (reduced || mobile || !hasWebGL) return;
    const ric = (
      window as Window & {
        requestIdleCallback?: (
          cb: () => void,
          opts?: { timeout: number }
        ) => number;
      }
    ).requestIdleCallback;
    if (ric) {
      ric(() => setArmed(true), { timeout: 800 });
    } else {
      const t = window.setTimeout(() => setArmed(true), 240);
      return () => window.clearTimeout(t);
    }
  }, [reduced, mobile, hasWebGL]);

  const useShader = !reduced && !mobile && hasWebGL === true && armed;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Always-in-DOM poster = LCP target + fallback */}
      <div className="iridescent-poster absolute inset-0" aria-hidden="true" />
      {useShader && <IridescentCanvas />}

      {/* Vellum scrim — calms the surface, unifies with page edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(120% 90% at 80% 10%, transparent 38%, rgba(27,33,39,0.36) 100%)",
        }}
      />
    </div>
  );
}
