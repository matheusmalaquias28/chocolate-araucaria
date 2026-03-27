"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const sub = subRef.current;
    const background = backgroundRef.current;
    const scrollIndicator = scrollIndicatorRef.current;
    if (!section || !headline || !sub || !background || !scrollIndicator)
      return;

    const ctx = gsap.context(() => {
      // Split headline into words
      const split = new SplitText(headline, { type: "words,lines" });

      const tl = gsap.timeline({ delay: 2.2 }); // after preloader

      // Animate words in
      tl.fromTo(
        split.words,
        { y: "120%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1.2,
          stagger: 0.06,
          ease: "power4.out",
        }
      );

      tl.fromTo(
        sub,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.0, ease: "power3.out" },
        "-=0.6"
      );

      tl.fromTo(
        scrollIndicator,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
        "-=0.3"
      );

      // Parallax background only on desktop
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to(background, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      // Scroll indicator bob
      gsap.to(scrollIndicator.querySelector(".scroll-dot"), {
        y: 12,
        duration: 1.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{
        position: "relative",
        height: "100svh",
        minHeight: "600px",
        backgroundColor: "#1C0F00",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      {/* Mobile background */}
      <div
        className="hero-bg-mobile"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/images/bg-mobile-hero-araucaria.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      />

      {/* Desktop background (with parallax target) */}
      <div
        ref={backgroundRef}
        className="hero-bg-desktop"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/images/bg-desktop-araucaria.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          transform: "translateY(0)",
        }}
      />

      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(28,15,0,0.2) 0%, rgba(28,15,0,0.55) 60%, rgba(28,15,0,0.92) 100%)",
          zIndex: 1,
        }}
      />

      <style jsx>{`
        @media (min-width: 1024px) {
          .hero-bg-mobile {
            display: none;
          }
        }

        @media (max-width: 1023px) {
          .hero-bg-desktop {
            display: none;
          }
        }
      `}</style>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          padding: "0 clamp(1.5rem, 5vw, 6rem) clamp(4rem, 8vw, 7rem)",
          maxWidth: "1440px",
          width: "100%",
        }}
      >
        {/* Eyebrow */}
        <p
          style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem",
            fontWeight: 400,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#C8A96E",
            marginBottom: "1.5rem",
            opacity: 0,
          }}
          ref={subRef}
        >
          Campos do Jordão — Desde 1991
        </p>

        {/* Main headline */}
        <h1
          ref={headlineRef}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: "clamp(2.4rem, 5.5vw, 7rem)",
            lineHeight: 1.0,
            letterSpacing: "-0.02em",
            color: "#F5F0E8",
            maxWidth: "16ch",
          }}
        >
          O frio de Campos do Jordão tem gosto de chocolate.
        </h1>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          right: "clamp(1.5rem, 5vw, 6rem)",
          zIndex: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          opacity: 0,
        }}
        aria-hidden="true"
      >
        <span
          style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.625rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(245, 240, 232, 0.45)",
            writingMode: "vertical-rl",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: "1px",
            height: "60px",
            backgroundColor: "rgba(200, 169, 110, 0.3)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            className="scroll-dot"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "20px",
              backgroundColor: "#C8A96E",
            }}
          />
        </div>
      </div>
    </section>
  );
}
