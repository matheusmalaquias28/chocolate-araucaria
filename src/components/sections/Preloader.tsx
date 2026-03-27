"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const logo = logoRef.current;
    const tagline = taglineRef.current;
    const progress = progressRef.current;
    const line = lineRef.current;
    if (!container || !logo || !tagline || !progress || !line) return;

    document.body.classList.add("is-loading");

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.classList.remove("is-loading");
      },
    });

    // 1. Linha horizontal cresce
    tl.fromTo(
      line,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.7, ease: "power3.out", transformOrigin: "left" }
    );

    // 2. Logo revela de baixo para cima (clip)
    tl.fromTo(
      logo,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 1.1, ease: "power4.out" },
      "-=0.2"
    );

    // 3. Tagline sobe
    tl.fromTo(
      tagline,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
      "-=0.6"
    );

    // 4. Barra de progresso
    tl.to(
      progress,
      { scaleX: 1, duration: 1.1, ease: "power2.inOut" },
      "-=0.3"
    );

    // 5. Saída — slide para cima
    tl.to(container, {
      yPercent: -100,
      duration: 1.0,
      ease: "power4.inOut",
      delay: 0.25,
    });

    return () => {
      tl.kill();
      document.body.classList.remove("is-loading");
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9000,
        backgroundColor: "#4A2716",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.75rem",
      }}
    >
      {/* Linha decorativa acima da logo */}
      <div
        ref={lineRef}
        style={{
          width: "48px",
          height: "1px",
          backgroundColor: "#AC4C3C",
          transform: "scaleX(0)",
          transformOrigin: "left",
        }}
      />

      {/* Logo */}
      <div
        ref={logoRef}
        style={{
          opacity: 0,
          width: "clamp(200px, 32vw, 320px)",
        }}
      >
        <img
          src="/images/logo-chocolate-araucaria.svg"
          alt="Chocolate Araucária"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            /* converte o fill escuro em creme sobre fundo marrom */
            filter:
              "brightness(0) invert(1) sepia(0.15)",
          }}
        />
      </div>

      {/* Tagline */}
      <span
        ref={taglineRef}
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontWeight: 300,
          fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "rgba(245, 240, 232, 0.45)",
          opacity: 0,
          display: "block",
        }}
      >
        Campos do Jordão &middot; 1991
      </span>

      {/* Barra de progresso */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "2px",
          backgroundColor: "rgba(74, 39, 22, 0.6)",
        }}
      >
        <div
          ref={progressRef}
          style={{
            height: "100%",
            backgroundColor: "#AC4C3C",
            transformOrigin: "left center",
            transform: "scaleX(0)",
          }}
        />
      </div>
    </div>
  );
}
