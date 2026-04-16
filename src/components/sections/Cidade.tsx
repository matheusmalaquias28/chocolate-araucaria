"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const BLUR_URL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI6QAAAABJRU5ErkJggg==";

const LOJAS = [
  {
    id: "araucaria",
    nome: "LOJA DE FÁBRICA E MUSEU",
    endereco: "Rua Amadeu Carletti Jr., 255",
    bairro: "Vila Jaguaribe — Campos do Jordão, SP",
    instagram: "@chocolatearaucaria",
    instagramUrl: "https://instagram.com/chocolatearaucaria",
    maps: "https://share.google/kAwN7khOU5fMXtkFo",
    img: "/images/sobre/img-fachada-chocolate-araucaria (1).jpg",
  },
  {
    id: "portal",
    nome: "LOJA DO PORTAL",
    endereco: "Rua Santa Tereza, 95",
    bairro: "Vila Isabela - Campos do Jordão, SP",
    instagram: "@chocolatearaucaria",
    instagramUrl: "https://instagram.com/chocolatearaucaria",
    maps: "https://share.google/U3mc2NuIWMGhrLo49",
    img: "/images/chocolate-araucaria-loja-portal.webp",
  },
  {
    id: "monges",
    nome: "LOJA DE SANTO A. DO PINHAL",
    endereco: "Av. Ministro Nelson Hungria, 475",
    bairro: "Centro - Santo Antonio do Pinhal, SP",
    instagram: "@chocolatearaucaria",
    instagramUrl: "https://instagram.com/chocolatearaucaria",
    maps: "https://share.google/HmNo2U5Ba7lyQBpHG",
    img: "/images/chocolate-araucaria-santo-antonio.webp",
  },
];

function LojaCard({ loja, index }: { loja: typeof LOJAS[0]; index: number }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imgRef  = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    gsap.to(imgRef.current, { scale: 1.05, duration: 0.6, ease: "power3.out" });
    gsap.to(cardRef.current, { y: -6, duration: 0.4, ease: "power3.out" });
  };

  const handleMouseLeave = () => {
    gsap.to(imgRef.current, { scale: 1, duration: 0.6, ease: "power3.inOut" });
    gsap.to(cardRef.current, { y: 0, duration: 0.4, ease: "power3.inOut" });
  };

  return (
    <a
      ref={cardRef}
      href={loja.maps}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver ${loja.nome} no Google Maps`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        display: "block",
        position: "relative",
        height: "clamp(380px, 50vw, 520px)",
        borderRadius: "6px",
        overflow: "hidden",
        textDecoration: "none",
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      {/* Imagem de fundo */}
      <div
        ref={imgRef}
        style={{
          position: "absolute", inset: 0,
          transformOrigin: "center center",
        }}
      >
        <Image
          src={loja.img}
          alt={loja.nome}
          fill
          style={{ objectFit: "cover" }}
          placeholder="blur"
          blurDataURL={BLUR_URL}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      {/* Overlay gradiente */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(28,15,0,0.08) 30%, rgba(28,15,0,0.82) 100%)",
        zIndex: 1,
      }} />

      {/* Ícone maps — canto superior direito */}
      <div style={{
        position: "absolute", top: "1.25rem", right: "1.25rem", zIndex: 2,
        width: 36, height: 36,
        backgroundColor: "rgba(200,169,110,0.15)",
        backdropFilter: "blur(8px)",
        borderRadius: "50%",
        border: "1px solid rgba(200,169,110,0.3)",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8A96E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      </div>

      {/* Número decorativo */}
      <span style={{
        position: "absolute", top: "1.25rem", left: "1.5rem", zIndex: 2,
        fontFamily: "var(--font-inter, sans-serif)",
        fontSize: "0.6875rem", letterSpacing: "0.18em",
        color: "rgba(200,169,110,0.6)",
        textTransform: "uppercase",
      }}>
        0{index + 1}
      </span>

      {/* Informações — rodapé do card */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 2,
        padding: "1.75rem",
      }}>
        {/* Nome */}
        <h3 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontWeight: 300,
          fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
          color: "#F5F0E8",
          marginBottom: "0.5rem",
          lineHeight: 1.1,
        }}>
          {loja.nome}
        </h3>

        {/* Endereço */}
        <p style={{
          fontFamily: "var(--font-inter, sans-serif)",
          fontWeight: 300,
          fontSize: "0.8125rem",
          color: "rgba(245,240,232,0.65)",
          lineHeight: 1.6,
          marginBottom: "1rem",
        }}>
          {loja.endereco}<br />{loja.bairro}
        </p>

        {/* Divisor */}
        <div style={{
          height: "1px",
          backgroundColor: "rgba(200,169,110,0.2)",
          marginBottom: "0.875rem",
        }} />

        {/* Instagram */}
        <a
          href={loja.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#C8A96E",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
          {loja.instagram}
        </a>
      </div>
    </a>
  );
}

export function Cidade() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef  = useRef<HTMLDivElement>(null);
  const cardsRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header  = headerRef.current;
    const cards   = cardsRef.current;
    if (!section || !header || !cards) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(header,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        }
      );

      gsap.fromTo(cards.querySelectorAll("a"),
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 65%", once: true },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cidade"
      style={{
        backgroundColor: "#EDE5D6",
        padding: "clamp(5rem, 10vw, 12rem) clamp(1.5rem, 5vw, 6rem)",
      }}
    >
      {/* Header */}
      <div ref={headerRef} style={{ marginBottom: "clamp(3rem, 5vw, 5rem)", opacity: 0 }}>
        <span style={{
          fontFamily: "var(--font-inter, sans-serif)",
          fontSize: "0.6875rem", letterSpacing: "0.18em",
          textTransform: "uppercase", color: "#C8A96E",
          display: "block", marginBottom: "1.25rem",
        }}>
          05 — A Cidade
        </span>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontWeight: 300,
          fontSize: "clamp(2.5rem, 5vw, 5.5rem)",
          lineHeight: 1.0, color: "#3D1C02", maxWidth: "20ch",
        }}>
          Campos do Jordão combina com chocolate.
        </h2>
      </div>

      {/* Cards */}
      <div
        ref={cardsRef}
        className="cidade-cards"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "clamp(1rem, 2vw, 1.5rem)",
        }}
      >
        {LOJAS.map((loja, i) => (
          <LojaCard key={loja.id} loja={loja} index={i} />
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cidade-cards { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 901px) and (max-width: 1100px) {
          .cidade-cards { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
