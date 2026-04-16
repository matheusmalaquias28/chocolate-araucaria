"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger, SplitText);

const BLUR_URL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI6QAAAABJRU5ErkJggg==";

export function HeroHistoria() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef      = useRef<HTMLDivElement>(null);
  const labelRef   = useRef<HTMLParagraphElement>(null);
  const titleRef   = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg      = bgRef.current;
    const label   = labelRef.current;
    const title   = titleRef.current;
    if (!section || !bg || !label || !title) return;

    const ctx = gsap.context(() => {
      const split = new SplitText(title, { type: "words,lines" });

      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(label,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );

      tl.fromTo(split.words,
        { y: "120%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 1.2, stagger: 0.07, ease: "power4.out" },
        "-=0.4"
      );

      // Parallax leve no background
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(bg, {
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

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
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
      {/* Background */}
      <div
        ref={bgRef}
        className="hero-historia-bg"
        style={{ position: "absolute", inset: "-10% 0", zIndex: 0 }}
      >
        <Image
          src="/images/historia/historia-do-cacau-hero.jpg"
          alt="Cacau"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          placeholder="blur"
          blurDataURL={BLUR_URL}
          priority
        />
      </div>

      {/* Overlay */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1,
        background: "linear-gradient(to bottom, rgba(28,15,0,0.25) 0%, rgba(28,15,0,0.55) 50%, rgba(28,15,0,0.95) 100%)",
      }} />

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 2,
        padding: "0 clamp(1.5rem, 5vw, 6rem) clamp(4rem, 8vw, 7rem)",
        maxWidth: "1440px", width: "100%",
      }}>
        <p
          ref={labelRef}
          style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: "0.6875rem", fontWeight: 400,
            letterSpacing: "0.18em", textTransform: "uppercase",
            color: "#C8A96E", marginBottom: "1.5rem", opacity: 0,
          }}
        >
          A história do chocolate
        </p>

        <h1
          ref={titleRef}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: "clamp(3.5rem, 8vw, 9rem)",
            lineHeight: 1.0, letterSpacing: "-0.02em",
            color: "#F5F0E8", maxWidth: "14ch",
          }}
        >
          Mais de dois mil anos de história em cada pedaço.
        </h1>
      </div>

      <style jsx>{`
        @media (max-width: 767px) {
          .hero-historia-bg {
            inset: 0 !important;
          }

          .hero-historia-bg :global(img) {
            object-position: center center !important;
          }
        }
      `}</style>
    </section>
  );
}
