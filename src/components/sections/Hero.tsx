"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// ─── Text loop data ──────────────────────────────────────────
const DYNAMIC_WORDS = [
  "Align",
  "Design",
  "Begin",
  "Market",
  "Brand",
  "UI/UX",
  "Develop",
];

const PHRASE_PREFIX =
  "We're a creative agency that builds Experiences, Products and Brands to";

// ─── Hero ─────────────────────────────────────────────────────
export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  // ── Canvas size sync ───────────────────────────────────────
  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const rect = section.getBoundingClientRect();
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }, []);

  // ── WebGL Fluid Simulation ─────────────────────────────────
  useEffect(() => {
    setMounted(true);
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    // Size the canvas to match the section
    syncCanvasSize();

    let fluidCleanup: (() => void) | undefined;

    // Resize observer — keep canvas in sync
    const ro = new ResizeObserver(() => {
      syncCanvasSize();
    });
    ro.observe(section);

    import("@/lib/webgl-fluid-cursor").then((mod) => {
      const WebGLFluid = mod.default || mod;
      const opts = {
        IMMEDIATE: true,
        TRIGGER: "hover",
        AUTO: false,
        SIM_RESOLUTION: 256,
        DYE_RESOLUTION: 1024,
        SPLAT_COUNT: 8,
        COLORFUL: true,
        COLOR_UPDATE_SPEED: 10,
        TRANSPARENT: true,
        BLOOM: true,
        BLOOM_INTENSITY: 0.6,
        BLOOM_THRESHOLD: 0.3,
        BLOOM_SOFT_KNEE: 0.5,
        SUNRAYS: false,
      } as const;
      const destroy = WebGLFluid(canvas, opts);
      fluidCleanup = typeof destroy === "function" ? destroy : undefined;
    });

    return () => {
      ro.disconnect();
      if (fluidCleanup) fluidCleanup();
    };
  }, [syncCanvasSize]);

  // ── Text loop tick ─────────────────────────────────────────
  useEffect(() => {
    if (!mounted) return;
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % DYNAMIC_WORDS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [mounted]);

  // ── Scroll handler ─────────────────────────────────────────
  const scrollTo = useCallback((href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const currentWord = DYNAMIC_WORDS[wordIndex];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#f9f9f9]"
    >
      {/* ── Fluid Simulation Canvas (fills the section) ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ touchAction: "none" }}
      />

      {/* ── Subtle bottom fade to next section ── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none bg-gradient-to-t from-[#f9f9f9] to-transparent z-[2]" />

      {/* ── Main Content (mix-blend-mode: difference) ── */}
      <div
        className="relative z-10 w-full mx-auto px-6 md:px-12 lg:px-16 pt-28 pb-24 md:pt-36 md:pb-32"
        style={{ mixBlendMode: "difference", color: "#ffffff" }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ── Left Column: Text ── */}
          <div className="max-w-xl">
            <p className="text-sm md:text-base font-medium tracking-[0.15em] uppercase mb-4 opacity-70">
              Creative Digital Agency
            </p>

            <h1 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-[1.15] tracking-tight">
              {PHRASE_PREFIX}{" "}
              <span
                key={currentWord}
                className="inline-block transition-all duration-500"
              >
                {currentWord}.
              </span>
            </h1>

            <p className="mt-5 text-sm md:text-base leading-relaxed opacity-60 max-w-lg">
              We craft purpose-driven digital experiences that grow
              businesses, delight users, and stand the test of time.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo("#contact")}
                className="px-8 py-3.5 rounded-full text-sm font-semibold bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 transition-all duration-300 active:scale-[0.97]"
              >
                Start a Project
              </button>
              <button
                onClick={() => scrollTo("#portfolio")}
                className="px-8 py-3.5 rounded-full text-sm font-semibold border border-white/20 hover:bg-white/10 transition-all duration-300 active:scale-[0.97]"
              >
                View Our Work
              </button>
            </div>
          </div>

          {/* ── Right Column: "Re." Box ── */}
          <div className="flex flex-col items-center lg:items-end justify-center">
            <div className="relative group">
              {/* Neon-green "Re." box */}
              <div
                className="
                  relative inline-flex items-center justify-center
                  w-[180px] h-[180px] md:w-[240px] md:h-[240px] lg:w-[280px] lg:h-[280px]
                  rounded-3xl
                  bg-[#00ff66]/10
                  border-2 border-[#00ff66]/40
                  shadow-[0_0_40px_rgba(0,255,102,0.15)]
                  group-hover:shadow-[0_0_60px_rgba(0,255,102,0.25)]
                  transition-all duration-500
                  overflow-hidden
                "
              >
                {/* Inner glow animation */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#00ff66]/5 via-transparent to-[#00ff66]/10 animate-pulse" />

                <span
                  className="
                    relative text-[clamp(3.5rem,8vw,6rem)] font-black leading-none tracking-tight
                    text-[#00ff66]
                    drop-shadow-[0_0_20px_rgba(0,255,102,0.3)]
                  "
                >
                  Re.
                </span>
              </div>

              {/* Changing word below */}
              <div className="mt-4 md:mt-6 text-center lg:text-right">
                <span
                  key={currentWord + "-secondary"}
                  className="
                    text-[clamp(1.75rem,4vw,3rem)] font-bold tracking-tight
                    inline-block transition-all duration-500
                  "
                >
                  {currentWord}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
