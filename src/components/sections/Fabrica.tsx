"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── Drip geometry ────────────────────────────────────────────────────────────
const BASELINE = 28; // espessura da calda no topo (px dentro do viewBox)
const FILL_COLOR = "#231400";

// Ondas contínuas: cada drip ocupa exatamente 160px, cobrindo os 1440px sem lacunas.
// cx ± 80 = l/r de cada segmento → sem segmentos planos entre ondas.
const DRIPS = [
  { cx: 80,   w: 160, h: 45 },
  { cx: 240,  w: 160, h: 30 },
  { cx: 400,  w: 160, h: 58 },
  { cx: 560,  w: 160, h: 34 },
  { cx: 720,  w: 160, h: 52 },
  { cx: 880,  w: 160, h: 27 },
  { cx: 1040, w: 160, h: 48 },
  { cx: 1200, w: 160, h: 38 },
  { cx: 1360, w: 160, h: 42 },
];

// Constrói path de onda contínua e suave.
// Tangente horizontal em todos os pontos de junção (baseline e pontas),
// garantindo continuidade C¹ ao longo de toda a borda.
function buildDripPath(): string {
  const BL = BASELINE;
  let d = `M0,0 L1440,0 L1440,${BL}`;

  const sorted = [...DRIPS].sort((a, b) => b.cx - a.cx);

  for (const { cx, w, h } of sorted) {
    const l = cx - w / 2;
    const r = cx + w / 2;
    const tip = BL + h;
    const hw = w * 0.32; // extensão horizontal dos pontos de controle

    // Descida: tangente horizontal em (r, BL) e em (cx, tip)
    d += ` C${r - hw},${BL} ${cx + hw},${tip} ${cx},${tip}`;
    // Subida: tangente horizontal em (cx, tip) e em (l, BL)
    d += ` C${cx - hw},${tip} ${l + hw},${BL} ${l},${BL}`;
  }

  d += ` L0,${BL} Z`;
  return d;
}

const DRIP_PATH = buildDripPath();
const SVG_HEIGHT = BASELINE + 58 + 18; // baseline + maior onda (58px) + margem

// ── Componente ────────────────────────────────────────────────────────────────
export function Fabrica() {
  const sectionRef  = useRef<HTMLElement>(null);
  const fillRef     = useRef<HTMLDivElement>(null);
  const dripsRef    = useRef<SVGSVGElement>(null);
  const contentRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const fill    = fillRef.current;
    const drips   = dripsRef.current;
    const content = contentRef.current;
    if (!section || !fill || !drips || !content) return;

    // Estado inicial
    gsap.set(fill,    { height: "0px" });
    gsap.set(drips,   { top: 0 });
    gsap.set(content, { opacity: 0, y: 28 });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          const p = self.progress;

          // Calda cresce de 0 → 100vh
          const vh = window.innerHeight;
          const fillPx = Math.min(p * vh * 1.08, vh);
          gsap.set(fill,  { height: fillPx });
          gsap.set(drips, { top: fillPx });   // pingos seguem a borda

          // Conteúdo surge depois de 80% do preenchimento
          const cp = Math.max(0, Math.min(1, (p - 0.80) / 0.20));
          gsap.set(content, { opacity: cp, y: 28 * (1 - cp) });
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    // 200vh → rápido: ~100vh de scroll para encher a tela
    <section
      ref={sectionRef}
      id="fabrica"
      style={{ height: "200vh" }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          backgroundColor: "#ffffff",
          overflow: "hidden",
        }}
      >
        {/* ── Calda que preenche a tela ─────────────────────────────────── */}
        <div
          ref={fillRef}
          style={{
            position: "absolute",
            top: 0, left: 0, right: 0,
            backgroundColor: FILL_COLOR,
          }}
        />

        {/* ── SVG dos pingos (segue a borda inferior da calda) ─────────── */}
        <svg
          ref={dripsRef}
          viewBox={`0 0 1440 ${SVG_HEIGHT}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 0,
            width: "100%",
            height: `${SVG_HEIGHT}px`,
            display: "block",
            pointerEvents: "none",
          }}
        >
          <path fill={FILL_COLOR} d={DRIP_PATH} />
        </svg>

        {/* ── Conteúdo da Fábrica (aparece quando a calda preenche) ─────── */}
        <div
          ref={contentRef}
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 clamp(1.5rem, 5vw, 6rem)",
            zIndex: 2,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.6875rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C8A96E",
              display: "block",
              marginBottom: "2rem",
            }}
          >
            03 — A Fábrica
          </span>

          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.5rem, 5vw, 6rem)",
              lineHeight: 1.05,
              color: "#F5F0E8",
              marginBottom: "2rem",
              maxWidth: "18ch",
            }}
          >
            Seja bem-vindo à nossa fábrica de chocolates.
          </h2>

          <p
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontWeight: 300,
              fontSize: "clamp(1rem, 1.5vw, 1.1rem)",
              color: "rgba(245,240,232,0.65)",
              lineHeight: 1.75,
            }}
          >
            Veja pelos vidros. Sinta o aroma. Prove.
          </p>
        </div>
      </div>
    </section>
  );
}
