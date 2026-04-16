"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  {
    q: "Qual é o horário de funcionamento das lojas?",
    a: "Nossas lojas funcionam todos os dias, incluindo feriados, das 9h às 18h. Sexta e sábado, das 9h às 19h. A loja da fábrica na Rua Amadeu Carletti Jr, 255 - Vila Jaguaribe - Campos do Jordão - SP, segue o mesmo horário e permite que você assista à produção através dos vidros.",
  },
  {
    q: "Posso visitar a fábrica de chocolate?",
    a: "Sim! Nossa fábrica é aberta ao público todos os dias. Você pode observar a equipe trabalhando através dos vidros, explorar o espaço cultural e entender como o chocolate é feito — da amêndoa à barra. A entrada é gratuita.",
  },
  {
    q: "Onde ficam as lojas da Chocolate Araucária?",
    a: "Temos três lojas: a Loja Araucária (fábrica) na Rua Amadeu Carletti Jr - 255, Vila Jaguaribe - Campos do Jordão; a Chocolate Araucária Portal ao lado do Portal de Campos do Jordão; e a Araucária Santo Antônio no Centro de Santo Antônio do Pinhal.",
  },
  {
    q: "Quais tipos de chocolate vocês produzem?",
    a: "Produzimos uma ampla linha de chocolates artesanais: barras, bombons, trufas, tabletes, chocolates recheados e presentes especiais. Todos feitos com cacau selecionado, seguindo a tradição de mais de 35 anos em Campos do Jordão.",
  },
  {
    q: "Vocês fazem entregas ou enviam pelos Correios?",
    a: "Para informações sobre envio e entrega, entre em contato diretamente com nossas lojas pelo Instagram @chocolatearaucaria ou visite-nos presencialmente. Nossos produtos também estão disponíveis para compra nas três unidades.",
  },
  {
    q: "Por que Campos do Jordão é ideal para produzir chocolate?",
    a: "O clima frio da Serra da Mantiqueira — que rendeu a Campos do Jordão o apelido de 'Suíça Brasileira' — cria condições perfeitas para a produção e conservação do chocolate artesanal. Foi justamente essa vocação natural que inspirou a fundação da Chocolate Araucária em 1991.",
  },
];

function AccordionItem({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: (typeof FAQS)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const bodyRef   = useRef<HTMLDivElement>(null);
  const iconRef   = useRef<HTMLSpanElement>(null);
  const firstOpen = useRef(false);

  useEffect(() => {
    const body = bodyRef.current;
    const icon = iconRef.current;
    if (!body || !icon) return;

    if (isOpen) {
      if (!firstOpen.current) {
        // set initial state before animating
        gsap.set(body, { height: 0, opacity: 0 });
        firstOpen.current = true;
      }
      gsap.to(body, { height: "auto", opacity: 1, duration: 0.45, ease: "power3.out" });
      gsap.to(icon, { rotate: 45, duration: 0.35, ease: "power3.out" });
    } else {
      gsap.to(body, { height: 0, opacity: 0, duration: 0.35, ease: "power3.in" });
      gsap.to(icon, { rotate: 0, duration: 0.35, ease: "power3.inOut" });
    }
  }, [isOpen]);

  return (
    <div
      style={{
        borderBottom: "1px solid rgba(200,169,110,0.15)",
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          padding: "1.75rem 0",
          background: "transparent",
          border: 0,
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: "1.5rem" }}>
          <span
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.6875rem",
              letterSpacing: "0.18em",
              color: "rgba(200,169,110,0.5)",
              flexShrink: 0,
              minWidth: "2ch",
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)",
              fontWeight: 300,
              color: "#F5F0E8",
              lineHeight: 1.3,
            }}
          >
            {item.q}
          </span>
        </div>

        {/* + icon */}
        <span
          ref={iconRef}
          style={{
            flexShrink: 0,
            width: 28,
            height: 28,
            borderRadius: "50%",
            border: "1px solid rgba(200,169,110,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#C8A96E",
            fontSize: "1.1rem",
            lineHeight: 1,
            transformOrigin: "center",
          }}
        >
          +
        </span>
      </button>

      {/* Collapsible body — starts hidden */}
      <div
        ref={bodyRef}
        style={{ height: 0, overflow: "hidden", opacity: 0 }}
      >
        <p
          style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "clamp(0.9rem, 1.1vw, 1rem)",
            fontWeight: 300,
            color: "rgba(245,240,232,0.6)",
            lineHeight: 1.8,
            paddingBottom: "1.75rem",
            paddingLeft: "clamp(0rem, 0rem, 0rem)",
            maxWidth: "72ch",
          }}
        >
          {item.a}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef  = useRef<HTMLDivElement>(null);
  const listRef    = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header  = headerRef.current;
    const list    = listRef.current;
    if (!section || !header || !list) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        header,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 80%", once: true },
        }
      );
      gsap.fromTo(
        list.querySelectorAll(":scope > div"),
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: list, start: "top 85%", once: true },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section
      ref={sectionRef}
      id="faq"
      style={{
        backgroundColor: "#1C0F00",
        padding: "clamp(5rem, 10vw, 10rem) clamp(1.5rem, 5vw, 6rem)",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>

        {/* Header */}
        <div ref={headerRef} style={{ marginBottom: "clamp(3rem, 5vw, 5rem)", opacity: 0 }}>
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
            Perguntas frequentes
          </span>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.5rem, 4vw, 4.5rem)",
              lineHeight: 1.05,
              color: "#F5F0E8",
              maxWidth: "18ch",
            }}
          >
            Tudo o que você precisa saber.
          </h2>
        </div>

        {/* Accordion */}
        <div
          ref={listRef}
          style={{ borderTop: "1px solid rgba(200,169,110,0.15)" }}
        >
          {FAQS.map((item, i) => (
            <AccordionItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
