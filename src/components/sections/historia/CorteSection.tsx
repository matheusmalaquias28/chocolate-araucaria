"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const QUOTE_LINES = ['"A bebida da corte francesa."'];

export function CorteSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const labelRef    = useRef<HTMLElement>(null);
  const quoteRef    = useRef<HTMLDivElement>(null);
  const textRef     = useRef<HTMLDivElement>(null);
  const attributeRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section   = sectionRef.current;
    const label     = labelRef.current;
    const quote     = quoteRef.current;
    const text      = textRef.current;
    const attribute = attributeRef.current;
    if (!section || !label || !quote || !text || !attribute) return;

    const ctx = gsap.context(() => {
      const lineEls = quote.querySelectorAll(".quote-line");

      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: "top 65%", once: true },
      });

      tl.fromTo(label,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
      );

      // Line reveal nas linhas da citação
      tl.fromTo(lineEls,
        { y: "110%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 1.1, stagger: 0.18, ease: "power4.out" },
        "-=0.2"
      );

      tl.fromTo(attribute,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
        "-=0.4"
      );

      tl.fromTo(text,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
        "-=0.3"
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundColor: "#EDE5D6",
        padding: "clamp(5rem, 10vw, 12rem) clamp(1.5rem, 5vw, 6rem)",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>

        <span
          ref={labelRef}
          style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem", letterSpacing: "0.18em",
            textTransform: "uppercase", color: "#C8A96E",
            display: "block", marginBottom: "3rem", opacity: 0,
            textAlign: "center",
            width: "100%",
          }}
        >
          1615 — A bebida da corte
        </span>

        <h2
          className="corte-main-title"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: "clamp(2rem, 3.5vw, 4rem)",
            lineHeight: 1.1,
            color: "#3D1C02",
            marginBottom: "4rem",
            textAlign: "center",
            width: "100%",
          }}
        >
          A rainha declarou.{" "}
          <br className="corte-main-title__break" />
          A Europa rendeu-se.
        </h2>

        <style jsx>{`
          .corte-main-title__break {
            display: none;
          }
          @media (max-width: 768px) {
            .corte-main-title__break {
              display: block;
            }
          }
        `}</style>

        {/* Citação grande centralizada — line reveal */}
        <div
          style={{
            textAlign: "center",
            width: "min(100%, 920px)",
            margin: "0 auto 2rem",
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <div ref={quoteRef}>
            {QUOTE_LINES.map((line, i) => (
              <div key={i} style={{ overflow: "hidden", lineHeight: 1.05 }}>
                <p
                  className="quote-line"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontStyle: "italic", fontWeight: 300,
                    fontSize: "clamp(1.35rem, 3.8vw, 3rem)",
                    color: "#3D1C02", display: "block",
                    opacity: 0, transform: "translateY(110%)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {line}
                </p>
              </div>
            ))}
          </div>
          <p
            ref={attributeRef}
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.6875rem", letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(61,28,2,0.4)",
              marginTop: "1.5rem", opacity: 0,
            }}
          >
            — Rainha Anne, 1615
          </p>
        </div>

        {/* Divisor */}
        <div style={{
          width: "1px", height: "60px",
          backgroundColor: "rgba(200,169,110,0.35)",
          margin: "3rem auto",
        }} />

        {/* Texto em coluna estreita */}
        <div
          ref={textRef}
          style={{ maxWidth: "560px", margin: "0 auto", opacity: 0 }}
        >
          <p style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontWeight: 300, fontSize: "clamp(1rem, 1.3vw, 1.1rem)",
            lineHeight: 1.8, color: "#5C3620", textAlign: "center",
          }}>
            Em 1615, a rainha Anne da França declarou publicamente o chocolate como
            a bebida da corte francesa. O que era segredo virou obsessão. As casas
            de chocolate proliferaram por toda a Europa. Em Londres, no século XVIII,
            eram tão famosas quanto os pubs.
          </p>
        </div>
      </div>
    </section>
  );
}
