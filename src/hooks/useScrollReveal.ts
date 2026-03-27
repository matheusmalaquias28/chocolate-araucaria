"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
  y?: number;
  opacity?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  ease?: string;
  start?: string;
}

/**
 * Reveals children on scroll using GSAP ScrollTrigger.
 * Usage: const containerRef = useScrollReveal();
 *        <div ref={containerRef} data-reveal>...</div>
 */
export function useScrollReveal(options: ScrollRevealOptions = {}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const targets = el.hasAttribute("data-reveal")
        ? [el]
        : el.querySelectorAll("[data-reveal]");

      if (!targets || (targets instanceof NodeList && targets.length === 0))
        return;

      gsap.fromTo(
        targets,
        {
          opacity: options.opacity ?? 0,
          y: options.y ?? 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: options.duration ?? 1.0,
          stagger: options.stagger ?? 0.12,
          delay: options.delay ?? 0,
          ease: options.ease ?? "power3.out",
          scrollTrigger: {
            trigger: el,
            start: options.start ?? "top 85%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [options.delay, options.duration, options.ease, options.opacity, options.stagger, options.start, options.y]);

  return ref;
}

/**
 * Reveals text lines on scroll (each line slides up from overflow hidden)
 */
export function useLineReveal(options: { stagger?: number; start?: string } = {}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const lines = el.querySelectorAll("[data-line]");
    if (!lines.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        { y: "110%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1.1,
          stagger: options.stagger ?? 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: options.start ?? "top 80%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [options.stagger, options.start]);

  return ref;
}

/**
 * Parallax effect on scroll
 */
export function useParallax(speed = 0.3) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: -100 * speed,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, [speed]);

  return ref;
}
