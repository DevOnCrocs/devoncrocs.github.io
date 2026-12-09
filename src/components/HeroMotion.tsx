"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Orchestrates the hero GSAP intro and section ScrollTrigger reveals.
 * Under prefers-reduced-motion: reduce, all elements remain at their final visible state immediately.
 */
export function HeroMotion({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const heroWords = root.querySelectorAll("[data-hero-word]");
      const heroFade = root.querySelectorAll("[data-hero-fade]");

      if (heroWords.length > 0) {
        gsap.fromTo(
          heroWords,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.045,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      if (heroFade.length > 0) {
        gsap.fromTo(
          heroFade,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            delay: 0.18,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }

      const sections = root.querySelectorAll("[data-reveal-section]");
      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sec,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
