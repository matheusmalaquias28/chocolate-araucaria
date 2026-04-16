"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const COUNTERS = [
  { valor: 35, sufixo: "+", label: "anos de história" },
  { valor: 8,  sufixo: "+", label: "estados atendidos" },
  { valor: 2,  sufixo: "",  label: "lojas em Campos do Jordão" },
];

export function NumerosSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const titleRef    = useRef<HTMLDivElement>(null);
  const cardsRef    = useRef<HTMLDivElement[]>([]);
  const numRefs     = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const title   = titleRef.current;
    if (!section || !title) return;

    const cards = cardsRef.current.filter(Boolean);

    const ctx = gsap.context(() => {
      // Título
      gsap.fromTo(title,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        }
      );

      // Cards entram com stagger
      gsap.fromTo(cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 70%", once: true },
        }
      );

      // Animação dos números
      COUNTERS.forEach((counter, i) => {
        const el = numRefs.current[i];
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: counter.valor,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = Math.round(obj.val) + counter.sufixo;
          },
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            once: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundColor: "#1C0F00",
        padding: "clamp(5rem, 10vw, 12rem) clamp(1.5rem, 5vw, 6rem)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Título */}
        <div ref={titleRef} style={{ marginBottom: "4rem", opacity: 0 }}>
          <span style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem", letterSpacing: "0.18em",
            textTransform: "uppercase", color: "rgba(200,169,110,0.6)",
            display: "block", marginBottom: "1.5rem",
          }}>
            02 — Alcance
          </span>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300, fontSize: "clamp(2rem, 4vw, 4rem)",
            lineHeight: 1.1, color: "#F5F0E8",
          }}>
            Mais de 30 anos. Sete estados. Um propósito.
          </h2>
        </div>

        {/* Contadores */}
        <div
          className="numeros-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "clamp(2rem, 4vw, 4rem)",
            marginBottom: "3rem",
          }}
        >
          {COUNTERS.map((c, i) => (
            <div
              key={i}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              style={{ opacity: 0 }}
            >
              <span
                ref={(el) => { if (el) numRefs.current[i] = el; }}
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 300,
                  fontSize: "clamp(5rem, 10vw, 9rem)",
                  lineHeight: 1, color: "#C8A96E",
                  display: "block",
                }}
              >
                0{c.sufixo}
              </span>
              <span style={{
                fontFamily: "var(--font-inter, sans-serif)",
                fontSize: "0.6875rem", letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(245,240,232,0.5)",
                display: "block", marginTop: "0.75rem",
              }}>
                {c.label}
              </span>
            </div>
          ))}
        </div>

        {/* Linha + estados */}
        <div style={{
          borderTop: "1px solid rgba(200,169,110,0.15)",
          paddingTop: "2rem",
        }}>
          <p style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.8125rem", fontWeight: 300,
            color: "rgba(245,240,232,0.4)",
            lineHeight: 1.8,
          }}>
            Rio de Janeiro · São Paulo · Minas Gerais · Goiás · Ceará · Piauí · Bahia · Paraná
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .numeros-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
