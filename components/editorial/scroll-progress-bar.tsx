"use client";

import { useEffect, useRef } from "react";

/**
 * Barra de progreso de scroll de 2 px en el borde inferior del header.
 * Prioriza CSS Scroll-Driven Animations (`animation-timeline: scroll(root)`) y usa
 * `requestAnimationFrame` solo como respaldo en navegadores sin soporte.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.CSS?.supports?.("(animation-timeline: scroll()) and (animation-range: 0% 100%)")) {
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="scroll-progress-bar pointer-events-none h-[2px] w-full bg-accent-600"
    />
  );
}
