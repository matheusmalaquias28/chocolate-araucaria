"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Pontos do mapa (viewBox 0 0 600 280)
// Tenochtitlán (México) → Sevilha (Espanha) → Paris (França)
const ROUTE_PATH = "M 90,185 C 160,60 260,60 340,145 L 395,95";
const TOTAL_LENGTH = 480; // estimativa do comprimento total do path

export function CortezSection() {
  const sectionRef    = useRef<HTMLElement>(null);
  const textRef       = useRef<HTMLDivElement>(null);
  const videoWrapRef  = useRef<HTMLDivElement>(null);
  const videoRef      = useRef<HTMLVideoElement>(null);
  const hasPlayedRef  = useRef(false);
  const routeRef      = useRef<SVGPathElement>(null);
  const mapGroupRef   = useRef<SVGGElement>(null);

  useEffect(() => {
    const section   = sectionRef.current;
    const text      = textRef.current;
    const videoWrap = videoWrapRef.current;
    const route     = routeRef.current;
    const mapGroup  = mapGroupRef.current;
    if (!section || !text || !videoWrap || !route || !mapGroup) return;

    const ctx = gsap.context(() => {
      // Calcula o comprimento real
      const pathLen = route.getTotalLength?.() ?? TOTAL_LENGTH;

      // Estado inicial: linha invisível
      gsap.set(route, {
        strokeDasharray: pathLen,
        strokeDashoffset: pathLen,
      });

      // Texto entra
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

      // Mapa e pontos entram — centro do viewBox 600×280
      gsap.fromTo(mapGroup,
        { opacity: 0, scale: 0.88, svgOrigin: "300 140" },
        {
          opacity: 1,
          scale: 1,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 65%", once: true },
        }
      );

      // Linha se desenha com scrub
      gsap.to(route, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
          end: "bottom 60%",
          scrub: 1.2,
        },
      });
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
      className="cortez-section"
      style={{
        backgroundColor: "#2A1800",
        padding: "clamp(5rem, 10vw, 12rem) clamp(1.5rem, 5vw, 6rem)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        <div
          className="cortez-top-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(2rem, 5vw, 4rem)",
            alignItems: "start",
            marginBottom: "5rem",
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
              1519 — Hernando Cortez
            </span>

            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 300, fontSize: "clamp(2.5rem, 4vw, 5rem)",
              lineHeight: 1.05, letterSpacing: "-0.01em",
              color: "#F5F0E8", marginBottom: "2rem",
            }}>
              O conquistador que foi conquistado pelo cacau.
            </h2>

            <p style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontWeight: 300, fontSize: "clamp(1rem, 1.3vw, 1.1rem)",
              lineHeight: 1.8, color: "rgba(245,240,232,0.65)",
              marginBottom: "2.5rem",
            }}>
              Em 1519, ao encontrar Montezuma II, último imperador Asteca, Hernando
              Cortez provou pela primeira vez o Cacahuatt — uma bebida densa e amarga,
              preparada com amêndoas fermentadas. Encantado, levou o segredo para a
              Espanha. A nobreza europeia provou. E nunca mais esqueceu.
            </p>

            <blockquote style={{
              borderLeft: "2px solid #C8A96E",
              paddingLeft: "1.5rem", margin: 0,
            }}>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic", fontWeight: 300,
                fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)",
                lineHeight: 1.5, color: "rgba(245,240,232,0.8)",
              }}>
                "Era considerada uma bebida rústica e bárbara — mas ninguém conseguia
                parar de bebê-la."
              </p>
            </blockquote>
          </div>

          {/* Vídeo — direita (mesmo padrão Van Houten) */}
          <div
            ref={videoWrapRef}
            style={{
              position: "sticky",
              top: "6rem",
              width: "100%",
              height: "100%",
              maxWidth: "380px",
              marginLeft: "auto",
              borderRadius: "4px",
              overflow: "hidden",
              border: "1px solid rgba(200, 169, 110, 0.25)",
              aspectRatio: "4 / 3",
              backgroundColor: "#1C0F00",
            }}
          >
            <video
              ref={videoRef}
              src="/videos/hern.mp4"
              muted
              playsInline
              preload="none"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              aria-label="Hernán Cortés e o cacau"
            />
          </div>
        </div>

        {/* Mapa SVG — centralizado e em escala maior */}
        <div
          className="cortez-map-wrap"
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            marginTop: "clamp(0.5rem, 2vw, 1.5rem)",
          }}
        >
        <svg
          className="cortez-map-svg"
          viewBox="0 0 600 280"
          preserveAspectRatio="xMidYMid meet"
          aria-label="Rota do cacau: Tenochtitlán → Sevilha → Paris"
          style={{
            width: "100%",
            maxWidth: "min(100%, 1100px)",
            height: "auto",
            display: "block",
          }}
        >
          <g ref={mapGroupRef} style={{ opacity: 0 }}>
            {/* Continentes simplificados — shapes decorativos */}
            {/* América Central */}
            <ellipse cx="90" cy="200" rx="52" ry="32" fill="rgba(200,169,110,0.06)" stroke="rgba(200,169,110,0.15)" strokeWidth="0.5" />
            {/* Europa */}
            <ellipse cx="375" cy="110" rx="70" ry="48" fill="rgba(200,169,110,0.06)" stroke="rgba(200,169,110,0.15)" strokeWidth="0.5" />
            {/* Oceano (linha decorativa) */}
            {[190, 220, 250, 280].map((x) => (
              <line key={x} x1={x} y1="80" x2={x} y2="210"
                stroke="rgba(200,169,110,0.05)" strokeWidth="0.5" strokeDasharray="4 6" />
            ))}

            {/* Linha da rota */}
            <path
              ref={routeRef}
              d={ROUTE_PATH}
              fill="none"
              stroke="#C8A96E"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Ponto 1 — Tenochtitlán */}
            <circle cx="90" cy="185" r="4" fill="#C8A96E" />
            <circle cx="90" cy="185" r="8" fill="none" stroke="#C8A96E" strokeWidth="0.5" opacity="0.5" />
            <text x="90" y="175" textAnchor="middle"
              fontFamily="var(--font-inter, sans-serif)" fontSize="10"
              fill="rgba(200,169,110,0.7)" letterSpacing="0.1em">
              TENOCHTITLÁN
            </text>

            {/* Ponto 2 — Sevilha */}
            <circle cx="340" cy="145" r="4" fill="#C8A96E" />
            <circle cx="340" cy="145" r="8" fill="none" stroke="#C8A96E" strokeWidth="0.5" opacity="0.5" />
            <text x="340" y="165" textAnchor="middle"
              fontFamily="var(--font-inter, sans-serif)" fontSize="10"
              fill="rgba(200,169,110,0.7)" letterSpacing="0.1em">
              SEVILHA
            </text>

            {/* Ponto 3 — Paris */}
            <circle cx="395" cy="95" r="4" fill="#C8A96E" />
            <circle cx="395" cy="95" r="8" fill="none" stroke="#C8A96E" strokeWidth="0.5" opacity="0.5" />
            <text x="395" y="85" textAnchor="middle"
              fontFamily="var(--font-inter, sans-serif)" fontSize="10"
              fill="rgba(200,169,110,0.7)" letterSpacing="0.1em">
              PARIS
            </text>

            {/* Rótulo "1519" */}
            <text x="215" y="72" textAnchor="middle"
              fontFamily="var(--font-inter, sans-serif)" fontSize="11"
              fill="rgba(200,169,110,0.4)" letterSpacing="0.18em">
              1519
            </text>
          </g>
        </svg>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cortez-top-grid {
            grid-template-columns: 1fr !important;
          }
          .cortez-top-grid > div:last-child {
            position: relative !important;
            top: auto !important;
            max-width: 100% !important;
            margin-left: 0 !important;
          }
        }
        @media (max-width: 768px) {
          .cortez-section {
            overflow-x: hidden;
          }
          .cortez-map-wrap {
            width: 100vw;
            max-width: 100vw;
            margin-left: calc(50% - 50vw);
            margin-right: calc(50% - 50vw);
            display: flex;
            justify-content: center;
            align-items: center;
            padding-left: env(safe-area-inset-left, 0);
            padding-right: env(safe-area-inset-right, 0);
            box-sizing: border-box;
          }
          .cortez-map-svg {
            max-width: 100% !important;
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}
