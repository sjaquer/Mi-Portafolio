"use client";

import { IconArrowUpRight } from "@tabler/icons-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { profile, type Experience } from "@/content/profile";
import { formatDate, formatRange } from "@/lib/format";

/**
 * Trayectoria editorial (v12.0):
 * - Desktop (`lg+`): columna izquierda fija (`sticky`) con el año sincronizado mediante un único
 *   `IntersectionObserver` (accesible con `aria-hidden`, pues las fechas reales viven en cada cargo).
 * - Móvil (`< lg`): oculta el año monumental y muestra una línea vertical continua minimalista.
 */
export function StickyTrajectory({ items }: { items: readonly Experience[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const years = items.map((e) => e.from.slice(0, 4));
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-trajectory-item]"));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        const topNode = visible[0]?.target as HTMLElement | undefined;
        if (!topNode) return;
        const idx = Number(topNode.dataset.index);
        if (!Number.isNaN(idx)) setActiveIdx(idx);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [items.length]);

  const activeYear = years[activeIdx] ?? years[0] ?? "2026";

  return (
    <section
      id="trayectoria"
      aria-labelledby="trayectoria-title"
      className="scroll-mt-8 border-t border-border py-8 lg:py-9"
    >
      <Container editorial>
        <h2 id="trayectoria-title" className="sr-only">
          Trayectoria y experiencia profesional
        </h2>
        <div className="lg:grid lg:grid-cols-12 lg:gap-7">
          {/* Columna izquierda sticky desktop */}
          <div className="hidden lg:sticky lg:top-9 lg:col-span-4 lg:flex lg:flex-col lg:gap-4 lg:self-start">
            <p className="text-micro text-accent-600">Trayectoria</p>
            <p className="font-display text-chapter font-bold text-ink-900">
              Experiencia en producción
            </p>
            <div className="overflow-hidden py-2" aria-hidden="true">
              <p
                key={activeYear}
                className="year-swap-enter font-display text-year font-bold text-ink-900 tabular-nums"
              >
                {activeYear}
              </p>
            </div>
            <Link
              href="/cv"
              data-cta="home_cv_html"
              className="inline-flex min-h-control-md items-center gap-1 self-start text-small font-semibold text-accent-600 underline-offset-4 hover:underline"
            >
              <span>Ver CV completo</span>
              <IconArrowUpRight size={16} stroke={1.6} aria-hidden="true" />
            </Link>
          </div>

          {/* Encabezado móvil */}
          <div className="mb-6 flex items-end justify-between gap-4 lg:hidden">
            <div>
              <p className="text-micro text-accent-600">Trayectoria</p>
              <p className="mt-1 font-display text-chapter font-bold text-ink-900">Experiencia</p>
            </div>
            <Link
              href="/cv"
              data-cta="home_cv_html_mobile"
              className="inline-flex min-h-control-md shrink-0 items-center gap-1 text-small font-semibold text-accent-600 underline-offset-4 hover:underline"
            >
              <span>Ver CV</span>
              <IconArrowUpRight size={16} stroke={1.6} aria-hidden="true" />
            </Link>
          </div>

          {/* Columna derecha de hitos */}
          <div ref={containerRef} className="lg:col-span-8">
            <ol className="flex flex-col gap-7 border-l border-border pl-5 lg:gap-0 lg:divide-y lg:divide-border lg:border-t lg:border-l-0 lg:pl-0">
              {items.map((e, idx) => {
                const isActive = idx === activeIdx;
                const year = e.from.slice(0, 4);

                return (
                  <li
                    key={`${e.org}-${e.from}`}
                    data-trajectory-item
                    data-year={year}
                    data-index={idx}
                    className={`flex flex-col gap-3 transition-colors duration-300 ease-standard lg:border-l-2 lg:py-7 lg:pl-6 ${
                      isActive ? "lg:border-l-accent-600" : "lg:border-l-transparent"
                    }`}
                  >
                    <p className="text-micro font-medium text-ink-500">
                      {formatRange(e.from, e.to)}
                    </p>
                    <div>
                      <h3 className="font-display text-h3 font-bold text-ink-900">{e.title}</h3>
                      <p className="mt-1 text-body font-medium text-ink-700">{e.org}</p>
                    </div>
                    <p className="max-w-prose text-body text-ink-700">{e.scope}</p>
                    <p className="text-micro text-ink-500">{e.focus.join(" · ")}</p>
                  </li>
                );
              })}
            </ol>

            {profile.publications.map((p) => (
              <a
                key={p.doi}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="home_publication"
                className="group mt-7 flex items-start justify-between gap-4 border-t border-border pt-5 lg:mt-0 lg:pl-6"
              >
                <span className="flex flex-col gap-1">
                  <span className="text-micro text-ink-500">
                    Publicación indexada en {p.indexedIn} · {formatDate(p.date)}
                  </span>
                  <span className="text-body font-semibold text-ink-900 group-hover:text-accent-600">
                    {p.role} en {p.journal}: IA generativa en estudiantes de marketing
                  </span>
                </span>
                <IconArrowUpRight
                  size={18}
                  stroke={1.5}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-ink-500"
                />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
