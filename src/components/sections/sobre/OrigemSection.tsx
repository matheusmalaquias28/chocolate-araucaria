"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const BLUR_URL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwADhQGAWjR9awAAAABJRU5ErkJggg==";

const FACHADA_SRC = `/images/sobre/${encodeURIComponent("img-fachada-chocolate-araucaria (1).jpg")}`;

/** Dimensões nativas do arquivo (px) — mantém proporção exata */
const FACHADA_WIDTH = 1284;
const FACHADA_HEIGHT = 1272;

export function OrigemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const imgInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section  = sectionRef.current;
    const text     = textRef.current;
    const imgWrap  = imgWrapRef.current;
    const imgInner = imgInnerRef.current;
    if (!section || !text || !imgWrap || !imgInner) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(text,
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        }
      );

      gsap.fromTo(imgWrap,
        { opacity: 0, x: 40 },
        {
          opacity: 1, x: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        }
      );

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(imgInner, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: section, start: "top bottom", end: "bottom top", scrub: 1,
          },
        });
      });
      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundColor: "#F5F0E8",
        padding: "clamp(5rem, 10vw, 12rem) clamp(1.5rem, 5vw, 6rem)",
      }}
    >
      <div
        className="origem-grid"
        style={{
          maxWidth: "1200px", margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(3rem, 6vw, 8rem)",
          alignItems: "center",
        }}
      >
        {/* Texto */}
        <div ref={textRef}>
          <span style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem", letterSpacing: "0.18em",
            textTransform: "uppercase", color: "#C8A96E",
            display: "block", marginBottom: "1.5rem",
          }}>
            01 — Origem
          </span>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300, fontSize: "clamp(2.5rem, 4vw, 5rem)",
            lineHeight: 1.05, letterSpacing: "-0.01em",
            color: "#3D1C02", marginBottom: "2rem",
          }}>
            Campos do Jordão não foi um acaso. Foi uma escolha.
          </h2>

          <p style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontWeight: 300, fontSize: "clamp(1rem, 1.3vw, 1.1rem)",
            lineHeight: 1.8, color: "#5C3620", marginBottom: "2.5rem",
          }}>
            Em 1991, em meio às montanhas de São Paulo, nasceu a Chocolate
            Araucária. O clima frio, a vocação turística da cidade e o encanto
            natural das araucárias criaram as condições perfeitas para o que
            viria a ser uma das referências em chocolate artesanal do Brasil.
          </p>

          <blockquote style={{
            borderLeft: "2px solid #C8A96E",
            paddingLeft: "1.5rem", margin: 0,
          }}>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic", fontWeight: 300,
              fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)",
              lineHeight: 1.5, color: "#3D1C02",
            }}>
              "Seguindo a tradição propiciada pelo clima frio da cidade."
            </p>
          </blockquote>
        </div>

        {/* Imagem — proporção nativa (1284×1272); largura fluida, altura automática */}
        <div
          ref={imgWrapRef}
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "min(100%, 640px)",
            marginLeft: "auto",
            borderRadius: "4px",
            overflow: "hidden",
            border: "1px solid rgba(200, 169, 110, 0.2)",
          }}
        >
          <div ref={imgInnerRef} style={{ lineHeight: 0 }}>
            <Image
              src={FACHADA_SRC}
              alt="Fachada da fábrica e loja Chocolate Araucária"
              width={FACHADA_WIDTH}
              height={FACHADA_HEIGHT}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
              placeholder="blur"
              blurDataURL={BLUR_URL}
              sizes="(max-width: 768px) 100vw, min(640px, 50vw)"
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .origem-grid { grid-template-columns: 1fr !important; }
          .origem-grid > div:last-child {
            max-width: 100% !important;
            margin-left: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
