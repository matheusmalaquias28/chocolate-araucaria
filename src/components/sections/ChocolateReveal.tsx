"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";

export function ChocolateReveal() {
  const frameRef     = useRef<HTMLDivElement>(null);
  const firstMaskRef = useRef<HTMLDivElement>(null);
  const maskRef      = useRef<HTMLDivElement>(null);
  const secondImgRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    // Primeira imagem sai com máscara descendo (inset topo cresce 0→100%)
    gsap.to(firstMaskRef.current, {
      clipPath: "inset(100% 0% 0% 0%)",
      duration: 0.72,
      ease: "power3.inOut",
    });
    gsap.to(maskRef.current, {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.72,
      ease: "power3.inOut",
    });
    gsap.to(frameRef.current, {
      rotate: -3.5,
      duration: 0.55,
      ease: "power3.out",
    });
    gsap.to(secondImgRef.current, {
      rotate: 2,
      duration: 0.55,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    // Primeira imagem volta com máscara subindo
    gsap.to(firstMaskRef.current, {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.6,
      ease: "power3.inOut",
    });
    gsap.to(maskRef.current, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.6,
      ease: "power3.inOut",
    });
    gsap.to(frameRef.current, {
      rotate: 3,
      duration: 0.5,
      ease: "power3.inOut",
    });
    gsap.to(secondImgRef.current, {
      rotate: 0,
      duration: 0.5,
      ease: "power3.inOut",
    });
  };

  return (
    /*
      height: 0 + overflow: visible → o elemento não ocupa espaço no fluxo
      mas a imagem vaza para cima e para baixo, invadindo Fabrica e Produtos.
    */
    <div style={{ position: "relative", height: 0, overflow: "visible", zIndex: 10 }}>
      <div
        ref={frameRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          position: "absolute",
          right: "clamp(2rem, 6vw, 7rem)",
          top: "50%",
          transform: "translateY(-50%) rotate(3deg)",
          width: "clamp(180px, 24vw, 360px)",
          aspectRatio: "3 / 4",
          cursor: "crosshair",
          /* sem background, sem overflow:hidden → PNG transparente aparece limpo */
          filter: "drop-shadow(0 20px 60px rgba(35,20,0,0.22)) drop-shadow(0 4px 16px rgba(35,20,0,0.12))",
        }}
      >
        {/* Primeira imagem — máscara própria (sai de cima para baixo) */}
        <div
          ref={firstMaskRef}
          style={{ position: "absolute", inset: 0, clipPath: "inset(0% 0% 0% 0%)" }}
        >
          <Image
            src="/images/chocolate-fechado.png"
            alt="Chocolate fechado"
            fill
            style={{ objectFit: "contain" }}
            sizes="(max-width: 768px) 50vw, 24vw"
            priority
          />
        </div>

        {/* Máscara que desce revelando a segunda imagem */}
        <div
          ref={maskRef}
          style={{
            position: "absolute",
            inset: 0,
            clipPath: "inset(0% 0% 100% 0%)",
            overflow: "hidden",
          }}
        >
          <div
            ref={secondImgRef}
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "center center",
            }}
          >
            <Image
              src="/images/chocolate-aberto.png"
              alt="Chocolate aberto"
              fill
              style={{ objectFit: "contain" }}
              sizes="(max-width: 768px) 50vw, 24vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
