"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Image from "next/image";

const BLUR_URL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwADhQGAWjR9awAAAABJRU5ErkJggg==";

gsap.registerPlugin(ScrollTrigger);

export function VisiteSection() {
  const sectionRef   = useRef<HTMLElement>(null);
  const textRef      = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const imgWrapRef   = useRef<HTMLDivElement>(null);
  const imgInnerRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section   = sectionRef.current;
    const text      = textRef.current;
    const videoWrap = videoWrapRef.current;
    if (!section || !text || !videoWrap) return;

    const imgWrap  = imgWrapRef.current;
    const imgInner = imgInnerRef.current;

    const ctx = gsap.context(() => {
      // Texto entra
      gsap.fromTo(text,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        }
      );

      // Imagem grande: reveal de baixo para cima + parallax
      if (imgWrap && imgInner) {
        gsap.fromTo(imgWrap,
          { clipPath: "inset(100% 0 0 0)" },
          {
            clipPath: "inset(0% 0 0 0)",
            duration: 1.2, ease: "power3.out",
            scrollTrigger: { trigger: imgWrap, start: "top 85%", once: true },
          }
        );
        const mm = gsap.matchMedia();
        mm.add("(min-width: 768px)", () => {
          gsap.to(imgInner, {
            yPercent: -12,
            ease: "none",
            scrollTrigger: { trigger: imgWrap, start: "top bottom", end: "bottom top", scrub: 1 },
          });
        });
        return () => mm.revert();
      }

      // Vídeo: clip-path circle expande com scrub
      gsap.fromTo(videoWrap,
        { clipPath: "circle(0% at 50% 50%)" },
        {
          clipPath: "circle(75% at 50% 50%)",
          ease: "none",
          scrollTrigger: {
            trigger: videoWrap,
            start: "top 60%",
            end: "bottom 30%",
            scrub: 1,
          },
        }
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
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Texto */}
        <div ref={textRef} style={{ maxWidth: "640px", marginBottom: "3rem", opacity: 0 }}>
          <span style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem", letterSpacing: "0.18em",
            textTransform: "uppercase", color: "#C8A96E",
            display: "block", marginBottom: "1.5rem",
          }}>
            04 — Visite
          </span>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300, fontSize: "clamp(2.5rem, 4vw, 5rem)",
            lineHeight: 1.05, letterSpacing: "-0.01em",
            color: "#3D1C02", marginBottom: "2rem",
          }}>
            A fábrica está sempre aberta para você.
          </h2>

          <p style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontWeight: 300, fontSize: "clamp(1rem, 1.3vw, 1.1rem)",
            lineHeight: 1.8, color: "#5C3620",
          }}>
            Nossa loja recebe visitantes todos os dias. Você pode ver a equipe
            trabalhando através dos vidros, explorar o espaço cultural e
            entender como o chocolate é feito — da amêndoa à barra.
          </p>
        </div>

        {/* Vídeo com clip-path circle */}
        <div
          ref={videoWrapRef}
          style={{
            width: "100%",
            height: "clamp(300px, 50vw, 560px)",
            borderRadius: "8px",
            overflow: "hidden",
            position: "relative",
            marginBottom: "2.5rem",
          }}
        >
          <video
            src="/videos/video-fabrica-araucaria-3.mp4"
            autoPlay
            muted
            loop
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            aria-label="Visita à fábrica Chocolate Araucária"
          />
        </div>

        {/* CTA */}
        <Link
          href="/#cidade"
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
          Saiba como chegar →
        </Link>
      </div>

      {/* Imagem grande full-width abaixo do container */}
      <div
        ref={imgWrapRef}
        style={{
          marginTop: "clamp(4rem, 8vw, 8rem)",
          width: "100%",
          height: "clamp(480px, 65vw, 780px)",
          overflow: "hidden",
          borderRadius: "6px",
        }}
      >
        <div
          ref={imgInnerRef}
          style={{ position: "relative", width: "100%", height: "120%" }}
        >
          <Image
            src="/images/sobre/fabrica-2.jpg"
            alt="Fábrica Chocolate Araucária"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            placeholder="blur"
            blurDataURL={BLUR_URL}
            sizes="100vw"
          />
        </div>
      </div>
    </section>
  );
}
