"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const LINHAS = [
  { text: "Feito com cuidado.",  color: "#F5F0E8" },
  { text: "Provado com prazer.", color: "#F5F0E8" },
  { text: "Desde 1991.",         color: "#C8A96E" },
];

export function ClosingSobre() {
  const sectionRef = useRef<HTMLElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const linesRef   = useRef<HTMLDivElement>(null);
  const bottomRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const divider = dividerRef.current;
    const lines   = linesRef.current;
    const bottom  = bottomRef.current;
    if (!section || !divider || !lines || !bottom) return;

    const ctx = gsap.context(() => {
      const lineEls = lines.querySelectorAll(".closing-sobre-line");

      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: "top 60%", once: true },
      });

      tl.fromTo(divider,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: "power3.out", transformOrigin: "left" }
      );

      tl.fromTo(lineEls,
        { y: "105%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 1.1, stagger: 0.18, ease: "power4.out" },
        "-=0.3"
      );

      tl.fromTo(bottom,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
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
      {/* Silhueta araucária decorativa */}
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
        {/* Linha dourada */}
        <div
          ref={dividerRef}
          style={{
            width: "48px", height: "1px",
            backgroundColor: "#C8A96E",
            marginBottom: "3rem",
            transform: "scaleX(0)",
            transformOrigin: "left",
          }}
        />

        {/* Label */}
        <span style={{
          fontFamily: "var(--font-inter, sans-serif)",
          fontSize: "0.6875rem", letterSpacing: "0.18em",
          textTransform: "uppercase", color: "rgba(200,169,110,0.6)",
          display: "block", marginBottom: "3rem",
        }}>
          Desde 1991
        </span>

        {/* Linhas — line reveal */}
        <div ref={linesRef} style={{ marginBottom: "4rem" }}>
          {LINHAS.map((linha, i) => (
            <div key={i} style={{ overflow: "hidden", lineHeight: 1.0 }}>
              <p
                className="closing-sobre-line"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 300,
                  fontSize: "clamp(3rem, 7vw, 8rem)",
                  lineHeight: 1.05, letterSpacing: "-0.02em",
                  color: linha.color,
                  display: "block",
                  opacity: 0, transform: "translateY(105%)",
                }}
              >
                {linha.text}
              </p>
            </div>
          ))}
        </div>

        {/* Rodapé */}
        <div
          ref={bottomRef}
          style={{
            paddingTop: "2rem",
            borderTop: "1px solid rgba(200,169,110,0.15)",
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
            opacity: 0,
          }}
        >
          <Link
            href="/historia"
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.75rem", fontWeight: 500,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "#C8A96E",
              borderBottom: "1px solid rgba(200,169,110,0.4)",
              paddingBottom: "2px",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Conheça a história do chocolate →
          </Link>

          <p style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.75rem", fontWeight: 300,
            color: "rgba(245,240,232,0.2)",
            letterSpacing: "0.04em",
          }}>
            Campos do Jordão · São Paulo · Brasil
          </p>
        </div>
      </div>
    </section>
  );
}
