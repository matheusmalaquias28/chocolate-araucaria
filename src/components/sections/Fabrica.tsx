"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FILL_COLOR = "#231400";

export function Fabrica() {
  const sectionRef  = useRef<HTMLElement>(null);
  const wrapRef     = useRef<HTMLDivElement>(null); // GSAP controla scale aqui
  const contentRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const wrap    = wrapRef.current;
    const content = contentRef.current;
    if (!section || !wrap || !content) return;

    // Estado inicial
    gsap.set(wrap,    { scale: 0.07, transformOrigin: "center center" });
    gsap.set(content, { opacity: 0, y: 28 });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;

          // Scale 0.07 → 1 nos primeiros 78% do scroll (easeInOutQuad)
          const blobP = Math.min(p / 0.78, 1);
          const eased = blobP < 0.5
            ? 2 * blobP * blobP
            : 1 - Math.pow(-2 * blobP + 2, 2) / 2;
          gsap.set(wrap, { scale: 0.07 + eased * 0.93 });

          // Conteúdo aparece após 82%
          const cp = Math.max(0, Math.min(1, (p - 0.82) / 0.18));
          gsap.set(content, { opacity: cp, y: 28 * (1 - cp) });
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="fabrica"
      style={{ height: "260vh" }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          backgroundColor: "#F5F0E8",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/*
          Dois divs separados para evitar conflito transform:
          - wrapRef  → GSAP anima scale (nenhuma CSS animation aqui)
          - blob     → CSS animation anima border-radius + rotate (nenhum GSAP aqui)
        */}
        <div
          ref={wrapRef}
          aria-hidden="true"
          style={{
            position: "absolute",
            width:  "120vmax",
            height: "120vmax",
            transformOrigin: "center center",
          }}
        >
          <div
            className="choco-blob"
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: FILL_COLOR,
              transformOrigin: "center center",
            }}
          />
        </div>

        {/* Conteúdo */}
        <div
          ref={contentRef}
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 clamp(1.5rem, 5vw, 6rem)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.6875rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C8A96E",
              display: "block",
              marginBottom: "2rem",
            }}
          >
            03 — A Fábrica
          </span>

          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.5rem, 5vw, 6rem)",
              lineHeight: 1.05,
              color: "#F5F0E8",
              marginBottom: "2rem",
              maxWidth: "18ch",
            }}
          >
            Seja bem-vindo à nossa fábrica de chocolates.
          </h2>

          <p
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontWeight: 300,
              fontSize: "clamp(1rem, 1.5vw, 1.1rem)",
              color: "rgba(245,240,232,0.65)",
              lineHeight: 1.75,
            }}
          >
            Veja pelos vidros. Sinta o aroma. Prove.
          </p>
        </div>
      </div>

      <style>{`
        /*
          Dois loops simultâneos no mesmo elemento (sem conflito porque
          border-radius e rotate são propriedades/sub-propriedades independentes):
          - choco-morph: deforma a forma organicamente (4s, muito assimétrico)
          - choco-spin:  rotação lenta que amplifica a sensação de fluidez (22s)
        */
        .choco-blob {
          animation:
            choco-morph 4.5s ease-in-out infinite,
            choco-spin  22s linear infinite;
          will-change: border-radius, transform;
        }

        @keyframes choco-morph {
          0%   { border-radius: 66% 34% 58% 42% / 42% 58% 44% 56%; }
          12%  { border-radius: 44% 56% 38% 62% / 60% 40% 62% 38%; }
          25%  { border-radius: 58% 42% 66% 34% / 38% 62% 40% 60%; }
          37%  { border-radius: 40% 60% 52% 48% / 64% 36% 56% 44%; }
          50%  { border-radius: 62% 38% 44% 56% / 46% 54% 58% 42%; }
          62%  { border-radius: 48% 52% 64% 36% / 56% 44% 38% 62%; }
          75%  { border-radius: 68% 32% 52% 48% / 40% 60% 62% 38%; }
          87%  { border-radius: 38% 62% 60% 40% / 58% 42% 46% 54%; }
          100% { border-radius: 66% 34% 58% 42% / 42% 58% 44% 56%; }
        }

        @keyframes choco-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        /* Garante que o frame inicial também seja arredondado */
        .choco-blob { border-radius: 66% 34% 58% 42% / 42% 58% 44% 56%; }
      `}</style>
    </section>
  );
}
