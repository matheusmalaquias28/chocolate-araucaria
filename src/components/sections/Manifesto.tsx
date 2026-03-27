"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINHAS = [
  "Trinta anos",
  "não se explicam.",
  "Se provam.",
];

const COMPLEMENTO = [
  "Tradição artesanal.",
  "Qualidade que permanece.",
  "Desde 1991, em Campos do Jordão.",
];

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const compRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const lines = linesRef.current;
    const comp = compRef.current;
    const divider = dividerRef.current;
    if (!section || !lines || !comp || !divider) return;

    const ctx = gsap.context(() => {
      const lineEls = lines.querySelectorAll(".manifesto-line");
      const compEls = comp.querySelectorAll(".comp-line");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
          once: true,
        },
      });

      // Divider grows
      tl.fromTo(
        divider,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: "power3.out", transformOrigin: "left" }
      );

      // Main lines slide in one by one
      tl.fromTo(
        lineEls,
        { y: "105%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1.1,
          stagger: 0.18,
          ease: "power4.out",
        },
        "-=0.3"
      );

      // Sub-lines fade in
      tl.fromTo(
        compEls,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.4"
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      style={{
        backgroundColor: "#1C0F00",
        padding: "clamp(6rem, 12vw, 16rem) clamp(1.5rem, 5vw, 6rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background araucária silhouette */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-5%",
          bottom: 0,
          width: "35%",
          opacity: 0.04,
          pointerEvents: "none",
        }}
      >
        <svg viewBox="0 0 200 400" fill="#F5F0E8">
          <polygon points="100,10 60,120 88,120 58,200 86,200 50,300 150,300 114,200 142,200 112,120 140,120" />
          <rect x="93" y="300" width="14" height="100" />
        </svg>
      </div>

      <div style={{ maxWidth: "1100px" }}>
        {/* Gold divider */}
        <div
          ref={dividerRef}
          style={{
            width: "48px",
            height: "1px",
            backgroundColor: "#C8A96E",
            marginBottom: "3rem",
            transformOrigin: "left",
            transform: "scaleX(0)",
          }}
        />

        {/* Section label */}
        <span
          style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(200,169,110,0.6)",
            display: "block",
            marginBottom: "3rem",
          }}
        >
          06 — Tradição
        </span>

        {/* Main manifesto lines */}
        <div ref={linesRef} style={{ marginBottom: "4rem" }}>
          {LINHAS.map((linha, i) => (
            <div
              key={i}
              style={{ overflow: "hidden", lineHeight: 1.0 }}
            >
              <p
                className="manifesto-line"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 300,
                  fontSize: "clamp(3.5rem, 8vw, 10rem)",
                  lineHeight: 1.05,
                  color: i === 2 ? "#C8A96E" : "#F5F0E8",
                  letterSpacing: "-0.02em",
                  display: "block",
                  opacity: 0,
                  transform: "translateY(105%)",
                }}
              >
                {linha}
              </p>
            </div>
          ))}
        </div>

        {/* Complemento */}
        <div
          ref={compRef}
          style={{
            display: "flex",
            gap: "clamp(2rem, 5vw, 6rem)",
            flexWrap: "wrap",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(200,169,110,0.15)",
          }}
        >
          {COMPLEMENTO.map((linha, i) => (
            <p
              key={i}
              className="comp-line"
              style={{
                fontFamily: "var(--font-inter, sans-serif)",
                fontSize: "0.8125rem",
                fontWeight: 300,
                letterSpacing: "0.08em",
                color: "rgba(245,240,232,0.4)",
                opacity: 0,
              }}
            >
              {linha}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
