"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINHAS = [
  "Dois mil anos depois,",
  "a história continua",
  "em Campos do Jordão.",
];

export function ClosingAraucaria() {
  const sectionRef  = useRef<HTMLElement>(null);
  const dividerRef  = useRef<HTMLDivElement>(null);
  const linesRef    = useRef<HTMLDivElement>(null);
  const subtextRef  = useRef<HTMLParagraphElement>(null);
  const ctaRef      = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const section  = sectionRef.current;
    const divider  = dividerRef.current;
    const lines    = linesRef.current;
    const subtext  = subtextRef.current;
    const cta      = ctaRef.current;
    if (!section || !divider || !lines || !subtext || !cta) return;

    const ctx = gsap.context(() => {
      const lineEls = lines.querySelectorAll(".closing-line");

      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: "top 60%", once: true },
      });

      tl.fromTo(divider,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: "power3.out", transformOrigin: "left" }
      );

      tl.fromTo(lineEls,
        { y: "105%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 1.1, stagger: 0.2, ease: "power4.out" },
        "-=0.3"
      );

      tl.fromTo([subtext, cta],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" },
        "-=0.4"
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundColor: "#1C0F00",
        padding: "clamp(6rem, 12vw, 16rem) clamp(1.5rem, 5vw, 6rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Silhueta araucária (decoração de fundo) */}
      <div aria-hidden="true" style={{
        position: "absolute", right: "-5%", bottom: 0,
        width: "35%", opacity: 0.04, pointerEvents: "none",
      }}>
        <svg viewBox="0 0 200 400" fill="#F5F0E8">
          <polygon points="100,10 60,120 88,120 58,200 86,200 50,300 150,300 114,200 142,200 112,120 140,120" />
          <rect x="93" y="300" width="14" height="100" />
        </svg>
      </div>

      <div style={{ maxWidth: "1100px" }}>
        {/* Divider */}
        <div
          ref={dividerRef}
          style={{
            width: "48px", height: "1px",
            backgroundColor: "#C8A96E",
            marginBottom: "3rem",
            transformOrigin: "left",
            transform: "scaleX(0)",
          }}
        />

        {/* Label */}
        <span style={{
          fontFamily: "var(--font-inter, sans-serif)",
          fontSize: "0.6875rem", letterSpacing: "0.18em",
          textTransform: "uppercase", color: "rgba(200,169,110,0.6)",
          display: "block", marginBottom: "3rem",
        }}>
          1991 — Campos do Jordão
        </span>

        {/* Linhas — line reveal */}
        <div ref={linesRef} style={{ marginBottom: "4rem" }}>
          {LINHAS.map((linha, i) => (
            <div key={i} style={{ overflow: "hidden", lineHeight: 1.0 }}>
              <p
                className="closing-line"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 300,
                  fontSize: "clamp(3rem, 7vw, 9rem)",
                  lineHeight: 1.05, letterSpacing: "-0.02em",
                  color: i === 2 ? "#C8A96E" : "#F5F0E8",
                  display: "block",
                  opacity: 0, transform: "translateY(105%)",
                }}
              >
                {linha}
              </p>
            </div>
          ))}
        </div>

        {/* Divisor + subtexto + CTA */}
        <div style={{
          paddingTop: "2rem",
          borderTop: "1px solid rgba(200,169,110,0.15)",
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
        }}>
          <p
            ref={subtextRef}
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontWeight: 300, fontSize: "0.875rem",
              letterSpacing: "0.04em", lineHeight: 1.7,
              color: "rgba(245,240,232,0.4)",
              maxWidth: "480px", opacity: 0,
            }}
          >
            Desde 1991, a Chocolate Araucária carrega essa tradição milenar nas
            mãos de quem fabrica cada peça com cuidado artesanal.
          </p>

          <a
            ref={ctaRef}
            href="/"
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.75rem", fontWeight: 500,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "#C8A96E",
              borderBottom: "1px solid #C8A96E",
              paddingBottom: "0.25rem",
              textDecoration: "none",
              display: "inline-block",
              opacity: 0,
            }}
          >
            Conheça nossa fábrica →
          </a>
        </div>
      </div>
    </section>
  );
}
