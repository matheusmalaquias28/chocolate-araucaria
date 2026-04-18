"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 145;
const FRAME_PATH = (n: number) =>
  `/images/video-frames/frame_${String(n).padStart(4, "0")}.jpg`;

export function Cacau() {
  const sectionRef    = useRef<HTMLElement>(null);
  const canvasRef     = useRef<HTMLCanvasElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const rightTextRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section    = sectionRef.current;
    const canvas     = canvasRef.current;
    const canvasWrap = canvasWrapRef.current;
    const rightText  = rightTextRef.current;
    if (!section || !canvas || !canvasWrap || !rightText) return;

    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    // ── Pre-load all frames ──────────────────────────────────────────────────
    const frames: HTMLImageElement[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i + 1);
      if (i === 0) img.onload = () => drawFrame(0);
      frames.push(img);
    }

    canvas.width  = 720;
    canvas.height = 1280;

    const drawFrame = (index: number) => {
      const img = frames[Math.round(index)];
      if (!img?.complete || !img.naturalWidth) return;
      ctx2d.drawImage(img, 0, 0, 720, 1280);
    };

    // ── Smooth rAF lerp ──────────────────────────────────────────────────────
    let targetFrame = 0;
    let smoothFrame = 0;
    let lastDrawn   = -1;
    let rafId: number;

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      smoothFrame += (targetFrame - smoothFrame) * 0.24;
      const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(smoothFrame)));
      if (idx !== lastDrawn) { drawFrame(idx); lastDrawn = idx; }
    };
    loop();

    // ── Responsive GSAP via matchMedia ───────────────────────────────────────
    const mm = gsap.matchMedia();

    // Desktop: canvas slides left + text fades in on the right
    mm.add("(min-width: 768px)", () => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          targetFrame = p * (TOTAL_FRAMES - 1);
          gsap.set(canvasWrap, { x: -window.innerWidth * 0.22 * p });
          const tp = Math.max(0, Math.min(1, (p - 0.3) / 0.45));
          gsap.set(rightText, { opacity: tp, x: 40 * (1 - tp) });
        },
      });
    });

    // Mobile: apenas scrubbing dos frames, texto sempre visível
    mm.add("(max-width: 767px)", () => {
      gsap.set(rightText, { opacity: 1, x: 0 });
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        onUpdate: (self) => {
          targetFrame = self.progress * (TOTAL_FRAMES - 1);
        },
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cacau"
      style={{ height: "200vh", backgroundColor: "#ffffff" }}
    >
      {/* ── sticky container ────────────────────────────────────────────────── */}
      <div className="cacau-sticky">

        {/* Canvas */}
        <div ref={canvasWrapRef} style={{ position: "relative", zIndex: 2, flexShrink: 0 }}>
          <canvas
            ref={canvasRef}
            className="cacau-canvas"
          />
        </div>

        {/* Texto */}
        <div ref={rightTextRef} className="cacau-text">
          <span
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.6875rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C8A96E",
              display: "block",
              marginBottom: "1.5rem",
            }}
          >
            02 — O Cacau
          </span>

          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              lineHeight: 1.1,
              color: "#3D1C02",
              marginBottom: "1.5rem",
              letterSpacing: "-0.01em",
            }}
            className="cacau-h2"
          >
            Nós não compramos chocolate.{" "}
            <em style={{ fontStyle: "italic", color: "#AC4C3C" }}>Nós fazemos.</em>
          </h2>

          <p
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontWeight: 300,
              lineHeight: 1.8,
              color: "#6B3310",
            }}
            className="cacau-p"
          >
            Das matérias-primas selecionadas às barras, trufas e bombons. Cada etapa do processo acontece aqui, em Campos
            do Jordão, com dedicação artesanal e maquinário moderno que respeita
            a essência do cacau.
          </p>
        </div>
      </div>

      <style>{`
        /* ── Desktop ─────────────────────────────────────────────────────── */
        .cacau-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .cacau-canvas {
          display: block;
          width: auto;
          height: min(85vh, 40vw);
          aspect-ratio: 9 / 16;
          border-radius: 6px;
        }

        .cacau-text {
          position: absolute;
          right: clamp(2rem, 14vw, 16rem);
          top: 50%;
          transform: translateY(-50%);
          width: clamp(320px, 40vw, 560px);
          opacity: 0;
          pointer-events: none;
        }

        .cacau-h2 { font-size: clamp(2.4rem, 4.5vw, 5.5rem); }
        .cacau-p  { font-size: clamp(1rem, 1.4vw, 1.2rem); }

        /* ── Mobile ──────────────────────────────────────────────────────── */
        @media (max-width: 767px) {
          .cacau-sticky {
            flex-direction: column;
            justify-content: flex-start;
            padding-top: 5rem;
            gap: 2.5rem;
            height: 100vh;
          }

          .cacau-canvas {
            height: min(60vh, 85vw);
          }

          .cacau-text {
            position: relative;
            right: auto;
            top: auto;
            transform: none;
            width: 88%;
            opacity: 1 !important;
          }

          .cacau-h2 { font-size: clamp(2rem, 7vw, 3rem); }
          .cacau-p  { font-size: clamp(0.95rem, 3.5vw, 1.1rem); }
        }
      `}</style>
    </section>
  );
}
