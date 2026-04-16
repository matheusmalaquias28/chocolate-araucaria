"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const BLUR_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI6QAAAABJRU5ErkJggg==";

export function MaiasSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const imgRef     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text    = textRef.current;
    const imgWrap = imgWrapRef.current;
    const img     = imgRef.current;
    if (!section || !text || !imgWrap || !img) return;

    const ctx = gsap.context(() => {
      // Texto vem da esquerda
      gsap.fromTo(text,
        { opacity: 0, x: -50 },
        {
          opacity: 1, x: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        }
      );

      // Imagem vem da direita
      gsap.fromTo(imgWrap,
        { opacity: 0, x: 50 },
        {
          opacity: 1, x: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        }
      );

      // Parallax na imagem
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(img, {
          yPercent: -20,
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
      <div style={{
        maxWidth: "1200px", margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "clamp(3rem, 6vw, 8rem)",
        alignItems: "center",
      }}
      className="maias-grid"
      >
        {/* Texto — esquerda */}
        <div ref={textRef}>
          <span style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem", letterSpacing: "0.18em",
            textTransform: "uppercase", color: "#C8A96E",
            display: "block", marginBottom: "1.5rem",
          }}>
            2000 a.C. — Os Maias
          </span>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300, fontSize: "clamp(2.5rem, 4vw, 5rem)",
            lineHeight: 1.05, letterSpacing: "-0.01em",
            color: "#3D1C02", marginBottom: "2rem",
          }}>
            A amêndoa que os deuses adoravam.
          </h2>

          <p style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontWeight: 300, fontSize: "clamp(1rem, 1.3vw, 1.1rem)",
            lineHeight: 1.8, color: "#5C3620",
            marginBottom: "2.5rem",
          }}>
            Os Maias cultivavam o cacaueiro há mais de dois mil anos e veneravam
            suas amêndoas como objetos sagrados — moeda, oferenda, alimento dos
            eleitos. O cacau não era simplesmente um fruto: era um ídolo.
          </p>

          {/* Citação */}
          <blockquote style={{
            borderLeft: "2px solid #C8A96E",
            paddingLeft: "1.5rem",
            margin: 0,
          }}>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic", fontWeight: 300,
              fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)",
              lineHeight: 1.5, color: "#3D1C02",
            }}>
              "Tratavam as amêndoas de cacau como um tesouro inestimável."
            </p>
          </blockquote>
        </div>

        {/* Imagem — direita */}
        <div
          ref={imgWrapRef}
          style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: "4px",
            aspectRatio: "4/5",
            backgroundColor: "transparent",
          }}
        >
          <div ref={imgRef} style={{ position: "absolute", inset: "-15% 0", height: "130%" }}>
            <Image
              src="/sementes-cacau.png"
              alt="Sementes de cacau"
              fill
              style={{
                objectFit: "contain",
                objectPosition: "center",
                mixBlendMode: "screen",
              }}
              placeholder="blur"
              blurDataURL={BLUR_URL}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .maias-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
