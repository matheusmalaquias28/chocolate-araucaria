"use client";

import Image from "next/image";

const FOOTER_LOJAS = [
  {
    nome: "LOJA DE FÁBRICA E MUSEU",
    end: "Rua Amadeu Carletti Jr., 255",
    bairro: "Vila Jaguaribe",
    cidade: "Campos do Jordão - SP",
    maps: "https://maps.app.goo.gl/o8SYPpEbVoyP6hKZ6",
    waze: "https://ul.waze.com/ul?place=ChIJiy12SDWIzJQRFH90ynKn5aw&ll=-22.72719440%2C-45.58302980&navigate=yes&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location",
  },
  {
    nome: "LOJA DO PORTAL",
    end: "Rua Santa Tereza, 95",
    bairro: "Vila Isabela",
    cidade: "Campos do Jordão - SP",
    maps: "https://maps.app.goo.gl/dScdJuFeEsCBVAvj7",
    waze: "https://ul.waze.com/ul?venue_id=206046756.2060402028.5110232&overview=yes&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location",
  },
  {
    nome: "LOJA DE SANTO A. DO PINHAL",
    end: "Av. Ministro Nelson Hungria, 475 - Centro",
    bairro: "Santo Antônio do Pinhal - SP",
    cidade: "",
    maps: "https://maps.app.goo.gl/JhMqSqDYXRppHJpj7",
    waze: "https://ul.waze.com/ul?place=ChIJRwl0FABhzJQRiFwhHfWmug8&ll=-22.82519490%2C-45.66675420&navigate=yes&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location",
  },
] as const;

const WHATSAPP_URL = "https://wa.me/5511964041801";
const WHATSAPP_LABEL = "(11) 96404-1801";

const footerNavBtnStyle: React.CSSProperties = {
  width: 32,
  height: 32,
  backgroundColor: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(8px)",
  borderRadius: "50%",
  border: "1px solid rgba(255,255,255,0.22)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textDecoration: "none",
  transition: "background-color 0.2s",
  flexShrink: 0,
};

export function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: "#2A1800",
        padding: "clamp(4rem, 6vw, 7rem) clamp(1.5rem, 5vw, 6rem) clamp(2rem, 3vw, 3rem)",
      }}
    >
      <div className="footer-grid">
        {/* ── Brand ─────────────────────────────────────────────────────── */}
        <div>
          <Image
            src="/images/logo-chocolate-araucaria.svg"
            alt="Chocolate Araucária"
            width={130}
            height={52}
            style={{
              filter: "brightness(0) invert(1) sepia(0.1)",
              objectFit: "contain",
              marginBottom: "1.75rem",
              display: "block",
            }}
          />
          <p
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.8125rem",
              fontWeight: 300,
              color: "rgba(245,240,232,0.4)",
              lineHeight: 1.7,
              maxWidth: "32ch",
            }}
          >
            Fábrica artesanal de chocolates em Campos do Jordão, São Paulo.
            Tradição e qualidade desde 1991.
          </p>
        </div>

        {/* ── Lojas ─────────────────────────────────────────────────────── */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.625rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C8A96E",
              marginBottom: "1.5rem",
            }}
          >
            Nossas Lojas
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {FOOTER_LOJAS.map((loja) => (
              <div key={loja.nome}>
                <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1rem", fontWeight: 400, color: "#F5F0E8", marginBottom: "0.25rem" }}>
                  {loja.nome}
                </p>
                <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: "0.8125rem", fontWeight: 300, color: "rgba(245,240,232,0.4)", lineHeight: 1.6, marginBottom: "0.75rem" }}>
                  {loja.end}<br />{loja.bairro}{loja.cidade ? <><br />{loja.cidade}</> : null}
                </p>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <a
                    href={loja.waze}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${loja.nome} no Waze`}
                    title="Abrir no Waze"
                    style={footerNavBtnStyle}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/waze-icon.svg" alt="" width={20} height={20} style={{ display: "block" }} />
                  </a>
                  <a
                    href={loja.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${loja.nome} no Google Maps`}
                    title="Abrir no Google Maps"
                    style={footerNavBtnStyle}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/google-maps-icon.png" alt="" width={20} height={20} style={{ display: "block" }} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Links ─────────────────────────────────────────────────────── */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-inter, sans-serif)",
              fontSize: "0.625rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C8A96E",
              marginBottom: "1.5rem",
            }}
          >
            Navegação
          </p>
          <nav style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
            {[
              { label: "Sobre", href: "/sobre" },
              { label: "Fábrica", href: "/sobre#fabrica" },
              { label: "Produtos", href: "#produtos" },
              { label: "Lojas", href: "#cidade" },
              { label: "História do Cacau", href: "/historia" },
            ].map(({ label, href }) => (
              <a
                key={`${label}-${href}`}
                href={href}
                style={{
                  fontFamily: "var(--font-inter, sans-serif)",
                  fontSize: "0.875rem",
                  fontWeight: 300,
                  color: "rgba(245,240,232,0.5)",
                  textDecoration: "none",
                  transition: "color 0.25s ease",
                }}
                onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#F5F0E8")}
                onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "rgba(245,240,232,0.5)")}
              >
                {label}
              </a>
            ))}
          </nav>

          <div style={{ marginTop: "2rem" }}>
            <p
              style={{
                fontFamily: "var(--font-inter, sans-serif)",
                fontSize: "0.625rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#C8A96E",
                marginBottom: "0.75rem",
              }}
            >
              Contato
            </p>
            <p
              style={{
                fontFamily: "var(--font-inter, sans-serif)",
                fontSize: "0.8125rem",
                fontWeight: 300,
                color: "rgba(245,240,232,0.45)",
                lineHeight: 1.6,
                marginBottom: "0.5rem",
              }}
            >
              Fale conosco pelo WhatsApp.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-inter, sans-serif)",
                fontSize: "0.875rem",
                fontWeight: 400,
                color: "#C8A96E",
                textDecoration: "none",
                display: "inline-block",
              }}
              onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.textDecoration = "underline")}
              onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.textDecoration = "none")}
            >
              {WHATSAPP_LABEL}
            </a>
          </div>

          <div style={{ marginTop: "2rem" }}>
            <a
              href="https://instagram.com/chocolatearaucaria"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-inter, sans-serif)",
                fontSize: "0.6875rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#C8A96E",
                textDecoration: "none",
              }}
            >
              Instagram ↗
            </a>
          </div>
        </div>
      </div>

      <div className="footer-seals">
        {[
          "/images/sobre/Group.svg",
          "/images/sobre/Group-1.svg",
          "/images/sobre/Group-2.svg",
          "/images/sobre/Group-3.svg",
        ].map((sealSrc) => (
          <div key={sealSrc} className="footer-seal-item">
            <Image
              src={sealSrc}
              alt="Selo institucional Chocolate Araucária"
              width={140}
              height={56}
              style={{ width: "100%", height: "auto", maxWidth: "170px", opacity: 0.9 }}
            />
          </div>
        ))}
      </div>

      {/* ── Bottom bar ────────────────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
          paddingTop: "clamp(2rem, 4vw, 4rem)",
          borderTop: "1px solid rgba(200,169,110,0.15)",
        }}
      >
        <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: "0.75rem", fontWeight: 300, color: "rgba(245,240,232,0.25)", letterSpacing: "0.04em" }}>
          © 1991–{ano} Chocolate Araucária. Todos os direitos reservados.
        </p>
        <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: "0.75rem", fontWeight: 300, color: "rgba(245,240,232,0.15)", letterSpacing: "0.04em" }}>
          Campos do Jordão — SP — Brasil
        </p>
        <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: "0.75rem", fontWeight: 300, letterSpacing: "0.04em", color: "rgba(245,240,232,0.25)" }}>
          Desenvolvido por{" "}
          <a
            href="https://energymidia.com.br"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#e879a0", textDecoration: "none" }}
          >
            Energy Mídia
          </a>
        </p>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: clamp(2rem, 4vw, 5rem);
          margin-bottom: clamp(2rem, 4vw, 3rem);
        }
        .footer-seals {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: clamp(1rem, 2.5vw, 2rem);
          align-items: center;
          margin-bottom: clamp(2rem, 4vw, 3rem);
          padding-top: clamp(1.25rem, 2vw, 2rem);
          border-top: 1px solid rgba(200,169,110,0.15);
        }
        .footer-seal-item {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 56px;
        }
        @media (max-width: 767px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
      `}</style>
    </footer>
  );
}
