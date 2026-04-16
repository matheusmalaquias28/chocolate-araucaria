"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger, SplitText);

const BLUR_URL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwADhQGAWjR9awAAAABJRU5ErkJggg==";

const HERO_BG_SRC = `/images/sobre/${encodeURIComponent("bg-hero-historia (1).jpg")}`;

// Araucárias: [x%, escala, opacidade]
const TREES = [
  { x: 4,  scale: 0.55, opacity: 0.18 },
  { x: 14, scale: 0.80, opacity: 0.25 },
  { x: 26, scale: 1.10, opacity: 0.30 },
  { x: 78, scale: 0.95, opacity: 0.22 },
  { x: 90, scale: 0.65, opacity: 0.16 },
];

function Araucaria({ x, scale, opacity }: { x: number; scale: number; opacity: number }) {
  const w = 120 * scale;
  const h = 280 * scale;
  return (
    <svg
      viewBox="0 0 200 400"
      aria-hidden="true"
      style={{
        position: "absolute",
        bottom: 0,
        left: `${x}%`,
        width: w,
        height: h,
        fill: "#F5F0E8",
        opacity,
        pointerEvents: "none",
        transform: "translateX(-50%)",
      }}
    >
      <polygon points="100,10 60,120 88,120 58,200 86,200 50,300 150,300 114,200 142,200 112,120 140,120" />
      <rect x="93" y="300" width="14" height="100" />
    </svg>
  );
}

export function HeroSobre() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef      = useRef<HTMLDivElement>(null);
  const labelRef   = useRef<HTMLParagraphElement>(null);
  const titleRef   = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg      = bgRef.current;
    const label   = labelRef.current;
    const title   = titleRef.current;
    if (!section || !bg || !label || !title) return;

    const ctx = gsap.context(() => {
      const split = new SplitText(title, { type: "words,lines" });

      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(label,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );

      tl.fromTo(split.words,
        { y: "120%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 1.2, stagger: 0.07, ease: "power4.out" },
        "-=0.4"
      );

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(bg, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1,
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
        position: "relative",
        height: "min(88svh, 880px)",
        minHeight: "520px",
        backgroundColor: "#1C0F00",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      {/* Fundo */}
      <div
        ref={bgRef}
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
      >
        <Image
          src={HERO_BG_SRC}
          alt="Fachada histórica Chocolate Araucária"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center center" }}
          placeholder="blur"
          blurDataURL={BLUR_URL}
          priority
        />
      </div>

      {/* Overlay */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1,
        background: "linear-gradient(to bottom, rgba(28,15,0,0.2) 0%, rgba(28,15,0,0.55) 50%, rgba(28,15,0,0.95) 100%)",
      }} />

      {/* Araucárias SVG no foreground */}
      <div style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none" }}>
        {TREES.map((t, i) => <Araucaria key={i} {...t} />)}
      </div>

      {/* Conteúdo */}
      <div style={{
        position: "relative", zIndex: 3,
        padding: "0 clamp(1.5rem, 5vw, 6rem) clamp(4rem, 8vw, 7rem)",
        maxWidth: "1440px", width: "100%",
      }}>
        <p
          ref={labelRef}
          style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem", fontWeight: 400,
            letterSpacing: "0.18em", textTransform: "uppercase",
            color: "#C8A96E", marginBottom: "1.5rem", opacity: 0,
          }}
        >
          Sobre nós
        </p>

        <h1
          ref={titleRef}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: "clamp(3.5rem, 8vw, 9rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: "#F5F0E8",
            maxWidth: "none",
          }}
        >
          <span style={{ display: "block" }}>Uma cidade.</span>
          <span style={{ display: "block" }}>Uma tradição.</span>
          <span style={{ display: "block" }}>Um chocolate.</span>
        </h1>
      </div>

      <p
        style={{
          position: "absolute",
          right: "clamp(1.5rem, 5vw, 6rem)",
          bottom: "clamp(1rem, 3vw, 2rem)",
          zIndex: 4,
          margin: 0,
          maxWidth: "min(18rem, calc(100vw - 3rem))",
          fontFamily: "var(--font-inter, sans-serif)",
          fontSize: "0.625rem",
          fontWeight: 400,
          lineHeight: 1.45,
          letterSpacing: "0.02em",
          color: "rgba(245, 240, 232, 0.45)",
          textAlign: "right",
        }}
      >
        Imagem original, melhorada com IA de como tudo começou.
      </p>
    </section>
  );
}
