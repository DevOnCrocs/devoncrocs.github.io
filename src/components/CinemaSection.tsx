"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface CinemaSectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  tiltStrength?: number;
  maxBlur?: number;
}

/**
 * Scroll-driven 3D studio stage for each page section.
 * Keeps the section near the viewport center razor-sharp while gently tilting
 * and softening sections entering or leaving the focal plane.
 * Updates DOM styles directly via rAF to avoid React re-renders on scroll.
 */
export function CinemaSection({
  id,
  children,
  className = "",
  tiltStrength = 7,
  maxBlur = 3.5,
}: CinemaSectionProps) {
  const outerRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const center = rect.top + rect.height * 0.5;
      // Normalized offset from viewport center (-1 = above, 0 = center, +1 = below)
      const rawOffset = (center - vh * 0.5) / (vh * 0.85);
      const offset = Math.max(-1.2, Math.min(1.2, rawOffset));

      // Dead-zone around center so reading is completely crisp and stable
      const absOff = Math.abs(offset);
      const focusFactor = Math.max(0, (absOff - 0.32) / 0.88);

      const rotateX = -offset * tiltStrength * focusFactor;
      const translateZ = -focusFactor * 42;
      const scale = 1 - focusFactor * 0.035;
      const blur = focusFactor * maxBlur;
      const opacity = 1 - focusFactor * 0.22;

      inner.style.transform = `perspective(1880px) translate3d(0, 0, ${translateZ.toFixed(1)}px) rotateX(${rotateX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      inner.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : "none";
      inner.style.opacity = opacity.toFixed(3);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [tiltStrength, maxBlur]);

  return (
    <section ref={outerRef} id={id} className={className}>
      <div
        ref={innerRef}
        className="will-change-transform transition-[filter] duration-150 ease-out"
      >
        {children}
      </div>
    </section>
  );
}
