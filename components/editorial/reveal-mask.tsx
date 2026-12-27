"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface RevealMaskProps {
  children: ReactNode;
  /** En el hero: entra al cargar, solo con CSS. */
  immediate?: boolean;
  /** Retraso opcional en milisegundos al revelarse. */
  delayMs?: number;
  className?: string;
}

/** Un solo IntersectionObserver para toda la página. */
let observer: IntersectionObserver | null = null;
function shared() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        (e.target.firstElementChild as HTMLElement).dataset.reveal = "visible";
        observer?.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  return observer;
}

/**
 * Revelado por máscara (una sola vez). El HTML llega visible: solo se oculta lo que
 * todavía está fuera de pantalla, así nada depende de que cargue el JavaScript.
 */
export function RevealMask({ children, immediate, delayMs = 0, className = "" }: RevealMaskProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const inner = el?.firstElementChild as HTMLElement | null;
    if (immediate || !el || !inner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.CSS?.supports?.("(animation-timeline: view()) and (animation-range: entry)")) {
      return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    inner.dataset.reveal = "hidden";
    const io = shared();
    io.observe(el);
    return () => io.unobserve(el);
  }, [immediate]);

  return (
    <div ref={ref} className={`reveal-mask ${className}`}>
      <div
        className={`reveal-mask-inner ${immediate ? "reveal-mask-immediate" : "reveal-mask-scroll"}`}
        style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      >
        {children}
      </div>
    </div>
  );
}
