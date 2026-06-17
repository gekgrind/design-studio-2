"use client";

/**
 * IridescentCanvas — the signature moment.
 * Fullscreen-plane fragment shader rendering a slow, fluid dichroic film
 * (pearl / soap-film / glaze). Lazy-imported, code-split, mounted only when:
 *   - prefers-reduced-motion is NOT set
 *   - viewport is wider than 768px (mobile gets the CSS poster only)
 *   - canvas is in view (we still mount it eagerly once the wrapper hydrates,
 *     but render in a requestAnimationFrame loop only while visible).
 */
import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2  uRes;
  uniform vec2  uPointer;
  varying vec2  vUv;

  // Cyclic three-stop dichroic gradient through the brand iridescent triad —
  // lavender (D4A6E3) → powder-blue (9BBEDB) → peach (F1DEC2). Deliberately
  // restricted to these hues. No acid green, no vermillion.
  vec3 iridescence(float t) {
    vec3 lavender   = vec3(0.831, 0.651, 0.890);
    vec3 powderBlue = vec3(0.608, 0.745, 0.859);
    vec3 peach      = vec3(0.945, 0.871, 0.761);
    float u = fract(t) * 3.0;
    if (u < 1.0) return mix(lavender,   powderBlue, smoothstep(0.0, 1.0, u));
    if (u < 2.0) return mix(powderBlue, peach,      smoothstep(0.0, 1.0, u - 1.0));
    return                  mix(peach,    lavender,  smoothstep(0.0, 1.0, u - 2.0));
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    // Aspect-correct coordinates
    vec2 p = uv - 0.5;
    p.x *= uRes.x / uRes.y;

    float t = uTime * 0.04;

    // Liquid film distortion — layered low-freq noise
    vec2 q = uv * 1.6;
    float n1 = fbm(q + vec2(t, t * 0.6));
    float n2 = fbm(q * 1.3 + vec2(-t * 0.7, t * 0.45) + n1 * 0.85);

    // Slow swirl from center / pointer
    vec2 c = p - (uPointer - 0.5) * 0.18;
    float r = length(c);
    float swirl = sin(r * 5.5 - uTime * 0.22) * 0.18;

    // Thickness map fed into the iridescent palette
    float thickness = 0.55 * n1 + 0.45 * n2 + swirl;
    thickness = fract(thickness * 1.15);

    vec3 col = iridescence(thickness);

    // Soft vignette towards ink at edges (keeps the moment quiet, not blaring)
    float vign = smoothstep(1.05, 0.15, length(p));
    vec3 ink = vec3(0.105, 0.130, 0.154);
    col = mix(ink, col, vign * 0.92);

    // Subtle highlight cluster — a hint of "specular sheen"
    float sheen = smoothstep(0.55, 0.0, length(p - vec2(-0.18, 0.10))) * 0.18;
    col += sheen * vec3(0.95, 0.92, 1.0);

    // Film grain
    float grain = (hash(uv * 1000.0 + uTime) - 0.5) * 0.018;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function IridescentCanvas() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);
  const visibleRef = useRef(true);
  const pointerRef = useRef<[number, number]>([0.5, 0.5]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x1b2127, 1);
    wrap.appendChild(renderer.domElement);
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const w = Math.max(1, Math.floor(r.width));
      const h = Math.max(1, Math.floor(r.height));
      renderer.setSize(w, h, false);
      uniforms.uRes.value.set(w, h);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visibleRef.current = e.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(wrap);

    const onPointerMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pointerRef.current = [
        (e.clientX - r.left) / r.width,
        1 - (e.clientY - r.top) / r.height,
      ];
    };
    wrap.addEventListener("pointermove", onPointerMove, { passive: true });

    let start = performance.now();
    // Smoothed pointer for a calm, liquid response
    let px = 0.5;
    let py = 0.5;
    const tick = (now: number) => {
      rafRef.current = requestAnimationFrame(tick);
      if (!visibleRef.current) return;
      const [tx, ty] = pointerRef.current;
      px += (tx - px) * 0.04;
      py += (ty - py) * 0.04;
      uniforms.uPointer.value.set(px, py);
      uniforms.uTime.value = (now - start) / 1000;
      renderer.render(scene, camera);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("pointermove", onPointerMove);
      mesh.geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === wrap) {
        wrap.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="absolute inset-0"
      aria-hidden="true"
      style={{ contain: "strict" }}
    />
  );
}
