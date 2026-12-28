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
    maps: "https://maps.app.goo.gl/o8SYPpEbVoyP6hKZ6",
    waze: "https://ul.waze.com/ul?place=ChIJiy12SDWIzJQRFH90ynKn5aw&ll=-22.72719440%2C-45.58302980&navigate=yes&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location",
    img: "/images/sobre/img-fachada-chocolate-araucaria (1).jpg",
  },
  {
    id: "portal",
    nome: "LOJA DO PORTAL",
    endereco: "Rua Santa Tereza, 95",
    bairro: "Vila Isabela - Campos do Jordão, SP",
    instagram: "@chocolatearaucaria",
    instagramUrl: "https://instagram.com/chocolatearaucaria",
    maps: "https://maps.app.goo.gl/dScdJuFeEsCBVAvj7",
    waze: "https://ul.waze.com/ul?venue_id=206046756.2060402028.5110232&overview=yes&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location",
    img: "/images/chocolate-araucaria-loja-portal.webp",
  },
  {
    id: "monges",
    nome: "LOJA DE SANTO A. DO PINHAL",
    endereco: "Av. Ministro Nelson Hungria, 475",
    bairro: "Centro - Santo Antonio do Pinhal, SP",
    instagram: "@chocolatearaucaria",
    instagramUrl: "https://instagram.com/chocolatearaucaria",
    maps: "https://maps.app.goo.gl/JhMqSqDYXRppHJpj7",
    waze: "https://ul.waze.com/ul?place=ChIJRwl0FABhzJQRiFwhHfWmug8&ll=-22.82519490%2C-45.66675420&navigate=yes&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location",
    img: "/images/chocolate-araucaria-loja-santo-antonio.webp",
    imgPosition: "center top",
  },
];

function LojaCard({ loja, index }: { loja: typeof LOJAS[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef  = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    gsap.to(imgRef.current, { scale: 1.05, duration: 0.6, ease: "power3.out" });
    gsap.to(cardRef.current, { y: -6, duration: 0.4, ease: "power3.out" });
  };

  const handleMouseLeave = () => {
    gsap.to(imgRef.current, { scale: 1, duration: 0.6, ease: "power3.inOut" });
    gsap.to(cardRef.current, { y: 0, duration: 0.4, ease: "power3.inOut" });
  };

  const navBtnStyle: React.CSSProperties = {
    width: 32, height: 32,
    backgroundColor: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(8px)",
    borderRadius: "50%",
    border: "1px solid rgba(255,255,255,0.25)",
    display: "flex", alignItems: "center", justifyContent: "center",
    textDecoration: "none",
    transition: "background-color 0.2s",
    flexShrink: 0,
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        display: "block",
        position: "relative",
        height: "clamp(380px, 50vw, 520px)",
        borderRadius: "6px",
        overflow: "hidden",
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
          style={{ objectFit: "cover", objectPosition: loja.imgPosition ?? "center" }}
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

        {/* Ícones de navegação — Waze e Google Maps */}
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.875rem" }}>
          <a
            href={loja.waze}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${loja.nome} no Waze`}
            title="Abrir no Waze"
            style={navBtnStyle}
          >
            <img src="/images/waze-icon.svg" alt="Waze" width={20} height={20} style={{ display: "block" }} />
          </a>
          <a
            href={loja.maps}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${loja.nome} no Google Maps`}
            title="Abrir no Google Maps"
            style={navBtnStyle}
          >
            <img src="/images/google-maps-icon.png" alt="Google Maps" width={20} height={20} style={{ display: "block" }} />
          </a>
        </div>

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
    </div>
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

      gsap.fromTo(cards.querySelectorAll(":scope > div"),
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
