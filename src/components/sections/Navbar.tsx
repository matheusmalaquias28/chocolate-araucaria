"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Sobre",    href: "/sobre",    num: "01" },
  { label: "Fábrica",  href: "/sobre#fabrica",  num: "02" },
  { label: "Produtos", href: "#produtos", num: "03" },
  { label: "Lojas",    href: "#cidade",   num: "04" },
  { label: "História do Cacau", href: "/historia", num: "05" },
];

// ── Fullscreen menu item ──────────────────────────────────────────────────────
function FullMenuItem({
  label,
  num,
  onClick,
  onRef,
}: {
  label: string;
  num: string;
  onClick: () => void;
  onRef: (el: HTMLLIElement | null) => void;
}) {
  const textRef      = useRef<HTMLSpanElement>(null);
  const numRef       = useRef<HTMLSpanElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);

  return (
    <li
      ref={onRef}
      style={{ borderBottom: "1px solid rgba(200,169,110,0.1)", opacity: 0 }}
    >
      <button
        type="button"
        onClick={onClick}
        onMouseEnter={() => {
          gsap.to(textRef.current, {
            x: 24, color: "#C8A96E",
            duration: 0.4, ease: "power3.out",
          });
          gsap.to(numRef.current, {
            opacity: 1, x: 0,
            duration: 0.4, ease: "power3.out",
          });
          gsap.fromTo(
            underlineRef.current,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.45, ease: "power3.out" }
          );
        }}
        onMouseLeave={() => {
          gsap.to(textRef.current, {
            x: 0, color: "#F5F0E8",
            duration: 0.35, ease: "power3.inOut",
          });
          gsap.to(numRef.current, {
            opacity: 0, x: -8,
            duration: 0.3, ease: "power2.in",
          });
          gsap.to(underlineRef.current, {
            scaleX: 0, transformOrigin: "right center",
            duration: 0.3, ease: "power2.in",
          });
        }}
        style={{
          width: "100%", textAlign: "left",
          border: 0, background: "transparent",
          cursor: "pointer",
          padding: "1rem 0",
          display: "flex", alignItems: "center", gap: "1.5rem",
          position: "relative",
        }}
      >
        {/* index number — fades in on hover */}
        <span
          ref={numRef}
          style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem", fontWeight: 500,
            letterSpacing: "0.18em", color: "#C8A96E",
            opacity: 0, transform: "translateX(-8px)",
            minWidth: "2.5rem", flexShrink: 0,
          }}
        >
          {num}
        </span>

        {/* label */}
        <span
          ref={textRef}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(3rem, 7vw, 6.5rem)",
            fontWeight: 300, letterSpacing: "-0.01em",
            color: "#F5F0E8",
            display: "block", lineHeight: 1.05,
          }}
        >
          {label}
        </span>

        {/* underline that draws in */}
        <span
          ref={underlineRef}
          style={{
            display: "block", height: "1px",
            backgroundColor: "#C8A96E",
            position: "absolute", bottom: 0, left: 0, right: 0,
            transform: "scaleX(0)", transformOrigin: "left center",
            pointerEvents: "none",
          }}
        />
      </button>
    </li>
  );
}

// ── Navbar ────────────────────────────────────────────────────────────────────
export function Navbar() {
  const navRef         = useRef<HTMLElement>(null);
  const logoBgRef      = useRef<HTMLDivElement>(null);
  const logoImgRef     = useRef<HTMLImageElement>(null);
  const logoScaleRef   = useRef<HTMLDivElement>(null);
  const logoColRef     = useRef<HTMLDivElement>(null);
  const fullMenuRef    = useRef<HTMLDivElement>(null);
  const menuContentRef = useRef<HTMLDivElement>(null);
  const menuBtnRef     = useRef<HTMLButtonElement>(null);
  const bar1Ref        = useRef<HTMLSpanElement>(null);
  const bar2Ref        = useRef<HTMLSpanElement>(null);
  const itemRefs       = useRef<(HTMLLIElement | null)[]>([]);

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // ── Entrance + scroll ─────────────────────────────────────────────────────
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

  // ── Pill + logo cor ao scrollar ───────────────────────────────────────────
  useEffect(() => {
    const bg    = logoBgRef.current;
    const img   = logoImgRef.current;
    const scale = logoScaleRef.current;
    if (!bg || !img || !scale) return;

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

  // ── Menu open / close ─────────────────────────────────────────────────────
  useEffect(() => {
    const fullMenu = fullMenuRef.current;
    const content  = menuContentRef.current;
    const btn      = menuBtnRef.current;
    const b1       = bar1Ref.current;
    const b2       = bar2Ref.current;
    if (!fullMenu || !content || !btn || !b1 || !b2) return;

    const items = itemRefs.current.filter(Boolean) as HTMLLIElement[];

    if (menuOpen) {
      document.body.style.overflow = "hidden";

      // Icon → X
      gsap.to(btn, { backgroundColor: "transparent", duration: 0.3, ease: "power2.out" });
      gsap.to([b1, b2], { backgroundColor: "#F5F0E8", duration: 0.3 });
      gsap.to(b1, { rotate: 45,  y: 3,  width: 20, duration: 0.35, ease: "power3.out" });
      gsap.to(b2, { rotate: -45, y: -3, width: 20, duration: 0.35, ease: "power3.out" });

      // Logo some
      gsap.to(logoColRef.current, { opacity: 0, duration: 0.2, ease: "power2.out" });

      // Open overlay
      gsap.set(fullMenu, { display: "flex", pointerEvents: "auto" });
      gsap.fromTo(fullMenu,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: "power2.out" }
      );
      gsap.fromTo(content,
        { y: 40 },
        { y: 0, duration: 0.55, ease: "power3.out", delay: 0.05 }
      );
      gsap.fromTo(items,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, delay: 0.12, ease: "power3.out" }
      );
    } else {
      document.body.style.overflow = "";

      // X → icon
      gsap.to(btn, { backgroundColor: "#cec7b7", duration: 0.3, ease: "power2.out" });
      gsap.to([b1, b2], { backgroundColor: "#1C0F00", duration: 0.3 });
      gsap.to(b1, { rotate: 0, y: 0, width: 20, duration: 0.35, ease: "power3.inOut" });
      gsap.to(b2, { rotate: 0, y: 0, width: 14, duration: 0.35, ease: "power3.inOut" });

      // Logo volta
      gsap.to(logoColRef.current, { opacity: 1, duration: 0.3, delay: 0.2, ease: "power2.out" });

      // Close overlay
      gsap.to(fullMenu, {
        opacity: 0, duration: 0.3, ease: "power2.in",
        onComplete: () => {
          gsap.set(fullMenu, { display: "none", pointerEvents: "none" });
          gsap.set(items, { opacity: 0, y: 32 });
        },
      });
    }
  }, [menuOpen]);

  // ── ESC to close ─────────────────────────────────────────────────────────
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    if (href.startsWith("#")) {
      if (pathname !== "/") {
        setTimeout(() => {
          window.location.href = `/${href}`;
        }, 300);
        return;
      }
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }, 400);
      return;
    }
    setTimeout(() => {
      window.location.href = href;
    }, 300);
  };

  return (
    <>
      {/* ── Navbar bar ─────────────────────────────────────────────────── */}
      <nav
        ref={navRef}
        style={{
          position: "fixed", top: 0, left: 0, right: 0,
          zIndex: 400,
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
        <div ref={logoColRef} style={{
          position: "relative",
          display: "flex", alignItems: "center", justifyContent: "center",
          alignSelf: "stretch",
        }}>
          <div
            ref={logoBgRef}
            style={{
              position: "absolute",
              top: "-80px", bottom: "-10px", left: "-20px", right: "-20px",
              backgroundColor: "#cec7b7",
              borderRadius: "0 0 999px 999px",
              opacity: 0, transform: "scaleY(0.88)",
              transformOrigin: "top center",
              zIndex: 0, pointerEvents: "none",
            }}
          />
          <Link
            href="/"
            onClick={(e) => {
              setMenuOpen(false);
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center" }}
          >
            <div ref={logoScaleRef} style={{ display: "flex", alignItems: "center" }}>
              <Image
                ref={logoImgRef}
                src="/images/logo-chocolate-araucaria.svg"
                alt="Chocolate Araucária"
                width={100} height={40}
                style={{
                  filter: "brightness(0) invert(1) sepia(0.15)",
                  objectFit: "contain", transition: "none",
                }}
                priority
              />
            </div>
          </Link>
        </div>

        {/* Col 3 — menu icon (abre/fecha só no clique) */}
        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            style={{
              display: "flex", flexDirection: "column",
              justifyContent: "center", alignItems: "center",
              gap: "5px",
              width: 42, height: 42,
              backgroundColor: "#cec7b7",
              borderRadius: "999px",
              border: 0, cursor: "pointer",
              padding: 0,
            }}
          >
            <span
              ref={bar1Ref}
              style={{
                height: 1, width: 20,
                backgroundColor: "#1C0F00",
                display: "block",
                transformOrigin: "center",
              }}
            />
            <span
              ref={bar2Ref}
              style={{
                height: 1, width: 14,
                backgroundColor: "#1C0F00",
                display: "block",
                transformOrigin: "center",
              }}
            />
          </button>
        </div>
      </nav>

      {/* ── Fullscreen menu overlay ─────────────────────────────────────── */}
      <div
        ref={fullMenuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!menuOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) setMenuOpen(false);
        }}
        style={{
          position: "fixed", inset: 0,
          zIndex: 300,
          background: "linear-gradient(135deg, #1c0f00 0%, #2d1a06 60%, #1a0c00 100%)",
          display: "none", pointerEvents: "none",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "0 clamp(2rem, 8vw, 8rem)",
        }}
      >
        <div
          ref={menuContentRef}
          style={{ width: "100%", maxWidth: "960px" }}
        >
          <ul style={{ padding: 0, margin: 0, listStyle: "none" }}>
            {navLinks.map((link, i) => (
              <FullMenuItem
                key={link.href}
                label={link.label}
                num={link.num}
                onClick={() => scrollTo(link.href)}
                onRef={(el) => { itemRefs.current[i] = el; }}
              />
            ))}
          </ul>

          {/* Rodapé do menu */}
          <div style={{
            marginTop: "3rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}>
            <button
              type="button"
              onClick={() => scrollTo("#cidade")}
              style={{
                fontFamily: "var(--font-inter, sans-serif)",
                fontSize: "0.6875rem", fontWeight: 500,
                letterSpacing: "0.16em", textTransform: "uppercase",
                color: "#C8A96E", background: "transparent",
                border: "1px solid rgba(200,169,110,0.45)",
                padding: "0.75rem 1.75rem", borderRadius: "2px",
                cursor: "pointer",
              }}
            >
              Visitar uma loja
            </button>
            <div style={{
              display: "flex", gap: "2rem",
              color: "rgba(245,240,232,0.2)",
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.6875rem", letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}>
              <span>Instagram</span>
              <span>Facebook</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
