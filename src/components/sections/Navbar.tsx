"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Sobre",    href: "#cacau"   },
  { label: "Fábrica",  href: "#fabrica" },
  { label: "Produtos", href: "#produtos"},
  { label: "Lojas",    href: "#cidade"  },
];

// ── Desktop nav item with GSAP underline ─────────────────────────────────────
function NavItem({ label, onClick }: { label: string; href: string; onClick: () => void }) {
  const lineRef = useRef<HTMLSpanElement>(null);

  return (
    <li style={{ listStyle: "none" }}>
      <button
        onClick={onClick}
        onMouseEnter={() =>
          gsap.fromTo(lineRef.current,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.35, ease: "power3.out" })
        }
        onMouseLeave={() =>
          gsap.to(lineRef.current, { scaleX: 0, transformOrigin: "right center", duration: 0.25, ease: "power2.in" })
        }
        style={{
          background: "none", border: "none", cursor: "pointer",
          fontFamily: "var(--font-inter, sans-serif)",
          fontSize: "0.6875rem", fontWeight: 500,
          letterSpacing: "0.14em", textTransform: "uppercase",
          color: "#4A2716", padding: "0.25rem 0",
          display: "flex", flexDirection: "column", alignItems: "center",
        }}
      >
        {label}
        <span ref={lineRef} style={{
          display: "block", height: "1px", width: "100%",
          backgroundColor: "#4A2716", transform: "scaleX(0)",
          transformOrigin: "left center", marginTop: "3px",
        }} />
      </button>
    </li>
  );
}

// ── Desktop CTA button ────────────────────────────────────────────────────────
function CTAButton({ onClick }: { onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <button ref={ref} onClick={onClick}
      onMouseEnter={() => gsap.to(ref.current, { backgroundColor: "#C8A96E", color: "#1C0F00", duration: 0.25, ease: "power2.out" })}
      onMouseLeave={() => gsap.to(ref.current, { backgroundColor: "transparent", color: "#C8A96E", duration: 0.25, ease: "power2.in" })}
      style={{
        fontFamily: "var(--font-inter, sans-serif)", fontSize: "0.6875rem",
        fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase",
        color: "#C8A96E", background: "transparent",
        border: "1px solid rgba(200,169,110,0.4)",
        padding: "0.5rem 1.25rem", borderRadius: "2px", cursor: "pointer",
      }}
    >
      Visitar
    </button>
  );
}

// ── Navbar ────────────────────────────────────────────────────────────────────
export function Navbar() {
  const navRef          = useRef<HTMLElement>(null);
  const logoBgRef       = useRef<HTMLDivElement>(null);
  const logoImgRef      = useRef<HTMLImageElement>(null);
  const logoScaleRef    = useRef<HTMLDivElement>(null);
  const overlayRef      = useRef<HTMLDivElement>(null);
  const panelRef        = useRef<HTMLDivElement>(null);
  const itemRefs        = useRef<(HTMLButtonElement | null)[]>([]);
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  // Entrance + scroll state
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    ScrollTrigger.create({
      start: "top+=80 top",
      onEnter:     () => setScrolled(true),
      onLeaveBack: () => setScrolled(false),
    });
    gsap.fromTo(nav,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1.0, ease: "power3.out", delay: 2.8 }
    );
  }, []);

  // Pill + logo color ao scrollar
  useEffect(() => {
    const bg  = logoBgRef.current;
    const img = logoImgRef.current;
    if (!bg || !img) return;

    const scale = logoScaleRef.current;

    if (scrolled) {
      gsap.to(bg,    { opacity: 1, scaleY: 1, duration: 0.45, ease: "power3.out" });
      gsap.to(scale, { scale: 0.72, duration: 0.45, ease: "power3.out" });
      gsap.to(img,   {
        filter: "brightness(0) saturate(0) invert(8%) sepia(12%) saturate(600%) hue-rotate(320deg) brightness(35%)",
        duration: 0.35, ease: "power2.out",
      });
    } else {
      gsap.to(bg,    { opacity: 0, scaleY: 0.88, duration: 0.3, ease: "power2.in" });
      gsap.to(scale, { scale: 1, duration: 0.35, ease: "power3.out" });
      gsap.to(img,   {
        filter: "brightness(0) invert(1) sepia(0.15)",
        duration: 0.3, ease: "power2.in",
      });
    }
  }, [scrolled]);

  // Posiciona o painel fora da tela no mount (GSAP controla o transform)
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    gsap.set(panel, { x: "100%" });
  }, []);

  // Panel open / close animation
  useEffect(() => {
    const overlay = overlayRef.current;
    const panel   = panelRef.current;
    if (!overlay || !panel) return;

    const items = itemRefs.current.filter(Boolean) as HTMLButtonElement[];

    if (menuOpen) {
      // 1. Torna overlay visível antes de animar
      gsap.set(overlay, { display: "block", pointerEvents: "auto", opacity: 0 });
      // 2. Garante posição inicial do painel
      gsap.set(panel, { x: "100%" });
      // 3. Anima
      gsap.to(overlay, { opacity: 1, duration: 0.3, ease: "power2.out" });
      gsap.to(panel,   { x: "0%",  duration: 0.45, ease: "power3.out" });
      gsap.fromTo(items,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.35, stagger: 0.07, delay: 0.2, ease: "power3.out" }
      );
    } else {
      gsap.to(overlay, {
        opacity: 0, duration: 0.25, ease: "power2.in",
        onComplete: () => { gsap.set(overlay, { display: "none", pointerEvents: "none" }); },
      });
      gsap.to(panel, { x: "100%", duration: 0.35, ease: "power3.inOut" });
    }
  }, [menuOpen]);

  // ESC to close
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      {/* ── Navbar bar ──────────────────────────────────────────────────── */}
      <nav
        ref={navRef}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          padding: scrolled ? "0.875rem 2rem" : "1.25rem 2rem",
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          transition: "padding 0.4s ease",
          backgroundColor: "transparent",
          opacity: 0,
        }}
        aria-label="Navegação principal"
      >
        {/* Col 1 — vazio */}
        <div />

        {/* Col 2 — logo com pill por trás */}
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", alignSelf: "stretch" }}>
          {/*
            Pill colado ao topo:
            top negativo grande faz o pill "atravessar" o padding do nav
            e colar na borda superior do viewport.
            A parte acima do viewport (y < 0) é simplesmente invisível.
          */}
          <div
            ref={logoBgRef}
            style={{
              position: "absolute",
              top: "-80px",
              bottom: "-10px",
              left: "-20px",
              right: "-20px",
              backgroundColor: "#cec7b7",
              borderRadius: "0 0 999px 999px",
              opacity: 0,
              transform: "scaleY(0.88)",
              transformOrigin: "top center",
              zIndex: 0,
              pointerEvents: "none",
            }}
          />
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center" }}
          >
            {/* Wrapper para escala da logo via GSAP */}
            <div ref={logoScaleRef} style={{ display: "flex", alignItems: "center" }}>
              <Image
                ref={logoImgRef}
                src="/images/logo-chocolate-araucaria.svg"
                alt="Chocolate Araucária"
                width={100} height={40}
                style={{ filter: "brightness(0) invert(1) sepia(0.15)", objectFit: "contain", transition: "none" }}
                priority
              />
            </div>
          </a>
        </div>

        {/* Col 3 — desktop: links | mobile: hamburger — ambos à direita */}
        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
          {/* Desktop links */}
          <ul
            className="nav-desktop-links"
            style={{
              display: "flex", gap: "0.25rem",
              margin: 0, padding: "10px 16px",
              listStyle: "none",
              backgroundColor: "#cec7b7",
              borderRadius: "999px",
              alignItems: "center",
            }}
          >
            {navLinks.map((l) => (
              <NavItem key={l.href} label={l.label} href={l.href} onClick={() => scrollTo(l.href)} />
            ))}
          </ul>

          {/* Mobile hamburger com fundo arredondado */}
          <button
            className="nav-hamburger"
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            style={{
              display: "none",
              flexDirection: "column", justifyContent: "center", gap: "5px",
              width: 42, height: 42,
              backgroundColor: "#cec7b7",
              borderRadius: "999px",
              border: 0, cursor: "pointer",
              padding: "0 10px",
              alignItems: "center",
            }}
          >
            <span style={{ height: 1, width: 20, background: "#4A2716", display: "block" }} />
            <span style={{ height: 1, width: 14, background: "#4A2716", display: "block" }} />
            <span style={{ height: 1, width: 20, background: "#4A2716", display: "block" }} />
          </button>
        </div>
      </nav>

      {/* ── Mobile overlay + drawer (fora do nav para evitar stacking context) */}
      <div
        ref={overlayRef}
        onClick={(e) => { if (e.target === e.currentTarget) setMenuOpen(false); }}
        style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.5)",
          opacity: 0, display: "none", pointerEvents: "none",
          zIndex: 200,
        }}
        aria-hidden={!menuOpen}
      >
        <aside
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu mobile"
          style={{
            position: "absolute", top: 0, right: 0,
            height: "100%", width: "min(82vw, 380px)",
            background: "linear-gradient(170deg, #1c0f00 0%, #2d1a06 100%)",
            borderLeft: "1px solid rgba(200,169,110,0.18)",
            display: "flex", flexDirection: "column",
            padding: "1.5rem 1.75rem 2.5rem",
            overflow: "hidden",
          }}
        >
          {/* Header: fechar | logo | spacer */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu"
              style={{
                background: "transparent", border: 0,
                color: "rgba(245,240,232,0.55)",
                fontSize: "1.75rem", lineHeight: 1,
                cursor: "pointer", padding: 0, width: 38,
                display: "flex", alignItems: "center",
              }}
            >
              ×
            </button>

            <a
              href="/"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); setMenuOpen(false); }}
              style={{ display: "flex", alignItems: "center" }}
            >
              <Image
                src="/images/logo-chocolate-araucaria.svg"
                alt="Chocolate Araucária"
                width={110} height={44}
                style={{ filter: "brightness(0) invert(1) sepia(0.15)", objectFit: "contain" }}
              />
            </a>

            <div style={{ width: 38 }} />
          </div>

          {/* Divisor */}
          <div style={{ height: 1, background: "rgba(200,169,110,0.15)", margin: "1.75rem 0" }} />

          {/* Links */}
          <ul style={{ padding: 0, margin: 0, listStyle: "none", flex: 1, position: "relative", zIndex: 2 }}>
            {navLinks.map((link, i) => (
              <li key={link.href} style={{ borderBottom: i < navLinks.length - 1 ? "1px solid rgba(200,169,110,0.1)" : "none" }}>
                <button
                  ref={(el) => { itemRefs.current[i] = el; }}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  style={{
                    width: "100%", textAlign: "left",
                    border: 0, background: "transparent",
                    color: "rgba(245,240,232,0.85)",
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "2rem", fontWeight: 300,
                    letterSpacing: "0.02em",
                    cursor: "pointer", padding: "0.65rem 0",
                    opacity: 0,
                  }}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <button
            type="button"
            onClick={() => scrollTo("#cidade")}
            style={{
              marginTop: "2rem",
              width: "100%",
              border: "1px solid rgba(200,169,110,0.45)",
              background: "transparent", color: "#C8A96E",
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.6875rem", fontWeight: 500,
              letterSpacing: "0.16em", textTransform: "uppercase",
              padding: "0.9rem 1rem", borderRadius: "2px", cursor: "pointer",
              position: "relative", zIndex: 2,
            }}
          >
            Visitar uma loja
          </button>

          {/* Decoração fundo */}
          <div aria-hidden="true" style={{
            position: "absolute", left: "1.75rem", right: "1.75rem", bottom: "1.5rem",
            display: "flex", justifyContent: "space-between",
            pointerEvents: "none", opacity: 0.07,
            color: "#C8A96E",
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "clamp(2rem, 8vw, 3.2rem)",
            fontWeight: 700, letterSpacing: "0.12em",
          }}>
            <span>IG</span><span>FB</span><span>WA</span>
          </div>
        </aside>
      </div>

      {/* ── Responsive: esconde/mostra elementos ─────────────────────────── */}
      <style>{`
        @media (min-width: 901px) {
          .nav-hamburger { display: none !important; }
        }
        @media (max-width: 900px) {
          .nav-desktop-links { display: none !important; }
          .nav-desktop-cta   { display: none !important; }
          .nav-hamburger     { display: flex !important; }
        }
      `}</style>
    </>
  );
}
