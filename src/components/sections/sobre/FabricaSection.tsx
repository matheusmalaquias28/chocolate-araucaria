"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const BLUR_URL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwADhQGAWjR9awAAAABJRU5ErkJggg==";

const HOVER_EASE = "cubic-bezier(0.16,1,0.3,1)";

function PhotoCard({
  src, alt, style, innerRef,
}: {
  src: string;
  alt: string;
  style: React.CSSProperties;
  innerRef: (el: HTMLDivElement | null) => void;
}) {
  const imgRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={innerRef}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "4px",
        ...style,
      }}
    >
      <div
        ref={imgRef}
        style={{
          position: "absolute", inset: 0,
          transition: `transform 0.6s ${HOVER_EASE}`,
        }}
        onMouseEnter={() => {
          if (imgRef.current) imgRef.current.style.transform = "scale(1.03)";
        }}
        onMouseLeave={() => {
          if (imgRef.current) imgRef.current.style.transform = "scale(1)";
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          style={{ objectFit: "cover" }}
          placeholder="blur"
          blurDataURL={BLUR_URL}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>
  );
}

// ── Modal de visita ────────────────────────────────────────────────────────
function VisitaModal({ onClose }: { onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Bloqueia scroll da página
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      gsap.fromTo(overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: "power2.out" }
      );
      gsap.fromTo(panelRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
      );
    });

    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      ctx.revert();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function close() {
    gsap.to(panelRef.current,  { opacity: 0, y: 24, duration: 0.3, ease: "power2.in" });
    gsap.to(overlayRef.current, {
      opacity: 0, duration: 0.3, ease: "power2.in",
      onComplete: onClose,
    });
  }

  return (
    <div
      ref={overlayRef}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      style={{
        position: "fixed", inset: 0, zIndex: 500,
        backgroundColor: "rgba(28,15,0,0.72)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "clamp(1rem, 4vw, 3rem)",
        backdropFilter: "blur(4px)",
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Informações de visita à fábrica"
    >
      <div
        ref={panelRef}
        style={{
          backgroundColor: "#F5F0E8",
          borderRadius: "6px",
          maxWidth: "640px",
          width: "100%",
          maxHeight: "90svh",
          overflowY: "auto",
          position: "relative",
        }}
      >
        {/* Cabeçalho */}
        <div style={{
          padding: "2rem 2rem 1.5rem",
          borderBottom: "1px solid rgba(61,28,2,0.1)",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "1rem",
          position: "sticky",
          top: 0,
          backgroundColor: "#F5F0E8",
          zIndex: 1,
        }}>
          <div>
            <span style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.6875rem", letterSpacing: "0.18em",
              textTransform: "uppercase", color: "#C8A96E",
              display: "block", marginBottom: "0.5rem",
            }}>
              Visita à fábrica
            </span>
            <h3 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 300, fontSize: "clamp(1.5rem, 3vw, 2rem)",
              color: "#3D1C02", lineHeight: 1.1,
            }}>
              Faça sua visita
            </h3>
          </div>

          <button
            type="button"
            onClick={close}
            aria-label="Fechar"
            style={{
              background: "transparent", border: "1px solid rgba(61,28,2,0.15)",
              borderRadius: "50%", width: 36, height: 36,
              cursor: "pointer", flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#3D1C02", fontSize: "1.1rem",
            }}
          >
            ×
          </button>
        </div>

        {/* Conteúdo */}
        <div style={{ padding: "1.75rem 2rem 2.5rem" }}>
          {[
            "A nossa loja de fábrica é envidraçada, podendo ser observado boa parte do nosso processo produtivo. Possuímos também um pequeno espaço cultural onde contamos a história do chocolate. Deste local também é possível observar partes das linhas de produção.",
            "Essa visita é livre e gratuita. O agendamento prévio somente é necessário para grupos acima de 15 pessoas, para não correr o risco de dois grupos grandes chegarem ao mesmo tempo.",
            "Visitas de pequenos grupos (até 15 pessoas) ou famílias NÃO necessitam agendamento, bastando comparecer à loja de fábrica no horário de funcionamento.",
            "O roteiro da visitação é bastante simples e \"auto-explicativo\", sendo então uma visitação não monitorada. Dependendo do horário, certas atividades produtivas podem estar inativas — seja por troca de turnos, pausa para almoço, etc.",
            "A visita é permitida em áreas de circulação pública. É vedado o acesso às linhas de produção, sendo que as mesmas são visualizáveis pelas janelas e diversos pontos de observação.",
          ].map((p, i) => (
            <p key={i} style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontWeight: 300, fontSize: "0.9375rem",
              lineHeight: 1.8, color: "#5C3620",
              marginBottom: "1.25rem",
            }}>
              {p}
            </p>
          ))}

          {/* Horários — destaque */}
          <div style={{
            backgroundColor: "rgba(200,169,110,0.1)",
            border: "1px solid rgba(200,169,110,0.3)",
            borderRadius: "4px",
            padding: "1.25rem 1.5rem",
            marginBottom: "1.5rem",
          }}>
            <p style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontWeight: 300, fontSize: "0.9375rem",
              lineHeight: 1.8, color: "#5C3620", marginBottom: 0,
            }}>
              Os horários de visitação seguem os da loja de fábrica, com exceção
              dos finais de semana — a produção encerra às <strong style={{ fontWeight: 500, color: "#3D1C02" }}>17h aos sábados</strong> e
              às <strong style={{ fontWeight: 500, color: "#3D1C02" }}>16h aos domingos</strong>.
            </p>
          </div>

          {/* Agendamento */}
          <div style={{
            borderTop: "1px solid rgba(61,28,2,0.1)",
            paddingTop: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}>
            <p style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.8125rem", fontWeight: 300,
              color: "rgba(61,28,2,0.55)", lineHeight: 1.7,
            }}>
              Para outras informações ou para agendar visita de grupos:
            </p>
            <a
              href="tel:+5511964041801"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
                fontWeight: 400, color: "#3D1C02",
                textDecoration: "none",
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6.48 6.48l.96-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              (11) 96404-1801
            </a>
            <p style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.875rem", fontWeight: 400,
              color: "#C8A96E", marginTop: "0.5rem",
            }}>
              Esperamos sua visita!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FabricaSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const textRef     = useRef<HTMLDivElement>(null);
  const photosRef   = useRef<(HTMLDivElement | null)[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const text    = textRef.current;
    if (!section || !text) return;

    const photos = photosRef.current.filter(Boolean) as HTMLDivElement[];

    const ctx = gsap.context(() => {
      gsap.fromTo(text,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        }
      );

      // Clip-path reveal por foto com stagger
      gsap.fromTo(photos,
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 0.9, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="fabrica"
      ref={sectionRef}
      style={{
        backgroundColor: "#FAFAF8",
        padding: "clamp(5rem, 10vw, 12rem) clamp(1.5rem, 5vw, 6rem)",
      }}
    >
      <div
        className="fabrica-sobre-grid"
        style={{
          maxWidth: "1200px", margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(2rem, 5vw, 6rem)",
          alignItems: "start",
        }}
      >
        {/* Texto */}
        <div ref={textRef} style={{ opacity: 0 }}>
          <span style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem", letterSpacing: "0.18em",
            textTransform: "uppercase", color: "#C8A96E",
            display: "block", marginBottom: "1.5rem",
          }}>
            03 — A fábrica
          </span>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300, fontSize: "clamp(2.5rem, 4vw, 5rem)",
            lineHeight: 1.05, letterSpacing: "-0.01em",
            color: "#3D1C02", marginBottom: "2rem",
          }}>
            Maquinário moderno. Mãos artesanais.
          </h2>

          <p style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontWeight: 300, fontSize: "clamp(1rem, 1.3vw, 1.1rem)",
            lineHeight: 1.8, color: "#5C3620", marginBottom: "2.5rem",
          }}>
            Embora pequena, nossa fábrica é equipada com tecnologia moderna —
            e operada por uma equipe comprometida com a excelência em cada
            etapa. Aqui, escala e cuidado coexistem.
          </p>

          <blockquote style={{
            borderLeft: "2px solid #C8A96E",
            paddingLeft: "1.5rem", margin: "0 0 2.5rem",
          }}>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic", fontWeight: 300,
              fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)",
              lineHeight: 1.5, color: "#3D1C02",
            }}>
              "Uma equipe comprometida com o objetivo de produzir produtos com
              excelência."
            </p>
          </blockquote>

          {/* Botão de visita */}
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.75rem", fontWeight: 500,
              letterSpacing: "0.16em", textTransform: "uppercase",
              color: "#F5F0E8",
              backgroundColor: "#3D1C02",
              border: "1px solid #3D1C02",
              padding: "0.875rem 2rem",
              borderRadius: "2px",
              cursor: "pointer",
              display: "inline-flex", alignItems: "center", gap: "0.6rem",
              transition: "background-color 0.25s ease, color 0.25s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
              (e.currentTarget as HTMLButtonElement).style.color = "#3D1C02";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#3D1C02";
              (e.currentTarget as HTMLButtonElement).style.color = "#F5F0E8";
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Faça sua visita
          </button>
        </div>

        {/* Grid assimétrico de fotos: 2fr 1fr × 2 rows */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gridTemplateRows: "1fr 1fr",
          gap: "12px",
          height: "520px",
        }}>
          <PhotoCard
            src="/images/sobre/fabrica-3.png"
            alt="Produção na fábrica"
            style={{ gridRow: "1 / 3" }}
            innerRef={(el) => { photosRef.current[0] = el; }}
          />
          <PhotoCard
            src="/images/sobre/fabrica-2.jpg"
            alt="Equipe da fábrica"
            style={{}}
            innerRef={(el) => { photosRef.current[1] = el; }}
          />
          <PhotoCard
            src="/images/sobre/fabrica-4.png"
            alt="Detalhe do processo"
            style={{}}
            innerRef={(el) => { photosRef.current[2] = el; }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .fabrica-sobre-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Modal */}
      {modalOpen && <VisitaModal onClose={() => setModalOpen(false)} />}
    </section>
  );
}
