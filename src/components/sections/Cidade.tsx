"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LOJAS = [
  {
    id: "araucaria",
    nome: "Loja Araucária",
    endereco: "Rua Djalma Forjaz, 93 — Centro",
    bairro: "Campos do Jordão, SP",
    horario: "Todos os dias · 9h às 20h",
    maps: "https://maps.google.com/?q=Chocolate+Araucária+Campos+do+Jordão",
    cx: "38%",
    cy: "44%",
  },
  {
    id: "portal",
    nome: "Loja Portal",
    endereco: "Av. Macedo Soares, 510 — Abernéssia",
    bairro: "Campos do Jordão, SP",
    horario: "Todos os dias · 9h às 20h",
    maps: "https://maps.google.com/?q=Chocolate+Araucária+Portal+Campos+do+Jordão",
    cx: "58%",
    cy: "56%",
  },
];

export function Cidade() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll("[data-reveal]"),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const activeLoja = LOJAS.find((l) => l.id === activeId);

  return (
    <section
      ref={sectionRef}
      id="cidade"
      style={{
        backgroundColor: "#EDE5D6",
        padding: "clamp(5rem, 10vw, 12rem) clamp(1.5rem, 5vw, 6rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "clamp(3rem, 5vw, 5rem)" }} data-reveal>
        <span
          style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#C8A96E",
            display: "block",
            marginBottom: "1.25rem",
          }}
        >
          05 — A Cidade
        </span>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: "clamp(2.5rem, 5vw, 5.5rem)",
            lineHeight: 1.0,
            color: "#3D1C02",
            maxWidth: "20ch",
          }}
        >
          Campos do Jordão combina com chocolate.
        </h2>
      </div>

      {/* Layout: SVG map + cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(2rem, 4vw, 5rem)",
          alignItems: "center",
        }}
      >
        {/* Illustrated map */}
        <div data-reveal style={{ position: "relative" }}>
          <CamposMap
            activeId={activeId}
            onPin={(id) => setActiveId((prev) => (prev === id ? null : id))}
          />
        </div>

        {/* Store cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
          data-reveal
        >
          {LOJAS.map((loja) => (
            <LojaCard
              key={loja.id}
              loja={loja}
              isActive={activeId === loja.id}
              onSelect={() => setActiveId((prev) => (prev === loja.id ? null : loja.id))}
            />
          ))}

          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 300,
              fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
              color: "#6B3310",
              lineHeight: 1.6,
              marginTop: "1rem",
              paddingTop: "1.5rem",
              borderTop: "1px solid rgba(61,28,2,0.12)",
            }}
          >
            "Visite a Suíça Brasileira. E traga chocolate na bagagem."
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Illustrated SVG map of Campos do Jordão ── */
function CamposMap({
  activeId,
  onPin,
}: {
  activeId: string | null;
  onPin: (id: string) => void;
}) {
  return (
    <svg
      viewBox="0 0 500 380"
      style={{ width: "100%", display: "block" }}
      aria-label="Mapa ilustrado de Campos do Jordão"
    >
      {/* Mountains background */}
      <polygon points="0,200 80,90 160,150 240,60 320,120 400,70 500,130 500,380 0,380" fill="#2D4A22" opacity="0.15" />
      <polygon points="0,240 100,140 200,190 300,100 420,160 500,120 500,380 0,380" fill="#2D4A22" opacity="0.12" />

      {/* Ground */}
      <rect x="0" y="270" width="500" height="110" fill="#C8A96E" opacity="0.1" />

      {/* Roads */}
      <path d="M50,300 Q150,260 250,270 Q350,280 450,260" stroke="#3D1C02" strokeWidth="2" fill="none" opacity="0.2" />
      <path d="M150,380 Q160,300 180,270 Q200,240 220,200" stroke="#3D1C02" strokeWidth="1.5" fill="none" opacity="0.15" />
      <path d="M300,380 Q310,310 330,280 Q350,250 370,220" stroke="#3D1C02" strokeWidth="1.5" fill="none" opacity="0.15" />

      {/* River */}
      <path d="M0,310 Q60,300 120,315 Q180,330 250,315 Q310,300 380,320 Q430,330 500,310" stroke="#6B9EC8" strokeWidth="3" fill="none" opacity="0.35" strokeLinecap="round" />

      {/* Araucária trees (decorative) */}
      {[60, 130, 380, 440].map((x, i) => (
        <g key={i} transform={`translate(${x}, ${180 + (i % 2) * 20})`} opacity="0.5">
          <polygon points="0,-30 -10,0 10,0" fill="#2D4A22" />
          <polygon points="0,-50 -14,-20 14,-20" fill="#2D4A22" />
          <polygon points="0,-68 -8,-44 8,-44" fill="#2D4A22" />
          <rect x="-2" y="0" width="4" height="12" fill="#3D1C02" opacity="0.6" />
        </g>
      ))}

      {/* City label */}
      <text x="250" y="190" textAnchor="middle" fontFamily="Georgia, serif" fontSize="11" fill="#3D1C02" opacity="0.45" letterSpacing="3">
        CAMPOS DO JORDÃO
      </text>

      {/* Pin markers */}
      {LOJAS.map((loja) => (
        <g
          key={loja.id}
          onClick={() => onPin(loja.id)}
          style={{ cursor: "pointer" }}
          transform={`translate(${parseFloat(loja.cx) * 5}, ${parseFloat(loja.cy) * 3.8})`}
        >
          {/* Pulse ring */}
          <circle
            r="18"
            fill="none"
            stroke="#C8A96E"
            strokeWidth="1"
            opacity={activeId === loja.id ? 0.6 : 0.2}
          />
          {/* Pin dot */}
          <circle
            r="7"
            fill={activeId === loja.id ? "#C8A96E" : "#3D1C02"}
            stroke="#F5F0E8"
            strokeWidth="2"
          />
          {/* Label */}
          <text
            y="-18"
            textAnchor="middle"
            fontFamily="var(--font-inter, sans-serif)"
            fontSize="9"
            fill="#3D1C02"
            fontWeight="500"
            letterSpacing="1"
          >
            {loja.nome.replace("Loja ", "")}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ── Store card ── */
function LojaCard({
  loja,
  isActive,
  onSelect,
}: {
  loja: (typeof LOJAS)[0];
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      onClick={onSelect}
      style={{
        padding: "1.5rem 2rem",
        border: `1px solid ${isActive ? "#C8A96E" : "rgba(61,28,2,0.12)"}`,
        backgroundColor: isActive ? "rgba(200,169,110,0.08)" : "transparent",
        cursor: "pointer",
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: "0.75rem",
        }}
      >
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 400,
            fontSize: "clamp(1.2rem, 2vw, 1.5rem)",
            color: "#3D1C02",
          }}
        >
          {loja.nome}
        </h3>
        <span
          style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.625rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#C8A96E",
            marginTop: "0.25rem",
          }}
        >
          {isActive ? "—" : "+"}
        </span>
      </div>

      {isActive && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.4rem",
            paddingTop: "0.75rem",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.875rem",
              color: "#6B3310",
              lineHeight: 1.5,
              fontWeight: 300,
            }}
          >
            {loja.endereco}
            <br />
            {loja.bairro}
          </p>
          <p
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.8125rem",
              color: "rgba(61,28,2,0.5)",
              fontWeight: 300,
            }}
          >
            {loja.horario}
          </p>
          <a
            href={loja.maps}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.6875rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#C8A96E",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              marginTop: "0.5rem",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            Como chegar ↗
          </a>
        </div>
      )}
    </div>
  );
}
