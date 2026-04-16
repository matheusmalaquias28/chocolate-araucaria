"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { label: "Amêndoa", cx: 100, cy: 60 },
  { label: "Prensa",  cx: 280, cy: 60 },
  { label: "Pó + Manteiga", cx: 460, cy: 60 },
];

const ARROWS = [
  { x1: 140, y1: 60, x2: 200, y2: 60 },
  { x1: 320, y1: 60, x2: 380, y2: 60 },
];

/** Amêndoa → Prensa → Pó + Manteiga */
const STEP_ICONS = [
  "/images/cacao.png",
  `/images/${encodeURIComponent("weight (1).png")}`,
  "/images/holi.png",
] as const;

export function VanHoutenSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const textRef     = useRef<HTMLDivElement>(null);
  const videoRef    = useRef<HTMLVideoElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const hasPlayedRef = useRef(false);
  const stepGroupRef  = useRef<(SVGGElement | null)[]>([]);
  const arrowsRef   = useRef<(SVGLineElement | null)[]>([]);
  const arrowHeadsRef = useRef<(SVGPolygonElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const text    = textRef.current;
    if (!section || !text) return;

    const stepGroups = stepGroupRef.current.filter(Boolean) as SVGGElement[];
    const arrows     = arrowsRef.current.filter(Boolean) as SVGLineElement[];
    const arrowHeads = arrowHeadsRef.current.filter(Boolean) as SVGPolygonElement[];

    const ctx = gsap.context(() => {
      gsap.fromTo(text,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        }
      );

      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: "top 60%", once: true },
      });

      // Círculo + ícone + label por etapa
      tl.fromTo(stepGroups,
        { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" },
        { opacity: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: "back.out(1.4)" }
      );

      // Setas e pontas
      tl.fromTo([...arrows, ...arrowHeads],
        { opacity: 0, scaleX: 0, transformOrigin: "left center" },
        { opacity: 1, scaleX: 1, duration: 0.4, stagger: 0.2, ease: "power3.out" },
        "-=0.3"
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || hasPlayedRef.current) continue;
          hasPlayedRef.current = true;
          io.disconnect();
          video.load();
          void video.play().catch(() => {});
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.2 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundColor: "#F6F6F6",
        padding: "clamp(5rem, 10vw, 12rem) clamp(1.5rem, 5vw, 6rem)",
      }}
    >
      <div
        className="van-houten-grid"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(2rem, 5vw, 4rem)",
          alignItems: "start",
        }}
      >

        <div>
        {/* Texto */}
        <div ref={textRef} style={{ maxWidth: "640px", marginBottom: "5rem", opacity: 0 }}>
          <span style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem", letterSpacing: "0.18em",
            textTransform: "uppercase", color: "#C8A96E",
            display: "block", marginBottom: "1.5rem",
          }}>
            1828 — A ciência do chocolate
          </span>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300, fontSize: "clamp(2.5rem, 4vw, 5rem)",
            lineHeight: 1.05, letterSpacing: "-0.01em",
            color: "#3D1C02", marginBottom: "2rem",
          }}>
            Um químico, uma prensa, uma revolução.
          </h2>

          <p style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontWeight: 300, fontSize: "clamp(1rem, 1.3vw, 1.1rem)",
            lineHeight: 1.8, color: "#5C3620", marginBottom: "2.5rem",
          }}>
            Em 1828, o holandês Conrad Van Houten inventou uma prensa capaz de
            separar a manteiga de cacau da amêndoa. O resultado: um chocolate menos
            amargo, mais suave. O cacau virou pó. O pó virou possibilidade.
          </p>

          <blockquote style={{ borderLeft: "2px solid #C8A96E", paddingLeft: "1.5rem", margin: 0 }}>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic", fontWeight: 300,
              fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)",
              lineHeight: 1.5, color: "#3D1C02",
            }}>
              "O cacau virou pó. O pó virou possibilidade."
            </p>
          </blockquote>
        </div>

        {/* SVG Diagrama */}
        <svg
          viewBox="0 0 560 140"
          aria-label="Processo de Van Houten: Amêndoa → Prensa → Pó e Manteiga"
          style={{ width: "100%", maxWidth: "640px", display: "block", overflow: "visible" }}
        >
          {STEPS.map(({ label, cx, cy }, i) => (
            <g key={i} transform={`translate(${cx}, ${cy})`}>
              <g
                ref={(el) => {
                  stepGroupRef.current[i] = el;
                }}
                style={{ opacity: 0 }}
              >
                <circle
                  cx={0}
                  cy={0}
                  r={36}
                  fill="none"
                  stroke="#C8A96E"
                  strokeWidth="1"
                />
                <image
                  href={STEP_ICONS[i]}
                  x={-22}
                  y={-22}
                  width={44}
                  height={44}
                  preserveAspectRatio="xMidYMid meet"
                  aria-hidden={true}
                />
                <text
                  x={0}
                  y={56}
                  textAnchor="middle"
                  fontFamily="var(--font-inter, sans-serif)"
                  fontSize="10"
                  fill="#3D1C02"
                  letterSpacing="0.12em"
                  style={{ textTransform: "uppercase" }}
                >
                  {label.toUpperCase()}
                </text>
              </g>
            </g>
          ))}

          {ARROWS.map(({ x1, y1, x2, y2 }, i) => (
            <g key={i}>
              <line
                ref={(el) => { arrowsRef.current[i] = el; }}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="#C8A96E" strokeWidth="1"
                style={{ opacity: 0 }}
              />
              <polygon
                ref={(el) => { arrowHeadsRef.current[i] = el; }}
                points={`${x2},${y2 - 5} ${x2 + 10},${y2} ${x2},${y2 + 5}`}
                fill="#C8A96E"
                style={{ opacity: 0 }}
              />
            </g>
          ))}
        </svg>
        </div>

        {/* Vídeo — direita */}
        <div
          ref={videoWrapRef}
          style={{
            position: "sticky",
            top: "6rem",
            width: "100%",
            borderRadius: "4px",
            overflow: "hidden",
            border: "0px solid rgba(200, 169, 110, 0.25)",
            aspectRatio: "1 / 1",
            backgroundColor: "#F6F6F6",
          }}
        >
          <video
            ref={videoRef}
            src="/videos/conrad-van-houten.mp4"
            muted
            playsInline
            preload="none"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            aria-label="Conrad Van Houten e o processo do chocolate"
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .van-houten-grid {
            grid-template-columns: 1fr !important;
          }
          .van-houten-grid > div:first-child {
            order: 1;
          }
          .van-houten-grid > div:last-child {
            position: relative !important;
            top: auto !important;
            order: 2;
            margin-bottom: 0;
          }
        }
      `}</style>
    </section>
  );
}
