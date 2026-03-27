"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

// Register all plugins once
gsap.registerPlugin(ScrollTrigger, SplitText);

// Global GSAP defaults
gsap.defaults({
  ease: "power3.out",
  duration: 0.9,
});

// ScrollTrigger defaults
ScrollTrigger.defaults({
  markers: process.env.NODE_ENV === "development" ? false : false,
});

export { gsap, ScrollTrigger, SplitText };
