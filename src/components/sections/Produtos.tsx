"use client";

import { useCallback, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIAS = [
  { id: 1, nome: "Barras", descricao: "Chocolate puro", img: "/images/produtos/barras.jpg", size: "large" },
  { id: 2, nome: "Bombons", descricao: "Diversos Recheios", img: "/images/produtos/bombons.jpg", size: "medium" },
  { id: 3, nome: "Geléias", descricao: "Variedades especiais", img: "/images/produtos/geleia-dos-monges-araucaria.jpg", size: "medium" },
  { id: 4, nome: "Kits Presente", descricao: "Para quem você ama", img: "/images/produtos/kits.jpg", size: "large" },
  { id: 5, nome: "Ovos de Páscoa", descricao: "Tradição artesanal", img: "/images/produtos/ovo-de-pascoa-araucaria.jpg", size: "medium" },
  { id: 6, nome: "Sorvetes", descricao: "Sabores Eclusivos", img: "/images/produtos/sorvetes.jpg", size: "large" },
];

export function Produtos() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const ctx = gsap.context(() => {
      const cards = grid.querySelectorAll(".produto-card");

      gsap.fromTo(
        cards,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="produtos"
      style={{
        backgroundColor: "#FAFAF8",
        padding: "clamp(5rem, 10vw, 12rem) clamp(1.5rem, 5vw, 6rem)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "clamp(3rem, 5vw, 5rem)",
          flexWrap: "wrap",
          gap: "1.5rem",
        }}
      >
        <div>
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
            04 — Produtos
          </span>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.5rem, 5vw, 5.5rem)",
              lineHeight: 1.0,
              color: "#3D1C02",
              maxWidth: "18ch",
            }}
          >
            Temos o produto que você sonha em experimentar.
          </h2>
        </div>
      </div>

      {/* Masonry-style grid */}
      <div
        ref={gridRef}
        className="produtos-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridTemplateRows: "auto",
          gap: "1rem",
        }}
      >
        {CATEGORIAS.map((cat, i) => (
          <ProdutoCard key={cat.id} cat={cat} index={i} />
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .produtos-grid {
            grid-template-columns: 1fr !important;
          }
          .produto-card-large {
            grid-column: span 1 !important;
            aspect-ratio: 4/5 !important;
          }
          .produto-card-medium {
            aspect-ratio: 4/5 !important;
          }
        }
      `}</style>
    </section>
  );
}

function ProdutoCard({
  cat,
  index,
}: {
  cat: (typeof CATEGORIAS)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const isLarge = cat.size === "large";
  const gridColumn = isLarge ? "span 2" : "span 1";
  const aspectRatio = isLarge ? "16/9" : cat.size === "medium" ? "4/5" : "1/1";

  const onEnter = useCallback((opts?: { slow?: boolean }) => {
    if (!overlayRef.current || !textRef.current) return;
    const slow = opts?.slow ?? false;
    const dOverlay = slow ? 0.65 : 0.4;
    const dText = slow ? 0.7 : 0.45;
    gsap.to(overlayRef.current, { opacity: 1, duration: dOverlay, ease: "power2.out" });
    gsap.to(textRef.current, { y: 0, opacity: 1, duration: dText, ease: "power3.out" });
  }, []);

  const onLeave = useCallback(() => {
    if (!overlayRef.current || !textRef.current) return;
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.35, ease: "power2.in" });
    gsap.to(textRef.current, { y: 12, opacity: 0, duration: 0.35, ease: "power2.in" });
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const mq = window.matchMedia("(max-width: 768px)");
    let io: IntersectionObserver | null = null;
    let enterTimer: ReturnType<typeof setTimeout> | null = null;

    const MOBILE_OVERLAY_DELAY_MS = 720;

    const handleMouseEnter = () => onEnter();
    const handleMouseLeave = () => onLeave();

    const apply = () => {
      card.removeEventListener("mouseenter", handleMouseEnter);
      card.removeEventListener("mouseleave", handleMouseLeave);
      io?.disconnect();
      io = null;
      if (enterTimer) {
        clearTimeout(enterTimer);
        enterTimer = null;
      }

      if (mq.matches) {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                if (enterTimer) clearTimeout(enterTimer);
                enterTimer = setTimeout(() => {
                  enterTimer = null;
                  onEnter({ slow: true });
                }, MOBILE_OVERLAY_DELAY_MS);
              } else {
                if (enterTimer) {
                  clearTimeout(enterTimer);
                  enterTimer = null;
                }
                onLeave();
              }
            });
          },
          {
            root: null,
            rootMargin: "-46% 0px -46% 0px",
            threshold: 0,
          }
        );
        io.observe(card);
      } else {
        card.addEventListener("mouseenter", handleMouseEnter);
        card.addEventListener("mouseleave", handleMouseLeave);
      }
    };

    apply();
    mq.addEventListener("change", apply);
    return () => {
      mq.removeEventListener("change", apply);
      card.removeEventListener("mouseenter", handleMouseEnter);
      card.removeEventListener("mouseleave", handleMouseLeave);
      if (enterTimer) clearTimeout(enterTimer);
      io?.disconnect();
    };
  }, [onEnter, onLeave]);

  return (
    <div
      ref={cardRef}
      className={`produto-card ${isLarge ? "produto-card-large" : "produto-card-medium"}`}
      style={{
        gridColumn,
        aspectRatio,
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        backgroundColor: "#EDE5D6",
        opacity: 0,
      }}
    >
      {/* Image placeholder — replace with next/image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${cat.img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        className="card-img"
      />

      {/* Hover overlay */}
      <div
        ref={overlayRef}
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(28, 15, 0, 0.72)",
          opacity: 0,
          display: "flex",
          alignItems: "flex-end",
          padding: "2rem",
        }}
      >
        <div
          ref={textRef}
          style={{
            transform: "translateY(12px)",
            opacity: 0,
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.625rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#C8A96E",
              marginBottom: "0.5rem",
            }}
          >
            {cat.descricao}
          </p>
          <h3
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              color: "#F5F0E8",
              lineHeight: 1.1,
            }}
          >
            {cat.nome}
            <span style={{ display: "inline-block", marginLeft: "0.5rem", fontSize: "0.7em" }}>↗</span>
          </h3>
        </div>
      </div>
    </div>
  );
}
