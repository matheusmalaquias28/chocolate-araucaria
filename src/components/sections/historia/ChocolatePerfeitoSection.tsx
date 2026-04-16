"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_ITEMS = [
  {
    year: "1876",
    name: "Daniel Peter",
    description: "Tentativas com leite",
  },
  {
    year: "1877",
    name: "Peter + Nestlé",
    description: "Nasce o chocolate ao leite",
  },
  {
    year: "1879",
    name: "Rodolphe Lindt",
    description: "A conchagem e a textura perfeita",
  },
];

export function ChocolatePerfeitoSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const textRef     = useRef<HTMLDivElement>(null);
  const videoRef    = useRef<HTMLVideoElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const hasPlayedRef = useRef(false);
  const cardsRef    = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const text    = textRef.current;
    const videoWrap = videoWrapRef.current;
    if (!section || !text || !videoWrap) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    const ctx = gsap.context(() => {
      gsap.fromTo(text,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        }
      );

      gsap.fromTo(videoWrap,
        { opacity: 0, x: 40 },
        {
          opacity: 1, x: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        }
      );

      // Cards da timeline entram da esquerda para direita com stagger
      gsap.fromTo(cards,
        { opacity: 0, x: 40 },
        {
          opacity: 1, x: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 60%", once: true },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || hasPlayedRef.current) continue;
          hasPlayedRef.current = true;
          io.disconnect();
          video.load();
          void video.play().catch(() => {});
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.2 }
    );
    io.observe(section);
    return () => io.disconnect();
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
        className="chocolate-perfeito-grid"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(2rem, 5vw, 4rem)",
          alignItems: "start",
        }}
      >
        <div>
        {/* Texto */}
        <div ref={textRef} style={{ maxWidth: "640px", marginBottom: "5rem", opacity: 0 }}>
          <span style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem", letterSpacing: "0.18em",
            textTransform: "uppercase", color: "#C8A96E",
            display: "block", marginBottom: "1.5rem",
          }}>
            1876–1879 — O chocolate que conhecemos
          </span>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300, fontSize: "clamp(2.5rem, 4vw, 5rem)",
            lineHeight: 1.05, letterSpacing: "-0.01em",
            color: "#3D1C02", marginBottom: "2rem",
          }}>
            Oito anos de tentativas. Uma parceria. A perfeição.
          </h2>

          <p style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontWeight: 300, fontSize: "clamp(1rem, 1.3vw, 1.1rem)",
            lineHeight: 1.8, color: "#5C3620", marginBottom: "2.5rem",
          }}>
            Daniel Peter tentou por oito anos adicionar leite ao chocolate — sem
            sucesso, até encontrar Henry Nestlé. Juntos, usaram leite condensado e
            criaram o chocolate ao leite. Em 1879, Rodolphe Lindt adicionou manteiga
            de cacau de volta à massa, inventando a conchagem: o processo que dá ao
            chocolate aquela textura que derrete na boca.
          </p>

          <blockquote style={{ borderLeft: "2px solid #C8A96E", paddingLeft: "1.5rem", margin: 0 }}>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic", fontWeight: 300,
              fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)",
              lineHeight: 1.5, color: "#3D1C02",
            }}>
              "Um produto mais elaborado, que derretia na boca."
            </p>
          </blockquote>
        </div>

        {/* Timeline horizontal */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "clamp(1rem, 3vw, 2rem)",
        }}
        className="timeline-grid"
        >
          {TIMELINE_ITEMS.map((item, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el; }}
              style={{
                border: "0.5px solid rgba(200,169,110,0.4)",
                padding: "clamp(1.5rem, 3vw, 2.5rem)",
                opacity: 0,
              }}
            >
              <span style={{
                fontFamily: "var(--font-inter, sans-serif)",
                fontSize: "0.6875rem", letterSpacing: "0.18em",
                color: "#C8A96E", display: "block", marginBottom: "1rem",
              }}>
                {item.year}
              </span>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 300, fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
                color: "#3D1C02", marginBottom: "0.75rem", lineHeight: 1.2,
              }}>
                {item.name}
              </p>
              <p style={{
                fontFamily: "var(--font-inter, sans-serif)",
                fontWeight: 300, fontSize: "0.875rem",
                lineHeight: 1.6, color: "rgba(61,28,2,0.55)",
              }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
        </div>

        {/* Vídeo — direita */}
        <div
          ref={videoWrapRef}
          className="chocolate-perfeito-video-wrap"
          style={{
            position: "sticky",
            top: "6rem",
            width: "100%",
            height: "40vh",
            maxWidth: "420px",
            marginLeft: "auto",
            borderRadius: "4px",
            overflow: "hidden",
            border: "1px solid rgba(200, 169, 110, 0.25)",
            aspectRatio: "4 / 3",
            backgroundColor: "#EDE5D6",
          }}
        >
          <video
            ref={videoRef}
            src="/videos/journal.mp4"
            muted
            playsInline
            preload="none"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            aria-label="História do chocolate ao leite e da conchagem"
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .chocolate-perfeito-grid {
            grid-template-columns: 1fr !important;
          }
          .chocolate-perfeito-grid > div:last-child {
            position: relative !important;
            top: auto !important;
            max-width: 100% !important;
            margin-left: 0 !important;
          }
          .chocolate-perfeito-video-wrap {
            height: min(58vh, 480px) !important;
            min-height: 300px;
            aspect-ratio: unset !important;
          }
        }
        @media (max-width: 640px) {
          .timeline-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
